import React from 'react';

// نشان روبان طلایی هنربان (بر اساس برندبوک BAN)
export function HoonarMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="hb-gold" x1="8" y1="6" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#D8C8A8" />
          <stop offset="0.55" stopColor="#B69A62" />
          <stop offset="1" stopColor="#8E7443" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill="#651F32" />
      <rect x="12" y="12" width="24" height="24" rx="7" transform="rotate(45 24 24)" fill="url(#hb-gold)" />
      <path
        d="M18.5 17.5c4.6-2.6 10.4-1.3 11.4 3.2.9 4-3.6 6.7-8.6 7.7-4.1.8-6.4 2.6-5.6 5.2 1 3.2 6.5 4.1 11.8 1.4"
        fill="none"
        stroke="#F5F1E8"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function BrandMark({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const box = size === 'sm' ? 'w-8 h-8' : 'w-10 h-10';
  return (
    <span className="flex items-center gap-2.5">
      <HoonarMark className={box} />
      <span className="flex flex-col leading-none gap-1">
        <span className={`${size === 'sm' ? 'text-sm' : 'text-base'} font-black tracking-tight text-ink`}>هنربان</span>
        <span className="text-[8px] font-bold tracking-[0.28em] text-gold-600" dir="ltr">
          HOONARBAN
        </span>
      </span>
    </span>
  );
}
