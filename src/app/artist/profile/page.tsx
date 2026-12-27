import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import { requireArtist } from '@/lib/auth';
import { updateArtistProfile } from '@/app/artist/actions';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'پروفایل هنرمند' };

export default async function ArtistProfilePage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const artist = await requireArtist();
  const sp = await searchParams;
  const error = typeof sp.error === 'string' ? sp.error : '';

  return (
    <div className="min-h-screen" dir="rtl">
      <SiteHeader />
      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-10 space-y-5">
        <Link href="/artist" className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-500 hover:text-burgundy-700">
          <ArrowRight className="w-4 h-4" />
          بازگشت به پنل هنرمند
        </Link>
        <div className="card rounded-3xl p-6 space-y-4">
          <h1 className="text-xl font-black text-ink">ویرایش پروفایل هنرمند</h1>
          {sp.saved && <div className="bg-green-50 border border-green-200 text-success text-xs rounded-xl px-4 py-2.5">ذخیره شد.</div>}
          {error && <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl px-4 py-2.5">{error}</div>}
          <form action={updateArtistProfile} className="space-y-3 text-xs">
            <label className="block space-y-1">
              <span className="font-bold text-stone-600">نام هنرمند (هنری) *</span>
              <input name="displayName" required minLength={2} maxLength={80} defaultValue={artist.artist.displayName} className="input-soft" />
            </label>
            <label className="block space-y-1">
              <span className="font-bold text-stone-600">شهر</span>
              <input name="city" maxLength={60} defaultValue={artist.artist.city ?? ''} className="input-soft" />
            </label>
            <label className="block space-y-1">
              <span className="font-bold text-stone-600">درباره شما و هنرتان</span>
              <textarea name="bio" rows={5} maxLength={1500} defaultValue={artist.artist.bio ?? ''} className="input-soft" />
            </label>
            <button type="submit" className="btn-primary">ذخیره تغییرات</button>
          </form>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
