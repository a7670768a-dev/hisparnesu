import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import AdminClient from './AdminClient';

export default async function AdminPage() {
  const session = await auth();
  const role = (session?.user as any)?.role;

  if (!session?.user || (role !== 'admin' && role !== 'editor')) {
    redirect('/');
  }

  const [businesses, posts, inquiries, ads, users, series] = await Promise.all([
    prisma.business.findMany({ orderBy: { views: 'desc' }, take: 20 }),
    prisma.post.findMany({ orderBy: { createdAt: 'desc' } }),
    prisma.inquiry.findMany({ orderBy: { createdAt: 'desc' } }),
    prisma.ad.findMany({ orderBy: { createdAt: 'desc' } }),
    prisma.user.findMany({ orderBy: { createdAt: 'desc' }, select: { id: true, fullName: true, email: true, role: true, gender: true, createdAt: true } }),
    prisma.podcastSeries.findMany({ include: { episodes: { orderBy: { epNumber: 'asc' }, take: 4 } } }),
  ]);

  return (
    <AdminClient
      role={role}
      businesses={JSON.parse(JSON.stringify(businesses))}
      posts={JSON.parse(JSON.stringify(posts))}
      inquiries={JSON.parse(JSON.stringify(inquiries))}
      ads={JSON.parse(JSON.stringify(ads))}
      users={JSON.parse(JSON.stringify(users))}
      series={JSON.parse(JSON.stringify(series))}
    />
  );
}
