import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import EpisodeClient from './EpisodeClient';

interface Props {
  params: { id: string };
}

export default async function EpisodePage({ params }: Props) {
  const episode = await prisma.podcastEpisode.findUnique({
    where: { id: params.id },
    include: { series: { include: { episodes: { orderBy: { epNumber: 'asc' } } } } },
  });

  if (!episode) notFound();

  return <EpisodeClient episode={JSON.parse(JSON.stringify(episode))} />;
}
