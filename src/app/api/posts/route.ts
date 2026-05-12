import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category') || '';
  const status = searchParams.get('status') || 'published';
  const search = searchParams.get('search') || '';

  const where: any = { status };

  if (category) {
    where.category = category;
  }

  if (search) {
    where.OR = [
      { title: { contains: search, mode: 'insensitive' } },
      { excerpt: { contains: search, mode: 'insensitive' } },
    ];
  }

  const posts = await prisma.post.findMany({
    where,
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json(posts);
}

export async function POST(request: NextRequest) {
  const data = await request.json();

  const post = await prisma.post.create({
    data: {
      title: data.title,
      excerpt: data.excerpt,
      body: data.body,
      category: data.category,
      audience: data.audience || 'all',
      author: data.author,
      status: 'pending',
    },
  });

  return NextResponse.json(post);
}
