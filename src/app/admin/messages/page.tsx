import React from 'react';
import { Trash2 } from 'lucide-react';
import { prisma } from '@/lib/prisma';
import { formatJalali } from '@/lib/utils';
import { deleteCommissionRequest, deleteContactMessage } from '@/app/admin/actions';

export const dynamic = 'force-dynamic';

export default async function AdminMessagesPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const [messages, commissions] = await Promise.all([
    prisma.contactMessage.findMany({ orderBy: { createdAt: 'desc' }, take: 200 }),
    prisma.commissionRequest.findMany({ orderBy: { createdAt: 'desc' }, take: 200 }),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-ink">پیام‌ها</h1>
        <p className="text-xs text-stone-500 mt-1">پیام‌های فرم تماس و درخواست‌های سفارش اختصاصی</p>
      </div>

      {sp.deleted && <div className="bg-amber-50 border border-amber-200 text-warning text-xs rounded-xl px-4 py-2.5">حذف شد.</div>}

      <section className="space-y-3">
        <h2 className="text-sm font-black text-ink">پیام‌های تماس ({messages.length.toLocaleString('fa-IR')})</h2>
        {messages.length === 0 ? (
          <div className="bg-white border border-gold-300/40 rounded-2xl p-8 text-center text-xs text-stone-500">پیامی ثبت نشده است.</div>
        ) : (
          messages.map((m) => (
            <article key={m.id} className="bg-white border border-gold-300/40 rounded-2xl p-4 space-y-2 text-xs">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="font-bold text-ink">{m.name}</span>
                  <span className="text-stone-400 mr-2" dir="ltr">{m.contact}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-stone-400 whitespace-nowrap">{formatJalali(m.createdAt)}</span>
                  <form action={deleteContactMessage}>
                    <input type="hidden" name="id" value={m.id} />
                    <button type="submit" className="p-2 rounded-lg text-stone-400 hover:bg-red-50 hover:text-error" title="حذف">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </form>
                </div>
              </div>
              <p className="text-stone-600 leading-relaxed whitespace-pre-line">{m.message}</p>
            </article>
          ))
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-black text-ink">درخواست‌های سفارش اختصاصی ({commissions.length.toLocaleString('fa-IR')})</h2>
        {commissions.length === 0 ? (
          <div className="bg-white border border-gold-300/40 rounded-2xl p-8 text-center text-xs text-stone-500">درخواستی ثبت نشده است.</div>
        ) : (
          commissions.map((c) => (
            <article key={c.id} className="bg-white border border-gold-300/40 rounded-2xl p-4 space-y-2 text-xs">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="font-bold text-ink">{c.name}</span>
                  <span className="text-stone-400 mr-2" dir="ltr">{c.phone}</span>
                  {c.budget && <span className="text-burgundy-700 font-bold mr-2">بودجه: {c.budget.toLocaleString('fa-IR')} تومان</span>}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-stone-400 whitespace-nowrap">{formatJalali(c.createdAt)}</span>
                  <form action={deleteCommissionRequest}>
                    <input type="hidden" name="id" value={c.id} />
                    <button type="submit" className="p-2 rounded-lg text-stone-400 hover:bg-red-50 hover:text-error" title="حذف">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </form>
                </div>
              </div>
              <p className="text-stone-600 leading-relaxed whitespace-pre-line">{c.description}</p>
            </article>
          ))
        )}
      </section>
    </div>
  );
}
