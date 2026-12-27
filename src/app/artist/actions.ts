'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { randomBytes } from 'node:crypto';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';
import { CATEGORIES } from '@/lib/categories';
import { normalizeDigits } from '@/lib/phone';

function str(form: FormData, key: string): string {
  const v = form.get(key);
  return typeof v === 'string' ? v.trim() : '';
}

function int(form: FormData, key: string): number | null {
  const raw = normalizeDigits(str(form, key)).replace(/[^\d]/g, '');
  if (!raw) return null;
  return Number(raw);
}

// نشانی یکتا از متن فارسی/لاتین؛ اگر تکراری باشد پسوند تصادفی می‌گیرد
async function uniqueSlug(model: 'artist' | 'artwork', text: string) {
  const base =
    text
      .trim()
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s-]/gu, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '') || `item-${randomBytes(3).toString('hex')}`;

  for (let attempt = 0; attempt < 5; attempt++) {
    const slug = attempt === 0 ? base : `${base}-${randomBytes(2).toString('hex')}`;
    const exists =
      model === 'artist'
        ? await prisma.artistProfile.findUnique({ where: { slug }, select: { id: true } })
        : await prisma.artwork.findUnique({ where: { slug }, select: { id: true } });
    if (!exists) return slug;
  }
  return `${base}-${randomBytes(4).toString('hex')}`;
}

function parseImageList(raw: string): string[] {
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed.filter((x): x is string => typeof x === 'string').slice(0, 6);
  } catch {
    // مقدار نامعتبر = بدون تصویر
  }
  return [];
}

// عضویت شماره واردشده به‌عنوان هنرمند (ساخت پروفایل هنرمند)
export async function joinAsArtist(formData: FormData) {
  const user = await getCurrentUser();
  if (!user) redirect('/artist/login');
  if (user.artist) redirect('/artist');

  const displayName = str(formData, 'displayName');
  const city = str(formData, 'city') || null;
  const bio = str(formData, 'bio') || null;

  if (displayName.length < 2 || displayName.length > 80) {
    redirect('/artist/join?error=' + encodeURIComponent('نام هنرمند را کامل وارد کنید.'));
  }

  const slug = await uniqueSlug('artist', displayName);

  await prisma.$transaction([
    prisma.artistProfile.create({
      data: { userId: user.id, slug, displayName, city, bio },
    }),
    prisma.user.update({
      where: { id: user.id },
      data: { role: 'ARTIST', ...(user.name.startsWith('کاربر ') ? { name: displayName } : {}) },
    }),
  ]);

  revalidatePath('/artists');
  redirect('/artist?joined=1');
}

// ویرایش پروفایل هنرمند
export async function updateArtistProfile(formData: FormData) {
  const user = await getCurrentUser();
  if (!user?.artist) redirect('/artist/login');

  const displayName = str(formData, 'displayName');
  const city = str(formData, 'city') || null;
  const bio = str(formData, 'bio') || null;
  if (displayName.length < 2 || displayName.length > 80) {
    redirect('/artist/profile?error=' + encodeURIComponent('نام هنرمند را کامل وارد کنید.'));
  }

  await prisma.artistProfile.update({
    where: { id: user.artist.id },
    data: { displayName, city, bio },
  });

  revalidatePath('/artists');
  redirect('/artist/profile?saved=1');
}

function artworkData(formData: FormData) {
  const title = str(formData, 'title');
  const categoryRaw = str(formData, 'category');
  const category = CATEGORIES.some((c) => c.id === categoryRaw) ? categoryRaw : 'PAINTING';
  const medium = str(formData, 'medium');
  const dimensions = str(formData, 'dimensions') || null;
  const year = int(formData, 'year');
  const price = int(formData, 'price') ?? -1;
  const description = str(formData, 'description') || null;
  const images = parseImageList(str(formData, 'images'));

  if (title.length < 2 || title.length > 150) return { error: 'عنوان اثر را کامل وارد کنید.' };
  if (!medium) return { error: 'تکنیک ساخت اثر را وارد کنید.' };
  if (price <= 0) return { error: 'قیمت اثر را به تومان و بزرگ‌تر از صفر وارد کنید.' };
  if (images.length === 0) return { error: 'حداقل یک عکس از اثر بارگذاری کنید.' };
  if (year && (year < 1200 || year > 1500)) return { error: 'سال خلق اثر را درست وارد کنید (مثلاً ۱۴۰۴).' };

  return {
    data: {
      title,
      category,
      medium,
      dimensions,
      year: year || null,
      price,
      description,
      images,
    },
  };
}

// ثبت اثر جدید توسط هنرمند؛ اثر به‌صورت پیش‌نویس ثبت می‌شود تا بعد از پرداخت هزینه و تایید مدیر منتشر شود
export async function createArtistArtwork(formData: FormData) {
  const user = await getCurrentUser();
  if (!user) redirect('/artist/login');
  if (!user.artist) redirect('/artist/join');

  const parsed = artworkData(formData);
  if ('error' in parsed) {
    redirect('/artist/artworks/new?error=' + encodeURIComponent(parsed.error!));
  }

  const slug = await uniqueSlug('artwork', parsed.data.title);
  const artwork = await prisma.artwork.create({
    data: { ...parsed.data, slug, artistId: user.artist.id, status: 'DRAFT' },
    select: { id: true },
  });

  redirect(`/artist?created=1&artwork=${artwork.id}`);
}

// ویرایش اثر خود هنرمند (اثر منتشرشده با ویرایش باز هم منتشرشده می‌ماند)
export async function updateArtistArtwork(formData: FormData) {
  const user = await getCurrentUser();
  if (!user?.artist) redirect('/artist/login');

  const id = str(formData, 'id');
  const existing = await prisma.artwork.findUnique({ where: { id } });
  if (!existing || existing.artistId !== user.artist.id) {
    redirect('/artist?error=' + encodeURIComponent('این اثر در پنل شما وجود ندارد.'));
  }

  const parsed = artworkData(formData);
  if ('error' in parsed) {
    redirect(`/artist/artworks/${id}/edit?error=` + encodeURIComponent(parsed.error!));
  }

  await prisma.artwork.update({ where: { id }, data: parsed.data });
  revalidatePath(`/artworks/${existing.slug}`);
  redirect('/artist?saved=1');
}

// حذف اثر خود هنرمند؛ اگر سفارش ثبت‌شده دارد، به‌جای حذف بایگانی می‌شود
export async function deleteArtistArtwork(formData: FormData) {
  const user = await getCurrentUser();
  if (!user?.artist) redirect('/artist/login');

  const id = str(formData, 'id');
  const existing = await prisma.artwork.findUnique({ where: { id } });
  if (!existing || existing.artistId !== user.artist.id) redirect('/artist');

  const orderItems = await prisma.orderItem.count({ where: { artworkId: id } });
  if (orderItems === 0) {
    await prisma.artwork.delete({ where: { id } });
  } else {
    await prisma.artwork.update({ where: { id }, data: { status: 'ARCHIVED' } });
  }
  revalidatePath('/artworks');
  redirect('/artist?deleted=1');
}
