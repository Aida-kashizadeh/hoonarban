import React from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import type { Prisma } from '@prisma/client';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import ArtworkCard from '@/components/site/ArtworkCard';
import { prisma } from '@/lib/prisma';
import { CATEGORIES } from '@/lib/categories';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'آثار هنری',
  description: 'کاوش و خرید آثار هنری اصیل از هنرمندان ایرانی؛ فیلتر بر اساس دسته‌بندی، قیمت و مرتب‌سازی.',
};

type SP = Record<string, string | string[] | undefined>;
const pick = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? '';

export default async function ArtworksPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const q = pick(sp.q).trim();
  const category = pick(sp.category);
  const sort = pick(sp.sort) || 'newest';

  const where: Prisma.ArtworkWhereInput = { status: 'PUBLISHED' };
  if (category && CATEGORIES.some((c) => c.id === category)) where.category = category;
  if (q) {
    where.OR = [
      { title: { contains: q } },
      { description: { contains: q } },
      { medium: { contains: q } },
      { artist: { displayName: { contains: q } } },
    ];
  }

  const orderBy: Prisma.ArtworkOrderByWithRelationInput =
    sort === 'price-asc' ? { price: 'asc' } : sort === 'price-desc' ? { price: 'desc' } : { createdAt: 'desc' };

  const artworks = await prisma.artwork.findMany({ where, orderBy, include: { artist: true }, take: 60 });

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-black text-ink">آثار هنری</h1>
          <p className="text-xs text-stone-500">آثار منتشرشده هنرمندان و گالری‌های همکار هنربان</p>
        </div>
        <div className="gold-rule" />

        <form className="panel rounded-3xl p-4 grid gap-3 md:grid-cols-[1fr_12rem_10rem_auto] items-center">
          <div className="relative">
            <Search className="w-4 h-4 text-gold-600 absolute right-3 top-1/2 -translate-y-1/2" />
            <input name="q" defaultValue={q} placeholder="جستجو در عنوان، هنرمند یا تکنیک..." className="input-soft pr-9" aria-label="جستجو" />
          </div>
          <select name="category" defaultValue={category} className="input-soft" aria-label="دسته‌بندی">
            <option value="">همه دسته‌بندی‌ها</option>
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>{c.label}</option>
            ))}
          </select>
          <select name="sort" defaultValue={sort} className="input-soft" aria-label="مرتب‌سازی">
            <option value="newest">جدیدترین</option>
            <option value="price-asc">ارزان‌ترین</option>
            <option value="price-desc">گران‌ترین</option>
          </select>
          <button type="submit" className="btn-primary">فیلتر</button>
        </form>

        {artworks.length === 0 ? (
          <div className="panel rounded-3xl p-12 text-center space-y-3">
            <p className="text-sm font-bold text-ink">اثری با این مشخصات پیدا نشد.</p>
            <Link href="/artworks" className="btn-outline">حذف فیلترها</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
            {artworks.map((a) => (
              <ArtworkCard
                key={a.id}
                artwork={{
                  slug: a.slug,
                  title: a.title,
                  price: a.price,
                  category: a.category,
                  images: a.images,
                  artistName: a.artist.displayName,
                  artistSlug: a.artist.slug,
                }}
              />
            ))}
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
