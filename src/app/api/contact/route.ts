import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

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

  const name = str(body.name);
  const contact = str(body.contact);
  const message = str(body.message);

  if (name.length < 2 || name.length > 100) {
    return NextResponse.json({ error: 'نام را وارد کنید.' }, { status: 400 });
  }
  if (contact.length < 3 || contact.length > 200) {
    return NextResponse.json({ error: 'موبایل یا ایمیل معتبر وارد کنید.' }, { status: 400 });
  }
  if (message.length < 5 || message.length > 3000) {
    return NextResponse.json({ error: 'متن پیام را کامل‌تر بنویسید.' }, { status: 400 });
  }

  await prisma.contactMessage.create({ data: { name, contact, message } });
  return NextResponse.json({ ok: true }, { status: 201 });
}
