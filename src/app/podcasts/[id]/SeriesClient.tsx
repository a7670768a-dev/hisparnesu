'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import AdSlot from '@/components/AdSlot';

interface Episode {
  id: string; epNumber: number; title: string; description: string;
  durationSec: number; publishedAt: string; views: number; hearts: number; guest: string | null;
}

interface Series {
  id: string; title: string; subtitle: string; color: string;
  views: number; hearts: number; episodes: Episode[];
}

function fmtDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function SeriesArt({ series, size = 'lg' }: { series: Series; size?: string }) {
  const accent = series.color === 'navy' ? 'var(--navy)' : series.color === 'teal' ? 'var(--teal)' : 'var(--warm-deep)';
  const accent2 = series.color === 'navy' ? 'var(--teal)' : series.color === 'teal' ? 'var(--navy)' : 'var(--warm)';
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

export default function SeriesClient({ series }: { series: Series }) {
  const [epSearch, setEpSearch] = useState('');
  const [epSort, setEpSort] = useState('order');
  const [likedSet, setLikedSet] = useState<Set<string>>(new Set());
  const seriesLiked = likedSet.has('series:' + series.id);

  const accent = series.color === 'navy' ? 'var(--navy)' : series.color === 'teal' ? 'var(--teal)' : 'var(--warm-deep)';

  const filtered = useMemo(() => {
    let arr = series.episodes.slice();
    const q = epSearch.trim().toLowerCase();
    if (q) arr = arr.filter(e => e.title.toLowerCase().includes(q) || e.description.toLowerCase().includes(q) || (e.guest || '').toLowerCase().includes(q));
    if (epSort === 'popular') arr.sort((a, b) => b.views - a.views);
    else if (epSort === 'hearts') arr.sort((a, b) => b.hearts - a.hearts);
    return arr;
  }, [epSearch, epSort, series.episodes]);

  const toggleLike = (id: string) => {
    const next = new Set(likedSet);
    if (next.has(id)) next.delete(id); else next.add(id);
    setLikedSet(next);
  };

  return (
    <div className="series-page">
      <div className="series-hero" style={{ background: `linear-gradient(135deg, ${accent} 0%, var(--navy) 100%)` }}>
        <div className="page">
          <Link href="/podcasts" className="biz-back">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: 20, height: 20 }}>
              <polyline points="15 6 9 12 15 18" />
            </svg>
            חזרה לפודקאסט
          </Link>
          <div className="series-hero-grid">
            <div className="series-hero-art-wrap">
              <SeriesArt series={series} size="hero" />
            </div>
            <div className="series-hero-text">
              <div className="series-hero-eyebrow">סדרה · {series.episodes.length} פרקים · {series.views.toLocaleString()} צפיות</div>
              <h1 className="series-hero-title">{series.title}</h1>
              <p className="series-hero-sub">{series.subtitle}</p>
              <div className="series-hero-actions">
                {series.episodes[0] && (
                  <Link href={`/podcasts/episodes/${series.episodes[0].id}`} className="btn btn-warm">
                    <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: 16, height: 16 }}><polygon points="6 4 20 12 6 20 6 4" /></svg>
                    נגן את הפרק הראשון
                  </Link>
                )}
                <button className={`btn-ghost-light ${seriesLiked ? 'is-liked' : ''}`} onClick={() => toggleLike('series:' + series.id)}>
                  <svg viewBox="0 0 24 24" fill={seriesLiked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" style={{ height: '20px', width: '20px' }}>
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                  {seriesLiked ? 'אהובה' : 'סמן כאהובה'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="page">
        <div className="series-detail-layout">
          <aside className="podcasts-side-left">
            <AdSlot kind="square" label="פרסומת בסדרה" />
            <div style={{ marginTop: 16 }}><AdSlot kind="sponsor-biz" /></div>
          </aside>

          <main className="series-detail-main">
            <div className="podcasts-toolbar" style={{ marginBottom: 20 }}>
              <div className="podcasts-search-wrap">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ height: '20px', width: '20px' }}>
                  <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input className="podcasts-search" placeholder="חיפוש פרק או אורח..." value={epSearch} onChange={(e) => setEpSearch(e.target.value)} />
              </div>
              <div className="podcasts-sort">
                <span className="t-small" style={{ color: 'var(--text-3)' }}>מיון:</span>
                <select className="sort-select" value={epSort} onChange={(e) => setEpSort(e.target.value)}>
                  <option value="order">סדר הפרקים</option>
                  <option value="popular">הכי נצפה</option>
                  <option value="hearts">הכי אהוב</option>
                </select>
              </div>
            </div>

            <div className="ep-list-head">
              <h2 className="h-2" style={{ margin: 0 }}>פרקים בסדרה</h2>
              <span className="t-small" style={{ color: 'var(--text-3)' }}>{filtered.length} פרקים</span>
            </div>

            <ul className="ep-list">
              {filtered.map(ep => {
                const epLiked = likedSet.has('episode:' + ep.id);
                return (
                  <li key={ep.id} className="ep-row">
                    <div className="ep-row-num" style={{ background: accent }}>{String(ep.epNumber).padStart(2, '0')}</div>
                    <Link className="ep-row-play" href={`/podcasts/episodes/${ep.id}`}>
                      <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: 16, height: 16 }}><polygon points="6 4 20 12 6 20 6 4" /></svg>
                    </Link>
                    <div className="ep-row-main">
                      <Link href={`/podcasts/episodes/${ep.id}`}>
                        <h3 className="ep-row-title">{ep.title}</h3>
                      </Link>
                      <p className="ep-row-excerpt">{ep.description}</p>
                      <div className="ep-row-meta">
                        <span>{new Date(ep.publishedAt).toLocaleDateString('he-IL', { month: 'long', year: 'numeric' })}</span>
                        <span>·</span>
                        <span>{fmtDuration(ep.durationSec)}</span>
                        {ep.guest && <><span>·</span><span>אורח: {ep.guest}</span></>}
                      </div>
                    </div>
                    <div className="ep-row-stats">
                      <span className="view-pill">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ height: '20px', width: '20px' }}>
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
                        </svg>
                        {ep.views.toLocaleString()}
                      </span>
                      <button className={`heart-btn ${epLiked ? 'is-liked' : ''}`} onClick={() => toggleLike('episode:' + ep.id)}>
                        <svg viewBox="0 0 24 24" fill={epLiked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" style={{ height: '20px', width: '20px' }}>
                          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                        </svg>
                        {ep.hearts + (epLiked ? 1 : 0)}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </main>

          <aside className="podcasts-side-right">
            <AdSlot kind="tall" label="פרסומת" />
          </aside>
        </div>
      </div>
    </div>
  );
}
