import React from 'react';
import Link from 'next/link';
import { Brush, MessageSquare, Newspaper, Palette, ShoppingBag, TrendingUp } from 'lucide-react';
import { prisma } from '@/lib/prisma';
import { formatJalali, formatToman } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const [artworks, pendingArtworks, artists, orders, pendingOrders, messages, posts, recentOrders, recentMessages] = await Promise.all([
    prisma.artwork.count({ where: { status: 'PUBLISHED' } }),
    prisma.artwork.count({ where: { status: 'PENDING' } }),
    prisma.artistProfile.count(),
    prisma.order.count(),
    prisma.order.count({ where: { status: 'PENDING' } }),
    prisma.contactMessage.count(),
    prisma.journalPost.count(),
    prisma.order.findMany({ orderBy: { createdAt: 'desc' }, take: 5, include: { items: true } }),
    prisma.contactMessage.findMany({ orderBy: { createdAt: 'desc' }, take: 5 }),
  ]);

  const cards = [
    { label: 'آثار منتشرشده', value: artworks, href: '/admin/artworks', icon: Palette, note: pendingArtworks ? `${pendingArtworks.toLocaleString('fa-IR')} در انتظار تایید` : undefined },
    { label: 'هنرمندان', value: artists, href: '/admin/artists', icon: Brush },
    { label: 'سفارش‌ها', value: orders, href: '/admin/orders', icon: ShoppingBag, note: `${pendingOrders} در انتظار` },
    { label: 'پیام‌های تماس', value: messages, href: '/admin/messages', icon: MessageSquare },
    { label: 'مطالب ژورنال', value: posts, href: '/admin/journal', icon: Newspaper },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-ink">نمای کلی</h1>
        <p className="text-xs text-stone-500 mt-1">خلاصه وضعیت هنربان</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <Link key={c.label} href={c.href} className="bg-white border border-gold-300/40 rounded-2xl p-5 space-y-2 hover:border-burgundy-300 transition">
              <span className="w-9 h-9 rounded-xl bg-burgundy-50 text-burgundy-700 flex items-center justify-center">
                <Icon className="w-4 h-4" />
              </span>
              <div className="text-2xl font-black text-ink">{c.value.toLocaleString('fa-IR')}</div>
              <div className="text-[11px] text-stone-500">{c.label}</div>
              {c.note && <div className="text-[10px] text-warning font-bold">{c.note}</div>}
            </Link>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <section className="bg-white border border-gold-300/40 rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-black text-ink">آخرین سفارش‌ها</h2>
            <Link href="/admin/orders" className="text-[11px] font-bold text-burgundy-700">همه</Link>
          </div>
          {recentOrders.length === 0 ? (
            <p className="text-xs text-stone-400">سفارشی ثبت نشده است.</p>
          ) : (
            <ul className="space-y-2">
              {recentOrders.map((o) => (
                <li key={o.id} className="flex items-center justify-between gap-2 text-xs border-b border-gold-200/50 pb-2 last:border-0 last:pb-0">
                  <span className="truncate">
                    <span className="font-bold text-ink">{o.customerName}</span>
                    <span className="text-stone-400"> — {o.items.length.toLocaleString('fa-IR')} اثر</span>
                  </span>
                  <span className="text-burgundy-700 font-black shrink-0">{formatToman(o.total)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="bg-white border border-gold-300/40 rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-black text-ink">آخرین پیام‌ها</h2>
            <Link href="/admin/messages" className="text-[11px] font-bold text-burgundy-700">همه</Link>
          </div>
          {recentMessages.length === 0 ? (
            <p className="text-xs text-stone-400">پیامی ثبت نشده است.</p>
          ) : (
            <ul className="space-y-2">
              {recentMessages.map((m) => (
                <li key={m.id} className="text-xs border-b border-gold-200/50 pb-2 last:border-0 last:pb-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-ink">{m.name}</span>
                    <span className="text-[10px] text-stone-400">{formatJalali(m.createdAt)}</span>
                  </div>
                  <p className="text-stone-500 mt-0.5 truncate">{m.message}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <div className="bg-brand-jade text-white rounded-2xl p-5 flex items-center gap-3">
        <TrendingUp className="w-5 h-5 text-brand-champagne shrink-0" />
        <p className="text-xs leading-relaxed text-white/85">
          برای افزودن محتوای جدید از منوی کناری استفاده کنید. تغییرات سایت بلافاصله پس از ذخیره اعمال می‌شود.
        </p>
      </div>
    </div>
  );
}
