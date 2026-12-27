import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ExternalLink, Plus, Sparkles, Wallet } from 'lucide-react';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import ArtistLogoutButton from '@/components/site/ArtistLogoutButton';
import { requireArtist } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { getSettings } from '@/lib/settings';
import { formatToman, safeImageList } from '@/lib/utils';
import { deleteArtistArtwork } from '@/app/artist/actions';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'پنل هنرمند' };

const STATUS_LABELS: Record<string, string> = {
  DRAFT: 'در انتظار پرداخت هزینه انتشار',
  PENDING: 'در انتظار تایید مدیر',
  PUBLISHED: 'منتشرشده',
  SOLD: 'فروخته شده',
  ARCHIVED: 'بایگانی',
};

const STATUS_STYLES: Record<string, string> = {
  DRAFT: 'bg-amber-50 text-warning border-amber-200',
  PENDING: 'bg-sky-50 text-info border-sky-200',
  PUBLISHED: 'bg-green-50 text-success border-green-200',
  SOLD: 'bg-stone-100 text-stone-600 border-stone-200',
  ARCHIVED: 'bg-stone-100 text-stone-400 border-stone-200',
};

export default async function ArtistPanelPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const artist = await requireArtist();
  const [artworks, settings] = await Promise.all([
    prisma.artwork.findMany({ where: { artistId: artist.artist.id }, orderBy: { createdAt: 'desc' } }),
    getSettings(),
  ]);

  const count = (status: string) => artworks.filter((a) => a.status === status).length;
  const payError = typeof sp.payError === 'string' ? sp.payError : '';
  const generalError = typeof sp.error === 'string' ? sp.error : '';

  return (
    <div className="min-h-screen" dir="rtl">
      <SiteHeader />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-ink">پنل هنرمند</h1>
            <p className="text-xs text-stone-500 mt-1">
              خوش آمدید، <span className="font-bold text-burgundy-700">{artist.artist.displayName}</span>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link href={`/artists/${artist.artist.slug}`} className="btn-outline text-xs">
              <ExternalLink className="w-3.5 h-3.5" />
              صفحه عمومی من
            </Link>
            <Link href="/artist/profile" className="btn-outline text-xs">
              ویرایش پروفایل
            </Link>
            <ArtistLogoutButton />
          </div>
        </div>

        {/* پیام‌های نتیجه */}
        {sp.pay === 'success' && (
          <div className="bg-green-50 border border-green-200 text-success text-xs rounded-xl px-4 py-3">
            پرداخت با موفقیت انجام شد.{' '}
            {sp.purpose === 'FEATURED'
              ? 'اثر شما در صفحات اول (بخش ویژه) نمایش داده می‌شود.'
              : 'اثر شما برای تایید به مدیر ارسال شد و پس از تایید منتشر می‌شود.'}
          </div>
        )}
        {sp.pay === 'cancelled' && (
          <div className="bg-amber-50 border border-amber-200 text-warning text-xs rounded-xl px-4 py-3">
            پرداخت لغو شد. تا وقتی هزینه را پرداخت نکنید، آگهی منتشر نمی‌شود.
          </div>
        )}
        {sp.pay === 'failed' && (
          <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl px-4 py-3">
            پرداخت تایید نشد. اگر مبلغی از حساب شما کم شده، طبق قوانین درگاه به حسابتان برمی‌گردد.
          </div>
        )}
        {payError && <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl px-4 py-3">{payError}</div>}
        {generalError && <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl px-4 py-3">{generalError}</div>}
        {sp.created && (
          <div className="bg-green-50 border border-green-200 text-success text-xs rounded-xl px-4 py-3">
            اثر ثبت شد. برای نمایش در سایت، هزینه انتشار را پرداخت کنید.
          </div>
        )}
        {sp.saved && <div className="bg-green-50 border border-green-200 text-success text-xs rounded-xl px-4 py-3">تغییرات ذخیره شد.</div>}
        {sp.joined && <div className="bg-green-50 border border-green-200 text-success text-xs rounded-xl px-4 py-3">پروفایل هنرمند شما ساخته شد.</div>}
        {sp.deleted && <div className="bg-amber-50 border border-amber-200 text-warning text-xs rounded-xl px-4 py-3">اثر حذف شد.</div>}

        {/* خلاصه و هزینه‌ها */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { label: 'در انتظار پرداخت', value: count('DRAFT') },
            { label: 'در انتظار تایید مدیر', value: count('PENDING') },
            { label: 'منتشرشده', value: count('PUBLISHED') },
            { label: 'فروخته شده', value: count('SOLD') },
          ].map((c) => (
            <div key={c.label} className="card rounded-2xl p-4">
              <div className="text-2xl font-black text-ink">{c.value.toLocaleString('fa-IR')}</div>
              <div className="text-[11px] text-stone-500 mt-1">{c.label}</div>
            </div>
          ))}
        </div>

        <section className="panel rounded-2xl p-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-stone-600">
          <span className="inline-flex items-center gap-1.5 font-bold text-ink">
            <Wallet className="w-4 h-4 text-burgundy-700" />
            هزینه‌های فعلی:
          </span>
          <span>
            انتشار هر آگهی: <b className="text-burgundy-700">{formatToman(settings.listingFee)}</b>
          </span>
          <span>
            نمایش ویژه در صفحات اول: <b className="text-burgundy-700">{formatToman(settings.featuredFee)}</b>
          </span>
        </section>

        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-black text-ink">آثار من</h2>
          <Link href="/artist/artworks/new" className="btn-primary text-xs">
            <Plus className="w-4 h-4" />
            ثبت اثر جدید
          </Link>
        </div>

        {artworks.length === 0 ? (
          <div className="panel rounded-3xl p-10 text-center space-y-3">
            <p className="text-sm font-bold text-ink">هنوز اثری ثبت نکرده‌اید.</p>
            <Link href="/artist/artworks/new" className="btn-primary text-xs">
              <Plus className="w-4 h-4" />
              ثبت اولین اثر
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {artworks.map((a) => {
              const image = safeImageList(a.images)[0];
              const needsListing = a.status === 'DRAFT' && !a.listingPaidAt;
              const canFeature =
                !a.featuredPaidAt && !a.featured && Boolean(a.listingPaidAt) && (a.status === 'PENDING' || a.status === 'PUBLISHED');
              return (
                <article key={a.id} className="card rounded-2xl p-3 sm:p-4 flex flex-col sm:flex-row gap-4">
                  <div className="w-full sm:w-28 h-28 rounded-xl overflow-hidden bg-gold-50 border border-gold-300/40 shrink-0">
                    {image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={image} alt={a.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[10px] text-stone-400">بدون عکس</div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-black text-ink">{a.title}</h3>
                      <span className={`text-[10px] font-bold border rounded-full px-2 py-0.5 ${STATUS_STYLES[a.status] ?? 'bg-stone-100 text-stone-600'}`}>
                        {STATUS_LABELS[a.status] ?? a.status}
                      </span>
                      {a.featured && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-burgundy-700 bg-gold-100 border border-gold-300/50 rounded-full px-2 py-0.5">
                          <Sparkles className="w-3 h-3" />
                          ویژه
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-black text-burgundy-700">{formatToman(a.price)}</div>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {needsListing && (
                        <a href={`/api/pay/artwork/${a.id}?purpose=LISTING`} className="btn-primary !py-2 !px-4 !text-[11px]">
                          پرداخت هزینه انتشار ({formatToman(settings.listingFee)})
                        </a>
                      )}
                      {canFeature && (
                        <a href={`/api/pay/artwork/${a.id}?purpose=FEATURED`} className="btn-outline !py-2 !px-4 !text-[11px]">
                          <Sparkles className="w-3.5 h-3.5" />
                          نمایش ویژه در صفحات اول ({formatToman(settings.featuredFee)})
                        </a>
                      )}
                      <Link href={`/artist/artworks/${a.id}/edit`} className="text-[11px] font-bold text-stone-500 hover:text-burgundy-700 px-2">
                        ویرایش
                      </Link>
                      <form action={deleteArtistArtwork}>
                        <input type="hidden" name="id" value={a.id} />
                        <button type="submit" className="text-[11px] font-bold text-stone-400 hover:text-error px-2 cursor-pointer">
                          حذف
                        </button>
                      </form>
                      {(a.status === 'PUBLISHED' || a.status === 'SOLD') && (
                        <Link
                          href={`/artworks/${a.slug}`}
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-burgundy-700 hover:underline px-2"
                        >
                          مشاهده در سایت
                          <ArrowLeft className="w-3 h-3" />
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
