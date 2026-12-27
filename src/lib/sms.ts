// ارسال پیامک کد ورود از پنل صبانوین (همان پنل پیامک رویدادبان)
// متغیرهای محیطی: SABA_NOVIN_API_KEY و SABA_NOVIN_GATEWAY (خط کد ورود)
const SABA_NOVIN_API_KEY = process.env.SabaNovin_API_KEY;
// خط ارسال کد ورود (مثلاً «otp»)
const OTP_GATEWAY = process.env.SABA_NOVIN_GATEWAY || '90002009';

async function callSabaNovin(gateway: string, to: string, text: string) {
  const params = new URLSearchParams({ gateway, to, text });
  const endpoint = `https://api.sabanovin.com/v1/${SABA_NOVIN_API_KEY}/sms/send.json?${params.toString()}`;
  const response = await fetch(endpoint, { cache: 'no-store' });

  const data = await response.json().catch(() => null);
  const statusCode = data?.status?.code;
  if (!response.ok || (statusCode && statusCode !== 200)) {
    const message = data?.status?.message || `HTTP ${response.status}`;
    throw new Error(`خطای پنل پیامک صبانوین: ${message}`);
  }
  return data;
}

// برای کد ورود: خطا پرتاب می‌شود تا کاربر بداند پیامک نرسیده.
// خط آخر (‎@دامنه #کد) استاندارد WebOTP است تا کروم اندروید کد را خودکار پر کند؛
// iOS هم با عبارت «code» کد را بالای کیبورد پیشنهاد می‌دهد.
export async function sendOtpSms(phone: string, code: string, domain?: string | null) {
  const lines = [`کد ورود هنربان: ${code}`, `Code: ${code}`, 'لغو ۱۱'];
  if (domain) lines.push('', `@${domain} #${code}`);
  const text = lines.join('\n');

  if (!SABA_NOVIN_API_KEY) {
    console.warn(`[Mock OTP]: ${phone} -> ${text}`);
    return;
  }
  try {
    await callSabaNovin(OTP_GATEWAY, phone, text);
  } catch (error) {
    // اگر خط OTP متن جدید را نپذیرفت، همان متن ساده قبلی ارسال می‌شود
    console.error('OTP SMS (autofill format) failed, retrying plain text:', error);
    await callSabaNovin(OTP_GATEWAY, phone, `کد ورود هنربان: ${code}\nلغو ۱۱`);
  }
}
