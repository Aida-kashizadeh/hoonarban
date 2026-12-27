import React from 'react';
import { prisma } from '@/lib/prisma';
import { formatJalali, formatToman } from '@/lib/utils';
import { updateOrderStatus } from '@/app/admin/actions';

export const dynamic = 'force-dynamic';

const STATUSES: Array<{ value: string; label: string }> = [
  { value: 'PENDING', label: 'در انتظار تماس و تایید' },
  { value: 'CONFIRMED', label: 'تایید شده' },
  { value: 'SHIPPED', label: 'ارسال شده' },
  { value: 'DELIVERED', label: 'تحویل شده' },
  { value: 'CANCELLED', label: 'لغو شده' },
];

export default async function AdminOrdersPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const orders = await prisma.order.findMany({ include: { items: true }, orderBy: { createdAt: 'desc' }, take: 200 });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-ink">سفارش‌ها</h1>
        <p className="text-xs text-stone-500 mt-1">{orders.length.toLocaleString('fa-IR')} سفارش ثبت شده</p>
      </div>

      {sp.updated && <div className="bg-green-50 border border-green-200 text-success text-xs rounded-xl px-4 py-2.5">وضعیت سفارش به‌روز شد.</div>}

      {orders.length === 0 ? (
        <div className="bg-white border border-gold-300/40 rounded-2xl p-10 text-center text-xs text-stone-500">هنوز سفارشی ثبت نشده است.</div>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => (
            <article key={o.id} className="bg-white border border-gold-300/40 rounded-2xl p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-black text-burgundy-700" dir="ltr">{o.code}</span>
                  <span className="text-stone-400">•</span>
                  <span className="text-stone-500">{formatJalali(o.createdAt)}</span>
                </div>
                <span className="text-sm font-black text-ink">{formatToman(o.total)}</span>
              </div>

              <div className="grid sm:grid-cols-2 gap-2 text-xs text-stone-600">
                <div><span className="text-stone-400">گیرنده:</span> {o.customerName}</div>
                <div><span className="text-stone-400">موبایل:</span> <span dir="ltr">{o.phone}</span></div>
                <div className="sm:col-span-2"><span className="text-stone-400">نشانی:</span> {o.city} — {o.address}</div>
                {o.note && <div className="sm:col-span-2"><span className="text-stone-400">توضیحات:</span> {o.note}</div>}
              </div>

              <ul className="text-xs text-stone-600 space-y-1 border-t border-gold-200/50 pt-3">
                {o.items.map((it) => (
                  <li key={it.id} className="flex items-center justify-between gap-2">
                    <span>{it.title}</span>
                    <span className="font-bold text-ink whitespace-nowrap">{formatToman(it.price)}</span>
                  </li>
                ))}
              </ul>

              <form action={updateOrderStatus} className="flex flex-wrap items-center gap-2 border-t border-gold-200/50 pt-3">
                <input type="hidden" name="id" value={o.id} />
                <select name="status" defaultValue={o.status} className="input-soft !w-auto text-xs">
                  {STATUSES.map((s) => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
                <button type="submit" className="btn-primary !py-2 !px-4 text-xs">به‌روزرسانی وضعیت</button>
                <a href={`tel:${o.phone}`} className="btn-outline !py-2 !px-4 text-xs" dir="ltr">{o.phone}</a>
              </form>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
