import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const series = await prisma.podcastSeries.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      episodes: {
        orderBy: { epNumber: 'asc' },
      },
    },
  });

  return NextResponse.json(series);
}
