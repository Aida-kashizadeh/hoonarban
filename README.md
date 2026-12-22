# هنربان (Hoonarban)

بازار آنلاین کشف، خرید و سفارش آثار هنری — پروژه مستقل از رویدادبان با هویت بصری برندبوک BAN.

## پشته فنی

- Next.js 16 (App Router) + React 19 + Tailwind CSS 4
- Prisma 7 + MySQL/MariaDB از طریق `@prisma/adapter-mariadb`
- فونت وزیرمتن با `next/font/google`

## راه‌اندازی

1. وابستگی‌ها:
   ```bash
   npm install
   ```
2. فایل `.env` را از `.env.example` بسازید و `DATABASE_URL` و `APP_URL` را تنظیم کنید.
3. ساخت جدول‌ها و داده‌های نمونه:
   ```bash
   npm run db:push
   npm run db:seed
   ```
4. اجرا:
   ```bash
   npm run dev      # توسعه
   npm run build && npm start   # تولید
   ```

## صفحات

- `/` خانه (آثار منتخب، هنرمندان، نمایشگاه‌ها، ژورنال)
- `/artworks` و `/artworks/[slug]` کاوش و جزئیات اثر
- `/artists` و `/artists/[slug]` فهرست و پروفایل هنرمندان
- `/exhibitions` نمایشگاه‌ها
- `/journal` و `/journal/[slug]` ژورنال
- `/cart`، `/checkout` و `/orders/[code]` سبد خرید، ثبت سفارش و پیگیری
- `/about`، `/contact`، `/terms`، `/privacy`

## API

- `POST /api/orders` ثبت سفارش (قیمت‌ها سمت سرور از دیتابیس محاسبه می‌شود)
- `POST /api/contact` ثبت پیام تماس

## ساختار

- `src/app` صفحات و مسیرهای API
- `src/components/site` کامپوننت‌های مشترک
- `src/lib` دیتابیس، ابزارها و سبد خرید
- `prisma/schema.prisma` و `prisma/seed.ts`

## رنگ‌های برند

- اصلی (شرابی): `#651F32`
- مکمل (شامپاینی): `#D8C8A8`
- طلایی: `#B69A62`
- زمینه (استخوانی): `#F5F1E8`
- متن: `#242424`
