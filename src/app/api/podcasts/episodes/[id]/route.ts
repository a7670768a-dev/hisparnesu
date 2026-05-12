import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const episode = await prisma.podcastEpisode.findUnique({
    where: { id: params.id },
    include: {
      series: true,
    },
  });

  if (!episode) {
    return NextResponse.json({ error: 'Episode not found' }, { status: 404 });
  }

  await prisma.podcastEpisode.update({
    where: { id: params.id },
    data: { views: { increment: 1 } },
  });

  return NextResponse.json(episode);
}
