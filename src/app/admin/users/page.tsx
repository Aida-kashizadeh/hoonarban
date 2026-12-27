import React from 'react';
import { prisma } from '@/lib/prisma';
import { formatJalali } from '@/lib/utils';

export const dynamic = 'force-dynamic';

const ROLE_LABELS: Record<string, string> = {
  CUSTOMER: 'مشتری',
  ARTIST: 'هنرمند',
  ADMIN: 'مدیر',
};

export default async function AdminUsersPage() {
  const users = await prisma.user.findMany({ include: { artist: true, _count: { select: { orders: true } } }, orderBy: { createdAt: 'desc' }, take: 300 });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-ink">کاربران</h1>
        <p className="text-xs text-stone-500 mt-1">{users.length.toLocaleString('fa-IR')} کاربر</p>
      </div>

      <section className="bg-white border border-gold-300/40 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="bg-ivory text-stone-600">
              <tr>
                <th className="text-right px-4 py-3 font-bold">نام</th>
                <th className="text-right px-4 py-3 font-bold">موبایل</th>
                <th className="text-right px-4 py-3 font-bold">نقش</th>
                <th className="text-right px-4 py-3 font-bold">تاریخ عضویت</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-t border-gold-200/50">
                  <td className="px-4 py-3 font-bold text-ink">
                    {u.name}
                    {u.artist && <span className="text-stone-400 font-normal mr-2">({u.artist.displayName})</span>}
                  </td>
                  <td className="px-4 py-3 text-stone-500" dir="ltr">{u.phone}</td>
                  <td className="px-4 py-3"><span className="chip">{ROLE_LABELS[u.role] ?? u.role}</span></td>
                  <td className="px-4 py-3 text-stone-500 whitespace-nowrap">{formatJalali(u.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
