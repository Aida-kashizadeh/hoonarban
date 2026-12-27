import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { PaymentError, startArtworkPayment, type PaymentPurpose } from '@/lib/payments';

// شروع پرداخت هزینه هنرمند برای یک اثر: /api/pay/artwork/[id]?purpose=LISTING|FEATURED
export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.redirect(new URL('/artist/login', request.url));
  }
  if (!user.artist) {
    return NextResponse.redirect(new URL('/artist/join', request.url));
  }

  const purposeParam = new URL(request.url).searchParams.get('purpose');
  const purpose: PaymentPurpose = purposeParam === 'FEATURED' ? 'FEATURED' : 'LISTING';

  try {
    const { payUrl } = await startArtworkPayment({
      artworkId: id,
      purpose,
      artistId: user.artist.id,
      request,
    });
    return NextResponse.redirect(new URL(payUrl, request.url));
  } catch (error) {
    const message = error instanceof PaymentError ? error.message : 'خطا در شروع پرداخت. دوباره تلاش کنید.';
    if (!(error instanceof PaymentError)) console.error('Start payment error:', error);
    return NextResponse.redirect(new URL(`/artist?payError=${encodeURIComponent(message)}`, request.url));
  }
}
