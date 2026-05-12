import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { liked } = await request.json();
  const userId = (session.user as any).id;
  const businessId = parseInt(params.id, 10);

  if (liked) {
    await prisma.like.upsert({
      where: {
        userId_targetType_targetId: {
          userId,
          targetType: 'business',
          targetId: params.id,
        },
      },
      create: { userId, targetType: 'business', targetId: params.id },
      update: {},
    });
    await prisma.business.update({
      where: { id: businessId },
      data: { hearts: { increment: 1 } },
    });
  } else {
    await prisma.like.deleteMany({
      where: { userId, targetType: 'business', targetId: params.id },
    });
    await prisma.business.update({
      where: { id: businessId },
      data: { hearts: { decrement: 1 } },
    });
  }

  return NextResponse.json({ ok: true });
}
