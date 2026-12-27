import React from 'react';
import { redirect } from 'next/navigation';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import ArtistLogoutButton from '@/components/site/ArtistLogoutButton';
import { getCurrentUser } from '@/lib/auth';
import { joinAsArtist } from '@/app/artist/actions';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'عضویت هنرمند' };

export default async function ArtistJoinPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const error = typeof sp.error === 'string' ? sp.error : '';
  const user = await getCurrentUser();
  if (!user) redirect('/artist/login');
  if (user.artist) redirect('/artist');

  return (
    <div className="min-h-screen" dir="rtl">
      <SiteHeader />
      <main className="max-w-lg mx-auto px-4 py-12 space-y-6">
        <div className="card rounded-3xl p-6 sm:p-8 space-y-5">
          <div className="space-y-1.5 text-center">
            <h1 className="text-xl font-black text-ink">پروفایل هنرمند</h1>
            <p className="text-xs text-stone-500">
              برای گذاشتن آثارتان برای فروش، اول پروفایل هنرمندتان را کامل کنید.
            </p>
          </div>

          {error && <div className="bg-rose-50 border border-rose-200 text-rose-700 rounded-xl px-4 py-2.5 text-xs">{error}</div>}

          <form action={joinAsArtist} className="space-y-3 text-xs">
            <label className="block space-y-1">
              <span className="font-bold text-stone-600">نام هنرمند (هنری) *</span>
              <input name="displayName" required minLength={2} maxLength={80} placeholder="مثلاً نگار احمدی" className="input-soft" />
            </label>
            <label className="block space-y-1">
              <span className="font-bold text-stone-600">شهر</span>
              <input name="city" maxLength={60} placeholder="مثلاً تهران" className="input-soft" />
            </label>
            <label className="block space-y-1">
              <span className="font-bold text-stone-600">درباره شما و هنرتان</span>
              <textarea name="bio" rows={4} maxLength={1500} className="input-soft" />
            </label>
            <button type="submit" className="btn-primary w-full">
              ساخت پروفایل هنرمند
            </button>
          </form>

          <div className="flex items-center justify-between text-[11px] text-stone-500">
            <span dir="ltr">{user.phone}</span>
            <ArtistLogoutButton />
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
