import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CreditCard, ShieldAlert } from 'lucide-react';
import { prisma } from '@/lib/prisma';
import { paymentMockEnabled } from '@/lib/zarinpal';
import { PURPOSE_LABELS, type PaymentPurpose } from '@/lib/payments';
import { formatToman } from '@/lib/utils';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'درگاه پرداخت آزمایشی' };

// صفحه درگاه آزمایشی؛ فقط وقتی PAYMENT_MOCK=true فعال است
export default async function PaymentMockPage({ params }: { params: Promise<{ paymentId: string }> }) {
  if (!paymentMockEnabled()) notFound();
  const { paymentId } = await params;
  const payment = await prisma.payment.findUnique({ where: { id: paymentId }, include: { artwork: true } });
  if (!payment || payment.status !== 'PENDING') notFound();

  const label = PURPOSE_LABELS[payment.purpose as PaymentPurpose] ?? 'پرداخت';

  return (
    <div className="min-h-screen bg-ivory flex items-center justify-center px-4 py-12" dir="rtl">
      <div className="w-full max-w-md bg-white border border-gold-300/50 rounded-3xl p-7 space-y-6 shadow-[0_22px_48px_-28px_rgba(101,31,50,0.35)]">
        <div className="flex items-center gap-3">
          <span className="w-11 h-11 rounded-2xl bg-burgundy-50 text-burgundy-700 flex items-center justify-center">
            <CreditCard className="w-5 h-5" />
          </span>
          <div>
            <h1 className="text-lg font-black text-ink">درگاه پرداخت آزمایشی</h1>
            <p className="text-[11px] text-stone-500">پول واقعی جابه‌جا نمی‌شود</p>
          </div>
        </div>

        <div className="bg-ivory rounded-2xl p-4 space-y-2 text-xs">
          <div className="flex justify-between gap-3">
            <span className="text-stone-500">بابت</span>
            <span className="font-bold text-ink">{label}</span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="text-stone-500">اثر</span>
            <span className="font-bold text-ink truncate">{payment.artwork.title}</span>
          </div>
          <div className="flex justify-between gap-3 pt-2 border-t border-gold-200/60">
            <span className="text-stone-500">مبلغ</span>
            <span className="font-black text-burgundy-700">{formatToman(payment.amount)}</span>
          </div>
        </div>

        <div className="flex items-start gap-2 text-[11px] text-warning">
          <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
          <span>تا وقتی مرچنت‌کد زرین‌پال روی سرور تنظیم نشده، این درگاه فقط برای آزمایش است.</span>
        </div>

        <div className="flex gap-2">
          <Link href={`/api/pay/mock/${payment.id}?result=ok`} className="btn-primary flex-1">
            پرداخت موفق (آزمایشی)
          </Link>
          <Link href={`/api/pay/mock/${payment.id}?result=cancel`} className="btn-outline">
            انصراف
          </Link>
        </div>
      </div>
    </div>
  );
}
