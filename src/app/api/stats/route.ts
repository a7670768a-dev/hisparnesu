import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const [businessCount, postCount, seriesCount, userCount, totalReads, totalViews] =
    await Promise.all([
      prisma.business.count(),
      prisma.post.count({ where: { status: 'published' } }),
      prisma.podcastSeries.count(),
      prisma.user.count(),
      prisma.post.aggregate({ _sum: { views: true } }),
      prisma.business.aggregate({ _sum: { views: true } }),
    ]);

  return NextResponse.json({
    businessCount,
    postCount,
    seriesCount,
    userCount,
    totalReads: totalReads._sum.views || 0,
    totalViews: totalViews._sum.views || 0,
  });
}
