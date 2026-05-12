'use client';

import { useState } from 'react';
import Link from 'next/link';

interface Cat { id: string; label: string; hue: number; }
interface Post {
  id: string; title: string; excerpt: string; author: string;
  category: string; views: number; hearts: number; createdAt: string;
}

function ContentCover({ hue, size }: { hue: number; size?: string }) {
  return (
    <div className={`content-cover content-cover-${size || 'sm'}`} style={{ background: `linear-gradient(135deg, oklch(0.55 0.12 ${hue}), oklch(0.32 0.08 ${hue + 30}))` }}>
    </div>
  );
}

export default function CategoryClient({ cat, posts }: { cat: Cat; posts: Post[] }) {
  const [search, setSearch] = useState('');
  const [likedSet, setLikedSet] = useState<Set<string>>(new Set());

  const toggleLike = (id: string) => {
    const next = new Set(likedSet);
    if (next.has(id)) next.delete(id); else next.add(id);
    setLikedSet(next);
  };

  const filtered = posts.filter(p =>
    !search.trim() ||
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.excerpt.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="content-page">
      <div className="cat-archive-head" style={{ '--cat-hue': cat.hue } as React.CSSProperties}>
        <div className="page">
          <Link href="/content" className="biz-back">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: 20, height: 20 }}>
              <polyline points="15 6 9 12 15 18" />
            </svg>
            חזרה לתוכן עסקי
          </Link>
          <div className="h-eyebrow" style={{ marginTop: 20 }}>קטגוריה</div>
          <h1 className="cat-archive-title">{cat.label}</h1>
          <p className="cat-archive-sub">{filtered.length} מאמרים מפורסמים בקטגוריה זו</p>
        </div>
      </div>
      <div className="page">
        <div className="content-cat-toolbar">
          <div className="podcasts-search-wrap" style={{ maxWidth: 480 }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ height: '20px', width: '20px' }}>
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input className="podcasts-search" placeholder={`חיפוש בקטגוריית ${cat.label}...`}
              value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
        </div>

        <div className="cat-archive-grid">
          {filtered.map((post, idx) => (
            <div key={post.id} style={{ display: 'contents' }}>
              <Link href={`/content/post/${post.id}`}>
                <article className="cat-card">
                  <ContentCover hue={cat.hue} size="sm" />
                  <div className="cat-card-body">
                    <h3 className="cat-card-title">{post.title}</h3>
                    <p className="cat-card-excerpt">{post.excerpt}</p>
                    <div className="art-meta art-meta-compact">
                      <span className="art-author">
                        <span className="art-author-dot" style={{ background: `oklch(0.6 0.12 ${cat.hue})` }}>{post.author[0]}</span>
                        <span>{post.author}</span>
                      </span>
                      <span className="art-spacer"></span>
                      <span className="view-pill view-pill-sm">{post.views.toLocaleString()}</span>
                      <button className={`heart-btn heart-btn-sm ${likedSet.has('post:' + post.id) ? 'is-liked' : ''}`}
                        onClick={e => { e.preventDefault(); toggleLike('post:' + post.id); }}>
                        <svg viewBox="0 0 24 24" fill={likedSet.has('post:' + post.id) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" style={{ height: '20px', width: '20px' }}>
                          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                        </svg>
                        {post.hearts + (likedSet.has('post:' + post.id) ? 1 : 0)}
                      </button>
                    </div>
                  </div>
                </article>
              </Link>
              {((idx + 1) % 4 === 0) && (
                <article className="cat-card cat-card-ad">
                  <span className="ad-tag">פרסומת</span>
                  <div className="cat-card-ad-inner">
                    <div className="cat-card-ad-eyebrow">מקודם · עסק בקהילה</div>
                    <div className="cat-card-ad-title">פרסם את העסק שלך כאן</div>
                    <div className="cat-card-ad-cta">לפרטים →</div>
                  </div>
                </article>
              )}
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="empty-state" style={{ gridColumn: '1/-1' }}>לא נמצאו מאמרים מתאימים.</div>
          )}
        </div>
      </div>
    </div>
  );
}
