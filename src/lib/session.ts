import { createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';

export const ADMIN_COOKIE = 'hoonarban_admin';
export const USER_COOKIE = 'hoonarban_user';
const ADMIN_SESSION_DAYS = 7;
const USER_SESSION_DAYS = 30;

function getSecret() {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error('AUTH_SECRET must be set in .env (at least 32 characters)');
  }
  return secret;
}

function sign(payload: string) {
  return createHmac('sha256', getSecret()).update(payload).digest('base64url');
}

// توکن به شکل subject.expiresAt.signature ساخته می‌شود تا قابل جعل نباشد
function createToken(subject: string, maxAgeSeconds: number) {
  const payload = `${subject}.${Date.now() + maxAgeSeconds * 1000}`;
  return `${payload}.${sign(payload)}`;
}

function verifyToken(token: string | undefined): string | null {
  if (!token) return null;
  const lastDot = token.lastIndexOf('.');
  if (lastDot === -1) return null;
  const payload = token.slice(0, lastDot);
  const expected = Buffer.from(sign(payload));
  const actual = Buffer.from(token.slice(lastDot + 1));
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) return null;
  const [subject, expiresAt] = payload.split('.');
  if (!subject || Number(expiresAt) < Date.now()) return null;
  return subject;
}

function cookieOptions(maxAgeSeconds: number) {
  return {
    httpOnly: true,
    secure: process.env.COOKIE_SECURE !== 'false',
    sameSite: 'lax' as const,
    path: '/',
    maxAge: maxAgeSeconds,
  };
}

export async function setAdminSession() {
  const maxAge = ADMIN_SESSION_DAYS * 24 * 60 * 60;
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE, createToken('admin', maxAge), cookieOptions(maxAge));
}

export async function hasAdminSession() {
  const cookieStore = await cookies();
  return verifyToken(cookieStore.get(ADMIN_COOKIE)?.value) === 'admin';
}

export async function clearAdminSession() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE);
}

// نشست کاربر عادی (هنرمند) — شناسه کاربر در کوکی امضاشده
export async function setUserSession(userId: string) {
  const maxAge = USER_SESSION_DAYS * 24 * 60 * 60;
  const cookieStore = await cookies();
  cookieStore.set(USER_COOKIE, createToken(userId, maxAge), cookieOptions(maxAge));
}

export async function getSessionUserId() {
  const cookieStore = await cookies();
  return verifyToken(cookieStore.get(USER_COOKIE)?.value);
}

export async function clearUserSession() {
  const cookieStore = await cookies();
  cookieStore.delete(USER_COOKIE);
}
