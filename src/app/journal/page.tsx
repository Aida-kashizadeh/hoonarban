import React from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import { prisma } from '@/lib/prisma';
import { formatJalali } from '@/lib/utils';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'ژورنال هنربان', description: 'یادداشت‌ها و راهنماهایی درباره هنر، هنرمندان و خرید آثار هنری.' };

export default async function JournalPage() {
  const posts = await prisma.journalPost.findMany({ orderBy: { publishedAt: 'desc' } });
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-black text-ink">ژورنال هنربان</h1>
          <p className="text-xs text-stone-500">یادداشت‌هایی درباره هنر، هنرمندان و شیوه خرید اثر</p>
        </div>
        <div className="gold-rule" />
        <div className="space-y-5">
          {posts.map((post) => (
            <Link key={post.id} href={`/journal/${post.slug}`} className="card rounded-3xl p-6 block space-y-2 hover:border-burgundy-300 transition">
              <div className="text-[10px] font-bold text-gold-700">{formatJalali(post.publishedAt)}</div>
              <h2 className="text-lg font-black text-ink">{post.title}</h2>
              {post.excerpt && <p className="text-xs text-stone-500 leading-relaxed">{post.excerpt}</p>}
            </Link>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
