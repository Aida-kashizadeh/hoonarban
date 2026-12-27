import React from 'react';
import Link from 'next/link';
import { ArrowLeft, CalendarDays, MapPin } from 'lucide-react';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import HeroBanner, { type HeroSlide } from '@/components/site/HeroBanner';
import CategoryStrip from '@/components/site/CategoryStrip';
import ArtworkCarousel, { type CarouselArtwork } from '@/components/site/ArtworkCarousel';
import ExhibitionPromo from '@/components/site/ExhibitionPromo';
import ArtworkCard from '@/components/site/ArtworkCard';
import { prisma } from '@/lib/prisma';
import { formatJalali, safeImageList } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [featured, latest, artists, exhibitions, posts] = await Promise.all([
    prisma.artwork.findMany({
      where: { status: 'PUBLISHED', featured: true },
      include: { artist: true },
      orderBy: { createdAt: 'desc' },
      take: 8,
    }),
    prisma.artwork.findMany({
      where: { status: 'PUBLISHED' },
      include: { artist: true },
      orderBy: { createdAt: 'desc' },
      take: 8,
    }),
    prisma.artistProfile.findMany({
      include: { _count: { select: { artworks: { where: { status: 'PUBLISHED' } } } } },
      orderBy: { createdAt: 'asc' },
      take: 4,
    }),
    prisma.exhibition.findMany({ orderBy: { startsOn: 'asc' }, take: 3 }),
    prisma.journalPost.findMany({ orderBy: { publishedAt: 'desc' }, take: 3 }),
  ]);

  const showcase = featured.length > 0 ? featured : latest;

  // اسلایدهای بنر اصلی: تصویر نقاشی بنر + دو اثر برگزیده بعدی
  const heroSlides: HeroSlide[] = [
    {
      slug: showcase[0]?.slug ?? '',
      title: showcase[0]?.title ?? 'هنربان',
      image: '/images/hoonarban/hero-woman.jpg',
    },
    ...showcase.slice(1, 3).map((a) => ({
      slug: a.slug,
      title: a.title,
      image: safeImageList(a.images)[0],
    })),
  ];

  // کارت‌های اسلایدر «گزیده آثار هنری»
  const carousel: CarouselArtwork[] = showcase.slice(0, 8).map((a) => ({
    slug: a.slug,
    title: a.title,
    price: a.price,
    category: a.category,
    medium: a.medium,
    image: safeImageList(a.images)[0],
  }));

  // تصویر بنر نمایشگاه‌ها از نخستین نمایشگاه دارای تصویر
  const promoImage = exhibitions.map((e) => e.imageUrl).find((u): u is string => Boolean(u)) ?? null;

  return (
    <div className="min-h-screen">
      <SiteHeader />

      {/* بنر اصلی: عنوان، دکمه‌ها و تصویر آثار برگزیده */}
      <HeroBanner slides={heroSlides} />

      {/* نوار دسته‌بندی‌ها که روی لبه پایینی بنر نشسته */}
      <CategoryStrip />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 space-y-20 pt-12 pb-10">
        {/* گزیده آثار هنری + بنر نمایشگاه‌ها */}
        <div className="grid gap-6 lg:gap-8 lg:grid-cols-[1.75fr_1fr] items-start">
          <ArtworkCarousel artworks={carousel} />
          <ExhibitionPromo image={promoImage} />
        </div>

        {/* هنرمندان */}
        <section className="space-y-6">
          <div className="flex items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-black text-ink">هنرمندان</h2>
              <p className="text-xs text-stone-500 mt-1">با هنرمندان و داستان آثارشان آشنا شوید</p>
            </div>
            <Link href="/artists" className="btn-outline shrink-0 text-xs">
              همه هنرمندان
              <ArrowLeft className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="gold-rule" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {artists.map((artist) => (
              <Link key={artist.id} href={`/artists/${artist.slug}`} className="card rounded-2xl p-5 flex items-center gap-4 hover:border-burgundy-300 transition">
                <span className="w-14 h-14 rounded-full bg-burgundy-700 text-gold-200 flex items-center justify-center font-black text-lg shrink-0">
                  {artist.displayName.slice(0, 1)}
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-black text-ink truncate">{artist.displayName}</div>
                  <div className="text-[11px] text-stone-500">{artist.city || 'ایران'}</div>
                  <div className="text-[10px] text-gold-700 mt-1">{artist._count.artworks.toLocaleString('fa-IR')} اثر</div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* نمایشگاه‌ها */}
        {exhibitions.length > 0 && (
          <section className="space-y-6">
            <div className="flex items-end justify-between gap-3">
              <div>
                <h2 className="text-2xl font-black text-ink">نمایشگاه‌ها</h2>
                <p className="text-xs text-stone-500 mt-1">نمایشگاه‌های پیش‌رو در گالری‌های همکار</p>
              </div>
              <Link href="/exhibitions" className="btn-outline shrink-0 text-xs">
                همه نمایشگاه‌ها
                <ArrowLeft className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="gold-rule" />
            <div className="grid md:grid-cols-3 gap-5">
              {exhibitions.map((ex) => (
                <Link key={ex.id} href="/exhibitions" className="card rounded-2xl overflow-hidden group">
                  <div className="aspect-[16/9] bg-gold-50 overflow-hidden">
                    {ex.imageUrl && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={ex.imageUrl} alt={ex.title} className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-500" />
                    )}
                  </div>
                  <div className="p-5 space-y-2">
                    <h3 className="text-sm font-black text-ink group-hover:text-burgundy-700">{ex.title}</h3>
                    <div className="flex items-center gap-1.5 text-[11px] text-stone-500">
                      <MapPin className="w-3.5 h-3.5 text-gold-600" />
                      {ex.venue} • {ex.city}
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] text-stone-500">
                      <CalendarDays className="w-3.5 h-3.5 text-gold-600" />
                      از {formatJalali(ex.startsOn)}
                      {ex.endsOn ? ` تا ${formatJalali(ex.endsOn)}` : ''}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* همه آثار */}
        {latest.length > 0 && (
          <section className="space-y-6">
            <div className="flex items-end justify-between gap-3">
              <div>
                <h2 className="text-2xl font-black text-ink">تازه‌ترین آثار</h2>
                <p className="text-xs text-stone-500 mt-1">آخرین آثار منتشرشده هنرمندان هنربان</p>
              </div>
              <Link href="/artworks" className="btn-outline shrink-0 text-xs">
                همه آثار
                <ArrowLeft className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="gold-rule" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
              {latest.map((a) => (
                <ArtworkCard
                  key={a.id}
                  artwork={{
                    slug: a.slug,
                    title: a.title,
                    price: a.price,
                    category: a.category,
                    images: a.images,
                    artistName: a.artist.displayName,
                    artistSlug: a.artist.slug,
                  }}
                />
              ))}
            </div>
          </section>
        )}

        {/* مجله هنر */}
        {posts.length > 0 && (
          <section className="space-y-6">
            <div className="flex items-end justify-between gap-3">
              <div>
                <h2 className="text-2xl font-black text-ink">مجله هنر</h2>
                <p className="text-xs text-stone-500 mt-1">یادداشت‌هایی درباره هنر، هنرمندان و شیوه خرید اثر</p>
              </div>
              <Link href="/journal" className="btn-outline shrink-0 text-xs">
                همه مطالب
                <ArrowLeft className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="gold-rule" />
            <div className="grid md:grid-cols-3 gap-5">
              {posts.map((post) => (
                <Link key={post.id} href={`/journal/${post.slug}`} className="card rounded-2xl p-6 space-y-2 hover:border-burgundy-300 transition">
                  <div className="text-[10px] text-gold-700 font-bold">{formatJalali(post.publishedAt)}</div>
                  <h3 className="text-sm font-black text-ink leading-snug">{post.title}</h3>
                  {post.excerpt && <p className="text-xs text-stone-500 leading-relaxed line-clamp-3">{post.excerpt}</p>}
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* فراخوان هنرمندان */}
        <section className="rounded-4xl bg-burgundy-700 text-white p-8 sm:p-12 relative overflow-hidden">
          <div className="absolute -left-10 -bottom-16 w-64 h-64 rounded-full bg-gold-500/20 blur-2xl" aria-hidden="true" />
          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <span className="text-[11px] font-bold text-gold-300 tracking-wide">برای هنرمندان و گالری‌ها</span>
              <h2 className="text-2xl sm:text-3xl font-black leading-snug">آثارتان را در هنربان عرضه کنید</h2>
              <p className="text-sm text-white/80 leading-relaxed">
                پروفایل هنرمند، مدیریت آثار و سفارش‌ها، و رسیدن به مخاطبانی که به دنبال هنر اصیل هستند.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact?subject=artist" className="inline-flex items-center gap-2 bg-white text-burgundy-700 font-black px-6 py-3.5 rounded-full text-sm hover:bg-gold-50 transition">
                درخواست همکاری
              </Link>
              <Link href="/about" className="inline-flex items-center gap-2 border border-white/30 text-white font-bold px-5 py-3.5 rounded-full text-sm hover:bg-white/10 transition">
                درباره هنربان
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
