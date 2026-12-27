'use client';

import React from 'react';
import Link from 'next/link';
import { CATEGORIES } from '@/lib/categories';

// نوار شناور دسته‌بندی‌ها که روی لبه پایینی بنر اصلی می‌نشیند
export default function CategoryStrip() {
  return (
    <div className="relative z-10 -mt-16 px-4 sm:px-6">
      <nav
        aria-label="دسته‌بندی آثار"
        className="max-w-6xl mx-auto bg-[#fbf8f2] rounded-2xl border border-gold-200/80 shadow-[0_24px_50px_-30px_rgba(101,31,50,0.4)] px-2 py-3 overflow-x-auto scrollbar-none"
        style={{ scrollbarWidth: 'none' }}
      >
        <div className="flex items-stretch justify-center sm:justify-between min-w-max w-full">
          {CATEGORIES.map((c, i) => {
            const Icon = c.icon;
            return (
              <Link
                key={c.id}
                href={`/artworks?category=${c.id}`}
                className={`group shrink-0 flex flex-col items-center justify-center gap-2 px-4 sm:px-6 py-2 rounded-xl min-w-[96px] transition hover:bg-gold-50 ${
                  i > 0 ? 'relative before:content-[""] before:absolute before:right-0 before:top-2 before:bottom-2 before:w-px before:bg-gold-300/40' : ''
                }`}
              >
                <Icon
                  className="w-6 h-6 sm:w-7 sm:h-7 text-gold-700 transition group-hover:text-burgundy-700 group-hover:scale-105"
                  strokeWidth={1.3}
                />
                <span className="text-[11px] sm:text-xs font-bold text-ink group-hover:text-burgundy-700 whitespace-nowrap">
                  {c.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
