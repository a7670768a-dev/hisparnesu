import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const businessId = parseInt(params.id, 10);

  const business = await prisma.business.findUnique({
    where: { id: businessId },
    include: {
      services: true,
      products: true,
      hours: true,
      gallery: true,
    },
  });

  if (!business) {
    return NextResponse.json({ error: 'Business not found' }, { status: 404 });
  }

  // Increment views
  await prisma.business.update({
    where: { id: businessId },
    data: { views: { increment: 1 } },
  });

  return NextResponse.json(business);
}
