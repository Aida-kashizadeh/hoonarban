import { NextResponse } from 'next/server';
import { completeGatewayPayment, cancelPayment } from '@/lib/payments';

// بازگشت کاربر از درگاه زرین‌پال
export async function GET(request: Request) {
  const url = new URL(request.url);
  const paymentId = url.searchParams.get('paymentId') ?? '';
  const authority = url.searchParams.get('Authority');
  const status = url.searchParams.get('Status');

  if (!paymentId) {
    return NextResponse.redirect(new URL('/artist?pay=cancelled', request.url));
  }

  if (status !== 'OK') {
    await cancelPayment(paymentId);
    return NextResponse.redirect(new URL('/artist?pay=cancelled', request.url));
  }

  const result = await completeGatewayPayment(paymentId, authority);
  const purpose = result.payment?.purpose === 'FEATURED' ? 'FEATURED' : 'LISTING';
  return NextResponse.redirect(
    new URL(result.ok ? `/artist?pay=success&purpose=${purpose}` : '/artist?pay=failed', request.url)
  );
}
