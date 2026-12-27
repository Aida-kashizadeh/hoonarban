'use client';

import React from 'react';
import Link from 'next/link';
import { CATEGORIES } from '@/lib/categories';
import ArtworkImageUploader from '@/components/site/ArtworkImageUploader';

export interface ArtistArtworkFormValues {
  id?: string;
  title: string;
  category: string;
  medium: string;
  dimensions: string | null;
  year: number | null;
  price: number;
  description: string | null;
  images: string[];
}

// فرم ثبت/ویرایش اثر هنری در پنل هنرمند
export default function ArtistArtworkForm({
  action,
  initial,
  submitLabel,
  error,
}: {
  action: (formData: FormData) => void | Promise<void>;
  initial?: Partial<ArtistArtworkFormValues>;
  submitLabel: string;
  error?: string | null;
}) {
  return (
    <form action={action} className="space-y-4 text-xs">
      {initial?.id && <input type="hidden" name="id" value={initial.id} />}

      {error && <div className="bg-rose-50 border border-rose-200 text-rose-700 rounded-xl px-4 py-2.5">{error}</div>}

      <section className="card rounded-2xl p-5 space-y-3">
        <h2 className="text-sm font-black text-ink">عکس‌های اثر</h2>
        <ArtworkImageUploader initial={initial?.images ?? []} />
      </section>

      <section className="card rounded-2xl p-5 grid sm:grid-cols-2 gap-3">
        <h2 className="text-sm font-black text-ink sm:col-span-2">مشخصات اثر</h2>
        <label className="space-y-1 sm:col-span-2">
          <span className="font-bold text-stone-600">عنوان اثر *</span>
          <input name="title" required defaultValue={initial?.title ?? ''} className="input-soft" />
        </label>
        <label className="space-y-1">
          <span className="font-bold text-stone-600">دسته‌بندی *</span>
          <select name="category" defaultValue={initial?.category ?? 'PAINTING'} className="input-soft">
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-1">
          <span className="font-bold text-stone-600">قیمت (تومان) *</span>
          <input
            name="price"
            required
            inputMode="numeric"
            dir="ltr"
            defaultValue={initial?.price ? String(initial.price) : ''}
            className="input-soft"
          />
        </label>
        <label className="space-y-1">
          <span className="font-bold text-stone-600">تکنیک *</span>
          <input name="medium" required defaultValue={initial?.medium ?? ''} placeholder="مثلاً رنگ روغن روی بوم" className="input-soft" />
        </label>
        <label className="space-y-1">
          <span className="font-bold text-stone-600">ابعاد</span>
          <input name="dimensions" defaultValue={initial?.dimensions ?? ''} placeholder="مثلاً ۱۰۰ × ۸۰ سانتی‌متر" className="input-soft" />
        </label>
        <label className="space-y-1">
          <span className="font-bold text-stone-600">سال خلق</span>
          <input name="year" inputMode="numeric" dir="ltr" defaultValue={initial?.year ?? ''} placeholder="۱۴۰۴" className="input-soft" />
        </label>
        <label className="space-y-1 sm:col-span-2">
          <span className="font-bold text-stone-600">درباره اثر</span>
          <textarea name="description" rows={5} defaultValue={initial?.description ?? ''} className="input-soft" />
        </label>
      </section>

      <div className="flex flex-wrap gap-2">
        <button type="submit" className="btn-primary">
          {submitLabel}
        </button>
        <Link href="/artist" className="btn-outline">
          انصراف
        </Link>
      </div>
    </form>
  );
}
