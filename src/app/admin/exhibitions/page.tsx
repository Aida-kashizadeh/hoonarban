import React from 'react';
import Link from 'next/link';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { prisma } from '@/lib/prisma';
import { formatJalali } from '@/lib/utils';
import { deleteExhibition, saveExhibition } from '@/app/admin/actions';

export const dynamic = 'force-dynamic';

function toInputDate(d: Date | null | undefined) {
  if (!d) return '';
  return d.toISOString().slice(0, 10);
}

export default async function AdminExhibitionsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const editId = typeof sp.edit === 'string' ? sp.edit : '';
  const [exhibitions, editing] = await Promise.all([
    prisma.exhibition.findMany({ orderBy: { startsOn: 'desc' } }),
    editId ? prisma.exhibition.findUnique({ where: { id: editId } }) : Promise.resolve(null),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-ink">نمایشگاه‌ها</h1>
        <p className="text-xs text-stone-500 mt-1">{exhibitions.length.toLocaleString('fa-IR')} نمایشگاه در سامانه</p>
      </div>

      {sp.saved && <div className="bg-green-50 border border-green-200 text-success text-xs rounded-xl px-4 py-2.5">ذخیره شد.</div>}
      {sp.deleted && <div className="bg-amber-50 border border-amber-200 text-warning text-xs rounded-xl px-4 py-2.5">حذف شد.</div>}

      <section className="bg-white border border-gold-300/40 rounded-2xl p-5 space-y-4">
        <h2 className="text-sm font-black text-ink flex items-center gap-2">
          {editing ? <Pencil className="w-4 h-4 text-burgundy-700" /> : <Plus className="w-4 h-4 text-burgundy-700" />}
          {editing ? `ویرایش نمایشگاه: ${editing.title}` : 'افزودن نمایشگاه جدید'}
        </h2>
        <form action={saveExhibition} className="grid sm:grid-cols-2 gap-3 text-xs">
          {editing && <input type="hidden" name="id" value={editing.id} />}
          <label className="space-y-1">
            <span className="font-bold text-stone-600">عنوان *</span>
            <input name="title" required defaultValue={editing?.title ?? ''} className="input-soft" />
          </label>
          <label className="space-y-1">
            <span className="font-bold text-stone-600">محل برگزاری</span>
            <input name="venue" defaultValue={editing?.venue ?? ''} className="input-soft" />
          </label>
          <label className="space-y-1">
            <span className="font-bold text-stone-600">شهر</span>
            <input name="city" defaultValue={editing?.city ?? ''} className="input-soft" />
          </label>
          <label className="space-y-1">
            <span className="font-bold text-stone-600">تصویر (نشانی)</span>
            <input name="imageUrl" dir="ltr" defaultValue={editing?.imageUrl ?? ''} className="input-soft" placeholder="/exhibitions/01.svg" />
          </label>
          <label className="space-y-1">
            <span className="font-bold text-stone-600">تاریخ شروع</span>
            <input type="date" name="startsOn" dir="ltr" defaultValue={toInputDate(editing?.startsOn)} className="input-soft" />
          </label>
          <label className="space-y-1">
            <span className="font-bold text-stone-600">تاریخ پایان (اختیاری)</span>
            <input type="date" name="endsOn" dir="ltr" defaultValue={toInputDate(editing?.endsOn)} className="input-soft" />
          </label>
          <label className="space-y-1 sm:col-span-2">
            <span className="font-bold text-stone-600">توضیحات</span>
            <textarea name="description" rows={3} defaultValue={editing?.description ?? ''} className="input-soft" />
          </label>
          <div className="sm:col-span-2 flex gap-2">
            <button type="submit" className="btn-primary">{editing ? 'ذخیره تغییرات' : 'افزودن نمایشگاه'}</button>
            {editing && <Link href="/admin/exhibitions" className="btn-outline">انصراف</Link>}
          </div>
        </form>
      </section>

      <section className="bg-white border border-gold-300/40 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <tbody>
              {exhibitions.map((ex) => (
                <tr key={ex.id} className="border-t border-gold-200/50 first:border-0">
                  <td className="px-4 py-3 font-bold text-ink">{ex.title}</td>
                  <td className="px-4 py-3 text-stone-500">{ex.venue} • {ex.city}</td>
                  <td className="px-4 py-3 text-stone-500 whitespace-nowrap">از {formatJalali(ex.startsOn)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 justify-end">
                      <Link href={`/admin/exhibitions?edit=${ex.id}`} className="p-2 rounded-lg text-stone-500 hover:bg-ivory hover:text-burgundy-700" title="ویرایش">
                        <Pencil className="w-3.5 h-3.5" />
                      </Link>
                      <form action={deleteExhibition}>
                        <input type="hidden" name="id" value={ex.id} />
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
