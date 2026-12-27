import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }
  return NextResponse.json({
    user: { name: user.name, phone: user.phone },
    artist: user.artist ? { displayName: user.artist.displayName, slug: user.artist.slug } : null,
  });
}
