import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await auth();
  const role = (session?.user as any)?.role;

  if (role !== 'admin' && role !== 'editor') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { response } = await request.json();

  const inquiry = await prisma.inquiry.update({
    where: { id: params.id },
    data: {
      status: 'closed',
      response,
    },
  });

  return NextResponse.json(inquiry);
}
