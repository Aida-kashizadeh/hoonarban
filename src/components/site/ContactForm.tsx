'use client';

import React, { useState } from 'react';

export default function ContactForm({ defaultMessage = '' }: { defaultMessage?: string }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    setError('');
    const fd = new FormData(e.currentTarget);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fd.get('name'),
          contact: fd.get('contact'),
          message: fd.get('message'),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(typeof data?.error === 'string' ? data.error : 'ارسال پیام انجام نشد.');
        setStatus('error');
        return;
      }
      setStatus('sent');
      e.currentTarget.reset();
    } catch {
      setError('خطا در ارتباط با سرور.');
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div className="panel rounded-3xl p-8 text-center space-y-3">
        <p className="text-sm font-black text-ink">پیام شما دریافت شد.</p>
        <p className="text-xs text-stone-500">به‌زودی با شما تماس می‌گیریم.</p>
        <button type="button" className="btn-outline" onClick={() => setStatus('idle')}>ارسال پیام دیگر</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="panel rounded-3xl p-6 sm:p-8 space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block space-y-1.5">
          <span className="text-[11px] font-bold text-stone-600">نام *</span>
          <input name="name" required className="input-soft" />
        </label>
        <label className="block space-y-1.5">
          <span className="text-[11px] font-bold text-stone-600">موبایل یا ایمیل *</span>
          <input name="contact" required className="input-soft" />
        </label>
      </div>
      <label className="block space-y-1.5">
        <span className="text-[11px] font-bold text-stone-600">پیام *</span>
        <textarea name="message" required rows={5} defaultValue={defaultMessage} className="input-soft" />
      </label>
      {status === 'error' && (
        <p className="text-xs text-error bg-red-50 border border-red-100 rounded-xl px-3 py-2" role="alert">
          {error}
        </p>
      )}
      <button type="submit" disabled={status === 'sending'} className="btn-primary">
        {status === 'sending' ? 'در حال ارسال...' : 'ارسال پیام'}
      </button>
    </form>
  );
}
