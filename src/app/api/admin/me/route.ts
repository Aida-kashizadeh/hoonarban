import { NextResponse } from 'next/server';
import { hasAdminSession } from '@/lib/session';

export async function GET() {
  if (!(await hasAdminSession())) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }
  return NextResponse.json({ ok: true, role: 'admin' });
}
