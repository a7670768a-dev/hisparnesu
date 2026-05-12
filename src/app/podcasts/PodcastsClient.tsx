'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import AdSlot from '@/components/AdSlot';

interface Episode {
  id: string;
  epNumber: number;
  title: string;
  description: string;
  durationSec: number;
  publishedAt: string;
  views: number;
  hearts: number;
  guest: string | null;
}

interface Series {
  id: string;
  title: string;
  subtitle: string;
  color: string;
  views: number;
  hearts: number;
  episodes: Episode[];
}

interface Props {
  series: Series[];
  totalEps: number;
}

function SeriesArt({ series, size = 'lg' }: { series: Series; size?: string }) {
  const accent = series.color === 'navy' ? 'var(--navy)' :
    series.color === 'teal' ? 'var(--teal)' : 'var(--warm-deep)';
  const accent2 = series.color === 'navy' ? 'var(--teal)' :
    series.color === 'teal' ? 'var(--navy)' : 'var(--warm)';
  return (
    <div className={`series-art series-art-${size}`} style={{ background: `linear-gradient(135deg, ${accent} 0%, ${accent2} 100%)` }}>
      <svg viewBox="0 0 200 200" className="series-art-rings">
        <circle cx="100" cy="100" r="92" fill="none" stroke="white" strokeWidth="0.6" />
        <circle cx="100" cy="100" r="72" fill="none" stroke="white" strokeWidth="0.6" />
        <circle cx="100" cy="100" r="52" fill="none" stroke="white" strokeWidth="0.6" />
        <circle cx="100" cy="100" r="32" fill="none" stroke="white" strokeWidth="0.6" />
      </svg>
      <div className="series-art-label">{series.title}</div>
      <div className="series-art-eps">{series.episodes.length} פרקים</div>
    </div>
  );
}

export default function PodcastsClient({ series, totalEps }: Props) {
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [likedSet, setLikedSet] = useState<Set<string>>(new Set());

  const list = useMemo(() => {
    let arr = series.slice();
    const q = search.trim().toLowerCase();
    if (q) {
      arr = arr.filter(s =>
        s.title.toLowerCase().includes(q) ||
        s.subtitle.toLowerCase().includes(q) ||
        s.episodes.some(e => e.title.toLowerCase().includes(q) || (e.guest || '').toLowerCase().includes(q))
      );
    }
    if (sortBy === 'popular') arr.sort((a, b) => b.views - a.views);
    else if (sortBy === 'hearts') arr.sort((a, b) => b.hearts - a.hearts);
    else if (sortBy === 'episodes') arr.sort((a, b) => b.episodes.length - a.episodes.length);
    return arr;
  }, [search, sortBy, series]);

  const toggleLike = (id: string) => {
    const next = new Set(likedSet);
    if (next.has(id)) next.delete(id); else next.add(id);
    setLikedSet(next);
  };

  return (
    <div className="podcasts-page">
      <section className="page-header arch-base">
        <div className="page">
          <div className="page-header-grid">
            <div>
              <div className="h-eyebrow" style={{ marginBottom: 12 }}>פודקאסט</div>
              <h1 className="h-display">עסקים מדברים מהשטח</h1>
              <p className="page-header-sub">הפודקאסט של התפרנסו — שלוש סדרות, עשרות פרקים, ושיחות כנות עם יזמים שבנו עסק.</p>
            </div>
            <div className="page-header-stat">
              <div className="page-header-stat-num">{totalEps}</div>
              <div className="page-header-stat-label">פרקים בארכיון</div>
            </div>
          </div>
        </div>
        <svg className="arch-divider" viewBox="0 0 1200 60" preserveAspectRatio="none">
          <path d="M0,60 C 200,0 400,40 600,20 C 800,0 1000,40 1200,60 Z" fill="var(--bg)" />
        </svg>
      </section>

      <div className="page">
        <div className="podcasts-layout">
          <main className="podcasts-main">
            <div className="podcasts-toolbar">
              <div className="podcasts-search-wrap">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ height: '20px', width: '20px' }}>
                  <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input className="podcasts-search" placeholder="חיפוש סדרה, פרק או אורח..."
                  value={search} onChange={(e) => setSearch(e.target.value)} />
                {search && <button className="podcasts-search-clear" onClick={() => setSearch('')}>×</button>}
              </div>
              <div className="podcasts-sort">
                <span className="t-small" style={{ color: 'var(--text-3)' }}>מיון:</span>
                <select className="sort-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  <option value="newest">חדש ביותר</option>
                  <option value="popular">הכי נצפה</option>
                  <option value="hearts">הכי אהוב</option>
                  <option value="episodes">הכי הרבה פרקים</option>
                </select>
              </div>
            </div>

            <div className="series-grid">
              {list.map(s => {
                const liked = likedSet.has('series:' + s.id);
                return (
                  <article key={s.id} className="series-card">
                    <Link href={`/podcasts/${s.id}`} style={{ display: 'contents' }}>
                      <SeriesArt series={s} size="lg" />
                      <div className="series-card-body">
                        <h3 className="series-card-title">{s.title}</h3>
                        <p className="series-card-sub">{s.subtitle}</p>
                        <div className="series-card-foot">
                          <div className="series-card-stats">
                            <span className="view-pill">
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ height: '20px', width: '20px' }}>
                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
                              </svg>
                              {s.views.toLocaleString()}
                            </span>
                            <span className="t-small" style={{ color: 'var(--text-3)' }}>·</span>
                            <span className="t-small" style={{ color: 'var(--text-3)' }}>{s.episodes.length} פרקים</span>
                          </div>
                          <button className={`heart-btn ${liked ? 'is-liked' : ''}`}
                            onClick={(e) => { e.preventDefault(); toggleLike('series:' + s.id); }}>
                            <svg viewBox="0 0 24 24" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" style={{ height: '20px', width: '20px' }}>
                              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                            </svg>
                            {s.hearts + (liked ? 1 : 0)}
                          </button>
                        </div>
                      </div>
                    </Link>
                  </article>
                );
              })}
              {list.length === 0 && (
                <div className="empty-state" style={{ gridColumn: '1/-1' }}>
                  <p className="t-body">לא נמצאו תוצאות. נסו חיפוש אחר.</p>
                </div>
              )}
            </div>
          </main>
        </div>

        <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20 }}>
          <AdSlot kind="banner" label="באנר אופקי בארכיון" />
          <div className="card card-pad">
            <h4 className="h-3" style={{ marginTop: 0 }}>הירשמו לפרק הבא</h4>
            <p className="t-small" style={{ marginBottom: 12 }}>נשלח לכם הודעה לוואטסאפ כשפרק חדש עולה.</p>
            <div style={{ display: 'flex', gap: 8 }}>
              <input className="input" placeholder="טלפון" style={{ flex: 1 }} />
              <button className="btn btn-warm btn-sm">הירשם</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
