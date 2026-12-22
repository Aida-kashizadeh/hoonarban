import React from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import { prisma } from '@/lib/prisma';
import { toPersianDigits } from '@/lib/utils';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'درباره ما', description: 'درباره هنربان؛ بازار آنلاین هنر برای هنرمندان، گالری‌ها و دوستداران هنر.' };

export default async function AboutPage() {
  const [artworks, artists] = await Promise.all([
    prisma.artwork.count({ where: { status: 'PUBLISHED' } }),
    prisma.artistProfile.count(),
  ]);

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-12">
        <section className="space-y-4 text-center max-w-2xl mx-auto">
          <span className="chip">درباره هنربان</span>
          <h1 className="text-3xl sm:text-4xl font-black text-ink leading-snug">هنر، در دسترس شما</h1>
          <p className="text-sm text-stone-600 leading-loose">
            هنربان بستری برای کشف، خرید و سفارش آثار هنری اصیل است؛ جایی که هنرمندان و گالری‌های ایرانی آثارشان را با
            روایت و قیمت شفاف عرضه می‌کنند و دوستداران هنر می‌توانند آگاهانه و با اطمینان انتخاب کنند.
          </p>
        </section>

        <div className="gold-rule" />

        <section className="grid sm:grid-cols-3 gap-5 text-center">
          <div className="card rounded-3xl p-8">
            <div className="text-3xl font-black text-burgundy-700">{toPersianDigits(artworks)}</div>
            <div className="text-xs text-stone-500 mt-2">اثر هنری منتشرشده</div>
          </div>
          <div className="card rounded-3xl p-8">
            <div className="text-3xl font-black text-burgundy-700">{toPersianDigits(artists)}</div>
            <div className="text-xs text-stone-500 mt-2">هنرمند همکار</div>
          </div>
          <div className="card rounded-3xl p-8">
            <div className="text-3xl font-black text-burgundy-700">۱۰۰٪</div>
            <div className="text-xs text-stone-500 mt-2">قیمت شفاف و بدون واسطه</div>
          </div>
        </section>

        <section className="grid md:grid-cols-3 gap-5">
          {[
            { title: 'کشف آگاهانه', text: 'هر اثر با تکنیک، ابعاد، سال خلق و داستان هنرمندش معرفی می‌شود تا انتخاب شما آگاهانه باشد.' },
            { title: 'حمایت از هنرمندان', text: 'هنرمندان و گالری‌ها آثارشان را مستقیم عرضه می‌کنند و سهم بیشتری از فروش به خودشان می‌رسد.' },
            { title: 'اعتماد در خرید', text: 'اصالت آثار تایید می‌شود و ارسال و بسته‌بندی ایمن پس از تایید سفارش هماهنگ می‌گردد.' },
          ].map((v) => (
            <div key={v.title} className="panel rounded-3xl p-6 space-y-2">
              <h2 className="text-sm font-black text-ink">{v.title}</h2>
              <p className="text-xs text-stone-600 leading-loose">{v.text}</p>
            </div>
          ))}
        </section>

        <section className="rounded-4xl bg-burgundy-700 text-white p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="space-y-1">
            <h2 className="text-xl font-black">هنرمند یا گالری هستید؟</h2>
            <p className="text-xs text-white/80">برای عرضه آثارتان در هنربان با ما همکاری کنید.</p>
          </div>
          <Link href="/contact?subject=artist" className="inline-flex items-center gap-2 bg-white text-burgundy-700 font-black px-6 py-3.5 rounded-full text-sm hover:bg-gold-50 transition">
            درخواست همکاری
          </Link>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
