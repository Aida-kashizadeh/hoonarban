import { randomInt } from 'node:crypto';

const CODE_TTL_MS = 2 * 60 * 1000;
const RESEND_COOLDOWN_MS = 60 * 1000;
const MAX_ATTEMPTS = 5;

type OtpEntry = { code: string; expires: number; sentAt: number; attempts: number };

// نکته: این حافظه با ری‌استارت سرور پاک می‌شود و بین چند نمونه سرور مشترک نیست
const otpStore = new Map<string, OtpEntry>();

// هر پیامک کد ورود هزینه دارد؛ سقف‌ها جلوی سوءاستفاده و هزینه ناخواسته را می‌گیرند
const DAY_MS = 24 * 60 * 60 * 1000;
const HOUR_MS = 60 * 60 * 1000;
const MAX_PER_PHONE_PER_DAY = 5;
// سقف کل سایت در هر ساعت (برای حمله با شماره‌های زیاد)؛ با OTP_HOURLY_LIMIT قابل تغییر است
const MAX_PER_HOUR = Number(process.env.OTP_HOURLY_LIMIT) || 200;

const dailyCount = new Map<string, { count: number; since: number }>();
let hourly = { count: 0, since: Date.now() };

// پیام خطا اگر ارسال مجاز نیست، وگرنه null
export function otpBlockReason(phone: string): string | null {
  const now = Date.now();
  const entry = otpStore.get(phone);
  if (entry && now - entry.sentAt < RESEND_COOLDOWN_MS) return 'لطفاً یک دقیقه بعد دوباره تلاش کنید';

  const day = dailyCount.get(phone);
  if (day && now - day.since < DAY_MS && day.count >= MAX_PER_PHONE_PER_DAY) {
    return 'تعداد درخواست کد برای این شماره امروز بیش از حد مجاز است. فردا دوباره تلاش کنید.';
  }
  if (now - hourly.since < HOUR_MS && hourly.count >= MAX_PER_HOUR) {
    return 'تعداد درخواست‌های ورود در حال حاضر زیاد است. چند دقیقه دیگر دوباره تلاش کنید.';
  }
  return null;
}

// ثبت یک ارسال در شمارنده‌ها (فقط پس از ارسال موفق)
export function recordOtpSent(phone: string) {
  const now = Date.now();
  const day = dailyCount.get(phone);
  dailyCount.set(phone, day && now - day.since < DAY_MS ? { count: day.count + 1, since: day.since } : { count: 1, since: now });
  hourly = now - hourly.since < HOUR_MS ? { count: hourly.count + 1, since: hourly.since } : { count: 1, since: now };

  // پاک‌سازی شمارنده‌های قدیمی تا حافظه بی‌نهایت بزرگ نشود
  if (dailyCount.size > 50_000) {
    for (const [key, value] of dailyCount) if (now - value.since >= DAY_MS) dailyCount.delete(key);
  }
}

export function createOtp(phone: string) {
  const code = randomInt(10000, 100000).toString();
  const now = Date.now();
  otpStore.set(phone, { code, expires: now + CODE_TTL_MS, sentAt: now, attempts: 0 });
  return code;
}

export function discardOtp(phone: string) {
  otpStore.delete(phone);
}

export function verifyOtp(phone: string, code: string) {
  const entry = otpStore.get(phone);
  if (!entry || Date.now() > entry.expires) return false;

  if (entry.code !== code) {
    entry.attempts += 1;
    if (entry.attempts >= MAX_ATTEMPTS) otpStore.delete(phone);
    return false;
  }

  otpStore.delete(phone);
  return true;
}
