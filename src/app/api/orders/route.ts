import { NextResponse } from 'next/server';
import { randomBytes } from 'crypto';
import { prisma } from '@/lib/prisma';

const PERSIAN_DIGITS: Record<string, string> = {
  '۰': '0', '۱': '1', '۲': '2', '۳': '3', '۴': '4', '۵': '5', '۶': '6', '۷': '7', '۸': '8', '۹': '9',
  '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4', '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9',
};

function normalizeDigits(value: string): string {
  return value.replace(/[۰-۹٠-٩]/g, (d) => PERSIAN_DIGITS[d] ?? d).replace(/[^\d]/g, '');
}

function str(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'درخواست نامعتبر است.' }, { status: 400 });
  }

  const customerName = str(body.customerName);
  const phoneRaw = str(body.phone);
  const phone = normalizeDigits(phoneRaw);
  const city = str(body.city);
  const address = str(body.address);
  const postalCode = normalizeDigits(str(body.postalCode));
  const note = str(body.note);

  if (customerName.length < 2 || customerName.length > 100) {
    return NextResponse.json({ error: 'نام و نام خانوادگی را کامل وارد کنید.' }, { status: 400 });
  }
  if (!/^09\d{9}$/.test(phone)) {
    return NextResponse.json({ error: 'شماره موبایل معتبر نیست (مثال: ۰۹۱۲۳۴۵۶۷۸۹).' }, { status: 400 });
  }
  if (city.length < 2 || city.length > 100) {
    return NextResponse.json({ error: 'نام شهر را وارد کنید.' }, { status: 400 });
  }
  if (address.length < 5 || address.length > 600) {
    return NextResponse.json({ error: 'نشانی کامل را وارد کنید.' }, { status: 400 });
  }
  if (postalCode && postalCode.length > 10) {
    return NextResponse.json({ error: 'کد پستی معتبر نیست.' }, { status: 400 });
  }
  if (note.length > 500) {
    return NextResponse.json({ error: 'توضیحات بیش از حد طولانی است.' }, { status: 400 });
  }

  const rawItems = Array.isArray(body.items) ? body.items : [];
  const slugs = Array.from(
    new Set(
      rawItems
        .map((i) => (i && typeof i === 'object' ? str((i as Record<string, unknown>).slug) : ''))
        .filter((s) => s.length > 0 && s.length <= 200),
    ),
  );

  if (slugs.length === 0) {
    return NextResponse.json({ error: 'سبد خرید خالی است.' }, { status: 400 });
  }
  if (slugs.length > 20) {
    return NextResponse.json({ error: 'تعداد اقلام سفارش بیش از حد مجاز است.' }, { status: 400 });
  }

  const artworks = await prisma.artwork.findMany({
    where: { slug: { in: slugs }, status: 'PUBLISHED' },
    select: { id: true, slug: true, title: true, price: true },
  });
  if (artworks.length !== slugs.length) {
    return NextResponse.json({ error: 'یکی از آثار انتخاب‌شده دیگر در دسترس نیست. سبد خرید را به‌روزرسانی کنید.' }, { status: 400 });
  }

  const total = artworks.reduce((sum, a) => sum + a.price, 0);
  let code = '';
  for (let attempt = 0; attempt < 5; attempt++) {
    const candidate = `HB-${randomBytes(4).toString('hex').toUpperCase()}`;
    const exists = await prisma.order.findUnique({ where: { code: candidate }, select: { id: true } });
    if (!exists) {
      code = candidate;
      break;
    }
  }
  if (!code) {
    return NextResponse.json({ error: 'ثبت سفارش انجام نشد. دوباره تلاش کنید.' }, { status: 500 });
  }

  const order = await prisma.order.create({
    data: {
      code,
      customerName,
      phone,
      city,
      address,
      postalCode: postalCode || null,
      note: note || null,
      total,
      items: {
        create: artworks.map((a) => ({ artworkId: a.id, title: a.title, price: a.price })),
      },
    },
  });

  return NextResponse.json({ code: order.code, total: order.total }, { status: 201 });
}
