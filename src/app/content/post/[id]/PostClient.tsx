'use client';

import { useState } from 'react';
import Link from 'next/link';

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
  id: string; title: string; excerpt: string; body: string;
  author: string; category: string; views: number; hearts: number; createdAt: string;
}

function ContentCover({ cat, size }: { cat: string; size?: string }) {
  const c = CATEGORIES.find(x => x.id === cat);
  const hue = c?.hue ?? 200;
  return (
    <div className={`content-cover content-cover-${size || 'sm'}`} style={{ background: `linear-gradient(135deg, oklch(0.55 0.12 ${hue}), oklch(0.32 0.08 ${hue + 30}))` }}>
      <div className="content-cover-cat">{c?.label}</div>
    </div>
  );
}

export default function PostClient({ post, related }: { post: Post; related: Post[] }) {
  const [liked, setLiked] = useState(false);
  const cat = CATEGORIES.find(c => c.id === post.category);

  return (
    <div className="post-page">
      <article className="post-article">
        <div className="page">
          <Link href="/content" className="biz-back">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: 20, height: 20 }}>
              <polyline points="15 6 9 12 15 18" />
            </svg>
            חזרה לתוכן עסקי
          </Link>
          <Link href={`/content/${post.category}`} className="news-tag" style={{ marginTop: 16, display: 'inline-block' }}>
            {cat?.label}
          </Link>
          <h1 className="post-title">{post.title}</h1>
          <p className="post-lede">{post.excerpt}</p>

          <div className="post-meta">
            <span>נכתב על ידי {post.author}</span>
            <span className="view-pill">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ height: '20px', width: '20px' }}>
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
              </svg>
              {post.views.toLocaleString()} קריאות
            </span>
            <button className={`heart-btn ${liked ? 'is-liked' : ''}`} onClick={() => setLiked(!liked)}>
              <svg viewBox="0 0 24 24" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" style={{ height: '20px', width: '20px' }}>
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              {post.hearts + (liked ? 1 : 0)}
            </button>
            <span className="t-small" style={{ color: 'var(--text-3)' }}>
              {new Date(post.createdAt).toLocaleDateString('he-IL', { month: 'long', year: 'numeric' })}
            </span>
          </div>

          <div className="post-body">
            <p>{post.body}</p>
            <p>השיחה ממשיכה — אם יש לכם תגובה או שאלה, פנו אלינו דרך עמוד יצירת הקשר. אנחנו מקבלים כל פנייה ועונים תוך 48 שעות. תוכן זה הוא חלק מהיוזמה של איגוד התפרנסו לעודד בעלי עסקים לחלוק ידע.</p>
          </div>

          {related.length > 0 && (
            <section className="post-related">
              <header className="news-section-head" style={{ '--cat-hue': cat?.hue || 200 } as React.CSSProperties}>
                <div className="news-section-titlewrap">
                  <span className="news-section-bar"></span>
                  <h2 className="news-section-title">עוד מקטגוריית {cat?.label}</h2>
                </div>
                <Link href={`/content/${post.category}`} className="news-section-more">
                  כל המאמרים
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ height: '30px', width: '30px' }}>
                    <polyline points="9 6 15 12 9 18" />
                  </svg>
                </Link>
              </header>
              <div className="news-section-grid news-section-grid-3">
                {related.map(p => (
                  <Link key={p.id} href={`/content/post/${p.id}`}>
                    <article className="news-sec-card">
                      <ContentCover cat={p.category} size="sm" />
                      <div className="news-sec-body">
                        <h3 className="news-sec-title">{p.title}</h3>
                        <div className="art-meta art-meta-compact">
                          <span>{p.author}</span>
                          <span className="art-spacer"></span>
                          <span>{p.views.toLocaleString()} קריאות</span>
                        </div>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    </div>
  );
}
