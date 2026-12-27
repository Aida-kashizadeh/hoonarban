import React from 'react';
import Link from 'next/link';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { prisma } from '@/lib/prisma';
import { deleteArtist, deleteGallery, saveArtist, saveGallery } from '@/app/admin/actions';

export const dynamic = 'force-dynamic';

export default async function AdminArtistsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const editId = typeof sp.edit === 'string' ? sp.edit : '';
  const [artists, galleries, editing, editGalleryId] = await Promise.all([
    prisma.artistProfile.findMany({ include: { _count: { select: { artworks: true } } }, orderBy: { displayName: 'asc' } }),
    prisma.gallery.findMany({ include: { _count: { select: { artworks: true } } }, orderBy: { name: 'asc' } }),
    editId ? prisma.artistProfile.findUnique({ where: { id: editId } }) : Promise.resolve(null),
    sp.editGallery && typeof sp.editGallery === 'string' ? prisma.gallery.findUnique({ where: { id: sp.editGallery } }) : Promise.resolve(null),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-ink">هنرمندان و گالری‌ها</h1>
        <p className="text-xs text-stone-500 mt-1">افزودن، ویرایش و حذف هنرمندان و گالری‌های همکار</p>
      </div>

      {sp.saved && <div className="bg-green-50 border border-green-200 text-success text-xs rounded-xl px-4 py-2.5">ذخیره شد.</div>}
      {sp.deleted && <div className="bg-amber-50 border border-amber-200 text-warning text-xs rounded-xl px-4 py-2.5">انجام شد.</div>}

      <section className="bg-white border border-gold-300/40 rounded-2xl p-5 space-y-4">
        <h2 className="text-sm font-black text-ink flex items-center gap-2">
          {editing ? <Pencil className="w-4 h-4 text-burgundy-700" /> : <Plus className="w-4 h-4 text-burgundy-700" />}
          {editing ? `ویرایش هنرمند: ${editing.displayName}` : 'افزودن هنرمند جدید'}
        </h2>
        <form action={saveArtist} className="grid sm:grid-cols-2 gap-3 text-xs">
          {editing && <input type="hidden" name="id" value={editing.id} />}
          <label className="space-y-1">
            <span className="font-bold text-stone-600">نام هنرمند *</span>
            <input name="displayName" required defaultValue={editing?.displayName ?? ''} className="input-soft" />
          </label>
          <label className="space-y-1">
            <span className="font-bold text-stone-600">شهر</span>
            <input name="city" defaultValue={editing?.city ?? ''} className="input-soft" />
          </label>
          {!editing && (
            <label className="space-y-1">
              <span className="font-bold text-stone-600">موبایل (اختیاری)</span>
              <input name="phone" dir="ltr" placeholder="09xxxxxxxxx" className="input-soft" />
            </label>
          )}
          <label className="space-y-1">
            <span className="font-bold text-stone-600">نشانی یکتا (slug)</span>
            <input name="slug" dir="ltr" defaultValue={editing?.slug ?? ''} className="input-soft" placeholder="خودکار از نام" />
          </label>
          <label className="space-y-1 sm:col-span-2">
            <span className="font-bold text-stone-600">معرفی</span>
            <textarea name="bio" rows={3} defaultValue={editing?.bio ?? ''} className="input-soft" />
          </label>
          <label className="flex items-center gap-2 sm:col-span-2">
            <input type="checkbox" name="verified" defaultChecked={editing?.verified ?? false} className="w-4 h-4 accent-burgundy-700" />
            <span className="font-bold text-stone-600">تاییدشده</span>
          </label>
          <div className="sm:col-span-2 flex gap-2">
            <button type="submit" className="btn-primary">{editing ? 'ذخیره تغییرات' : 'افزودن هنرمند'}</button>
            {editing && <Link href="/admin/artists" className="btn-outline">انصراف</Link>}
          </div>
        </form>
      </section>

      <section className="bg-white border border-gold-300/40 rounded-2xl overflow-hidden">
        <h2 className="text-sm font-black text-ink px-4 py-3 border-b border-gold-200/50">فهرست هنرمندان</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <tbody>
              {artists.map((a) => (
                <tr key={a.id} className="border-t border-gold-200/50 first:border-0">
                  <td className="px-4 py-3 font-bold text-ink">{a.displayName}</td>
                  <td className="px-4 py-3 text-stone-500">{a.city || '—'}</td>
                  <td className="px-4 py-3 text-stone-500">{a._count.artworks.toLocaleString('fa-IR')} اثر</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 justify-end">
                      <Link href={`/admin/artists?edit=${a.id}`} className="p-2 rounded-lg text-stone-500 hover:bg-ivory hover:text-burgundy-700" title="ویرایش">
                        <Pencil className="w-3.5 h-3.5" />
                      </Link>
                      <form action={deleteArtist}>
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

      <section className="bg-white border border-gold-300/40 rounded-2xl p-5 space-y-4">
        <h2 className="text-sm font-black text-ink flex items-center gap-2">
          {editGalleryId ? <Pencil className="w-4 h-4 text-burgundy-700" /> : <Plus className="w-4 h-4 text-burgundy-700" />}
          {editGalleryId ? `ویرایش گالری: ${editGalleryId.name}` : 'افزودن گالری جدید'}
        </h2>
        <form action={saveGallery} className="grid sm:grid-cols-2 gap-3 text-xs">
          {editGalleryId && <input type="hidden" name="id" value={editGalleryId.id} />}
          <label className="space-y-1">
            <span className="font-bold text-stone-600">نام گالری *</span>
            <input name="name" required defaultValue={editGalleryId?.name ?? ''} className="input-soft" />
          </label>
          <label className="space-y-1">
            <span className="font-bold text-stone-600">شهر</span>
            <input name="city" defaultValue={editGalleryId?.city ?? ''} className="input-soft" />
          </label>
          <label className="space-y-1 sm:col-span-2">
            <span className="font-bold text-stone-600">معرفی</span>
            <textarea name="bio" rows={2} defaultValue={editGalleryId?.bio ?? ''} className="input-soft" />
          </label>
          <div className="sm:col-span-2 flex gap-2">
            <button type="submit" className="btn-primary">{editGalleryId ? 'ذخیره تغییرات' : 'افزودن گالری'}</button>
            {editGalleryId && <Link href="/admin/artists" className="btn-outline">انصراف</Link>}
          </div>
        </form>

        <div className="border-t border-gold-200/50 pt-4 space-y-2">
          {galleries.map((g) => (
            <div key={g.id} className="flex items-center justify-between gap-2 text-xs">
              <span className="font-bold text-ink">{g.name} <span className="text-stone-400 font-normal">({g.city || '—'} • {g._count.artworks.toLocaleString('fa-IR')} اثر)</span></span>
              <div className="flex items-center gap-1">
                <Link href={`/admin/artists?editGallery=${g.id}`} className="p-2 rounded-lg text-stone-500 hover:bg-ivory hover:text-burgundy-700" title="ویرایش">
                  <Pencil className="w-3.5 h-3.5" />
                </Link>
                <form action={deleteGallery}>
                  <input type="hidden" name="id" value={g.id} />
                  <button type="submit" className="p-2 rounded-lg text-stone-400 hover:bg-red-50 hover:text-error" title="حذف">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
