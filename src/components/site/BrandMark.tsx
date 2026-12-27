import React, { useId } from 'react';

// نشان روبان طلایی هنربان — برگ‌مانند و تاب‌خورده (مطابق لوگوی طرح)
export function HoonarMark({ className = '' }: { className?: string }) {
  const gid = useId();
  return (
    <svg viewBox="0 0 48 56" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gid} x1="10" y1="4" x2="38" y2="52" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E9D9BA" />
          <stop offset="0.45" stopColor="#B69A62" />
          <stop offset="1" stopColor="#8E7443" />
        </linearGradient>
        <linearGradient id={`${gid}-light`} x1="8" y1="8" x2="30" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F3E7D0" />
          <stop offset="1" stopColor="#C9AE7A" />
        </linearGradient>
      </defs>
      {/* نیمه بالایی روبان (روشن‌تر) */}
      <path d="M35 2 C21 8 11 18 7 30 C6 34 7 37 10 40 C14 33 20 27 26 22 C31 17 33 9 35 2 Z" fill={`url(#${gid}-light)`} />
      {/* نیمه پایینی روبان (طلایی تیره) */}
      <path d="M35 2 C38 10 42 18 42 27 C42 42 31 52 15 54 C24 49 32 42 34 34 C36 26 36 13 35 2 Z" fill={`url(#${gid})`} />
      {/* رشته باریک میانی */}
      <path d="M34 6 C35 16 35 28 32 38" fill="none" stroke="#6f5a34" strokeOpacity="0.35" strokeWidth="1.2" />
    </svg>
  );
}

export default function BrandMark({ size = 'md' }: { size?: 'sm' | 'md' }) {
  return (
    <span className="flex items-center gap-2">
      <HoonarMark className={size === 'sm' ? 'w-7 h-8' : 'w-9 h-10'} />
      <span className="flex flex-col leading-none gap-1">
        <span className={`${size === 'sm' ? 'text-[17px]' : 'text-[20px]'} font-black tracking-tight text-burgundy-800`}>
          هنربان
        </span>
        <span className="text-[8px] font-bold tracking-[0.34em] text-gold-700" dir="ltr">
          HOONARBAN
        </span>
      </span>
    </span>
  );
}
