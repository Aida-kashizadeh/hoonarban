import React from 'react';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';

export default function LegalShell({
  title,
  updatedAt,
  children,
}: {
  title: string;
  updatedAt: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-6">
        <h1 className="text-3xl font-black text-ink">{title}</h1>
        <div className="text-[11px] text-stone-400">آخرین به‌روزرسانی: {updatedAt}</div>
        <div className="gold-rule" />
        <div className="space-y-5 text-sm text-stone-700 leading-loose">{children}</div>
      </main>
      <SiteFooter />
    </div>
  );
}
