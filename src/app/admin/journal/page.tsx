import React from 'react';
import Link from 'next/link';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { prisma } from '@/lib/prisma';
import { formatJalali } from '@/lib/utils';
import { deleteJournalPost, saveJournalPost } from '@/app/admin/actions';

export const dynamic = 'force-dynamic';

export default async function AdminJournalPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const editId = typeof sp.edit === 'string' ? sp.edit : '';
  const [posts, editing] = await Promise.all([
    prisma.journalPost.findMany({ orderBy: { publishedAt: 'desc' } }),
    editId ? prisma.journalPost.findUnique({ where: { id: editId } }) : Promise.resolve(null),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-ink">ژورنال</h1>
        <p className="text-xs text-stone-500 mt-1">{posts.length.toLocaleString('fa-IR')} مطلب</p>
      </div>

      {sp.saved && <div className="bg-green-50 border border-green-200 text-success text-xs rounded-xl px-4 py-2.5">ذخیره شد.</div>}
      {sp.deleted && <div className="bg-amber-50 border border-amber-200 text-warning text-xs rounded-xl px-4 py-2.5">حذف شد.</div>}

      <section className="bg-white border border-gold-300/40 rounded-2xl p-5 space-y-4">
        <h2 className="text-sm font-black text-ink flex items-center gap-2">
          {editing ? <Pencil className="w-4 h-4 text-burgundy-700" /> : <Plus className="w-4 h-4 text-burgundy-700" />}
          {editing ? `ویرایش مطلب: ${editing.title}` : 'مطلب جدید'}
        </h2>
        <form action={saveJournalPost} className="grid gap-3 text-xs">
          {editing && <input type="hidden" name="id" value={editing.id} />}
          <label className="space-y-1">
            <span className="font-bold text-stone-600">عنوان *</span>
            <input name="title" required defaultValue={editing?.title ?? ''} className="input-soft" />
          </label>
          <label className="space-y-1">
            <span className="font-bold text-stone-600">خلاصه</span>
            <input name="excerpt" defaultValue={editing?.excerpt ?? ''} className="input-soft" />
          </label>
          <label className="space-y-1">
            <span className="font-bold text-stone-600">تصویر کاور (نشانی)</span>
            <input name="coverUrl" dir="ltr" defaultValue={editing?.coverUrl ?? ''} className="input-soft" placeholder="/artworks/01.svg" />
          </label>
          <label className="space-y-1">
            <span className="font-bold text-stone-600">متن مطلب *</span>
            <textarea name="body" required rows={10} defaultValue={editing?.body ?? ''} className="input-soft leading-relaxed" />
          </label>
          <div className="flex gap-2">
            <button type="submit" className="btn-primary">{editing ? 'ذخیره تغییرات' : 'انتشار مطلب'}</button>
            {editing && <Link href="/admin/journal" className="btn-outline">انصراف</Link>}
          </div>
        </form>
      </section>

      <section className="bg-white border border-gold-300/40 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <tbody>
              {posts.map((p) => (
                <tr key={p.id} className="border-t border-gold-200/50 first:border-0">
                  <td className="px-4 py-3 font-bold text-ink">{p.title}</td>
                  <td className="px-4 py-3 text-stone-500 whitespace-nowrap">{formatJalali(p.publishedAt)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 justify-end">
                      <Link href={`/admin/journal?edit=${p.id}`} className="p-2 rounded-lg text-stone-500 hover:bg-ivory hover:text-burgundy-700" title="ویرایش">
                        <Pencil className="w-3.5 h-3.5" />
                      </Link>
                      <form action={deleteJournalPost}>
                        <input type="hidden" name="id" value={p.id} />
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
