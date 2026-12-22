'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { readCart, clearCart, type CartItem } from '@/lib/cart';
import { formatToman } from '@/lib/utils';

export default function CheckoutForm() {
  const router = useRouter();
  const [items, setItems] = useState<CartItem[] | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setItems(readCart());
  }, []);

  if (items === null) {
    return <div className="panel rounded-3xl p-10 text-center text-xs text-stone-500">در حال بارگذاری...</div>;
  }

  if (items.length === 0) {
    return (
      <div className="panel rounded-3xl p-10 text-center space-y-4">
        <p className="text-sm font-bold text-ink">سبد خرید خالی است.</p>
        <Link href="/artworks" className="btn-primary">کشف آثار هنری</Link>
      </div>
    );
  }

  const total = items.reduce((sum, i) => sum + i.price, 0);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!items) return;
    setError('');
    setSubmitting(true);
    const fd = new FormData(e.currentTarget);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: fd.get('customerName'),
          phone: fd.get('phone'),
          city: fd.get('city'),
          address: fd.get('address'),
          postalCode: fd.get('postalCode'),
          note: fd.get('note'),
          items: items.map((i) => ({ slug: i.slug, quantity: 1 })),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(typeof data?.error === 'string' ? data.error : 'ثبت سفارش انجام نشد. دوباره تلاش کنید.');
        return;
      }
      clearCart();
      router.push(`/orders/${data.code}`);
    } catch {
      setError('خطا در ارتباط با سرور. اتصال خود را بررسی کنید.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-6 lg:grid-cols-[1fr_20rem] items-start">
      <div className="panel rounded-3xl p-6 sm:p-8 space-y-4">
        <h2 className="text-sm font-black text-ink">اطلاعات گیرنده</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <label className="block space-y-1.5">
            <span className="text-[11px] font-bold text-stone-600">نام و نام خانوادگی *</span>
            <input name="customerName" required className="input-soft" autoComplete="name" />
          </label>
          <label className="block space-y-1.5">
            <span className="text-[11px] font-bold text-stone-600">شماره موبایل *</span>
            <input name="phone" required inputMode="tel" dir="ltr" placeholder="09xxxxxxxxx" className="input-soft" autoComplete="tel" />
          </label>
          <label className="block space-y-1.5">
            <span className="text-[11px] font-bold text-stone-600">شهر *</span>
            <input name="city" required className="input-soft" autoComplete="address-level2" />
          </label>
          <label className="block space-y-1.5">
            <span className="text-[11px] font-bold text-stone-600">کد پستی</span>
            <input name="postalCode" inputMode="numeric" dir="ltr" className="input-soft" autoComplete="postal-code" />
          </label>
        </div>
        <label className="block space-y-1.5">
          <span className="text-[11px] font-bold text-stone-600">نشانی کامل *</span>
          <textarea name="address" required rows={3} className="input-soft" autoComplete="street-address" />
        </label>
        <label className="block space-y-1.5">
          <span className="text-[11px] font-bold text-stone-600">توضیحات (اختیاری)</span>
          <textarea name="note" rows={2} className="input-soft" />
        </label>
      </div>

      <aside className="panel rounded-3xl p-6 space-y-4">
        <h2 className="text-sm font-black text-ink">سفارش شما</h2>
        <div className="gold-rule" />
        <ul className="space-y-3">
          {items.map((i) => (
            <li key={i.slug} className="flex items-start justify-between gap-3 text-xs">
              <span className="text-stone-600">{i.title}</span>
              <span className="font-bold text-ink whitespace-nowrap">{formatToman(i.price)}</span>
            </li>
          ))}
        </ul>
        <div className="gold-rule" />
        <div className="flex items-center justify-between text-sm font-black">
          <span>مبلغ کل</span>
          <span className="text-burgundy-700">{formatToman(total)}</span>
        </div>
        {error && (
          <p className="text-xs text-error bg-red-50 border border-red-100 rounded-xl px-3 py-2" role="alert">
            {error}
          </p>
        )}
        <button type="submit" disabled={submitting} className="btn-primary w-full">
          {submitting ? 'در حال ثبت...' : 'ثبت سفارش'}
        </button>
        <p className="text-[11px] text-stone-400 leading-relaxed">
          پس از ثبت، کد پیگیری سفارش نمایش داده می‌شود و کارشناسان هنربان برای هماهنگی پرداخت و ارسال تماس می‌گیرند.
        </p>
      </aside>
    </form>
  );
}
