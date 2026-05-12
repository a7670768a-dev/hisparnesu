import { prisma } from '@/lib/prisma';
import ContentClient from './ContentClient';

export default async function ContentPage() {
  const posts = await prisma.post.findMany({
    where: { status: 'published' },
    orderBy: { views: 'desc' },
  });

  return <ContentClient posts={JSON.parse(JSON.stringify(posts))} />;
}
