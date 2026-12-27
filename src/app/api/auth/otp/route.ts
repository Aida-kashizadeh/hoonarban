import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sendOtpSms } from '@/lib/sms';
import { createOtp, discardOtp, otpBlockReason, recordOtpSent, verifyOtp } from '@/lib/otp';
import { setUserSession } from '@/lib/session';
import { getAppHost, normalizeDigits, normalizePhone } from '@/lib/phone';
import { verifyCaptcha } from '@/lib/captcha';

// ۱. ارسال کد تایید به شماره موبایل هنرمند
export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { phone?: string; captchaToken?: string; captchaAnswer?: string };
    const phone = normalizePhone(body.phone);

    if (!phone) {
      return NextResponse.json({ error: 'شماره موبایل نامعتبر است' }, { status: 400 });
    }

    // جلوگیری از ارسال انبوه پیامک توسط ربات‌ها
    if (!verifyCaptcha(body.captchaToken, body.captchaAnswer)) {
      return NextResponse.json({ error: 'کد امنیتی (تصویر) اشتباه یا منقضی شده است.', captcha: true }, { status: 400 });
    }

    const blocked = otpBlockReason(phone);
    if (blocked) {
      return NextResponse.json({ error: blocked }, { status: 429 });
    }

    const code = createOtp(phone);
    try {
      await sendOtpSms(phone, code, getAppHost(req));
      recordOtpSent(phone);
    } catch (smsError) {
      discardOtp(phone);
      throw smsError;
    }

    return NextResponse.json({ message: 'کد ارسال شد' });
  } catch (error: unknown) {
    console.error('OTP POST Error:', error);
    const message = error instanceof Error ? error.message : 'خطا در ارسال پیامک';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

// ۲. تایید کد و ورود/ثبت‌نام کاربر
export async function PUT(req: Request) {
  try {
    const body = (await req.json()) as { phone?: string; code?: string };
    const phone = normalizePhone(body.phone);
    const code = body.code ? normalizeDigits(body.code.trim()) : undefined;

    if (!phone || !code) {
      return NextResponse.json({ error: 'شماره موبایل و کد الزامی هستند' }, { status: 400 });
    }

    if (!verifyOtp(phone, code)) {
      return NextResponse.json({ error: 'کد منقضی شده یا اشتباه است' }, { status: 400 });
    }

    const user = await prisma.user.upsert({
      where: { phone },
      update: {},
      create: {
        phone,
        name: `کاربر ${phone.slice(-4)}`,
        role: 'CUSTOMER',
      },
      select: { id: true, name: true, phone: true, artist: { select: { slug: true, displayName: true } } },
    });

    await setUserSession(user.id);

    return NextResponse.json({ success: true, hasArtist: Boolean(user.artist), artist: user.artist ?? null });
  } catch (error: unknown) {
    console.error('OTP PUT Error:', error);
    return NextResponse.json({ error: 'خطای سرور' }, { status: 500 });
  }
}
