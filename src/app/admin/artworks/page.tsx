import React from 'react';
import Link from 'next/link';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { prisma } from '@/lib/prisma';
import { CATEGORIES } from '@/lib/categories';
import { formatToman, safeImageList } from '@/lib/utils';
import { approveArtwork, deleteArtwork, rejectArtwork, saveArtwork } from '@/app/admin/actions';

export const dynamic = 'force-dynamic';

const STATUS_LABELS: Record<string, string> = {
  PUBLISHED: 'منتشرشده',
  PENDING: 'در انتظار تایید',
  DRAFT: 'پیش‌نویس',
  SOLD: 'فروخته‌شده',
  ARCHIVED: 'بایگانی',
};

export default async function AdminArtworksPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const editId = typeof sp.edit === 'string' ? sp.edit : '';
  const [artworks, artists, galleries, editing] = await Promise.all([
    prisma.artwork.findMany({ include: { artist: true }, orderBy: { createdAt: 'desc' } }),
    prisma.artistProfile.findMany({ orderBy: { displayName: 'asc' } }),
    prisma.gallery.findMany({ orderBy: { name: 'asc' } }),
    editId ? prisma.artwork.findUnique({ where: { id: editId } }) : Promise.resolve(null),
  ]);

  const editImages = editing ? safeImageList(editing.images).join('\n') : '';
  const pending = artworks.filter((a) => a.status === 'PENDING');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-ink">آثار هنری</h1>
          <p className="text-xs text-stone-500 mt-1">{artworks.length.toLocaleString('fa-IR')} اثر در سامانه</p>
        </div>
      </div>

      {sp.saved && <div className="bg-green-50 border border-green-200 text-success text-xs rounded-xl px-4 py-2.5">ذخیره شد.</div>}
      {sp.deleted && <div className="bg-amber-50 border border-amber-200 text-warning text-xs rounded-xl px-4 py-2.5">انجام شد.</div>}
      {sp.approved && <div className="bg-green-50 border border-green-200 text-success text-xs rounded-xl px-4 py-2.5">اثر تایید و در سایت منتشر شد.</div>}
      {sp.rejected && <div className="bg-amber-50 border border-amber-200 text-warning text-xs rounded-xl px-4 py-2.5">اثر بایگانی شد.</div>}

      {pending.length > 0 && (
        <section className="bg-sky-50/60 border border-sky-200 rounded-2xl p-5 space-y-3">
          <h2 className="text-sm font-black text-info">در انتظار تایید ({pending.length.toLocaleString('fa-IR')})</h2>
          <p className="text-[11px] text-stone-500">این آثار را هنرمندان ثبت کرده‌اند و هزینه انتشارشان را پرداخت کرده‌اند. با تایید، در سایت منتشر می‌شوند.</p>
          <div className="space-y-2">
            {pending.map((a) => (
              <div key={a.id} className="bg-white border border-gold-200/60 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="min-w-0">
                  <div className="font-bold text-ink">{a.title}</div>
                  <div className="text-[11px] text-stone-500">{a.artist.displayName} — {formatToman(a.price)}</div>
                </div>
                <div className="flex items-center gap-2">
                  <Link href={`/admin/artworks?edit=${a.id}`} className="btn-outline !py-2 !px-4 !text-[11px]">بررسی و ویرایش</Link>
                  <form action={rejectArtwork}>
                    <input type="hidden" name="id" value={a.id} />
                    <button type="submit" className="border border-stone-300 text-stone-500 font-bold px-4 py-2 rounded-full text-[11px] hover:bg-stone-100 cursor-pointer">رد و بایگانی</button>
                  </form>
                  <form action={approveArtwork}>
                    <input type="hidden" name="id" value={a.id} />
                    <button type="submit" className="btn-primary !py-2 !px-4 !text-[11px]">تایید و انتشار</button>
                  </form>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="bg-white border border-gold-300/40 rounded-2xl p-5 space-y-4">
        <h2 className="text-sm font-black text-ink flex items-center gap-2">
          {editing ? <Pencil className="w-4 h-4 text-burgundy-700" /> : <Plus className="w-4 h-4 text-burgundy-700" />}
          {editing ? `ویرایش اثر: ${editing.title}` : 'افزودن اثر جدید'}
        </h2>
        <form action={saveArtwork} className="grid sm:grid-cols-2 gap-3 text-xs">
          {editing && <input type="hidden" name="id" value={editing.id} />}
          <label className="space-y-1">
            <span className="font-bold text-stone-600">عنوان *</span>
            <input name="title" required defaultValue={editing?.title ?? ''} className="input-soft" />
          </label>
          <label className="space-y-1">
            <span className="font-bold text-stone-600">نشانی یکتا (slug)</span>
            <input name="slug" defaultValue={editing?.slug ?? ''} dir="ltr" className="input-soft" placeholder="خودکار از عنوان" />
          </label>
          <label className="space-y-1">
            <span className="font-bold text-stone-600">هنرمند *</span>
            <select name="artistId" required defaultValue={editing?.artistId ?? ''} className="input-soft">
              <option value="">انتخاب کنید</option>
              {artists.map((a) => (
                <option key={a.id} value={a.id}>{a.displayName}</option>
              ))}
            </select>
          </label>
          <label className="space-y-1">
            <span className="font-bold text-stone-600">دسته‌بندی</span>
            <select name="category" defaultValue={editing?.category ?? 'PAINTING'} className="input-soft">
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>{c.label}</option>
              ))}
            </select>
          </label>
          <label className="space-y-1">
            <span className="font-bold text-stone-600">قیمت (تومان) *</span>
            <input name="price" required inputMode="numeric" dir="ltr" defaultValue={editing?.price ?? ''} className="input-soft" />
          </label>
          <label className="space-y-1">
            <span className="font-bold text-stone-600">تکنیک</span>
            <input name="medium" defaultValue={editing?.medium ?? ''} className="input-soft" placeholder="مثلاً رنگ روغن روی بوم" />
          </label>
          <label className="space-y-1">
            <span className="font-bold text-stone-600">ابعاد</span>
            <input name="dimensions" defaultValue={editing?.dimensions ?? ''} className="input-soft" />
          </label>
          <label className="space-y-1">
            <span className="font-bold text-stone-600">سال خلق</span>
            <input name="year" inputMode="numeric" dir="ltr" defaultValue={editing?.year ?? ''} className="input-soft" />
          </label>
          <label className="space-y-1">
            <span className="font-bold text-stone-600">وضعیت</span>
            <select name="status" defaultValue={editing?.status ?? 'PUBLISHED'} className="input-soft">
              {Object.entries(STATUS_LABELS).map(([v, l]) => (
                <option key={v} value={v}>{l}</option>
              ))}
            </select>
          </label>
          <label className="space-y-1">
            <span className="font-bold text-stone-600">گالری (اختیاری)</span>
            <select name="galleryId" defaultValue={editing?.galleryId ?? ''} className="input-soft">
              <option value="">بدون گالری</option>
              {galleries.map((g) => (
                <option key={g.id} value={g.id}>{g.name}</option>
              ))}
            </select>
          </label>
          <label className="space-y-1 sm:col-span-2">
            <span className="font-bold text-stone-600">تصاویر (هر خط یک نشانی)</span>
            <textarea name="images" rows={2} dir="ltr" defaultValue={editImages} className="input-soft" placeholder="/artworks/01.svg" />
          </label>
          <label className="space-y-1 sm:col-span-2">
            <span className="font-bold text-stone-600">توضیحات</span>
            <textarea name="description" rows={3} defaultValue={editing?.description ?? ''} className="input-soft" />
          </label>
          <label className="flex items-center gap-2 sm:col-span-2">
            <input type="checkbox" name="featured" defaultChecked={editing?.featured ?? false} className="w-4 h-4 accent-burgundy-700" />
            <span className="font-bold text-stone-600">اثر منتخب (نمایش در بخش منتخب صفحه اصلی)</span>
          </label>
          <div className="sm:col-span-2 flex gap-2">
            <button type="submit" className="btn-primary">{editing ? 'ذخیره تغییرات' : 'افزودن اثر'}</button>
            {editing && (
              <Link href="/admin/artworks" className="btn-outline">انصراف</Link>
            )}
          </div>
        </form>
      </section>

      <section className="bg-white border border-gold-300/40 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="bg-ivory text-stone-600">
              <tr>
                <th className="text-right px-4 py-3 font-bold">عنوان</th>
                <th className="text-right px-4 py-3 font-bold">هنرمند</th>
                <th className="text-right px-4 py-3 font-bold">قیمت</th>
                <th className="text-right px-4 py-3 font-bold">وضعیت</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {artworks.map((a) => (
                <tr key={a.id} className="border-t border-gold-200/50">
                  <td className="px-4 py-3">
                    <span className="font-bold text-ink">{a.title}</span>
                    {a.featured && <span className="mr-2 text-[10px] font-bold text-gold-700">منتخب</span>}
                  </td>
                  <td className="px-4 py-3 text-stone-500">{a.artist.displayName}</td>
                  <td className="px-4 py-3 font-bold text-burgundy-700 whitespace-nowrap">{formatToman(a.price)}</td>
                  <td className="px-4 py-3">
                    <span className="chip">{STATUS_LABELS[a.status] ?? a.status}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 justify-end">
                      <Link href={`/admin/artworks?edit=${a.id}`} className="p-2 rounded-lg text-stone-500 hover:bg-ivory hover:text-burgundy-700" title="ویرایش">
                        <Pencil className="w-3.5 h-3.5" />
                      </Link>
                      <form action={deleteArtwork}>
                        <input type="hidden" name="id" value={a.id} />
                        <button type="submit" className="p-2 rounded-lg text-stone-400 hover:bg-red-50 hover:text-error" title="حذف">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
