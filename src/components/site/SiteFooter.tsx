import React from 'react';
import Link from 'next/link';
import BrandMark from './BrandMark';

export default function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-gold-300/50 bg-white/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid gap-10 md:grid-cols-4">
        <div className="space-y-4">
          <BrandMark />
          <p className="text-xs text-stone-500 leading-loose max-w-xs">
            بازار آنلاین کشف، خرید و سفارش آثار هنری؛ ساخته‌شده برای هنرمندان، گالری‌ها و دوستداران هنر.
          </p>
        </div>

        <div className="space-y-2 text-xs">
          <div className="font-black text-ink mb-3">کشف</div>
          <Link href="/artworks" className="block text-stone-500 hover:text-burgundy-700">همه آثار</Link>
          <Link href="/artists" className="block text-stone-500 hover:text-burgundy-700">هنرمندان</Link>
          <Link href="/exhibitions" className="block text-stone-500 hover:text-burgundy-700">نمایشگاه‌ها</Link>
          <Link href="/journal" className="block text-stone-500 hover:text-burgundy-700">ژورنال هنربان</Link>
        </div>

        <div className="space-y-2 text-xs">
          <div className="font-black text-ink mb-3">هنرمندان</div>
          <Link href="/artist/login" className="block text-stone-500 hover:text-burgundy-700">ورود و ثبت‌نام هنرمند</Link>
          <Link href="/artist/login" className="block text-stone-500 hover:text-burgundy-700">گذاشتن اثر برای فروش</Link>
          <Link href="/about" className="block text-stone-500 hover:text-burgundy-700">درباره هنربان</Link>
          <Link href="/contact" className="block text-stone-500 hover:text-burgundy-700">تماس با ما</Link>
          <Link href="/contact?subject=commission" className="block text-stone-500 hover:text-burgundy-700">سفارش اختصاصی اثر</Link>
          <Link href="/cart" className="block text-stone-500 hover:text-burgundy-700">سبد خرید</Link>
        </div>

        <div className="space-y-2 text-xs">
          <div className="font-black text-ink mb-3">قوانین</div>
          <Link href="/terms" className="block text-stone-500 hover:text-burgundy-700">قوانین و شرایط استفاده</Link>
          <Link href="/privacy" className="block text-stone-500 hover:text-burgundy-700">حریم خصوصی</Link>
        </div>
      </div>

      <div className="gold-rule" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 text-[11px] text-stone-400 flex flex-wrap items-center justify-between gap-2">
        <span>© سامانه هنربان • تمامی حقوق محفوظ است</span>
        <span dir="ltr">HOONARBAN — hoonarban.ir</span>
      </div>
    </footer>
  );
}
