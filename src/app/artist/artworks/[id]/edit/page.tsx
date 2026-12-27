import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import ArtistArtworkForm from '@/components/site/ArtistArtworkForm';
import { requireArtist } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { decodeParam, safeImageList } from '@/lib/utils';
import { updateArtistArtwork } from '@/app/artist/actions';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'ویرایش اثر' };

export default async function EditArtistArtworkPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const artist = await requireArtist();
  const { id: rawId } = await params;
  const id = decodeParam(rawId);
  const sp = await searchParams;
  const error = typeof sp.error === 'string' ? sp.error : null;

  const artwork = await prisma.artwork.findUnique({ where: { id } });
  if (!artwork || artwork.artistId !== artist.artist.id) notFound();

  return (
    <div className="min-h-screen" dir="rtl">
      <SiteHeader />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-5">
        <Link href="/artist" className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-500 hover:text-burgundy-700">
          <ArrowRight className="w-4 h-4" />
          بازگشت به پنل هنرمند
        </Link>
        <h1 className="text-2xl font-black text-ink">ویرایش اثر</h1>
        <ArtistArtworkForm
          action={updateArtistArtwork}
          submitLabel="ذخیره تغییرات"
          error={error}
          initial={{
            id: artwork.id,
            title: artwork.title,
            category: artwork.category,
            medium: artwork.medium,
            dimensions: artwork.dimensions,
            year: artwork.year,
            price: artwork.price,
            description: artwork.description,
            images: safeImageList(artwork.images),
          }}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
