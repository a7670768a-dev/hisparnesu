'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import AdSlot from '@/components/AdSlot';

interface EpisodeStub {
  id: string; epNumber: number; title: string; durationSec: number;
}

interface Episode {
  id: string; epNumber: number; title: string; description: string;
  durationSec: number; publishedAt: string; views: number; hearts: number;
  guest: string | null; seriesId: string;
  series: {
    id: string; title: string; color: string;
    episodes: EpisodeStub[];
  };
}

function fmtDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export default function EpisodeClient({ episode }: { episode: Episode }) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(12);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setProgress(p => Math.min(100, p + 0.4)), 200);
    return () => clearInterval(t);
  }, [playing]);

  const series = episode.series;
  const allEps = series.episodes;
  const idx = allEps.findIndex(e => e.id === episode.id);
  const prev = idx > 0 ? allEps[idx - 1] : null;
  const next = idx < allEps.length - 1 ? allEps[idx + 1] : null;

  const accentVar = series.color === 'navy' ? 'var(--navy)' : series.color === 'teal' ? 'var(--teal)' : 'var(--warm-deep)';

  const total = episode.durationSec;
  const cur = Math.floor(total * progress / 100);
  const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;

  return (
    <div className="episode-page">
      <section className="page-header arch-base">
        <div className="page">
          <div>
            <Link href={`/podcasts/${series.id}`} className="h-eyebrow" style={{ display: 'inline-block', marginBottom: 12, color: 'var(--teal)' }}>
              סדרה: {series.title} →
            </Link>
            <h1 className="h-display">{episode.title}</h1>
            <p className="page-header-sub">{episode.description}</p>
          </div>
        </div>
        <svg className="arch-divider" viewBox="0 0 1200 60" preserveAspectRatio="none">
          <path d="M0,60 C 200,0 400,40 600,20 C 800,0 1000,40 1200,60 Z" fill="var(--bg)" />
        </svg>
      </section>

      <div className="page">
        <div className="episode-layout">
          <aside className="podcasts-side-left">
            <AdSlot kind="tall" label="פרסומת" />
            <div style={{ marginTop: 16 }}><AdSlot kind="sponsor-biz" /></div>
          </aside>

          <main className="episode-main">
            <div className="episode-player">
              <div className="episode-player-art" style={{ background: `linear-gradient(135deg, ${accentVar}, var(--navy))` }}>
                <svg viewBox="0 0 200 200" style={{ width: '50%', opacity: 0.18, position: 'absolute', inset: '25%' }}>
                  <circle cx="100" cy="100" r="90" fill="none" stroke="white" strokeWidth="1" />
                  <circle cx="100" cy="100" r="70" fill="none" stroke="white" strokeWidth="1" />
                  <circle cx="100" cy="100" r="50" fill="none" stroke="white" strokeWidth="1" />
                </svg>
                <div style={{ position: 'absolute', top: 20, right: 20, color: 'white', opacity: 0.7, fontSize: 12, letterSpacing: '0.1em' }}>
                  פרק {episode.epNumber}
                </div>
                <button className="episode-play-big" onClick={() => setPlaying(!playing)}>
                  {playing ? (
                    <svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" /></svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4" /></svg>
                  )}
                </button>
                <div className="episode-art-title">{series.title}</div>
              </div>
              <div className="episode-player-controls">
                <div className="episode-progress">
                  <span className="t-mono t-small">{fmt(cur)}</span>
                  <div className="episode-progress-bar" onClick={(e) => {
                    const r = e.currentTarget.getBoundingClientRect();
                    const p = ((r.right - e.clientX) / r.width) * 100;
                    setProgress(Math.max(0, Math.min(100, p)));
                  }}>
                    <div className="episode-progress-fill" style={{ width: progress + '%', background: accentVar }} />
                    <div className="episode-progress-thumb" style={{ right: progress + '%', background: accentVar }} />
                  </div>
                  <span className="t-mono t-small">{fmtDuration(episode.durationSec)}</span>
                </div>
                <div className="episode-controls-row">
                  {next ? (
                    <Link className="episode-control-btn" href={`/podcasts/episodes/${next.id}`} title="פרק הבא">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 6 9 12 15 18" /></svg>
                    </Link>
                  ) : (
                    <button className="episode-control-btn" disabled>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 6 9 12 15 18" /></svg>
                    </button>
                  )}
                  <button className="episode-control-btn" onClick={() => setProgress(Math.max(0, progress - 5))}>-15s</button>
                  <button className="episode-control-btn primary" onClick={() => setPlaying(!playing)} style={{ background: accentVar, color: 'white' }}>
                    {playing ? (
                      <svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" /></svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4" /></svg>
                    )}
                  </button>
                  <button className="episode-control-btn" onClick={() => setProgress(Math.min(100, progress + 5))}>+15s</button>
                  {prev ? (
                    <Link className="episode-control-btn" href={`/podcasts/episodes/${prev.id}`} title="פרק קודם">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ height: '30px', width: '30px' }}>
                        <polyline points="9 6 15 12 9 18" />
                      </svg>
                    </Link>
                  ) : (
                    <button className="episode-control-btn" disabled>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ height: '30px', width: '30px' }}>
                        <polyline points="9 6 15 12 9 18" />
                      </svg>
                    </button>
                  )}
                  <div style={{ flex: 1 }}></div>
                  <button className={`episode-control-btn ${liked ? 'is-active' : ''}`} onClick={() => setLiked(!liked)}
                    style={liked ? { color: 'var(--warm-deep)' } : {}}>
                    <svg viewBox="0 0 24 24" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" style={{ height: '20px', width: '20px' }}>
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <div className="episode-info">
              <div className="ep-info-meta">
                <span className="ep-info-meta-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 20, height: 20 }}>
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  {new Date(episode.publishedAt).toLocaleDateString('he-IL', { month: 'long', year: 'numeric' })}
                </span>
                <span className="ep-info-meta-item">{fmtDuration(episode.durationSec)}</span>
                <span className="ep-info-meta-item">{episode.views.toLocaleString()} צפיות</span>
                <span className="ep-info-meta-item">{episode.hearts + (liked ? 1 : 0)} אוהבים</span>
              </div>

              <div className="ep-info-section">
                <h2 className="h-2" style={{ margin: '0 0 12px' }}>על הפרק</h2>
                <p className="t-body" style={{ fontSize: 16, lineHeight: 1.7, margin: '0 0 12px' }}>{episode.description}</p>
                <p className="t-body" style={{ fontSize: 16, lineHeight: 1.7, margin: 0 }}>
                  בפרק הזה אנחנו צוללים פנימה לשאלה החשובה ביותר לכל בעל עסק — איך לבנות אמון אמיתי עם הלקוחות, איך להוביל צמיחה בקצב נכון, ומה ההבדל בין יוזמה לבזבוז משאבים.
                </p>
              </div>

              {episode.guest && (
                <div className="ep-info-aside">
                  <div className="ep-info-block">
                    <div className="ep-info-label">אורח בפרק</div>
                    <div className="guest-chip is-static">
                      <div className="guest-chip-logo" style={{ background: 'var(--bg-3)' }}>★</div>
                      <div className="guest-chip-info">
                        <span className="guest-chip-label">אורח</span>
                        <span className="guest-chip-name">{episode.guest}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div style={{ margin: '32px 0' }}><AdSlot kind="banner" label="פרסומת באנר ארוך" /></div>

            <div className="episode-nav-grid">
              {prev ? (
                <Link className="episode-nav-card" href={`/podcasts/episodes/${prev.id}`}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: 20, height: 20 }}><polyline points="15 6 9 12 15 18" /></svg>
                  <div style={{ textAlign: 'right', flex: 1 }}>
                    <div className="t-small">פרק קודם · פרק {prev.epNumber}</div>
                    <div style={{ fontWeight: 600, marginTop: 2 }}>{prev.title}</div>
                  </div>
                </Link>
              ) : <div></div>}
              {next ? (
                <Link className="episode-nav-card" href={`/podcasts/episodes/${next.id}`} style={{ textAlign: 'left' }}>
                  <div style={{ textAlign: 'right', flex: 1 }}>
                    <div className="t-small">פרק הבא · פרק {next.epNumber}</div>
                    <div style={{ fontWeight: 600, marginTop: 2 }}>{next.title}</div>
                  </div>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ height: '30px', width: '30px' }}>
                    <polyline points="9 6 15 12 9 18" />
                  </svg>
                </Link>
              ) : <div></div>}
            </div>

            <div className="episode-all" style={{ marginTop: 32 }}>
              <h3 className="h-2">כל הפרקים בסדרה</h3>
              <div className="episode-list-compact">
                {allEps.map(e => (
                  <Link key={e.id} className={`episode-list-row ${e.id === episode.id ? 'is-current' : ''}`} href={`/podcasts/episodes/${e.id}`}>
                    <span className="episode-list-num">פרק {e.epNumber}</span>
                    <span style={{ flex: 1, textAlign: 'right', fontWeight: e.id === episode.id ? 700 : 500 }}>{e.title}</span>
                    <span className="t-mono t-small">{fmtDuration(e.durationSec)}</span>
                    {e.id === episode.id ? (
                      <span className="chip chip-teal" style={{ fontSize: 10 }}>מנגן</span>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: 16, height: 16 }}><polygon points="6 4 20 12 6 20 6 4" /></svg>
                    )}
                  </Link>
                ))}
              </div>
            </div>
          </main>

          <aside className="podcasts-side-right">
            <AdSlot kind="tall" label="פרסומת" />
            {next && (
              <div className="card card-pad" style={{ marginTop: 16, background: 'var(--navy)', color: 'var(--paper)' }}>
                <div className="h-eyebrow" style={{ color: 'var(--warm)' }}>פרק הבא</div>
                <div style={{ fontWeight: 700, fontSize: 17, margin: '8px 0', lineHeight: 1.3 }}>{next.title}</div>
                <div className="t-small" style={{ color: 'rgba(255,255,255,0.7)', marginBottom: 12 }}>{fmtDuration(next.durationSec)}</div>
                <Link href={`/podcasts/episodes/${next.id}`} className="btn btn-warm btn-sm" style={{ width: '100%', display: 'block', textAlign: 'center' }}>
                  נגן עכשיו
                </Link>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
