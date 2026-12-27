import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, BadgeCheck, Package, ShieldCheck } from 'lucide-react';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import ArtworkCard from '@/components/site/ArtworkCard';
import AddToCartButton from '@/components/site/AddToCartButton';
import { prisma } from '@/lib/prisma';
import { getCategory } from '@/lib/categories';
import { decodeParam, formatToman, safeImageList } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function ArtworkDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug: rawSlug } = await params;
  const slug = decodeParam(rawSlug);

  const artwork = await prisma.artwork.findUnique({
    where: { slug },
    include: { artist: true, gallery: true },
  });

  if (!artwork || (artwork.status !== 'PUBLISHED' && artwork.status !== 'SOLD')) notFound();

  const category = getCategory(artwork.category);
  const CategoryIcon = category.icon;
  const images = safeImageList(artwork.images);
  const mainImage = images[0];

  const related = await prisma.artwork.findMany({
    where: { status: 'PUBLISHED', id: { not: artwork.id }, OR: [{ artistId: artwork.artistId }, { category: artwork.category }] },
    include: { artist: true },
    take: 4,
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-12">
        <nav className="flex items-center gap-2 text-[11px] text-stone-500">
          <Link href="/" className="hover:text-burgundy-700">خانه</Link>
          <span>/</span>
          <Link href="/artworks" className="hover:text-burgundy-700">آثار هنری</Link>
          <span>/</span>
          <span className="text-ink">{artwork.title}</span>
        </nav>

        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-12 items-start">
          <div className="space-y-4">
            <div className="art-frame">
              <div className="aspect-[4/5] overflow-hidden bg-gold-50">
                {mainImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={mainImage} alt={artwork.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs text-stone-400">بدون تصویر</div>
                )}
              </div>
            </div>
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {images.map((img, i) => (
                  <div key={i} className="art-frame p-1">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img} alt={`${artwork.title} ${i + 1}`} className="aspect-square w-full object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="space-y-3">
              <span className="chip">
                <CategoryIcon className="w-3.5 h-3.5" />
                {category.label}
              </span>
              <h1 className="text-3xl font-black text-ink leading-snug">{artwork.title}</h1>
              <Link href={`/artists/${artwork.artist.slug}`} className="inline-flex items-center gap-1.5 text-sm text-stone-600 hover:text-burgundy-700">
                <span>{artwork.artist.displayName}</span>
                {artwork.artist.verified && <BadgeCheck className="w-4 h-4 text-gold-600" />}
              </Link>
            </div>

            <div className="gold-rule" />

            <div className="flex items-end justify-between gap-4">
              <div>
                <div className="text-[11px] text-stone-500">قیمت اثر</div>
                <div className="text-2xl font-black text-burgundy-700">{formatToman(artwork.price)}</div>
              </div>
              {artwork.status === 'SOLD' && (
                <span className="text-xs font-bold text-white bg-stone-500 px-3 py-1.5 rounded-full">فروخته شده</span>
              )}
            </div>

            {artwork.status === 'PUBLISHED' ? (
              <AddToCartButton
                item={{
                  slug: artwork.slug,
                  title: artwork.title,
                  artist: artwork.artist.displayName,
                  price: artwork.price,
                  image: mainImage,
                }}
              />
            ) : (
              <p className="text-xs text-stone-500">این اثر در حال حاضر قابل خرید نیست.</p>
            )}

            <dl className="grid grid-cols-2 gap-4 text-xs panel rounded-2xl p-5">
              <div>
                <dt className="text-stone-500">تکنیک</dt>
                <dd className="font-bold text-ink mt-0.5">{artwork.medium}</dd>
              </div>
              {artwork.dimensions && (
                <div>
                  <dt className="text-stone-500">ابعاد</dt>
                  <dd className="font-bold text-ink mt-0.5">{artwork.dimensions}</dd>
                </div>
              )}
              {artwork.year && (
                <div>
                  <dt className="text-stone-500">سال خلق</dt>
                  <dd className="font-bold text-ink mt-0.5">{artwork.year.toLocaleString('fa-IR')}</dd>
                </div>
              )}
              {artwork.gallery && (
                <div>
                  <dt className="text-stone-500">گالری</dt>
                  <dd className="font-bold text-ink mt-0.5">{artwork.gallery.name}</dd>
                </div>
              )}
            </dl>

            {artwork.description && (
              <div className="space-y-2">
                <h2 className="text-sm font-black text-ink">درباره اثر</h2>
                <p className="text-xs text-stone-600 leading-loose whitespace-pre-line">{artwork.description}</p>
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-3 text-[11px] text-stone-600">
              <div className="panel rounded-2xl p-4 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                <span>اصالت اثر توسط هنرمند یا گالری همکار تایید می‌شود.</span>
              </div>
              <div className="panel rounded-2xl p-4 flex items-start gap-2">
                <Package className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                <span>بسته‌بندی ایمن و ارسال هماهنگ‌شده پس از تایید سفارش.</span>
              </div>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="space-y-6">
            <div className="flex items-end justify-between gap-3">
              <h2 className="text-xl font-black text-ink">آثار مرتبط</h2>
              <Link href="/artworks" className="text-xs font-bold text-burgundy-700 hover:underline inline-flex items-center gap-1">
                همه آثار
                <ArrowRight className="w-3.5 h-3.5 rotate-180" />
              </Link>
            </div>
            <div className="gold-rule" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
              {related.map((a) => (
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
      </main>
      <SiteFooter />
    </div>
  );
}
