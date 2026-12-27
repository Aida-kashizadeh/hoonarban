import { randomUUID } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

// فایل‌ها بیرون از public ذخیره می‌شوند چون next start فایل‌های اضافه‌شده بعد از build را سرو نمی‌کند
// turbopackIgnore: مسیر در زمان اجرا مشخص می‌شود و نباید کل پروژه در build ردیابی شود
const UPLOAD_DIR = process.env.UPLOAD_DIR || path.join(/*turbopackIgnore: true*/ process.cwd(), 'uploads');

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
export const IMAGE_URL_PREFIX = '/api/uploads/';

const IMAGE_NAME_PATTERN = /^[0-9a-f-]{36}\.(jpg|png|webp)$/;

const CONTENT_TYPES = {
  jpg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
} as const;
type ImageExt = keyof typeof CONTENT_TYPES;

// نوع فایل از روی بایت‌های ابتدایی تشخیص داده می‌شود، نه از پسوند یا هدر ارسالی کاربر
function detectImageExt(bytes: Buffer): ImageExt | null {
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return 'jpg';
  if (bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'png';
  if (bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP') return 'webp';
  return null;
}

export async function saveImage(file: File) {
  const bytes = Buffer.from(await file.arrayBuffer());
  const ext = detectImageExt(bytes);
  if (!ext) return null;
  const fileName = `${randomUUID()}.${ext}`;
  await mkdir(UPLOAD_DIR, { recursive: true });
  await writeFile(path.join(/*turbopackIgnore: true*/ UPLOAD_DIR, fileName), bytes);
  return `${IMAGE_URL_PREFIX}${fileName}`;
}

export async function readUpload(fileName: string) {
  if (!IMAGE_NAME_PATTERN.test(fileName)) return null;
  try {
    const data = await readFile(path.join(/*turbopackIgnore: true*/ UPLOAD_DIR, fileName));
    const ext = fileName.split('.').pop() as ImageExt;
    return { data, contentType: CONTENT_TYPES[ext] };
  } catch {
    return null;
  }
}

export function isUploadedImageUrl(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    value.startsWith(IMAGE_URL_PREFIX) &&
    IMAGE_NAME_PATTERN.test(value.slice(IMAGE_URL_PREFIX.length))
  );
}
