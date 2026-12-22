import React from 'react';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import CartView from '@/components/site/CartView';

export const metadata = { title: 'سبد خرید' };

export default function CartPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-black text-ink">سبد خرید</h1>
          <p className="text-xs text-stone-500">آثار انتخاب‌شده شما برای خرید</p>
        </div>
        <div className="gold-rule" />
        <CartView />
      </main>
      <SiteFooter />
    </div>
  );
}
