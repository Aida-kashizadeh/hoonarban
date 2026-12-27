import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { applyPaymentEffect, cancelPayment } from '@/lib/payments';
import { paymentMockEnabled } from '@/lib/zarinpal';

// تکمیل پرداخت در درگاه آزمایشی (فقط وقتی PAYMENT_MOCK=true باشد)
export async function GET(request: Request, context: { params: Promise<{ paymentId: string }> }) {
  if (!paymentMockEnabled()) {
    return NextResponse.redirect(new URL('/artist?pay=failed', request.url));
  }
  const { paymentId } = await context.params;
  const result = new URL(request.url).searchParams.get('result');
  const payment = await prisma.payment.findUnique({ where: { id: paymentId } });

  if (!payment || payment.status !== 'PENDING') {
    return NextResponse.redirect(new URL('/artist?pay=failed', request.url));
  }

  const purpose = payment.purpose === 'FEATURED' ? 'FEATURED' : 'LISTING';
  if (result === 'ok') {
    await applyPaymentEffect(payment.id, 'MOCK');
    return NextResponse.redirect(new URL(`/artist?pay=success&purpose=${purpose}`, request.url));
  }

  await cancelPayment(payment.id);
  return NextResponse.redirect(new URL('/artist?pay=cancelled', request.url));
}
