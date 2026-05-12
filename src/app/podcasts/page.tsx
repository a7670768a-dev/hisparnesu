import { prisma } from '@/lib/prisma';
import PodcastsClient from './PodcastsClient';

export default async function PodcastsPage() {
  const series = await prisma.podcastSeries.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      episodes: {
        orderBy: { epNumber: 'asc' },
      },
    },
  });

  const totalEps = series.reduce((a, s) => a + s.episodes.length, 0);

  return (
    <PodcastsClient
      series={JSON.parse(JSON.stringify(series))}
      totalEps={totalEps}
    />
  );
}
