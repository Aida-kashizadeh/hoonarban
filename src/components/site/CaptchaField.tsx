'use client';

import React, { useEffect, useState } from 'react';
import { Loader2, RefreshCw } from 'lucide-react';

export interface CaptchaValue {
  token: string;
  answer: string;
}

interface CaptchaFieldProps {
  value: CaptchaValue;
  onChange: (value: CaptchaValue) => void;
  // با تغییر این عدد، تصویر جدیدی گرفته می‌شود (مثلاً بعد از پاسخ اشتباه)
  refreshSignal?: number;
}

// کپچای تصویری؛ قبل از ارسال کد پیامکی باید حل شود
export default function CaptchaField({ value, onChange, refreshSignal = 0 }: CaptchaFieldProps) {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [localRefresh, setLocalRefresh] = useState(0);

  useEffect(() => {
    let ignore = false;
    fetch('/api/captcha', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (ignore) return;
        setImage(data.image);
        onChange({ token: data.token, answer: '' });
      })
      .catch(() => {
        if (!ignore) setImage(null);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
    // onChange عمداً در وابستگی‌ها نیست تا با هر رندر والد تصویر عوض نشود
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refreshSignal, localRefresh]);

  return (
    <div className="space-y-1.5">
      <label className="block font-bold text-xs text-stone-700">کد امنیتی تصویر</label>
      <div className="flex items-center gap-2">
        <div className="h-14 w-40 rounded-xl overflow-hidden border border-gold-300/50 bg-gold-50 flex items-center justify-center shrink-0">
          {loading || !image ? (
            <Loader2 className="w-5 h-5 animate-spin text-gold-500" />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={image} alt="کد امنیتی" className="w-full h-full" />
          )}
        </div>
        <button
          type="button"
          onClick={() => {
            setLoading(true);
            setLocalRefresh((n) => n + 1);
          }}
          title="تصویر جدید"
          className="p-2.5 rounded-xl border border-gold-300/50 text-stone-500 hover:text-burgundy-700 cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
        <input
          type="text"
          inputMode="numeric"
          dir="ltr"
          required
          maxLength={5}
          value={value.answer}
          onChange={(e) => onChange({ ...value, answer: e.target.value })}
          placeholder="عدد تصویر"
          className="w-full min-w-0 border border-stone-300/70 rounded-xl px-3 py-3 text-sm font-mono text-center tracking-widest focus:outline-none focus:border-gold-500 bg-white"
        />
      </div>
    </div>
  );
}
