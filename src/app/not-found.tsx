import React from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';

export default function NotFound() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="max-w-xl mx-auto px-4 py-24 text-center space-y-4">
        <div className="text-6xl font-black text-burgundy-700">۴۰۴</div>
        <h1 className="text-xl font-black text-ink">این صفحه پیدا نشد</h1>
        <p className="text-xs text-stone-500">ممکن است اثر حذف شده باشد یا نشانی را اشتباه وارد کرده باشید.</p>
        <Link href="/" className="btn-primary inline-flex">بازگشت به صفحه اصلی</Link>
      </main>
      <SiteFooter />
    </div>
  );
}
