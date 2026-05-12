import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || '';
  const region = searchParams.get('region') || '';
  const sort = searchParams.get('sort') || 'hearts';

  const where: any = {};

  if (search) {
    where.OR = [
      { name: { contains: search, mode: 'insensitive' } },
      { tagline: { contains: search, mode: 'insensitive' } },
    ];
  }

  if (category) {
    where.category = category;
  }

  if (region) {
    where.regions = { has: region };
  }

  let orderBy: any = {};
  if (sort === 'hearts') orderBy = { hearts: 'desc' };
  else if (sort === 'views') orderBy = { views: 'desc' };
  else if (sort === 'new') orderBy = { createdAt: 'desc' };
  else if (sort === 'popular') orderBy = [{ hearts: 'desc' }, { views: 'desc' }];

  const businesses = await prisma.business.findMany({
    where,
    orderBy,
    include: {
      services: true,
      products: true,
      hours: true,
      gallery: true,
    },
  });

  return NextResponse.json(businesses);
}
