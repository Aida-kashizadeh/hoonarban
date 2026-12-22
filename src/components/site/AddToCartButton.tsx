'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Check, ShoppingBag } from 'lucide-react';
import { addToCart, CART_EVENT, readCart, type CartItem } from '@/lib/cart';

export default function AddToCartButton({ item }: { item: CartItem }) {
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const sync = () => setAdded(readCart().some((c) => c.slug === item.slug));
    sync();
    window.addEventListener(CART_EVENT, sync);
    return () => window.removeEventListener(CART_EVENT, sync);
  }, [item.slug]);

  if (added) {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" disabled className="btn-primary opacity-80">
          <Check className="w-4 h-4" />
          در سبد خرید شماست
        </button>
        <Link href="/cart" className="btn-outline">
          مشاهده سبد خرید
        </Link>
      </div>
    );
  }

  return (
    <button type="button" onClick={() => { addToCart(item); setAdded(true); }} className="btn-primary">
      <ShoppingBag className="w-4 h-4" />
      افزودن به سبد خرید
    </button>
  );
}
