import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { getSessionUserId } from '@/lib/session';

// کاربر واردشده (با کد پیامکی) یا null
export async function getCurrentUser() {
  const userId = await getSessionUserId();
  if (!userId) return null;
  return prisma.user.findUnique({ where: { id: userId }, include: { artist: true } });
}

export type CurrentArtist = NonNullable<Awaited<ReturnType<typeof getCurrentUser>>> & {
  artist: NonNullable<NonNullable<Awaited<ReturnType<typeof getCurrentUser>>>['artist']>;
};

// برای صفحه‌های پنل هنرمند: بدون ورود → صفحه ورود، بدون پروفایل هنرمند → تکمیل پروفایل
export async function requireArtist(): Promise<CurrentArtist> {
  const user = await getCurrentUser();
  if (!user) redirect('/artist/login');
  if (!user.artist) redirect('/artist/join');
  return user as CurrentArtist;
}
