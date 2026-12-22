import React from 'react';
import { CalendarDays, MapPin } from 'lucide-react';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import { prisma } from '@/lib/prisma';
import { formatJalali } from '@/lib/utils';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'نمایشگاه‌ها', description: 'نمایشگاه‌های هنری پیش‌رو و جاری در گالری‌های همکار هنربان.' };

export default async function ExhibitionsPage() {
  const exhibitions = await prisma.exhibition.findMany({ orderBy: { startsOn: 'asc' } });
  const now = Date.now();
  const upcoming = exhibitions.filter((e) => (e.endsOn ?? e.startsOn).getTime() >= now);
  const past = exhibitions.filter((e) => (e.endsOn ?? e.startsOn).getTime() < now);

  const Card = ({ ex }: { ex: (typeof exhibitions)[number] }) => (
    <article className="card rounded-3xl overflow-hidden">
      <div className="aspect-[16/9] bg-gold-50 overflow-hidden">
        {ex.imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={ex.imageUrl} alt={ex.title} className="w-full h-full object-cover" />
        )}
      </div>
      <div className="p-6 space-y-3">
        <h2 className="text-lg font-black text-ink">{ex.title}</h2>
        <div className="flex flex-wrap gap-4 text-[11px] text-stone-500">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-gold-600" />
            {ex.venue} • {ex.city}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="w-3.5 h-3.5 text-gold-600" />
            از {formatJalali(ex.startsOn)}
            {ex.endsOn ? ` تا ${formatJalali(ex.endsOn)}` : ''}
          </span>
        </div>
        {ex.description && <p className="text-xs text-stone-600 leading-loose">{ex.description}</p>}
      </div>
    </article>
  );

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
        <div className="space-y-2">
          <h1 className="text-3xl font-black text-ink">نمایشگاه‌ها</h1>
          <p className="text-xs text-stone-500">نمایشگاه‌های پیش‌رو، جاری و برگزارشده در گالری‌های همکار</p>
        </div>
        <div className="gold-rule" />

        <section className="space-y-5">
          <h2 className="text-xl font-black text-ink">پیش‌رو و جاری</h2>
          {upcoming.length === 0 ? (
            <div className="panel rounded-3xl p-10 text-center text-xs text-stone-500">نمایشگاه پیش‌رویی ثبت نشده است.</div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {upcoming.map((ex) => <Card key={ex.id} ex={ex} />)}
            </div>
          )}
        </section>

        {past.length > 0 && (
          <section className="space-y-5">
            <h2 className="text-xl font-black text-ink">برگزارشده</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 opacity-80">
              {past.map((ex) => <Card key={ex.id} ex={ex} />)}
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
