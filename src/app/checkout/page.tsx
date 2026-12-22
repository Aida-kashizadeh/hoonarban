import React from 'react';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import CheckoutForm from '@/components/site/CheckoutForm';

export const metadata = { title: 'ثبت سفارش' };

export default function CheckoutPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-black text-ink">ثبت سفارش</h1>
          <p className="text-xs text-stone-500">اطلاعات گیرنده را وارد کنید تا سفارش شما ثبت شود</p>
        </div>
        <div className="gold-rule" />
        <CheckoutForm />
      </main>
      <SiteFooter />
    </div>
  );
}
