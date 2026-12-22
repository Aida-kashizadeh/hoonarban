import React from 'react';
import { notFound } from 'next/navigation';
import { BadgeCheck, MapPin } from 'lucide-react';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import ArtworkCard from '@/components/site/ArtworkCard';
import { prisma } from '@/lib/prisma';
import { decodeParam } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function ArtistPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug: rawSlug } = await params;
  const slug = decodeParam(rawSlug);

  const artist = await prisma.artistProfile.findUnique({
    where: { slug },
    include: {
      artworks: { where: { status: 'PUBLISHED' }, orderBy: { createdAt: 'desc' } },
    },
  });
  if (!artist) notFound();

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
        <section className="panel rounded-4xl p-8 sm:p-10 flex flex-col sm:flex-row gap-6 items-start">
          <span className="w-24 h-24 rounded-full bg-burgundy-700 text-gold-200 flex items-center justify-center font-black text-3xl shrink-0">
            {artist.displayName.slice(0, 1)}
          </span>
          <div className="space-y-3 flex-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black text-ink">{artist.displayName}</h1>
              {artist.verified && <BadgeCheck className="w-5 h-5 text-gold-600" />}
            </div>
            {artist.city && (
              <div className="flex items-center gap-1.5 text-xs text-stone-500">
                <MapPin className="w-3.5 h-3.5 text-gold-600" />
                {artist.city}
              </div>
            )}
            {artist.bio && <p className="text-xs sm:text-sm text-stone-600 leading-loose max-w-2xl">{artist.bio}</p>}
            <div className="text-[11px] font-bold text-gold-700">{artist.artworks.length.toLocaleString('fa-IR')} اثر منتشرشده</div>
          </div>
        </section>

        {artist.artworks.length === 0 ? (
          <div className="panel rounded-3xl p-12 text-center text-xs text-stone-500">این هنرمند هنوز اثری منتشر نکرده است.</div>
        ) : (
          <section className="space-y-6">
            <h2 className="text-xl font-black text-ink">آثار این هنرمند</h2>
            <div className="gold-rule" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
              {artist.artworks.map((a) => (
                <ArtworkCard
                  key={a.id}
                  artwork={{
                    slug: a.slug,
                    title: a.title,
                    price: a.price,
                    category: a.category,
                    images: a.images,
                    artistName: artist.displayName,
                    artistSlug: artist.slug,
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
