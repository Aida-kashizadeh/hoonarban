import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

// بنر کنار گزیده آثار: تصویر گالری در چپ، متن شرابی در راست (مطابق طرح)
export default function ExhibitionPromo({
  image,
  title = 'نمایشگاه‌های در حال برگزاری',
  text = 'جدیدترین رویدادهای هنری را در هنربان دنبال کنید.',
}: {
  image?: string | null;
  title?: string;
  text?: string;
}) {
  return (
    <section className="relative overflow-hidden rounded-2xl bg-burgundy-800 text-white min-h-[390px] flex">
      {/* تصویر گالری سمت چپ */}
      {image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt="" className="absolute inset-y-0 left-0 w-full sm:w-[68%] h-full object-cover" />
      )}
      {/* محو شدن تصویر در زمینه شرابی */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-burgundy-800/35 to-burgundy-800" />
      {/* نقش هندسی ملایم زمینه */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.16]" aria-hidden="true">
        <defs>
          <pattern id="ep-star" width="56" height="56" patternUnits="userSpaceOnUse">
            <path d="M28 3 L53 28 L28 53 L3 28 Z" fill="none" stroke="#e7d5b2" strokeWidth="1.2" />
            <path d="M28 14 L42 28 L28 42 L14 28 Z" fill="none" stroke="#e7d5b2" strokeWidth="1" />
            <circle cx="28" cy="28" r="2.4" fill="#e7d5b2" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#ep-star)" />
      </svg>

      <div className="relative w-full sm:w-[62%] p-6 sm:p-7 flex flex-col justify-center gap-3">
        <h2 className="text-xl sm:text-[1.65rem] font-black leading-[1.65]">
          نمایشگاه‌های
          <br />
          در حال برگزاری
        </h2>
        <p className="text-xs sm:text-[13px] text-white/80 leading-relaxed">{text}</p>
        <Link
          href="/exhibitions"
          className="mt-3 inline-flex items-center justify-center gap-2 self-start whitespace-nowrap border border-white/55 hover:bg-white/10 text-white font-bold px-5 py-2.5 rounded-full text-xs transition"
        >
          مشاهده نمایشگاه‌ها
          <ArrowLeft className="w-3.5 h-3.5" />
        </Link>
        <span className="sr-only">{title}</span>
      </div>
    </section>
  );
}
