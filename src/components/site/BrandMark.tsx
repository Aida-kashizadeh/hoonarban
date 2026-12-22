import React, { useId } from 'react';

// نشان روبان طلایی هنربان (بر اساس برندبوک BAN)
export function HoonarMark({ className = '' }: { className?: string }) {
  const gid = useId();
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gid} x1="10" y1="8" x2="38" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#D8C8A8" />
          <stop offset="0.5" stopColor="#B69A62" />
          <stop offset="1" stopColor="#8E7443" />
        </linearGradient>
      </defs>
      <g transform="rotate(45 24 24)">
        <rect
          x="12.5"
          y="12.5"
          width="23"
          height="23"
          rx="8"
          fill="none"
          stroke={`url(#${gid})`}
          strokeWidth="6.5"
          strokeLinecap="round"
          pathLength="120"
          strokeDasharray="92 28"
        />
      </g>
    </svg>
  );
}

export default function BrandMark({ size = 'md' }: { size?: 'sm' | 'md' }) {
  return (
    <span className="flex items-center gap-2">
      <HoonarMark className={size === 'sm' ? 'w-7 h-7' : 'w-9 h-9'} />
      <span className="flex flex-col leading-none gap-1">
        <span className={`${size === 'sm' ? 'text-[15px]' : 'text-[17px]'} font-black tracking-tight text-ink`}>هنربان</span>
        <span className="text-[8px] font-bold tracking-[0.26em] text-gold-600" dir="ltr">
          HOONARBAN
        </span>
      </span>
    </span>
  );
}
