import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import CategoryClient from './CategoryClient';

const CATEGORIES = [
  { id: 'food', label: 'מזון ומשקאות', hue: 30 },
  { id: 'tech', label: 'טכנולוגיה ותוכנה', hue: 210 },
  { id: 'edu', label: 'חינוך והדרכה', hue: 150 },
  { id: 'finance', label: 'פיננסים וביטוח', hue: 190 },
  { id: 'design', label: 'עיצוב ויצירה', hue: 280 },
  { id: 'health', label: 'בריאות ורפואה', hue: 160 },
  { id: 'real-estate', label: 'נדל"ן ובנייה', hue: 50 },
  { id: 'retail', label: 'מסחר וקמעונאות', hue: 10 },
  { id: 'events', label: 'אירועים ופנאי', hue: 330 },
  { id: 'books', label: 'ספרים ומדיה', hue: 240 },
];

interface Props {
  params: { category: string };
}

export default async function CategoryPage({ params }: Props) {
  const cat = CATEGORIES.find(c => c.id === params.category);
  if (!cat) notFound();

  const posts = await prisma.post.findMany({
    where: { status: 'published', category: params.category },
    orderBy: { views: 'desc' },
  });

  return <CategoryClient cat={cat} posts={JSON.parse(JSON.stringify(posts))} />;
}
