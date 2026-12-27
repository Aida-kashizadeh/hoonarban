'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, Loader2, Phone, ShieldAlert } from 'lucide-react';
import SiteHeader from '@/components/site/SiteHeader';
import CaptchaField, { type CaptchaValue } from '@/components/site/CaptchaField';
import OtpCodeInput from '@/components/site/OtpCodeInput';

// ورود هنرمند با شماره موبایل و کد پیامکی (ثبت‌نام خودکار برای شماره جدید)
export default function ArtistLoginPage() {
  const router = useRouter();
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [step, setStep] = useState<'phone' | 'code'>('phone');
  const [captcha, setCaptcha] = useState<CaptchaValue>({ token: '', answer: '' });
  const [captchaRefresh, setCaptchaRefresh] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // کاربری که از قبل وارد شده مستقیم به پنل می‌رود
  useEffect(() => {
    let ignore = false;
    fetch('/api/auth/me', { cache: 'no-store' })
      .then((res) => {
        if (!ignore && res.ok) router.replace('/artist');
      })
      .catch(() => undefined);
    return () => {
      ignore = true;
    };
  }, [router]);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch('/api/auth/otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, captchaToken: captcha.token, captchaAnswer: captcha.answer }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setStep('code');
      } else {
        setError(data.error || 'خطا در ارسال کد یکبار مصرف');
      }
      // هر کپچا فقط یک بار قابل استفاده است
      setCaptchaRefresh((n) => n + 1);
    } catch {
      setError('خطای اتصال به سرور');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch('/api/auth/otp', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, code }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        router.replace(data.hasArtist ? '/artist' : '/artist/join');
      } else {
        setError(data.error || 'کد وارد شده صحیح نیست');
      }
    } catch {
      setError('خطای اتصال به سرور');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen" dir="rtl">
      <SiteHeader />
      <main className="max-w-md mx-auto px-4 py-12">
        <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-500 hover:text-burgundy-700 mb-5">
          <ArrowRight className="w-4 h-4" />
          بازگشت به صفحه اصلی
        </Link>

        <div className="panel rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="text-center space-y-2">
            <span className="w-14 h-14 rounded-2xl bg-burgundy-700 text-gold-200 flex items-center justify-center mx-auto">
              <Phone className="w-6 h-6" />
            </span>
            <h1 className="text-xl font-black text-ink">ورود هنرمندان</h1>
            <p className="text-xs text-stone-500">با شماره موبایل وارد شوید یا ثبت‌نام کنید</p>
          </div>

          {error && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 p-3 rounded-xl text-xs flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {step === 'phone' ? (
            <form onSubmit={handleSendOtp} className="space-y-4 text-xs">
              <label className="block space-y-1.5">
                <span className="font-bold text-stone-700">شماره موبایل</span>
                <input
                  type="tel"
                  required
                  autoComplete="tel"
                  inputMode="numeric"
                  dir="ltr"
                  maxLength={11}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="09xxxxxxxxx"
                  className="input-soft text-center text-sm tracking-widest"
                />
              </label>
              <CaptchaField value={captcha} onChange={setCaptcha} refreshSignal={captchaRefresh} />
              <button type="submit" disabled={loading} className="btn-primary w-full">
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Phone className="w-4 h-4" />}
                دریافت کد پیامکی
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4 text-xs">
              <p className="text-stone-500 leading-relaxed">
                کد ۵ رقمی به شماره <span dir="ltr" className="font-bold text-ink">{phone}</span> پیامک شد.
              </p>
              <OtpCodeInput value={code} onChange={setCode} className="input-soft text-center text-lg tracking-[0.5em]" />
              <button type="submit" disabled={loading} className="btn-primary w-full">
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                تایید و ورود
              </button>
              <button
                type="button"
                onClick={() => {
                  setStep('phone');
                  setCode('');
                  setError(null);
                }}
                className="block mx-auto text-[11px] text-stone-500 hover:text-burgundy-700 cursor-pointer"
              >
                تغییر شماره موبایل
              </button>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}
