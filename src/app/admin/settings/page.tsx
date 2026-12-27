import React from 'react';
import { Wallet } from 'lucide-react';
import { getSettings } from '@/lib/settings';
import { formatToman } from '@/lib/utils';
import { saveMarketplaceSettings } from '@/app/admin/actions';

export const dynamic = 'force-dynamic';

export default async function AdminSettingsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const settings = await getSettings();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-ink">تنظیمات و هزینه‌ها</h1>
        <p className="text-xs text-stone-500 mt-1">مبلغی که هنرمندان برای گذاشتن آگهی و نمایش ویژه پرداخت می‌کنند</p>
      </div>

      {sp.saved && <div className="bg-green-50 border border-green-200 text-success text-xs rounded-xl px-4 py-2.5">ذخیره شد.</div>}

      <section className="bg-white border border-gold-300/40 rounded-2xl p-5 space-y-4 max-w-xl">
        <h2 className="text-sm font-black text-ink flex items-center gap-2">
          <Wallet className="w-4 h-4 text-burgundy-700" />
          هزینه‌های هنرمند
        </h2>
        <form action={saveMarketplaceSettings} className="space-y-3 text-xs">
          <label className="block space-y-1">
            <span className="font-bold text-stone-600">هزینه انتشار هر آگهی (تومان)</span>
            <input name="listingFee" required inputMode="numeric" dir="ltr" defaultValue={settings.listingFee} className="input-soft" />
            <span className="block text-[10px] text-stone-400">هنرمند بعد از ثبت اثر این مبلغ را پرداخت می‌کند و بعد اثر برای تایید به شما می‌رسد. مبلغ صفر یعنی رایگان.</span>
          </label>
          <label className="block space-y-1">
            <span className="font-bold text-stone-600">هزینه نمایش ویژه در صفحات اول (تومان)</span>
            <input name="featuredFee" required inputMode="numeric" dir="ltr" defaultValue={settings.featuredFee} className="input-soft" />
            <span className="block text-[10px] text-stone-400">هنرمند می‌تواند برای نمایش اثر در بخش «ویژه» صفحه اصلی این مبلغ را پرداخت کند. مبلغ صفر یعنی رایگان.</span>
          </label>
          <div className="bg-ivory rounded-xl px-4 py-3 text-[11px] text-stone-600 space-y-1">
            <div>هزینه فعلی انتشار هر آگهی: <b className="text-burgundy-700">{formatToman(settings.listingFee)}</b></div>
            <div>هزینه فعلی نمایش ویژه: <b className="text-burgundy-700">{formatToman(settings.featuredFee)}</b></div>
          </div>
          <button type="submit" className="btn-primary">ذخیره تنظیمات</button>
        </form>
      </section>
    </div>
  );
}
