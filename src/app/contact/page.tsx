import React from 'react';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import ContactForm from '@/components/site/ContactForm';
import { SITE_INFO } from '@/lib/site-info';

export const metadata = { title: 'تماس با ما', description: 'ارتباط با تیم پشتیبانی هنربان.' };

const SUBJECTS: Record<string, string> = {
  artist: 'سلام، هنرمند هستم و می‌خواهم آثارم را در هنربان عرضه کنم.',
  commission: 'سلام، قصد سفارش اختصاصی یک اثر هنری را دارم. جزئیات درخواست من:',
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const subject = typeof sp.subject === 'string' ? sp.subject : '';
  const defaultMessage = SUBJECTS[subject] ?? '';

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-black text-ink">تماس با ما</h1>
          <p className="text-xs text-stone-500">پرسش، پیشنهاد یا درخواست همکاری دارید؟ برایمان بنویسید.</p>
        </div>
        <div className="gold-rule" />
        <div className="grid md:grid-cols-[1fr_16rem] gap-6 items-start">
          <ContactForm defaultMessage={defaultMessage} />
          <aside className="panel rounded-3xl p-6 space-y-3 text-xs text-stone-600">
            <h2 className="text-sm font-black text-ink">راه‌های ارتباطی</h2>
            <div className="gold-rule" />
            {SITE_INFO.supportPhone && <p>تلفن: <span dir="ltr">{SITE_INFO.supportPhone}</span></p>}
            {SITE_INFO.supportEmail && <p>ایمیل: <span dir="ltr">{SITE_INFO.supportEmail}</span></p>}
            {SITE_INFO.address && <p>نشانی: {SITE_INFO.address}</p>}
            {!SITE_INFO.supportPhone && !SITE_INFO.supportEmail && !SITE_INFO.address && (
              <p className="text-stone-500 leading-loose">از طریق فرم روبه‌رو پیام بفرستید؛ پاسخ را به همان راه ارتباطی که ثبت کرده‌اید دریافت می‌کنید.</p>
            )}
            <p className="text-stone-400 leading-relaxed pt-2">پاسخ‌گویی در روزهای کاری، حداکثر تا ۲۴ ساعت.</p>
          </aside>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
