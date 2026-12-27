'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { KeyRound, Loader2, Lock, User } from 'lucide-react';
import { HoonarMark } from '@/components/site/BrandMark';

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        router.replace('/admin');
      } else {
        setError(typeof data?.error === 'string' ? data.error : 'ورود ناموفق بود');
      }
    } catch {
      setError('خطای اتصال به سرور');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-brand-jade flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm space-y-6">
        <div className="flex flex-col items-center gap-3 text-white">
          <HoonarMark className="w-14 h-14" />
          <div className="text-center">
            <div className="text-xl font-black">پنل مدیریت هنربان</div>
            <div className="text-[11px] text-brand-champagne mt-1">HOONARBAN ADMIN</div>
          </div>
        </div>

        <form onSubmit={onSubmit} className="bg-white rounded-2xl p-6 space-y-4 shadow-xl">
          <div className="space-y-1.5">
            <label htmlFor="username" className="text-[11px] font-bold text-stone-600">نام کاربری</label>
            <div className="relative">
              <User className="w-4 h-4 text-gold-600 absolute right-3 top-1/2 -translate-y-1/2" />
              <input
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                dir="ltr"
                required
                className="input-soft pr-9 text-left"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="password" className="text-[11px] font-bold text-stone-600">رمز عبور</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gold-600 absolute right-3 top-1/2 -translate-y-1/2" />
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                dir="ltr"
                required
                className="input-soft pr-9 text-left"
              />
            </div>
          </div>

          {error && (
            <p className="text-xs text-error bg-red-50 border border-red-100 rounded-xl px-3 py-2" role="alert">
              {error}
            </p>
          )}

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <KeyRound className="w-4 h-4" />}
            ورود به پنل مدیریت
          </button>
        </form>

        <div className="text-center">
          <Link href="/" className="text-xs text-brand-champagne hover:text-white">بازگشت به سایت</Link>
        </div>
      </div>
    </div>
  );
}
