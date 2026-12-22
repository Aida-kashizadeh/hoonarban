import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import { prisma } from '@/lib/prisma';
import { decodeParam, formatJalali } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function JournalPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug: rawSlug } = await params;
  const slug = decodeParam(rawSlug);
  const post = await prisma.journalPost.findUnique({ where: { slug } });
  if (!post) notFound();

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-6">
        <Link href="/journal" className="text-xs font-bold text-burgundy-700 inline-flex items-center gap-1">
          <ArrowRight className="w-3.5 h-3.5" />
          بازگشت به ژورنال
        </Link>
        <div className="text-[11px] font-bold text-gold-700">{formatJalali(post.publishedAt)}</div>
        <h1 className="text-3xl font-black text-ink leading-snug">{post.title}</h1>
        <div className="gold-rule" />
        {post.coverUrl && (
          <div className="art-frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={post.coverUrl} alt={post.title} className="w-full aspect-[16/9] object-cover" />
          </div>
        )}
        <div className="text-sm text-stone-700 leading-loose whitespace-pre-line">{post.body}</div>
      </main>
      <SiteFooter />
    </div>
  );
}
