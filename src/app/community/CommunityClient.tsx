'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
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

const REGIONS = [
  'אשדוד', 'ירושלים', 'בני ברק', 'ביתר עילית', 'מודיעין עילית',
  'אלעד', 'רחובות', 'קרית גת', 'נתניה', 'פתח תקווה', 'ראשון לציון', 'חיפה',
];

interface Business {
  id: string;
  name: string;
  tagline: string;
  category: string;
  regions: string[];
  hearts: number;
  views: number;
  sponsored: boolean;
  established: number;
  services: any[];
  products: any[];
}

interface Props {
  initialBusinesses: Business[];
}

function BizLogo({ biz, size = 56 }: { biz: Business; size?: number }) {
  const cat = CATEGORIES.find(c => c.id === biz.category);
  const initials = biz.name.split(' ').slice(0, 2).map((w: string) => w[0]).join('');
  const hue = cat?.hue ?? 200;
  return (
    <div className="biz-logo" style={{
      width: size, height: size,
      background: `linear-gradient(135deg, oklch(0.72 0.12 ${hue}), oklch(0.55 0.14 ${hue}))`,
      color: 'white',
      display: 'grid', placeItems: 'center',
      fontWeight: 700, fontSize: size * 0.32,
      borderRadius: 16,
      boxShadow: '0 4px 12px -4px rgba(0,0,0,0.25)',
    }}>
      {initials}
    </div>
  );
}

function BusinessCard({ biz, isLiked, onToggleLike }: { biz: Business; isLiked: boolean; onToggleLike: (id: string) => void }) {
  const cat = CATEGORIES.find(c => c.id === biz.category);
  const hue = cat?.hue ?? 200;
  return (
    <article className="biz-card" data-sponsored={biz.sponsored || undefined}>
      <div className="biz-card-banner" style={{
        background: `linear-gradient(135deg, oklch(0.55 0.13 ${hue}), oklch(0.32 0.09 ${(hue + 30) % 360}))`,
      }}>
        {biz.sponsored && <span className="biz-card-sponsor-tag">מקודם</span>}
        <svg className="biz-card-banner-arch" viewBox="0 0 200 60" preserveAspectRatio="none">
          <path d="M 0 60 Q 50 0 100 30 T 200 60 Z" fill="rgba(255,255,255,0.08)" />
        </svg>
      </div>
      <div className="biz-card-body">
        <div className="biz-card-logo">
          <BizLogo biz={biz} size={72} />
        </div>
        <h3 className="biz-card-name">{biz.name}</h3>
        <div className="biz-card-chips">
          <span className="chip" style={{ background: `color-mix(in srgb, oklch(0.7 0.13 ${hue}) 18%, transparent)`, color: `oklch(0.35 0.13 ${hue})` }}>
            {cat?.label}
          </span>
          {biz.regions.slice(0, 2).map((r) => (
            <span key={r} className="chip chip-outline">{r}</span>
          ))}
        </div>
        <p className="biz-card-tagline">{biz.tagline}</p>
        <div className="biz-card-meta">
          <div className="biz-card-stats">
            <span className="view-pill">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ height: '20px', width: '20px' }}>
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
              </svg>
              {biz.views.toLocaleString()}
            </span>
          </div>
          <span className="t-small" style={{ color: 'var(--text-3)' }}>{biz.hearts + (isLiked ? 1 : 0)} אוהבים</span>
        </div>
        <button
          className={`biz-card-heart-bar ${isLiked ? 'is-liked' : ''}`}
          onClick={(e) => { e.stopPropagation(); onToggleLike(biz.id); }}
        >
          <svg viewBox="0 0 24 24" fill={isLiked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" style={{ height: '20px', width: '20px' }}>
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
          {isLiked ? 'אהוב' : 'סמן כאהוב'}
        </button>
        <Link className="biz-card-cta" href={`/business/${biz.id}`}>
          לעמוד העסק
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ height: '30px', width: '30px' }}>
            <polyline points="9 6 15 12 9 18" />
          </svg>
        </Link>
      </div>
    </article>
  );
}

export default function CommunityClient({ initialBusinesses }: Props) {
  const [search, setSearch] = useState('');
  const [selectedCats, setSelectedCats] = useState<Set<string>>(new Set());
  const [selectedRegions, setSelectedRegions] = useState<Set<string>>(new Set());
  const [sortBy, setSortBy] = useState('hearts');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [likedSet, setLikedSet] = useState<Set<string>>(new Set());

  const filtered = useMemo(() => {
    let list = initialBusinesses.filter((b) => {
      if (search) {
        const q = search.toLowerCase();
        if (!b.name.toLowerCase().includes(q) && !b.tagline.toLowerCase().includes(q)) return false;
      }
      if (selectedCats.size > 0 && !selectedCats.has(b.category)) return false;
      if (selectedRegions.size > 0 && !b.regions.some((r) => selectedRegions.has(r))) return false;
      if (showFavoritesOnly && !likedSet.has(b.id)) return false;
      return true;
    });

    if (sortBy === 'popular') list = [...list].sort((a, b) => (b.hearts + b.views / 100) - (a.hearts + a.views / 100));
    else if (sortBy === 'views') list = [...list].sort((a, b) => b.views - a.views);
    else if (sortBy === 'new') list = [...list].sort((a, b) => b.established - a.established);
    else if (sortBy === 'hearts') list = [...list].sort((a, b) => b.hearts - a.hearts);

    const sponsored = list.filter(b => b.sponsored).slice(0, 3);
    const rest = list.filter(b => !sponsored.includes(b));
    return [...sponsored, ...rest];
  }, [search, selectedCats, selectedRegions, sortBy, showFavoritesOnly, likedSet, initialBusinesses]);

  const toggleSet = (setter: React.Dispatch<React.SetStateAction<Set<string>>>, set: Set<string>, val: string) => {
    const next = new Set(set);
    if (next.has(val)) next.delete(val); else next.add(val);
    setter(next);
  };

  const clearAll = () => {
    setSearch(''); setSelectedCats(new Set()); setSelectedRegions(new Set()); setShowFavoritesOnly(false);
  };

  const toggleLike = (id: string) => {
    const next = new Set(likedSet);
    if (next.has(id)) next.delete(id); else next.add(id);
    setLikedSet(next);
  };

  const hasFilters = search || selectedCats.size || selectedRegions.size || showFavoritesOnly;

  return (
    <div className="community-page">
      <section className="page-header arch-base">
        <div className="page">
          <div className="page-header-grid">
            <div>
              <div className="h-eyebrow" style={{ marginBottom: 12 }}>קהילת העסקים</div>
              <h1 className="h-display">קהילת העסקים</h1>
              <p className="page-header-sub">כל החברים באיגוד — חיפוש, סינון לפי תחום ולפי מיקום, ולחיצה לעמוד העסק.</p>
            </div>
            <div className="page-header-stat">
              <div className="page-header-stat-num">{initialBusinesses.length}+</div>
              <div className="page-header-stat-label">עסקים באיגוד</div>
            </div>
          </div>
        </div>
        <svg className="arch-divider" viewBox="0 0 1200 60" preserveAspectRatio="none">
          <path d="M0,60 C 200,0 400,40 600,20 C 800,0 1000,40 1200,60 Z" fill="var(--bg)" />
        </svg>
      </section>

      <div className="page">
        <div className="community-layout">
          <aside className="community-sidebar">
            <div className="card card-pad">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                <h3 className="h-3" style={{ margin: 0 }}>סינון</h3>
                {hasFilters && <button className="t-small" onClick={clearAll} style={{ color: 'var(--teal)', textDecoration: 'underline' }}>נקה הכל</button>}
              </div>
              <div className="field" style={{ marginBottom: 20 }}>
                <label>חיפוש שם עסק</label>
                <div style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-mute)' }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ height: '20px', width: '20px' }}>
                      <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                  </span>
                  <input className="input" placeholder="חיפוש..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ paddingRight: 38 }} />
                </div>
              </div>
              <div style={{ marginBottom: 20 }}>
                <div className="filter-label">תחום העסק</div>
                <div className="filter-chips">
                  {CATEGORIES.map((c) => (
                    <button key={c.id}
                      className={`chip ${selectedCats.has(c.id) ? 'is-active' : 'chip-outline'}`}
                      onClick={() => toggleSet(setSelectedCats, selectedCats, c.id)}>
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ marginBottom: 20 }}>
                <div className="filter-label">אזור פעילות</div>
                <div className="filter-chips">
                  {REGIONS.map((r) => (
                    <button key={r}
                      className={`chip ${selectedRegions.has(r) ? 'is-active' : 'chip-outline'}`}
                      onClick={() => toggleSet(setSelectedRegions, selectedRegions, r)}>
                      {r}
                    </button>
                  ))}
                </div>
              </div>
              <div className="sidebar-divider"></div>
              <div className="filter-label">מיון</div>
              <select className="input sort-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{ width: '100%' }}>
                <option value="popular">הכי פופולריים</option>
                <option value="views">הכי נצפים</option>
                <option value="hearts">הכי אהובים</option>
                <option value="new">הכי חדשים</option>
              </select>
              <div className="sidebar-divider"></div>
              <div className="sidebar-count">
                <strong>{filtered.length}</strong> עסקים
                {hasFilters && <span className="t-small" style={{ marginRight: 6 }}>· מתוך {initialBusinesses.length}</span>}
              </div>
            </div>
            <div style={{ marginTop: 16 }}><AdSlot kind="tall" label="פרסם כאן את העסק שלך" /></div>
            <div style={{ marginTop: 16 }}><AdSlot kind="sponsor-biz" /></div>
          </aside>

          <main className="community-main">
            {filtered.length === 0 ? (
              <div className="empty-state card card-pad">
                <div style={{ fontSize: 40, marginBottom: 8 }}>🔍</div>
                <h3 className="h-3">לא נמצאו עסקים</h3>
                <p className="t-body">נסו לשנות את הסינון או לחפש משהו אחר.</p>
                <button className="btn btn-ghost" onClick={clearAll}>נקו את הסינון</button>
              </div>
            ) : (
              <div className="biz-grid">
                {filtered.map((b, i) => {
                  const card = (
                    <BusinessCard
                      key={b.id}
                      biz={b}
                      isLiked={likedSet.has(b.id)}
                      onToggleLike={toggleLike}
                    />
                  );
                  if (i > 0 && i % 6 === 0) {
                    return (
                      <div key={`frag-${b.id}`} style={{ display: 'contents' }}>
                        <div className="biz-grid-ad"><AdSlot kind="square" label="מודעה ממומנת בפיד" /></div>
                        {card}
                      </div>
                    );
                  }
                  return card;
                })}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
