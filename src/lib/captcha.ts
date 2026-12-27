import { createHmac, randomBytes, randomInt, timingSafeEqual } from 'node:crypto';
import { normalizeDigits } from '@/lib/phone';

// کپچای تصویری بدون سرویس خارجی: پاسخ داخل توکن امضاشده ذخیره نمی‌شود، فقط امضای آن
const CAPTCHA_TTL_MS = 3 * 60 * 1000;
const CAPTCHA_LENGTH = 5;

// توکن‌های مصرف‌شده تا زمان انقضا نگه داشته می‌شوند تا هر کپچا فقط یک بار قابل استفاده باشد
const usedNonces = new Map<string, number>();

function secret() {
  const value = process.env.AUTH_SECRET;
  if (!value) throw new Error('AUTH_SECRET is not set');
  return value;
}

function sign(answer: string, expiresAt: number, nonce: string) {
  return createHmac('sha256', secret()).update(`captcha:${answer}:${expiresAt}:${nonce}`).digest('base64url');
}

function renderSvg(text: string) {
  const width = 160;
  const height = 56;
  const parts: string[] = [];

  for (let i = 0; i < 6; i++) {
    parts.push(
      `<line x1="${randomInt(0, width)}" y1="${randomInt(0, height)}" x2="${randomInt(0, width)}" y2="${randomInt(0, height)}" stroke="hsl(${randomInt(0, 360)},45%,55%)" stroke-width="${randomInt(1, 3)}" opacity="0.6"/>`
    );
  }
  for (let i = 0; i < 30; i++) {
    parts.push(`<circle cx="${randomInt(0, width)}" cy="${randomInt(0, height)}" r="1.2" fill="hsl(${randomInt(0, 360)},40%,50%)" opacity="0.7"/>`);
  }

  const step = (width - 20) / text.length;
  [...text].forEach((char, i) => {
    const x = 14 + i * step + randomInt(-3, 4);
    const y = 38 + randomInt(-6, 7);
    const rotate = randomInt(-25, 26);
    const size = randomInt(24, 32);
    parts.push(
      `<text x="${x}" y="${y}" font-size="${size}" font-family="monospace" font-weight="bold" fill="hsl(${randomInt(200, 260)},55%,${randomInt(25, 40)}%)" transform="rotate(${rotate} ${x} ${y})">${char}</text>`
    );
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="100%" height="100%" fill="#f5efe6"/>${parts.join('')}</svg>`;
}

export function createCaptcha() {
  let answer = '';
  for (let i = 0; i < CAPTCHA_LENGTH; i++) answer += String(randomInt(1, 10));

  const expiresAt = Date.now() + CAPTCHA_TTL_MS;
  const nonce = randomBytes(12).toString('base64url');
  const token = `${expiresAt}.${nonce}.${sign(answer, expiresAt, nonce)}`;
  const image = `data:image/svg+xml;base64,${Buffer.from(renderSvg(answer)).toString('base64')}`;

  return { token, image };
}

export function verifyCaptcha(token: unknown, rawAnswer: unknown) {
  if (typeof token !== 'string' || typeof rawAnswer !== 'string') return false;

  const [expiresAtRaw, nonce, signature] = token.split('.');
  const expiresAt = Number(expiresAtRaw);
  if (!nonce || !signature || !expiresAt || expiresAt < Date.now()) return false;

  const now = Date.now();
  for (const [key, expiry] of usedNonces) {
    if (expiry < now) usedNonces.delete(key);
  }
  if (usedNonces.has(nonce)) return false;

  const answer = normalizeDigits(rawAnswer.trim());
  const expected = Buffer.from(sign(answer, expiresAt, nonce));
  const actual = Buffer.from(signature);
  const valid = expected.length === actual.length && timingSafeEqual(expected, actual);

  // حتی پاسخ اشتباه هم کپچا را مصرف می‌کند تا حدس زدن پیاپی ممکن نباشد
  usedNonces.set(nonce, expiresAt);
  return valid;
}
