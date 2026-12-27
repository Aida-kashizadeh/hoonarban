import { readUpload } from '@/lib/uploads';

// نام فایل تصادفی و تغییرناپذیر است، پس کش طولانی امن است
const BASE_HEADERS = {
  'Cache-Control': 'public, max-age=31536000, immutable',
  'X-Content-Type-Options': 'nosniff',
};

export async function GET(_request: Request, context: { params: Promise<{ name: string }> }) {
  const { name } = await context.params;
  const file = await readUpload(name);

  if (!file) {
    return new Response('Not found', { status: 404 });
  }

  return new Response(new Uint8Array(file.data), {
    headers: { ...BASE_HEADERS, 'Content-Type': file.contentType, 'Content-Length': String(file.data.length) },
  });
}
