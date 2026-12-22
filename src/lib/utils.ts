import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const farsiDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toPersianDigits(num: number | string): string {
  if (num === undefined || num === null) return '';
  return num.toString().replace(/\d/g, (x) => farsiDigits[parseInt(x, 10)]);
}

export function formatToman(amount: number): string {
  if (!amount && amount !== 0) return '۰ تومان';
  return `${toPersianDigits(new Intl.NumberFormat('en-US').format(amount))} تومان`;
}

export function formatCount(num: number): string {
  return toPersianDigits(new Intl.NumberFormat('en-US').format(num));
}

// تاریخ شمسی خوانا با تقویم فارسی مرورگر/سرور
export function formatJalali(date: Date | string, withYear = true): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  if (Number.isNaN(d.getTime())) return '';
  try {
    return new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
      day: 'numeric',
      month: 'long',
      ...(withYear ? { year: 'numeric' } : {}),
      timeZone: 'Asia/Tehran',
    }).format(d);
  } catch {
    return d.toLocaleDateString('fa-IR');
  }
}

// پارامتر مسیر (مثل slug فارسی) ممکن است درصدی‌کد شده برسد
export function decodeParam(value: string | string[] | undefined | null): string {
  let result = Array.isArray(value) ? value[0] ?? '' : value ?? '';
  for (let i = 0; i < 3 && /%[0-9a-f]{2}/i.test(result); i++) {
    try {
      const decoded = decodeURIComponent(result);
      if (decoded === result) break;
      result = decoded;
    } catch {
      break;
    }
  }
  return result;
}

export function safeImageList(images: unknown): string[] {
  if (Array.isArray(images)) return images.filter((x): x is string => typeof x === 'string');
  if (typeof images === 'string') {
    try {
      const parsed = JSON.parse(images);
      if (Array.isArray(parsed)) return parsed.filter((x): x is string => typeof x === 'string');
    } catch {
      return [images];
    }
  }
  return [];
}
