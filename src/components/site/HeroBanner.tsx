'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export interface HeroSlide {
  slug: string;
  title: string;
  image?: string;
}

// پس‌زمینه سمت راست بنر: دیوار کرم‌رنگ، پنجره مشبک قوس‌دار و گلدان برنجی با شاخه‌های گل
function HeroScene() {
  return (
    <svg viewBox="0 0 760 420" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id="hs-wall" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f2e8d8" />
          <stop offset="0.6" stopColor="#ecdfca" />
          <stop offset="1" stopColor="#e2d1b6" />
        </linearGradient>
        <linearGradient id="hs-niche" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6ecdc" />
          <stop offset="1" stopColor="#e8d9c0" />
        </linearGradient>
        <linearGradient id="hs-brass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7a5a26" />
          <stop offset="0.35" stopColor="#d7b067" />
          <stop offset="0.6" stopColor="#b6893f" />
          <stop offset="1" stopColor="#6e4f20" />
        </linearGradient>
        <pattern id="hs-lattice" width="30" height="30" patternUnits="userSpaceOnUse">
          <rect width="30" height="30" fill="#f3ead9" />
          <path d="M15 0 L30 15 L15 30 L0 15 Z" fill="none" stroke="#d9c7a6" strokeWidth="1.1" />
          <circle cx="15" cy="15" r="2.6" fill="#cbb590" opacity="0.6" />
        </pattern>
        <pattern id="hs-starmesh" width="46" height="46" patternUnits="userSpaceOnUse">
          <rect width="46" height="46" fill="#e8d8bd" />
          <path d="M23 2 L44 23 L23 44 L2 23 Z" fill="none" stroke="#d3bc95" strokeWidth="1" />
          <path d="M23 11 L35 23 L23 35 L11 23 Z" fill="none" stroke="#d3bc95" strokeWidth="0.9" />
          <circle cx="23" cy="23" r="2" fill="#c7ad80" opacity="0.6" />
        </pattern>
        <filter id="hs-soft" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>

      {/* دیوار */}
      <rect width="760" height="420" fill="url(#hs-wall)" />
      {/* هاله نور پنجره */}
      <ellipse cx="300" cy="230" rx="190" ry="200" fill="#fff6e4" opacity="0.85" filter="url(#hs-soft)" />

      {/* پنجره مشبک قوس‌دار */}
      <path d="M212 420 L212 208 Q212 96 298 38 Q384 96 384 208 L384 420 Z" fill="url(#hs-lattice)" />
      <path d="M212 420 L212 208 Q212 96 298 38 Q384 96 384 208 L384 420 Z" fill="none" stroke="#cbb48d" strokeWidth="3.5" />
      <path d="M238 420 L238 214 Q238 116 298 68 Q358 116 358 214 L358 420 Z" fill="none" stroke="#b69a62" strokeWidth="1.4" opacity="0.6" />

      {/* طاق بزرگ سمت راست (محل متن و گلدان) */}
      <path d="M420 420 L420 150 Q420 36 590 0 Q760 36 760 150 L760 420 Z" fill="url(#hs-niche)" stroke="#d5c09c" strokeWidth="3" />

      {/* قرنیز و ازاره مشبک پایین */}
      <rect x="420" y="372" width="340" height="48" fill="url(#hs-starmesh)" />
      <rect x="420" y="368" width="340" height="6" fill="#d8c3a0" />
      <rect x="420" y="150" width="340" height="222" fill="none" stroke="#e0ceb0" strokeWidth="1" opacity="0.6" />

      {/* سایه کف */}
      <ellipse cx="640" cy="372" rx="64" ry="10" fill="#5b3a1c" opacity="0.18" filter="url(#hs-soft)" />

      {/* شاخه‌های گل سرخ */}
      <g stroke="#5d3b2b" strokeWidth="2.4" strokeLinecap="round" fill="none">
        <path d="M628 292 Q612 236 566 196" />
        <path d="M636 292 Q632 224 616 150" />
        <path d="M644 292 Q656 232 688 182" />
        <path d="M652 292 Q682 250 724 214" />
        <path d="M582 214 Q574 190 566 176" />
        <path d="M622 202 Q600 176 582 160" />
        <path d="M648 218 Q668 190 684 164" />
        <path d="M690 250 Q712 240 734 240" />
      </g>
      <g fill="#b2253c">
        {[
          [566, 194, 6],
          [548, 178, 4.5],
          [584, 160, 5.5],
          [566, 150, 4],
          [616, 148, 6.5],
          [634, 122, 4.5],
          [598, 120, 4],
          [688, 180, 6],
          [706, 160, 4.5],
          [670, 150, 4],
          [728, 212, 5.5],
          [742, 232, 4],
          [736, 238, 5],
          [560, 210, 4],
          [652, 200, 4],
        ].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} opacity={i % 3 === 0 ? 0.95 : 0.85} />
        ))}
      </g>
      <g fill="#7e1628" opacity="0.75">
        <circle cx="566" cy="194" r="2" />
        <circle cx="616" cy="148" r="2.2" />
        <circle cx="688" cy="180" r="2" />
        <circle cx="728" cy="212" r="2" />
      </g>

      {/* گلدان برنجی */}
      <path
        d="M622 286 L658 286 C656 294 656 300 660 306 L666 306 C664 314 666 322 672 330 C686 346 684 366 668 372 L612 372 C596 366 594 346 608 330 C614 322 616 314 614 306 L620 306 C624 300 624 294 622 286 Z"
        fill="url(#hs-brass)"
      />
      <ellipse cx="640" cy="286" rx="19" ry="4.5" fill="#8a662d" />
      <path d="M616 338 C610 350 614 362 622 366" fill="none" stroke="#f1d9a4" strokeWidth="3" opacity="0.55" strokeLinecap="round" />
    </svg>
  );
}

// بنر اصلی صفحه: عنوان و دکمه‌ها در سمت راست، نقاشی اثر در سمت چپ، دو نقطه اسلایدر
export default function HeroBanner({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const total = slides.length;

  useEffect(() => {
    if (total < 2) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % total), 6000);
    return () => window.clearInterval(timer);
  }, [total]);

  const safeIndex = total > 0 ? index % total : 0;
  const active = total > 0 ? slides[safeIndex] : null;

  return (
    <section className="relative overflow-hidden bg-[#efe5d4] h-[410px] sm:h-[390px] lg:h-[430px]">
      {/* نقاشی سمت چپ (تمام صفحه روی موبایل، نیمه چپ روی دسکتاپ) */}
      {slides.map((s, i) => (
        <Link
          key={`${s.slug}-${i}`}
          href={s.slug ? `/artworks/${s.slug}` : '/artworks'}
          aria-hidden={i !== safeIndex}
          tabIndex={i === safeIndex ? undefined : -1}
          className={`absolute inset-0 lg:right-auto lg:w-[43%] transition-opacity duration-700 ${
            i === safeIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          {s.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={s.image} alt={s.title} className="w-full h-full object-cover object-[78%_30%]" />
          ) : (
            <div className="w-full h-full bg-gold-100" />
          )}
        </Link>
      ))}

      {/* نمای طاق و گلدان سمت راست */}
      <div className="hidden lg:block absolute inset-y-0 left-[41%] right-0">
        <HeroScene />
      </div>
      {/* محو ملایم بین نقاشی و دیوار */}
      <div className="hidden lg:block absolute inset-y-0 left-[38%] w-[9%] bg-gradient-to-r from-transparent via-[#efe5d4]/45 to-transparent z-[1]" aria-hidden="true" />

      {/* تیرگی روی موبایل برای خوانایی متن */}
      <div className="lg:hidden absolute inset-0 bg-gradient-to-l from-[#1f0e0c]/90 via-[#2a1412]/60 to-[#2a1412]/25" aria-hidden="true" />

      {/* متن و دکمه‌ها */}
      <div className="relative z-10 h-full max-w-[1400px] mx-auto px-4 sm:px-6 flex items-center pb-20 sm:pb-12 lg:pb-0">
        <div className="w-full lg:w-[43%] lg:mr-[16%] text-center lg:text-right space-y-4">
          <h1 className="text-[1.75rem] sm:text-4xl lg:text-[2.25rem] font-black leading-[1.55] text-white lg:text-burgundy-900">
            بازار آنلاین
            <br />
            هنر و آثار هنرمندان ایرانی
          </h1>
          <p className="text-sm sm:text-base text-white/85 lg:text-stone-700 leading-loose">
            خرید، فروش و معرفی آثار هنری معاصر ایران
          </p>
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
            <Link href="/artworks" className="btn-primary !px-7 !py-3 !text-sm">
              مشاهده آثار
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <Link
              href="/contact?subject=artist"
              className="btn-outline !px-7 !py-3 !text-sm !bg-[#f5ede0]/75 text-burgundy-800 hover:!bg-white"
            >
              پیوستن به هنرمندان
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* نقطه‌های اسلایدر */}
      {total > 1 && (
        <div className="absolute bottom-[5.5rem] sm:bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
          {slides.map((s, i) => (
            <button
              key={`${s.slug}-${i}`}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`نمایش اسلاید ${i + 1}`}
              aria-current={i === safeIndex}
              className={`rounded-full transition-all cursor-pointer ${
                i === safeIndex ? 'w-4 h-1.5 bg-burgundy-700' : 'w-1.5 h-1.5 bg-white/70 lg:bg-burgundy-300 hover:bg-burgundy-400'
              }`}
            />
          ))}
        </div>
      )}

      {/* عنوان اثر فعال، فقط برای صفحه‌خوان و عنوان کوچک گوشه تصویر */}
      {active && <span className="sr-only">{active.title}</span>}
    </section>
  );
}
