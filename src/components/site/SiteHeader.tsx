'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import BrandMark from './BrandMark';
import { CART_EVENT, readCart } from '@/lib/cart';

const NAV = [
  { href: '/', label: 'خانه' },
  { href: '/artworks', label: 'آثار هنری' },
  { href: '/artists', label: 'هنرمندان' },
  { href: '/exhibitions', label: 'نمایشگاه‌ها' },
  { href: '/journal', label: 'مجله هنر' },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [count, setCount] = useState(0);
  const [open, setOpen] = useState(false);
  const [isArtist, setIsArtist] = useState(false);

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

  // اگر با حساب هنرمند وارد شده باشد، به‌جای ثبت‌نام، پنل هنرمند را نشان می‌دهیم
  useEffect(() => {
    let ignore = false;
    fetch('/api/auth/me', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!ignore && data?.artist) setIsArtist(true);
      })
      .catch(() => undefined);
    return () => {
      ignore = true;
    };
  }, []);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b border-gold-300/40 bg-[#f7f3ea]/95 backdrop-blur-md print:hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-[4.75rem] flex items-center gap-3 lg:gap-5">
        <Link href="/" aria-label="هنربان" className="shrink-0">
          <BrandMark />
        </Link>

        <nav className="hidden lg:flex items-center gap-0.5 mr-2" aria-label="ناوبری اصلی">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`relative px-3.5 py-2 text-[13px] font-bold transition ${
                isActive(n.href) ? 'text-burgundy-700' : 'text-stone-600 hover:text-burgundy-700'
              }`}
            >
              {n.label}
              {isActive(n.href) && <span className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-burgundy-700" />}
            </Link>
          ))}
        </nav>

        <form action="/artworks" className="hidden md:flex flex-1 max-w-xs mr-auto items-center gap-2 bg-[#efe9dd] rounded-full px-4 h-10">
          <Search className="w-4 h-4 text-stone-500 shrink-0" />
          <input
            name="q"
            placeholder="جستجوی اثر، هنرمند یا سبک..."
            aria-label="جستجوی آثار"
            className="flex-1 min-w-0 bg-transparent text-xs focus:outline-none placeholder:text-stone-500"
          />
        </form>

        <div className="flex items-center gap-1 mr-auto md:mr-0 shrink-0">
          <Link
            href="/artworks"
            className="p-2.5 rounded-full text-burgundy-700 hover:bg-white transition"
            aria-label="آثار هنری"
            title="آثار هنری"
          >
            <Heart className="w-[19px] h-[19px]" />
          </Link>
          <Link
            href="/cart"
            className="relative p-2.5 rounded-full text-burgundy-700 hover:bg-white transition"
            aria-label="سبد خرید"
          >
            <ShoppingBag className="w-[19px] h-[19px]" />
            {count > 0 && (
              <span className="absolute top-0.5 left-0.5 min-w-[1.1rem] h-[1.1rem] px-1 rounded-full bg-burgundy-700 text-white text-[10px] font-bold flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>
          <Link
            href={isArtist ? '/artist' : '/artist/login'}
            className="hidden sm:inline-flex items-center gap-1.5 bg-burgundy-700 text-white font-bold px-5 py-2.5 rounded-full text-xs hover:bg-burgundy-800 transition mr-1.5"
          >
            <User className="w-3.5 h-3.5" />
            {isArtist ? 'پنل هنرمند' : 'ثبت‌نام هنرمند'}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden p-2.5 rounded-full text-burgundy-700 hover:bg-white transition"
            aria-label="منو"
            aria-expanded={open}
          >
            {open ? <X className="w-[19px] h-[19px]" /> : <Menu className="w-[19px] h-[19px]" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-gold-300/40 bg-[#f7f3ea] px-4 py-3 space-y-3" aria-label="ناوبری موبایل">
          <form action="/artworks" className="flex items-center gap-2 bg-[#efe9dd] rounded-full px-4 h-10">
            <Search className="w-4 h-4 text-stone-500 shrink-0" />
            <input
              name="q"
              placeholder="جستجوی اثر، هنرمند یا سبک..."
              aria-label="جستجوی آثار"
              className="flex-1 min-w-0 bg-transparent text-xs focus:outline-none placeholder:text-stone-500"
            />
          </form>
          <Link
            href={isArtist ? '/artist' : '/artist/login'}
            onClick={() => setOpen(false)}
            className="flex items-center justify-center gap-1.5 bg-burgundy-700 text-white font-bold px-4 py-2.5 rounded-full text-xs"
          >
            <User className="w-3.5 h-3.5" />
            {isArtist ? 'پنل هنرمند' : 'ثبت‌نام هنرمند'}
          </Link>
          <div className="grid grid-cols-2 gap-1">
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
          </div>
        </nav>
      )}
    </header>
  );
}
