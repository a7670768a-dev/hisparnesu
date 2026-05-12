import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const series = await prisma.podcastSeries.findUnique({
    where: { id: params.id },
    include: {
      episodes: {
        orderBy: { epNumber: 'asc' },
      },
    },
  });

  if (!series) {
    return NextResponse.json({ error: 'Series not found' }, { status: 404 });
  }

  await prisma.podcastSeries.update({
    where: { id: params.id },
    data: { views: { increment: 1 } },
  });

  return NextResponse.json(series);
}
