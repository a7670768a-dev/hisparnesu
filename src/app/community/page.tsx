import CommunityClient from './CommunityClient';
import { prisma } from '@/lib/prisma';

export default async function CommunityPage() {
  const businesses = await prisma.business.findMany({
    orderBy: { hearts: 'desc' },
    include: {
      services: true,
      products: true,
      hours: true,
    },
  });

  return <CommunityClient initialBusinesses={JSON.parse(JSON.stringify(businesses))} />;
}
