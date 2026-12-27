import { NextResponse } from 'next/server';
import { createHash, timingSafeEqual } from 'node:crypto';
import { setAdminSession } from '@/lib/session';

function safeEqual(a: string, b: string) {
  const hash = (value: string) => createHash('sha256').update(value).digest();
  return timingSafeEqual(hash(a), hash(b));
}

const PERSIAN_DIGITS: Record<string, string> = {
  '۰': '0', '۱': '1', '۲': '2', '۳': '3', '۴': '4', '۵': '5', '۶': '6', '۷': '7', '۸': '8', '۹': '9',
  '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4', '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9',
};

function normalize(value: string) {
  return value.replace(/[۰-۹٠-٩]/g, (d) => PERSIAN_DIGITS[d] ?? d).trim();
}

export async function POST(req: Request) {
  try {
    const { username, password } = await req.json();

    if (!username || !password) {
      return NextResponse.json({ error: 'نام کاربری و رمز عبور الزامی است' }, { status: 400 });
    }

    const adminUser = process.env.ADMIN_USERNAME;
    const adminPass = process.env.ADMIN_PASSWORD;

    if (!adminUser || !adminPass) {
      console.error('ADMIN_USERNAME / ADMIN_PASSWORD are not set in .env');
      return NextResponse.json({ error: 'ورود مدیر پیکربندی نشده است' }, { status: 503 });
    }

    const isMatch = safeEqual(normalize(String(username)), adminUser) && safeEqual(normalize(String(password)), adminPass);
    if (!isMatch) {
      return NextResponse.json({ error: 'دسترسی غیرمجاز؛ اطلاعات صحیح نمی‌باشد' }, { status: 401 });
    }

    await setAdminSession();
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Admin login error:', err);
    return NextResponse.json({ error: 'خطای سرور' }, { status: 500 });
  }
}
