import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import BusinessDetailClient from './BusinessDetailClient';

interface Props {
  params: { id: string };
}

export default async function BusinessDetailPage({ params }: Props) {
  const business = await prisma.business.findUnique({
    where: { id: parseInt(params.id, 10) },
    include: {
      services: true,
      products: true,
      hours: true,
      gallery: true,
    },
  });

  if (!business) notFound();

  // Get related businesses
  const related = await prisma.business.findMany({
    where: { category: business.category, id: { not: business.id } },
    take: 3,
    orderBy: { hearts: 'desc' },
  });

  return (
    <BusinessDetailClient
      business={JSON.parse(JSON.stringify(business))}
      related={JSON.parse(JSON.stringify(related))}
    />
  );
}
