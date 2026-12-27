import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import ArtistArtworkForm from '@/components/site/ArtistArtworkForm';
import { requireArtist } from '@/lib/auth';
import { getSettings } from '@/lib/settings';
import { formatToman } from '@/lib/utils';
import { createArtistArtwork } from '@/app/artist/actions';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'ثبت اثر جدید' };

export default async function NewArtistArtworkPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireArtist();
  const sp = await searchParams;
  const settings = await getSettings();
  const error = typeof sp.error === 'string' ? sp.error : null;

  return (
    <div className="min-h-screen" dir="rtl">
      <SiteHeader />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-5">
        <Link href="/artist" className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-500 hover:text-burgundy-700">
          <ArrowRight className="w-4 h-4" />
          بازگشت به پنل هنرمند
        </Link>
        <div>
          <h1 className="text-2xl font-black text-ink">ثبت اثر جدید</h1>
          <p className="text-xs text-stone-500 mt-1">
            بعد از ثبت، برای انتشار آگهی هزینهٔ انتشار ({formatToman(settings.listingFee)}) را پرداخت می‌کنید و اثر بعد از تایید مدیر در سایت نمایش داده می‌شود.
          </p>
        </div>
        <ArtistArtworkForm action={createArtistArtwork} submitLabel="ثبت اثر" error={error} />
      </main>
      <SiteFooter />
    </div>
  );
}
