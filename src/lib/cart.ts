'use client';

export interface CartItem {
  slug: string;
  title: string;
  artist: string;
  price: number;
  image?: string;
}

const KEY = 'hoonarban_cart';
export const CART_EVENT = 'hoonarban-cart-updated';

export function readCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x) => x && typeof x.slug === 'string') : [];
  } catch {
    return [];
  }
}

export function writeCart(items: CartItem[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(items));
    window.dispatchEvent(new Event(CART_EVENT));
  } catch {
    // دسترسی به حافظه مرورگر ممکن است مسدود باشد
  }
}

export function addToCart(item: CartItem): CartItem[] {
  const current = readCart();
  if (current.some((c) => c.slug === item.slug)) return current;
  const next = [...current, item];
  writeCart(next);
  return next;
}

export function removeFromCart(slug: string): CartItem[] {
  const next = readCart().filter((c) => c.slug !== slug);
  writeCart(next);
  return next;
}

export function clearCart() {
  writeCart([]);
}
