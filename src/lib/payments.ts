import { prisma } from '@/lib/prisma';
import { getSettings } from '@/lib/settings';
import { paymentMockEnabled, requestPayment, verifyPayment, zarinpalConfigured, ZarinpalError } from '@/lib/zarinpal';
import { getAppUrl } from '@/lib/phone';

export type PaymentPurpose = 'LISTING' | 'FEATURED';

export const PURPOSE_LABELS: Record<PaymentPurpose, string> = {
  LISTING: 'هزینه انتشار آگهی',
  FEATURED: 'نمایش ویژه در صفحات اول',
};

export class PaymentError extends Error {}

// شروع پرداخت هزینه هنرمند برای یک اثر (انتشار آگهی یا نمایش ویژه)
export async function startArtworkPayment(params: {
  artworkId: string;
  purpose: PaymentPurpose;
  artistId: string;
  request: Request;
}) {
  const { artworkId, purpose, artistId, request } = params;
  const artwork = await prisma.artwork.findUnique({ where: { id: artworkId } });
  if (!artwork || artwork.artistId !== artistId) {
    throw new PaymentError('اثر یافت نشد.');
  }

  const settings = await getSettings();
  const amount = purpose === 'LISTING' ? settings.listingFee : settings.featuredFee;

  if (purpose === 'LISTING' && artwork.listingPaidAt) {
    throw new PaymentError('هزینه انتشار این اثر قبلاً پرداخت شده است.');
  }
  if (purpose === 'FEATURED' && artwork.featuredPaidAt) {
    throw new PaymentError('هزینه نمایش ویژه این اثر قبلاً پرداخت شده است.');
  }

  // هزینه صفر: بدون درگاه، مستقیم اعمال می‌شود
  if (amount <= 0) {
    const payment = await prisma.payment.create({
      data: { artworkId, purpose, amount: 0, status: 'PAID', gatewayRef: 'FREE', paidAt: new Date() },
    });
    await applyPaymentEffect(payment.id);
    return { payUrl: `/artist?pay=success&purpose=${purpose}` };
  }

  const mock = paymentMockEnabled();
  if (!mock && !zarinpalConfigured()) {
    throw new PaymentError('درگاه پرداخت هنوز فعال نشده است. لطفاً بعداً تلاش کنید.');
  }

  const payment = await prisma.payment.create({
    data: { artworkId, purpose, amount, status: 'PENDING' },
  });

  if (mock) {
    return { payUrl: `/payment-mock/${payment.id}` };
  }

  try {
    const { authority, payUrl } = await requestPayment({
      amount,
      callbackUrl: `${getAppUrl(request)}/api/pay/callback?paymentId=${payment.id}`,
      description: `${PURPOSE_LABELS[purpose]} — ${artwork.title}`,
      orderId: payment.id,
    });
    await prisma.payment.update({ where: { id: payment.id }, data: { gatewayAuthority: authority } });
    return { payUrl };
  } catch (error) {
    await prisma.payment.update({ where: { id: payment.id }, data: { status: 'CANCELLED' } });
    if (error instanceof ZarinpalError) throw new PaymentError(error.message);
    throw error;
  }
}

// تایید پرداخت برگشتی از درگاه و اعمال آن
export async function completeGatewayPayment(paymentId: string, authority: string | null) {
  const payment = await prisma.payment.findUnique({ where: { id: paymentId } });
  if (!payment || payment.status !== 'PENDING') return { ok: false as const, payment: null };
  if (!payment.gatewayAuthority || (authority && payment.gatewayAuthority !== authority)) {
    return { ok: false as const, payment };
  }
  try {
    const result = await verifyPayment({ amount: payment.amount, authority: payment.gatewayAuthority });
    await applyPaymentEffect(payment.id, result.refId);
    return { ok: true as const, payment };
  } catch (error) {
    console.error('Payment verify failed:', error);
    await prisma.payment.update({ where: { id: payment.id }, data: { status: 'CANCELLED' } });
    return { ok: false as const, payment };
  }
}

export async function cancelPayment(paymentId: string) {
  await prisma.payment.updateMany({ where: { id: paymentId, status: 'PENDING' }, data: { status: 'CANCELLED' } });
}

// علامت‌گذاری پرداخت به‌عنوان موفق و اثرگذاری آن روی اثر هنری
export async function applyPaymentEffect(paymentId: string, ref: string | null = null) {
  await prisma.$transaction(async (tx) => {
    const payment = await tx.payment.findUnique({ where: { id: paymentId } });
    if (!payment || payment.status === 'PAID') return;

    await tx.payment.update({
      where: { id: payment.id },
      data: { status: 'PAID', paidAt: new Date(), gatewayRef: ref },
    });

    if (payment.purpose === 'LISTING') {
      const artwork = await tx.artwork.findUnique({ where: { id: payment.artworkId } });
      await tx.artwork.update({
        where: { id: payment.artworkId },
        data: {
          listingPaidAt: new Date(),
          // آگهی پرداخت‌شده برای تایید به مدیر می‌رود
          ...(artwork?.status === 'DRAFT' ? { status: 'PENDING' } : {}),
        },
      });
    } else if (payment.purpose === 'FEATURED') {
      await tx.artwork.update({
        where: { id: payment.artworkId },
        data: { featuredPaidAt: new Date(), featured: true },
      });
    }
  });
}
