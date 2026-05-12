import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import PostClient from './PostClient';

interface Props {
  params: { id: string };
}

export default async function PostPage({ params }: Props) {
  const post = await prisma.post.findUnique({
    where: { id: params.id },
  });

  if (!post || post.status !== 'published') notFound();

  const related = await prisma.post.findMany({
    where: { status: 'published', category: post.category, id: { not: post.id } },
    take: 3,
    orderBy: { views: 'desc' },
  });

  return (
    <PostClient
      post={JSON.parse(JSON.stringify(post))}
      related={JSON.parse(JSON.stringify(related))}
    />
  );
}
