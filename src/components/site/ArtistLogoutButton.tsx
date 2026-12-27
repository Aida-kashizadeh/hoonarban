'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';

// خروج از حساب هنرمند
export default function ArtistLogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const logout = async () => {
    setLoading(true);
    await fetch('/api/auth/logout', { method: 'POST' }).catch(() => undefined);
    router.replace('/artist/login');
    router.refresh();
  };

  return (
    <button
      type="button"
      onClick={logout}
      disabled={loading}
      className="inline-flex items-center gap-1 text-[11px] font-bold text-stone-500 hover:text-burgundy-700 disabled:opacity-50 cursor-pointer"
    >
      <LogOut className="w-3.5 h-3.5" />
      خروج
    </button>
  );
}
