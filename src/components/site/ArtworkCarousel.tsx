'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getCategory } from '@/lib/categories';
import { formatToman } from '@/lib/utils';
import SaveArtworkButton from './SaveArtworkButton';

export interface CarouselArtwork {
  slug: string;
  title: string;
  price: number;
  category: string;
  medium?: string | null;
  image?: string;
}

// کارت اثر هنری برای اسلایدر صفحه اصلی (مطابق طرح: قاب روشن، تصویر بالا، قلب، عنوان و دسته و قیمت وسط‌چین)
function CarouselCard({ artwork }: { artwork: CarouselArtwork }) {
  const category = getCategory(artwork.category);
  return (
    <article className="group w-[220px] sm:w-[238px] shrink-0 snap-start bg-[#fbf8f2] border border-gold-200/70 rounded-2xl p-2.5 pb-4 shadow-[0_16px_34px_-28px_rgba(101,31,50,0.5)] transition duration-300 hover:-translate-y-1">
      <div className="relative">
        <Link href={`/artworks/${artwork.slug}`} className="block rounded-xl overflow-hidden bg-gold-50 aspect-[4/3]">
          {artwork.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={artwork.image}
              alt={artwork.title}
              loading="lazy"
              className="w-full h-full object-cover transition duration-500 group-hover:scale-[1.04]"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gold-500 text-xs">بدون تصویر</div>
          )}
        </Link>
        <SaveArtworkButton slug={artwork.slug} variant="glass" className="absolute top-2.5 left-2.5" />
      </div>
      <div className="pt-3 px-1 text-center space-y-1">
        <Link href={`/artworks/${artwork.slug}`}>
          <h3 className="text-sm font-black text-ink leading-snug line-clamp-1 group-hover:text-burgundy-700 transition">
            {artwork.title}
          </h3>
        </Link>
        <div className="text-[10px] text-stone-500">
          {category.label}
          {artwork.medium ? (
            <>
              <span className="mx-1.5 text-gold-400">|</span>
              {artwork.medium}
            </>
          ) : null}
        </div>
        <div className="text-xs font-black text-gold-700 pt-0.5">{formatToman(artwork.price)}</div>
      </div>
    </article>
  );
}

// بخش «گزیده آثار هنری»: عنوان با خط طلایی، دکمه‌های چپ و راست و اسلایدر افقی کارت‌ها
export default function ArtworkCarousel({ artworks }: { artworks: CarouselArtwork[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // در چپ‌به‌راستِ صفحه (رَتْل) جابه‌جایی به سمت چپ یعنی آثار بعدی
  const scroll = (direction: 'prev' | 'next') => {
    scrollRef.current?.scrollBy({ left: direction === 'next' ? -250 : 250, behavior: 'smooth' });
  };

  return (
    <section className="space-y-5 min-w-0">
      <div className="flex items-end justify-between gap-3">
        <h2 className="text-2xl sm:text-[1.7rem] font-black text-ink inline-block relative pb-2">
          گزیده آثار هنری
          <span className="absolute bottom-0 right-0 w-14 h-[3px] rounded-full bg-gold-600" aria-hidden="true" />
        </h2>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scroll('prev')}
            aria-label="آثار قبلی"
            className="w-9 h-9 rounded-full bg-[#eee4d2] hover:bg-gold-200 items-center justify-center text-burgundy-800 transition cursor-pointer flex"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scroll('next')}
            aria-label="آثار بعدی"
            className="w-9 h-9 rounded-full bg-[#eee4d2] hover:bg-gold-200 items-center justify-center text-burgundy-800 transition cursor-pointer flex"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>
      </div>

      {artworks.length === 0 ? (
        <div className="panel rounded-3xl p-10 text-center text-xs text-stone-500">هنوز اثری منتشر نشده است.</div>
      ) : (
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto px-1 pt-2 pb-3 snap-x snap-mandatory scrollbar-none"
          style={{ scrollbarWidth: 'none' }}
        >
          {artworks.map((a) => (
            <CarouselCard key={a.slug} artwork={a} />
          ))}
        </div>
      )}

      <div className="pt-1">
        <Link href="/artworks" className="btn-outline text-xs">
          مشاهده همه آثار
          <ChevronLeft className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  );
}
