import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import { prisma } from '@/lib/prisma';
import { decodeParam, formatJalali, formatToman } from '@/lib/utils';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'پیگیری سفارش' };

const STATUS_LABELS: Record<string, string> = {
  PENDING: 'در انتظار تماس و تایید',
  CONFIRMED: 'تایید شده',
  SHIPPED: 'ارسال شده',
  DELIVERED: 'تحویل شده',
  CANCELLED: 'لغو شده',
};

export default async function OrderPage({ params }: { params: Promise<{ code: string }> }) {
  const { code: rawCode } = await params;
  const code = decodeParam(rawCode);
  const order = await prisma.order.findUnique({ where: { code }, include: { items: true } });
  if (!order) notFound();

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-6">
        <div className="panel rounded-4xl p-8 text-center space-y-3">
          <CheckCircle2 className="w-10 h-10 text-success mx-auto" />
          <h1 className="text-2xl font-black text-ink">سفارش شما ثبت شد</h1>
          <p className="text-xs text-stone-500">
            کد پیگیری: <span className="font-black text-burgundy-700" dir="ltr">{order.code}</span>
          </p>
          <p className="text-xs text-stone-500 leading-relaxed">
            وضعیت سفارش: <span className="font-bold text-ink">{STATUS_LABELS[order.status] ?? order.status}</span>
            <br />
            کارشناسان هنربان برای هماهنگی پرداخت و ارسال با شما تماس می‌گیرند. لطفاً این کد را نگه دارید.
          </p>
        </div>

        <section className="panel rounded-3xl p-6 space-y-4">
          <h2 className="text-sm font-black text-ink">اقلام سفارش</h2>
          <div className="gold-rule" />
          <ul className="space-y-3">
            {order.items.map((it) => (
              <li key={it.id} className="flex items-center justify-between gap-3 text-xs">
                <span className="text-stone-600">{it.title}</span>
                <span className="font-bold text-ink whitespace-nowrap">{formatToman(it.price)}</span>
              </li>
            ))}
          </ul>
          <div className="gold-rule" />
          <div className="flex items-center justify-between text-sm font-black">
            <span>مبلغ کل</span>
            <span className="text-burgundy-700">{formatToman(order.total)}</span>
          </div>
        </section>

        <section className="panel rounded-3xl p-6 grid sm:grid-cols-2 gap-4 text-xs">
          <div>
            <div className="text-stone-500">گیرنده</div>
            <div className="font-bold text-ink mt-0.5">{order.customerName}</div>
          </div>
          <div>
            <div className="text-stone-500">موبایل</div>
            <div className="font-bold text-ink mt-0.5" dir="ltr">{order.phone}</div>
          </div>
          <div className="sm:col-span-2">
            <div className="text-stone-500">نشانی</div>
            <div className="font-bold text-ink mt-0.5 leading-relaxed">{order.city} — {order.address}</div>
          </div>
          <div>
            <div className="text-stone-500">تاریخ ثبت</div>
            <div className="font-bold text-ink mt-0.5">{formatJalali(order.createdAt)}</div>
          </div>
        </section>

        <div className="text-center">
          <Link href="/artworks" className="btn-outline">بازگشت به آثار هنری</Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
