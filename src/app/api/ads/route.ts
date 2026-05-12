import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const ads = await prisma.ad.findMany({
    where: { status: 'active' },
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json(ads);
}
