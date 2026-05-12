import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await auth();
  const role = (session?.user as any)?.role;

  if (role !== 'admin' && role !== 'editor') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const data = await request.json();

  const post = await prisma.post.update({
    where: { id: params.id },
    data: {
      title: data.title,
      excerpt: data.excerpt,
      body: data.body,
      category: data.category,
      audience: data.audience,
      status: data.status,
      author: data.author,
    },
  });

  return NextResponse.json(post);
}
