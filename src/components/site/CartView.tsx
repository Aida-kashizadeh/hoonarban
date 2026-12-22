'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Trash2 } from 'lucide-react';
import { CART_EVENT, readCart, removeFromCart, type CartItem } from '@/lib/cart';
import { formatToman } from '@/lib/utils';

export default function CartView() {
  const [items, setItems] = useState<CartItem[] | null>(null);

  useEffect(() => {
    const sync = () => setItems(readCart());
    sync();
    window.addEventListener(CART_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(CART_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  if (items === null) {
    return <div className="panel rounded-3xl p-10 text-center text-xs text-stone-500">در حال بارگذاری...</div>;
  }

  if (items.length === 0) {
    return (
      <div className="panel rounded-3xl p-10 text-center space-y-4">
        <p className="text-sm font-bold text-ink">سبد خرید شما خالی است.</p>
        <Link href="/artworks" className="btn-primary">کشف آثار هنری</Link>
      </div>
    );
  }

  const total = items.reduce((sum, i) => sum + i.price, 0);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_20rem] items-start">
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.slug} className="panel rounded-3xl p-4 flex gap-4 items-center">
            <div className="w-20 h-24 shrink-0 art-frame p-1">
              {item.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              ) : null}
            </div>
            <div className="flex-1 min-w-0 space-y-1">
              <Link href={`/artworks/${item.slug}`} className="text-sm font-black text-ink hover:text-burgundy-700">
                {item.title}
              </Link>
              <div className="text-[11px] text-stone-500">{item.artist}</div>
              <div className="text-xs font-black text-burgundy-700">{formatToman(item.price)}</div>
            </div>
            <button
              type="button"
              onClick={() => setItems(removeFromCart(item.slug))}
              className="p-2.5 rounded-full text-stone-400 hover:text-error hover:bg-white"
              aria-label="حذف از سبد"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      <aside className="panel rounded-3xl p-6 space-y-4">
        <h2 className="text-sm font-black text-ink">خلاصه سفارش</h2>
        <div className="gold-rule" />
        <div className="flex items-center justify-between text-xs text-stone-500">
          <span>تعداد آثار</span>
          <span>{items.length.toLocaleString('fa-IR')}</span>
        </div>
        <div className="flex items-center justify-between text-sm font-black text-ink">
          <span>مبلغ کل</span>
          <span className="text-burgundy-700">{formatToman(total)}</span>
        </div>
        <p className="text-[11px] text-stone-400 leading-relaxed">
          هزینه ارسال و بسته‌بندی پس از تایید سفارش توسط گالری هماهنگ می‌شود.
        </p>
        <Link href="/checkout" className="btn-primary w-full">ادامه و ثبت اطلاعات</Link>
      </aside>
    </div>
  );
}
