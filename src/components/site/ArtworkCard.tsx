import React from 'react';
import Link from 'next/link';
import { getCategory } from '@/lib/categories';
import { formatToman, safeImageList } from '@/lib/utils';

export interface ArtworkCardData {
  slug: string;
  title: string;
  price: number;
  category: string;
  images?: unknown;
  artistName?: string | null;
  artistSlug?: string | null;
}

export default function ArtworkCard({ artwork }: { artwork: ArtworkCardData }) {
  const category = getCategory(artwork.category);
  const image = safeImageList(artwork.images)[0];

  return (
    <article className="group flex flex-col">
      <Link href={`/artworks/${artwork.slug}`} className="block art-frame overflow-hidden">
        <div className="aspect-[4/5] overflow-hidden bg-gold-50">
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={image}
              alt={artwork.title}
              loading="lazy"
              className="w-full h-full object-cover transition duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gold-500 text-xs">بدون تصویر</div>
          )}
        </div>
      </Link>
      <div className="pt-4 px-1 space-y-1">
        <span className="text-[10px] font-bold tracking-wide text-gold-700">{category.label}</span>
        <Link href={`/artworks/${artwork.slug}`}>
          <h3 className="text-sm font-black text-ink leading-snug line-clamp-2 group-hover:text-burgundy-700 transition">
            {artwork.title}
          </h3>
        </Link>
        {artwork.artistName && (
          <p className="text-[11px] text-stone-500">
            {artwork.artistSlug ? (
              <Link href={`/artists/${artwork.artistSlug}`} className="hover:text-burgundy-700">
                {artwork.artistName}
              </Link>
            ) : (
              artwork.artistName
            )}
          </p>
        )}
        <p className="text-xs font-black text-burgundy-700 pt-1">{formatToman(artwork.price)}</p>
      </div>
    </article>
  );
}
