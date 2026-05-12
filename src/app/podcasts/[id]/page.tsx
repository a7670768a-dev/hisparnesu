import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import SeriesClient from './SeriesClient';

interface Props {
  params: { id: string };
}

export default async function SeriesPage({ params }: Props) {
  const series = await prisma.podcastSeries.findUnique({
    where: { id: params.id },
    include: {
      episodes: { orderBy: { epNumber: 'asc' } },
    },
  });

  if (!series) notFound();

  return <SeriesClient series={JSON.parse(JSON.stringify(series))} />;
}
