import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { MAX_IMAGE_BYTES, saveImage } from '@/lib/uploads';

// بارگذاری عکس اثر هنری — فقط هنرمندان واردشده
export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user || !user.artist) {
      return NextResponse.json({ error: 'ابتدا وارد پنل هنرمند شوید.' }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get('file');

    if (!(file instanceof File) || file.size === 0) {
      return NextResponse.json({ error: 'فایلی انتخاب نشده است.' }, { status: 400 });
    }
    if (file.size > MAX_IMAGE_BYTES) {
      return NextResponse.json({ error: 'حجم تصویر نباید بیشتر از ۵ مگابایت باشد.' }, { status: 400 });
    }

    const url = await saveImage(file);
    if (!url) {
      return NextResponse.json({ error: 'فقط تصاویر JPG، PNG یا WEBP مجاز است.' }, { status: 400 });
    }

    return NextResponse.json({ success: true, url });
  } catch (error) {
    console.error('Upload Error:', error);
    return NextResponse.json({ error: 'خطا در بارگذاری فایل' }, { status: 500 });
  }
}
