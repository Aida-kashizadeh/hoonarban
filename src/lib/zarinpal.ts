// اتصال به درگاه زرین‌پال (API نسخه ۴) — همان الگوی رویدادبان
// تنظیمات از متغیرهای محیطی سرور خوانده می‌شود:
//   ZARINPAL_MERCHANT_ID  مرچنت‌کد ۳۶ حرفی (در حالت sandbox هر مقدار ۳۶ حرفی پذیرفته می‌شود)
//   ZARINPAL_SANDBOX=true  اتصال به محیط تست زرین‌پال (پول واقعی جابه‌جا نمی‌شود)
//   PAYMENT_MOCK=true      درگاه آزمایشی داخلی (فقط برای تست روی سرور بدون مرچنت‌کد)
// مبلغ‌ها در این فایل به ریال به زرین‌پال فرستاده می‌شوند؛ ورودی و خروجی توابع تومان است.

const SANDBOX = process.env.ZARINPAL_SANDBOX === 'true';
const BASE = SANDBOX ? 'https://sandbox.zarinpal.com' : 'https://payment.zarinpal.com';

export function zarinpalConfigured() {
  return Boolean(process.env.ZARINPAL_MERCHANT_ID);
}

export function paymentMockEnabled() {
  return process.env.PAYMENT_MOCK === 'true';
}

export class ZarinpalError extends Error {}

const toRial = (toman: number) => Math.round(toman) * 10;

interface ZarinpalResponse<T> {
  data: T | [] | null;
  errors: { code?: number; message?: string } | [] | null;
}

async function call<T>(path: string, body: Record<string, unknown>): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${BASE}/pg/v4/payment/${path}.json`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ merchant_id: process.env.ZARINPAL_MERCHANT_ID, ...body }),
      cache: 'no-store',
    });
  } catch {
    throw new ZarinpalError('ارتباط با درگاه زرین‌پال برقرار نشد. لطفاً دوباره تلاش کنید.');
  }
  const json = (await response.json().catch(() => null)) as ZarinpalResponse<T> | null;
  const data = json?.data && !Array.isArray(json.data) ? json.data : null;
  if (!data) {
    const err = json?.errors && !Array.isArray(json.errors) ? json.errors : null;
    throw new ZarinpalError(`خطای درگاه زرین‌پال${err?.code ? ` (${err.code})` : ''}: ${err?.message || `HTTP ${response.status}`}`);
  }
  return data;
}

// ساخت درخواست پرداخت؛ آدرس صفحه پرداخت زرین‌پال و authority برمی‌گردد
export async function requestPayment(params: {
  amount: number;
  callbackUrl: string;
  description: string;
  mobile?: string;
  orderId: string;
}) {
  const data = await call<{ code: number; authority: string }>('request', {
    amount: toRial(params.amount),
    callback_url: params.callbackUrl,
    description: params.description.slice(0, 250),
    metadata: { ...(params.mobile ? { mobile: params.mobile } : {}), order_id: params.orderId },
  });
  if (data.code !== 100 || !data.authority) throw new ZarinpalError(`درخواست پرداخت پذیرفته نشد (کد ${data.code}).`);
  return { authority: data.authority, payUrl: `${BASE}/pg/StartPay/${data.authority}` };
}

// تایید پرداخت از سمت سرور. کد ۱۰۰ = موفق، ۱۰۱ = قبلاً تایید شده (هر دو موفق‌اند)
export async function verifyPayment(params: { amount: number; authority: string }) {
  const data = await call<{ code: number; ref_id?: number; card_pan?: string }>('verify', {
    amount: toRial(params.amount),
    authority: params.authority,
  });
  if (data.code !== 100 && data.code !== 101) throw new ZarinpalError(`پرداخت تایید نشد (کد ${data.code}).`);
  return { refId: data.ref_id ? String(data.ref_id) : null, cardPan: data.card_pan ?? null, alreadyVerified: data.code === 101 };
}
