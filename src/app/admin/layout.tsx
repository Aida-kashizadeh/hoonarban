'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Brush,
  ExternalLink,
  Handshake,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Newspaper,
  Palette,
  Settings,
  ShoppingBag,
  Users,
  Loader2,
} from 'lucide-react';
import { HoonarMark } from '@/components/site/BrandMark';

const NAV = [
  { href: '/admin', label: 'نمای کلی', icon: LayoutDashboard },
  { href: '/admin/artworks', label: 'آثار هنری', icon: Palette },
  { href: '/admin/artists', label: 'هنرمندان', icon: Brush },
  { href: '/admin/orders', label: 'سفارش‌ها', icon: ShoppingBag },
  { href: '/admin/exhibitions', label: 'نمایشگاه‌ها', icon: Handshake },
  { href: '/admin/journal', label: 'ژورنال', icon: Newspaper },
  { href: '/admin/messages', label: 'پیام‌ها', icon: MessageSquare },
  { href: '/admin/users', label: 'کاربران', icon: Users },
  { href: '/admin/settings', label: 'تنظیمات و هزینه‌ها', icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    let ignore = false;
    fetch('/api/admin/me', { cache: 'no-store' })
      .then((res) => {
        if (ignore) return;
        if (!res.ok) {
          router.replace('/admin-login');
        } else {
          setChecked(true);
        }
      })
      .catch(() => {
        if (!ignore) router.replace('/admin-login');
      });
    return () => {
      ignore = true;
    };
  }, [router]);

  const isActive = (href: string) => (href === '/admin' ? pathname === href : pathname.startsWith(href));

  const logout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.replace('/admin-login');
  };

  if (!checked) {
    return (
      <div className="min-h-screen bg-brand-jade flex items-center justify-center text-white">
        <Loader2 className="w-6 h-6 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory" dir="rtl">
      <header className="bg-brand-jade text-white">
        <div className="h-[3px] bg-[linear-gradient(90deg,transparent,#B69A62_50%,transparent)]" />
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <Link href="/admin" className="flex items-center gap-2.5">
            <HoonarMark className="w-8 h-8" />
            <div className="leading-none">
              <div className="text-sm font-black">پنل مدیریت هنربان</div>
              <div className="text-[9px] text-brand-champagne tracking-[0.25em] mt-1">HOONARBAN ADMIN</div>
            </div>
          </Link>
          <div className="flex items-center gap-2">
            <Link href="/" target="_blank" className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-white/85 hover:text-white px-3 py-2 rounded-full hover:bg-white/10">
              <ExternalLink className="w-3.5 h-3.5" />
              مشاهده سایت
            </Link>
            <button type="button" onClick={logout} className="inline-flex items-center gap-1.5 text-xs font-bold bg-white/10 hover:bg-white/20 px-3.5 py-2 rounded-full">
              <LogOut className="w-3.5 h-3.5" />
              خروج
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6 grid gap-6 lg:grid-cols-[13rem_1fr] items-start">
        <nav className="bg-white border border-gold-300/40 rounded-2xl p-2 space-y-1 lg:sticky lg:top-6" aria-label="منوی مدیریت">
          {NAV.map((n) => {
            const Icon = n.icon;
            return (
              <Link
                key={n.href}
                href={n.href}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold transition ${
                  isActive(n.href) ? 'bg-burgundy-700 text-white' : 'text-stone-600 hover:bg-ivory hover:text-burgundy-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                {n.label}
              </Link>
            );
          })}
        </nav>
        <main className="min-w-0">{children}</main>
      </div>
    </div>
  );
}
