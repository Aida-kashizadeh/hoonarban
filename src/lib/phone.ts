// ابزارهای شماره موبایل و آدرس سایت (فقط سمت سرور یا هر دو)
export function normalizeDigits(value: string) {
  return value
    .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
}

// برمی‌گرداند شماره موبایل نرمال‌شده به شکل 09xxxxxxxxx یا null
export function normalizePhone(value: unknown) {
  if (typeof value !== 'string') return null;
  const phone = normalizeDigits(value.trim());
  return /^09\d{9}$/.test(phone) ? phone : null;
}

export function getAppUrl(request: Request) {
  if (process.env.APP_URL) return process.env.APP_URL.replace(/\/+$/, '');
  // پشت پروکسی (nginx و ...) آدرس واقعی سایت در هدرهای forwarded است
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host');
  if (host) {
    const proto = request.headers.get('x-forwarded-proto') || new URL(request.url).protocol.replace(':', '');
    return `${proto}://${host}`;
  }
  return new URL(request.url).origin;
}

// نام دامنه سایت (بدون پورت) برای خط WebOTP پیامک کد ورود؛ برای localhost و IP برگردانده نمی‌شود
export function getAppHost(request: Request) {
  try {
    const host = new URL(getAppUrl(request)).hostname;
    if (!host || host === 'localhost' || /^[\d.]+$/.test(host)) return null;
    return host;
  } catch {
    return null;
  }
}
