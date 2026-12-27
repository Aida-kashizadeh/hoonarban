'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { randomBytes } from 'node:crypto';
import { prisma } from '@/lib/prisma';
import { hasAdminSession } from '@/lib/session';
import { ArtworkStatus, OrderStatus } from '@prisma/client';
import { saveSettings } from '@/lib/settings';

async function requireAdmin() {
  if (!(await hasAdminSession())) redirect('/admin-login');
}

function str(form: FormData, key: string): string {
  const v = form.get(key);
  return typeof v === 'string' ? v.trim() : '';
}

function int(form: FormData, key: string): number | null {
  const raw = str(form, key).replace(/[۰-۹٠-٩]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩'.indexOf(d) % 10)).replace(/[^\d]/g, '');
  if (!raw) return null;
  return Number(raw);
}

function makeSlug(title: string, provided?: string): string {
  const base = (provided || title)
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return base || `item-${randomBytes(3).toString('hex')}`;
}

function parseImages(raw: string): string[] {
  return raw
    .split(/[\n,]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function refreshPublic(...paths: string[]) {
  for (const p of ['/', ...paths]) revalidatePath(p);
}

/* ───────── آثار هنری ───────── */

export async function saveArtwork(formData: FormData) {
  await requireAdmin();
  const id = str(formData, 'id');
  const title = str(formData, 'title');
  const artistId = str(formData, 'artistId');
  const price = int(formData, 'price') ?? 0;
  const year = int(formData, 'year');
  const statusRaw = str(formData, 'status');
  const status = (Object.values(ArtworkStatus) as string[]).includes(statusRaw) ? (statusRaw as ArtworkStatus) : 'PUBLISHED';
  const category = str(formData, 'category') || 'PAINTING';
  const featured = formData.get('featured') === 'on';
  const galleryId = str(formData, 'galleryId') || null;
  const images = parseImages(str(formData, 'images'));
  const slug = makeSlug(title, str(formData, 'slug'));

  if (!title || !artistId) throw new Error('عنوان و هنرمند الزامی است');

  const data = {
    title,
    slug,
    artistId,
    galleryId,
    category,
    medium: str(formData, 'medium') || '—',
    dimensions: str(formData, 'dimensions') || null,
    year,
    price,
    description: str(formData, 'description') || null,
    images,
    status,
    featured,
  };

  if (id) {
    await prisma.artwork.update({ where: { id }, data });
  } else {
    await prisma.artwork.create({ data });
  }
  refreshPublic('/artworks');
  redirect('/admin/artworks?saved=1');
}

export async function deleteArtwork(formData: FormData) {
  await requireAdmin();
  const id = str(formData, 'id');
  if (id) {
    await prisma.favorite.deleteMany({ where: { artworkId: id } }).catch(() => undefined);
    const orderItems = await prisma.orderItem.count({ where: { artworkId: id } });
    if (orderItems === 0) await prisma.artwork.delete({ where: { id } }).catch(() => undefined);
    else await prisma.artwork.update({ where: { id }, data: { status: 'ARCHIVED' } }).catch(() => undefined);
  }
  refreshPublic('/artworks');
  redirect('/admin/artworks?deleted=1');
}

// تایید اثری که هنرمند ثبت کرده و هزینه‌اش را پرداخت کرده است
export async function approveArtwork(formData: FormData) {
  await requireAdmin();
  const id = str(formData, 'id');
  if (id) await prisma.artwork.update({ where: { id }, data: { status: 'PUBLISHED' } }).catch(() => undefined);
  refreshPublic('/artworks');
  redirect('/admin/artworks?approved=1');
}

// رد اثر: بایگانی می‌شود و در سایت نمایش داده نمی‌شود
export async function rejectArtwork(formData: FormData) {
  await requireAdmin();
  const id = str(formData, 'id');
  if (id) await prisma.artwork.update({ where: { id }, data: { status: 'ARCHIVED' } }).catch(() => undefined);
  refreshPublic('/artworks');
  redirect('/admin/artworks?rejected=1');
}

/* ───────── تنظیمات ───────── */

export async function saveMarketplaceSettings(formData: FormData) {
  await requireAdmin();
  const listingFee = int(formData, 'listingFee') ?? 0;
  const featuredFee = int(formData, 'featuredFee') ?? 0;
  await saveSettings({ listingFee, featuredFee });
  redirect('/admin/settings?saved=1');
}

/* ───────── هنرمندان ───────── */

export async function saveArtist(formData: FormData) {
  await requireAdmin();
  const id = str(formData, 'id');
  const displayName = str(formData, 'displayName');
  const phone = str(formData, 'phone').replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)));
  const social = phone.replace(/[^\d]/g, '');
  if (!displayName) throw new Error('نام هنرمند الزامی است');

  const slug = makeSlug(displayName, str(formData, 'slug'));
  const data = {
    displayName,
    slug,
    city: str(formData, 'city') || null,
    bio: str(formData, 'bio') || null,
    verified: formData.get('verified') === 'on',
  };

  if (id) {
    await prisma.artistProfile.update({ where: { id }, data });
  } else {
    const safePhone = /^09\d{9}$/.test(social)
      ? social
      : `09${String(randomBytes(4).readUInt32BE(0) % 1000000000).padStart(9, '0')}`;
    const user = await prisma.user.upsert({
      where: { phone: safePhone },
      update: { name: displayName, role: 'ARTIST' },
      create: { phone: safePhone, name: displayName, role: 'ARTIST' },
    });
    await prisma.artistProfile.create({ data: { ...data, userId: user.id } });
  }
  refreshPublic('/artists');
  redirect('/admin/artists?saved=1');
}

export async function deleteArtist(formData: FormData) {
  await requireAdmin();
  const id = str(formData, 'id');
  if (id) {
    const count = await prisma.artwork.count({ where: { artistId: id } });
    if (count === 0) await prisma.artistProfile.delete({ where: { id } }).catch(() => undefined);
  }
  refreshPublic('/artists');
  redirect('/admin/artists?deleted=1');
}

/* ───────── گالری‌ها ───────── */

export async function saveGallery(formData: FormData) {
  await requireAdmin();
  const id = str(formData, 'id');
  const name = str(formData, 'name');
  if (!name) throw new Error('نام گالری الزامی است');
  const data = {
    name,
    slug: makeSlug(name, str(formData, 'slug')),
    city: str(formData, 'city') || null,
    bio: str(formData, 'bio') || null,
  };
  if (id) await prisma.gallery.update({ where: { id }, data });
  else await prisma.gallery.create({ data });
  redirect('/admin/artists?saved=1');
}

export async function deleteGallery(formData: FormData) {
  await requireAdmin();
  const id = str(formData, 'id');
  if (id) await prisma.gallery.delete({ where: { id } }).catch(() => undefined);
  redirect('/admin/artists?deleted=1');
}

/* ───────── نمایشگاه‌ها ───────── */

export async function saveExhibition(formData: FormData) {
  await requireAdmin();
  const id = str(formData, 'id');
  const title = str(formData, 'title');
  if (!title) throw new Error('عنوان نمایشگاه الزامی است');
  const startsOn = str(formData, 'startsOn');
  const endsOn = str(formData, 'endsOn');
  const data = {
    title,
    slug: makeSlug(title, str(formData, 'slug')),
    venue: str(formData, 'venue') || '—',
    city: str(formData, 'city') || '—',
    startsOn: startsOn ? new Date(startsOn) : new Date(),
    endsOn: endsOn ? new Date(endsOn) : null,
    description: str(formData, 'description') || null,
    imageUrl: str(formData, 'imageUrl') || null,
  };
  if (id) await prisma.exhibition.update({ where: { id }, data });
  else await prisma.exhibition.create({ data });
  refreshPublic('/exhibitions');
  redirect('/admin/exhibitions?saved=1');
}

export async function deleteExhibition(formData: FormData) {
  await requireAdmin();
  const id = str(formData, 'id');
  if (id) await prisma.exhibition.delete({ where: { id } }).catch(() => undefined);
  refreshPublic('/exhibitions');
  redirect('/admin/exhibitions?deleted=1');
}

/* ───────── ژورنال ───────── */

export async function saveJournalPost(formData: FormData) {
  await requireAdmin();
  const id = str(formData, 'id');
  const title = str(formData, 'title');
  if (!title) throw new Error('عنوان مطلب الزامی است');
  const data = {
    title,
    slug: makeSlug(title, str(formData, 'slug')),
    excerpt: str(formData, 'excerpt') || null,
    body: str(formData, 'body') || '',
    coverUrl: str(formData, 'coverUrl') || null,
  };
  if (id) await prisma.journalPost.update({ where: { id }, data });
  else await prisma.journalPost.create({ data });
  refreshPublic('/journal');
  redirect('/admin/journal?saved=1');
}

export async function deleteJournalPost(formData: FormData) {
  await requireAdmin();
  const id = str(formData, 'id');
  if (id) await prisma.journalPost.delete({ where: { id } }).catch(() => undefined);
  refreshPublic('/journal');
  redirect('/admin/journal?deleted=1');
}

/* ───────── سفارش‌ها ───────── */

export async function updateOrderStatus(formData: FormData) {
  await requireAdmin();
  const id = str(formData, 'id');
  const statusRaw = str(formData, 'status');
  const status = (Object.values(OrderStatus) as string[]).includes(statusRaw) ? (statusRaw as OrderStatus) : null;
  if (id && status) await prisma.order.update({ where: { id }, data: { status } });
  redirect('/admin/orders?updated=1');
}

/* ───────── پیام‌ها ───────── */

export async function deleteContactMessage(formData: FormData) {
  await requireAdmin();
  const id = str(formData, 'id');
  if (id) await prisma.contactMessage.delete({ where: { id } }).catch(() => undefined);
  redirect('/admin/messages?deleted=1');
}

export async function deleteCommissionRequest(formData: FormData) {
  await requireAdmin();
  const id = str(formData, 'id');
  if (id) await prisma.commissionRequest.delete({ where: { id } }).catch(() => undefined);
  redirect('/admin/messages?deleted=1');
}
