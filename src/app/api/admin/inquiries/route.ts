import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const session = await auth();
  const role = (session?.user as any)?.role;

  if (role !== 'admin' && role !== 'editor') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const inquiries = await prisma.inquiry.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json(inquiries);
}

export async function POST(request: NextRequest) {
  const data = await request.json();

  const inquiry = await prisma.inquiry.create({
    data: {
      name: data.name,
      email: data.email || '',
      phone: data.phone || '',
      subject: data.subject || 'פנייה מהאתר',
      message: data.message,
      status: 'new',
    },
  });

  return NextResponse.json(inquiry);
}
