'use client';

import React, { useEffect, useRef } from 'react';

const OTP_LENGTH = 5;

interface OtpCodeInputProps {
  value: string;
  onChange: (code: string) => void;
  className?: string;
  placeholder?: string;
}

function toEnglishDigits(value: string) {
  return value.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
}

// فیلد کد پیامکی با پر شدن خودکار:
// - autocomplete="one-time-code": پیشنهاد کد پیامک بالای کیبورد (iOS و اندروید)
// - WebOTP: در کروم اندروید کد مستقیم از پیامک خوانده می‌شود (نیازمند HTTPS و خط ‎@دامنه #کد در پیامک)
// با کامل شدن کد، فرم به‌صورت خودکار ارسال می‌شود.
export default function OtpCodeInput({ value, onChange, className, placeholder = '• • • • •' }: OtpCodeInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const submitWhenComplete = (code: string) => {
    if (code.length !== OTP_LENGTH) return;
    // صبر تا state والد به‌روز شود، سپس ارسال فرم
    setTimeout(() => inputRef.current?.form?.requestSubmit(), 0);
  };

  const handleChange = (raw: string) => {
    const code = toEnglishDigits(raw).replace(/\D/g, '').slice(0, OTP_LENGTH);
    onChange(code);
    submitWhenComplete(code);
  };

  useEffect(() => {
    if (typeof window === 'undefined' || !('OTPCredential' in window)) return;
    const controller = new AbortController();

    navigator.credentials
      .get({ otp: { transport: ['sms'] }, signal: controller.signal } as CredentialRequestOptions)
      .then((credential) => {
        const code = (credential as unknown as { code?: string } | null)?.code;
        if (code) handleChange(code);
      })
      .catch(() => undefined); // کاربر اجازه نداد یا پیامک با فرمت WebOTP نبود

    return () => controller.abort();
    // فقط یک بار هنگام نمایش فیلد
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <input
      ref={inputRef}
      type="text"
      name="one-time-code"
      autoComplete="one-time-code"
      inputMode="numeric"
      pattern="[0-9]*"
      dir="ltr"
      required
      autoFocus
      enterKeyHint="done"
      value={value}
      onChange={(e) => handleChange(e.target.value)}
      placeholder={placeholder}
      className={className}
    />
  );
}
