'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import BrandMark from './BrandMark';
import { CART_EVENT, readCart } from '@/lib/cart';

const NAV = [
  { href: '/', label: 'خانه' },
  { href: '/artworks', label: 'آثار هنری' },
  { href: '/artists', label: 'هنرمندان' },
  { href: '/exhibitions', label: 'نمایشگاه‌ها' },
  { href: '/journal', label: 'ژورنال' },
  { href: '/about', label: 'درباره ما' },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [count, setCount] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => setCount(readCart().length);
    update();
    window.addEventListener(CART_EVENT, update);
    window.addEventListener('storage', update);
    return () => {
      window.removeEventListener(CART_EVENT, update);
      window.removeEventListener('storage', update);
    };
  }, []);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b border-gold-300/40 bg-ivory/90 backdrop-blur-md">
      <div className="h-1 bg-brand-gradient" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[4.5rem] flex items-center justify-between gap-4">
        <Link href="/" aria-label="هنربان">
          <BrandMark />
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`px-3.5 py-2 text-xs font-bold rounded-full transition ${
                isActive(n.href) ? 'text-burgundy-700 bg-white' : 'text-stone-600 hover:text-burgundy-700'
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <Link href="/artworks" className="p-2.5 rounded-full text-burgundy-700 hover:bg-white" aria-label="جستجوی آثار">
            <Search className="w-[18px] h-[18px]" />
          </Link>
          <Link href="/cart" className="relative p-2.5 rounded-full text-burgundy-700 hover:bg-white" aria-label="سبد خرید">
            <ShoppingBag className="w-[18px] h-[18px]" />
            {count > 0 && (
              <span className="absolute -top-0.5 -left-0.5 min-w-[1.1rem] h-[1.1rem] px-1 rounded-full bg-burgundy-700 text-white text-[10px] font-bold flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden p-2.5 rounded-full text-burgundy-700 hover:bg-white"
            aria-label="منو"
            aria-expanded={open}
          >
            {open ? <X className="w-[18px] h-[18px]" /> : <Menu className="w-[18px] h-[18px]" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-gold-300/40 bg-ivory px-4 py-3 grid grid-cols-2 gap-1">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className={`px-3 py-2.5 rounded-xl text-xs font-bold ${
                isActive(n.href) ? 'text-burgundy-700 bg-white' : 'text-stone-600'
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
