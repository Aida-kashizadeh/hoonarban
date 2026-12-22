import React from 'react';
import LegalShell from '@/components/site/LegalShell';
import { SITE_INFO } from '@/lib/site-info';

export const metadata = { title: 'قوانین و شرایط استفاده' };

export default function TermsPage() {
  return (
    <LegalShell title="قوانین و شرایط استفاده" updatedAt={SITE_INFO.legalUpdatedAt}>
      <p>
        استفاده از سامانه {SITE_INFO.name} ({SITE_INFO.domain}) به معنای پذیرش این قوانین است. لطفاً پیش از خرید یا سفارش
        اثر، این صفحه را با دقت مطالعه کنید.
      </p>
      <h2 className="text-lg font-black text-ink">۱. ماهیت خدمات</h2>
      <p>
        {SITE_INFO.name} یک بازار آنلاین برای معرفی و فروش آثار هنری است. خریدار با ثبت سفارش، درخواست خرید اثر را ثبت
        می‌کند و جزئیات پرداخت، بسته‌بندی و ارسال توسط تیم پشتیبانی هماهنگ می‌شود.
      </p>
      <h2 className="text-lg font-black text-ink">۲. قیمت و پرداخت</h2>
      <p>
        قیمت‌ها به تومان و شفاف نمایش داده می‌شوند. هزینه ارسال و بسته‌بندی (در صورت وجود) پیش از پرداخت نهایی اعلام
        می‌شود. سفارش پس از تایید پرداخت قطعی می‌شود.
      </p>
      <h2 className="text-lg font-black text-ink">۳. اصالت و سلامت اثر</h2>
      <p>
        مسئولیت اصالت اثر بر عهده هنرمند یا گالری عرضه‌کننده است و {SITE_INFO.name} آن را در حد امکان بررسی و تایید
        می‌کند. اثر در بسته‌بندی ایمن ارسال می‌شود و خریدار موظف است هنگام تحویل، سلامت بسته را بررسی کند.
      </p>
      <h2 className="text-lg font-black text-ink">۴. انصراف و مرجوعی</h2>
      <p>
        درخواست انصراف یا مرجوعی باید در اسرع وقت و پیش از ارسال با پشتیبانی اعلام شود. پس از ارسال، شرایط مرجوعی
        بر اساس وضعیت اثر و توافق با فروشنده بررسی می‌شود.
      </p>
      <h2 className="text-lg font-black text-ink">۵. حقوق آثار</h2>
      <p>
        حق مالکیت معنوی و حق نشر آثار متعلق به هنرمند است. خریدار مالک نسخه خریداری‌شده است و بازتولید یا انتشار تجاری
        اثر بدون اجازه هنرمند مجاز نیست.
      </p>
      <h2 className="text-lg font-black text-ink">۶. تغییر قوانین</h2>
      <p>
        {SITE_INFO.name} می‌تواند این قوانین را به‌روزرسانی کند؛ نسخه معتبر همیشه در همین صفحه در دسترس است.
      </p>
    </LegalShell>
  );
}
