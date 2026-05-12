'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import AdSlot from '@/components/AdSlot';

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

interface Post {
  id: string; title: string; excerpt: string; author: string;
  category: string; audience: string; status: string;
  views: number; hearts: number; createdAt: string;
}

function ContentCover({ cat, size }: { cat: string; size?: string }) {
  const c = CATEGORIES.find(x => x.id === cat);
  const hue = c?.hue ?? 200;
  return (
    <div className={`content-cover content-cover-${size || 'md'}`} style={{ background: `linear-gradient(135deg, oklch(0.55 0.12 ${hue}), oklch(0.32 0.08 ${hue + 30}))` }}>
      <svg viewBox="0 0 200 120" className="content-cover-pattern" preserveAspectRatio="none">
        <defs>
          <pattern id={`p${cat}${size}`} width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="7" cy="7" r="0.8" fill="white" opacity="0.4" />
          </pattern>
        </defs>
        <rect width="200" height="120" fill={`url(#p${cat}${size})`} />
      </svg>
      <div className="content-cover-cat">{c?.label}</div>
    </div>
  );
}

function ArticleMeta({ post, compact, likedSet, toggleLike }: { post: Post; compact?: boolean; likedSet: Set<string>; toggleLike: (id: string) => void }) {
  const liked = likedSet.has('post:' + post.id);
  const cat = CATEGORIES.find(c => c.id === post.category);
  return (
    <div className={`art-meta ${compact ? 'art-meta-compact' : ''}`}>
      <span className="art-author">
        <span className="art-author-dot" style={{ background: `oklch(0.6 0.12 ${cat?.hue || 200})` }}>{post.author[0]}</span>
        <span>{post.author}</span>
      </span>
      <span className="art-dot">·</span>
      <span className="art-date">{new Date(post.createdAt).toLocaleDateString('he-IL', { month: 'long', year: 'numeric' })}</span>
      <span className="art-spacer"></span>
      <span className="view-pill view-pill-sm">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ height: '20px', width: '20px' }}>
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
        </svg>
        {post.views.toLocaleString()}
      </span>
      <button className={`heart-btn heart-btn-sm ${liked ? 'is-liked' : ''}`} onClick={(e) => { e.stopPropagation(); toggleLike('post:' + post.id); }}>
        <svg viewBox="0 0 24 24" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" style={{ height: '20px', width: '20px' }}>
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
        {post.hearts + (liked ? 1 : 0)}
      </button>
    </div>
  );
}

export default function ContentClient({ posts }: { posts: Post[] }) {
  const [search, setSearch] = useState('');
  const [likedSet, setLikedSet] = useState<Set<string>>(new Set());

  const toggleLike = (id: string) => {
    const next = new Set(likedSet);
    if (next.has(id)) next.delete(id); else next.add(id);
    setLikedSet(next);
  };

  const visible = useMemo(() => {
    if (!search.trim()) return posts;
    const q = search.toLowerCase();
    return posts.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.excerpt.toLowerCase().includes(q) ||
      p.author.toLowerCase().includes(q)
    );
  }, [posts, search]);

  const sorted = [...visible].sort((a, b) => b.views - a.views);
  const featured = sorted[0];
  const sideBig = sorted.slice(1, 4);
  const ticker = sorted.slice(4, 7);

  const catSections = CATEGORIES.map(c => {
    const inCat = visible.filter(p => p.category === c.id).sort((a, b) => b.views - a.views);
    return { cat: c, posts: inCat.slice(0, 2), total: posts.filter(p => p.category === c.id).length };
  }).filter(s => s.posts.length > 0);

  return (
    <div className="content-page content-news">
      <div className="content-news-head">
        <div className="page">
          <div className="content-news-head-row">
            <div className="content-news-brand">
              <Image src="/assets/logo-busy.png" alt="ביזי" width={56} height={56} className="content-news-brand-logo" />
              <div>
                <div className="h-eyebrow">תוכן עסקי</div>
                <h1 className="content-news-title">איגוד התפרנסו</h1>
                <p className="content-news-sub">{posts.length} מאמרים · ידע מעשי שעובר אישור עורך לפני פרסום</p>
              </div>
            </div>
            <div className="content-news-actions">
              <div className="podcasts-search-wrap content-news-search">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ height: '20px', width: '20px' }}>
                  <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input className="podcasts-search" placeholder="חיפוש בכל הארכיון..." value={search} onChange={(e) => setSearch(e.target.value)} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="page">
        {featured && (
          <div className="news-top">
            <Link href={`/content/post/${featured.id}`}>
              <article className="news-lead">
                <ContentCover cat={featured.category} size="lg" />
                <div className="news-lead-body">
                  <Link href={`/content/${featured.category}`} className="news-tag" onClick={e => e.stopPropagation()}>
                    {CATEGORIES.find(c => c.id === featured.category)?.label}
                  </Link>
                  <h2 className="news-lead-title">{featured.title}</h2>
                  <p className="news-lead-excerpt">{featured.excerpt}</p>
                  <ArticleMeta post={featured} likedSet={likedSet} toggleLike={toggleLike} />
                </div>
              </article>
            </Link>

            <aside className="news-side">
              {sideBig.map(post => (
                <Link href={`/content/post/${post.id}`} key={post.id}>
                  <article className="news-side-card">
                    <ContentCover cat={post.category} size="xs" />
                    <div className="news-side-body">
                      <Link href={`/content/${post.category}`} className="news-tag news-tag-sm" onClick={e => e.stopPropagation()}>
                        {CATEGORIES.find(c => c.id === post.category)?.label}
                      </Link>
                      <h3 className="news-side-title">{post.title}</h3>
                      <ArticleMeta post={post} likedSet={likedSet} toggleLike={toggleLike} compact />
                    </div>
                  </article>
                </Link>
              ))}
              <div style={{ marginTop: 4 }}>
                <AdSlot kind="square" label="פרסם כאן" />
              </div>
            </aside>
          </div>
        )}

        {ticker.length > 0 && (
          <div className="news-ticker">
            <div className="news-ticker-main">
              <div className="news-ticker-label">
                <span className="news-ticker-dot"></span>
                <span>קריאות מעניינות</span>
              </div>
              <div className="news-ticker-list">
                {ticker.map(post => (
                  <Link key={post.id} href={`/content/post/${post.id}`} className="news-ticker-item">
                    <div className="news-ticker-thumb">
                      <ContentCover cat={post.category} size="xs" />
                    </div>
                    <div className="news-ticker-text">
                      <div className="news-ticker-cat">{CATEGORIES.find(c => c.id === post.category)?.label}</div>
                      <div className="news-ticker-title">{post.title}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {catSections.map(({ cat, posts: catPosts, total }) => (
          <section key={cat.id} className="news-section" style={{ '--cat-hue': cat.hue } as React.CSSProperties}>
            <header className="news-section-head">
              <div className="news-section-titlewrap">
                <span className="news-section-bar"></span>
                <h2 className="news-section-title">{cat.label}</h2>
                <span className="news-section-count">{total} מאמרים</span>
              </div>
              <Link href={`/content/${cat.id}`} className="news-section-more">
                עוד מקטגוריית {cat.label}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ height: '30px', width: '30px' }}>
                  <polyline points="9 6 15 12 9 18" />
                </svg>
              </Link>
            </header>
            <div className="news-section-grid news-section-grid-2-full">
              {catPosts.map(post => (
                <Link key={post.id} href={`/content/post/${post.id}`}>
                  <article className="news-sec-card news-sec-card-full">
                    <ContentCover cat={post.category} size="md" />
                    <div className="news-sec-body">
                      <h3 className="news-sec-title">{post.title}</h3>
                      <p className="news-sec-excerpt">{post.excerpt}</p>
                      <ArticleMeta post={post} likedSet={likedSet} toggleLike={toggleLike} />
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </section>
        ))}

        {visible.length === 0 && (
          <div className="empty-state" style={{ margin: '60px 0' }}>
            <p>לא נמצא תוכן מתאים. נסו חיפוש אחר.</p>
          </div>
        )}
      </div>
    </div>
  );
}
