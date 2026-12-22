import type { Metadata } from 'next';
import { Vazirmatn } from 'next/font/google';
import './globals.css';

const vazir = Vazirmatn({
  subsets: ['arabic'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-vazir',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL || 'https://hoonarban.ir'),
  title: {
    default: 'هنربان | بازار آنلاین آثار هنری',
    template: '%s | هنربان',
  },
  description:
    'کشف، خرید و سفارش آثار هنری اصیل از هنرمندان و گالری‌های ایران؛ نقاشی، خوشنویسی، عکاسی، مجسمه‌سازی و هنر دیجیتال با قیمت شفاف.',
  applicationName: 'هنربان',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl" className={vazir.variable}>
      <body className="font-sans antialiased text-ink min-h-screen">{children}</body>
    </html>
  );
}
