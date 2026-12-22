import React from 'react';
import Link from 'next/link';
import { BadgeCheck } from 'lucide-react';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'هنرمندان', description: 'فهرست هنرمندان هنربان؛ نقاش، خوشنویس، عکاس و مجسمه‌ساز.' };

export default async function ArtistsPage() {
  const artists = await prisma.artistProfile.findMany({
    include: { _count: { select: { artworks: { where: { status: 'PUBLISHED' } } } } },
    orderBy: { displayName: 'asc' },
  });

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-black text-ink">هنرمندان</h1>
          <p className="text-xs text-stone-500">با هنرمندان و داستان آثارشان آشنا شوید</p>
        </div>
        <div className="gold-rule" />
        {artists.length === 0 ? (
          <div className="panel rounded-3xl p-12 text-center text-xs text-stone-500">هنوز هنرمندی ثبت نشده است.</div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {artists.map((a) => (
              <Link key={a.id} href={`/artists/${a.slug}`} className="card rounded-3xl p-6 space-y-4 hover:border-burgundy-300 transition group">
                <div className="flex items-center gap-4">
                  <span className="w-16 h-16 rounded-full bg-burgundy-700 text-gold-200 flex items-center justify-center font-black text-xl shrink-0">
                    {a.displayName.slice(0, 1)}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-base font-black text-ink group-hover:text-burgundy-700">
                      <span className="truncate">{a.displayName}</span>
                      {a.verified && <BadgeCheck className="w-4 h-4 text-gold-600 shrink-0" />}
                    </div>
                    <div className="text-[11px] text-stone-500">{a.city || 'ایران'}</div>
                    <div className="text-[10px] text-gold-700 mt-1">{a._count.artworks.toLocaleString('fa-IR')} اثر منتشرشده</div>
                  </div>
                </div>
                {a.bio && <p className="text-xs text-stone-500 leading-relaxed line-clamp-2">{a.bio}</p>}
              </Link>
            ))}
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
