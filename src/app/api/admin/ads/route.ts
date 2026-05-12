import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const session = await auth();
  const role = (session?.user as any)?.role;

  if (role !== 'admin' && role !== 'editor') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const ads = await prisma.ad.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json(ads);
}

export async function POST(request: NextRequest) {
  const session = await auth();
  const role = (session?.user as any)?.role;

  if (role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const data = await request.json();

  const ad = await prisma.ad.create({
    data: {
      advertiser: data.advertiser,
      placement: data.placement || 'sidebar_business',
      format: data.format || 'square',
      targetUrl: data.targetUrl || '',
      status: 'draft',
      startsAt: data.startsAt ? new Date(data.startsAt) : new Date(),
      endsAt: data.endsAt ? new Date(data.endsAt) : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    },
  });

  return NextResponse.json(ad);
}
