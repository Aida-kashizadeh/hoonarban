'use client';

import React, { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

const KEY = 'hoonarban_saved_artworks';
export const SAVED_ARTWORK_EVENT = 'hoonarban-saved-updated';

function readSaved(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function writeSaved(slugs: string[]) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(slugs));
    window.dispatchEvent(new Event(SAVED_ARTWORK_EVENT));
  } catch {
    // دسترسی به حافظه مرورگر ممکن است مسدود باشد
  }
}

// دکمه قلب برای ذخیره اثر در همین مرورگر (بدون حساب کاربری)
// variant="glass": قلب خطی سفید روی تصویر (مطابق طرح صفحه اصلی)
export default function SaveArtworkButton({
  slug,
  className = '',
  variant = 'solid',
}: {
  slug: string;
  className?: string;
  variant?: 'solid' | 'glass';
}) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const sync = () => setSaved(readSaved().includes(slug));
    sync();
    window.addEventListener(SAVED_ARTWORK_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(SAVED_ARTWORK_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, [slug]);

  const toggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const current = readSaved();
    writeSaved(saved ? current.filter((s) => s !== slug) : [...new Set([...current, slug])]);
  };

  const style =
    variant === 'glass'
      ? saved
        ? 'bg-burgundy-700/85 text-white border border-white/70'
        : 'bg-transparent text-white border border-white/75 hover:bg-white/20'
      : saved
        ? 'bg-burgundy-700 text-white'
        : 'bg-white/90 text-burgundy-700 hover:bg-white';

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={saved ? 'حذف از ذخیره‌شده‌ها' : 'ذخیره اثر'}
      aria-pressed={saved}
      className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur transition cursor-pointer ${style} ${className}`}
    >
      <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
    </button>
  );
}
