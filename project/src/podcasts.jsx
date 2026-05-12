// ============================================================
// Podcast archive (grid of series) + Series page + Episode page
// ============================================================
/* global React */
const { useState: useStateP, useEffect: useEffectP, useMemo: useMemoP } = React;

// ---------- shared: series art tile ----------
function SeriesArt({ series, size = 'lg' }) {
  const accent = series.color === 'navy' ? 'var(--navy)' :
                 series.color === 'teal' ? 'var(--teal)' :
                 'var(--warm-deep)';
  const accent2 = series.color === 'navy' ? 'var(--teal)' :
                  series.color === 'teal' ? 'var(--navy)' :
                  'var(--warm)';
  return (
    <div className={`series-art series-art-${size}`} style={{
      background: `linear-gradient(135deg, ${accent} 0%, ${accent2} 100%)`
    }}>
      <svg viewBox="0 0 200 200" className="series-art-rings">
        <circle cx="100" cy="100" r="92" fill="none" stroke="white" strokeWidth="0.6"/>
        <circle cx="100" cy="100" r="72" fill="none" stroke="white" strokeWidth="0.6"/>
        <circle cx="100" cy="100" r="52" fill="none" stroke="white" strokeWidth="0.6"/>
        <circle cx="100" cy="100" r="32" fill="none" stroke="white" strokeWidth="0.6"/>
      </svg>
      <div className="series-art-label">{series.title}</div>
      <div className="series-art-eps">{series.episodes.length} פרקים</div>
    </div>
  );
}

// ---------- Helper: linked category chips ----------
function CategoryChips({ categories, setRoute, size = 'sm' }) {
  const data = window.HISPARNESU_DATA;
  if (!categories || !categories.length) return null;
  return (
    <div className="cat-chip-row">
      {categories.map(catId => {
        const c = data.catById(catId);
        if (!c) return null;
        return (
          <button key={catId} className={`chip chip-cat chip-cat-${size}`}
            onClick={(e) => { e.stopPropagation(); setRoute('community/' + catId); }}
            title={'הצג עסקים בתחום ' + c.label}>
            <Icon.Hash/> {c.label}
          </button>
        );
      })}
    </div>
  );
}

// ---------- Helper: guest business chip ----------
function GuestChip({ guestBizId, guestName, setRoute }) {
  const data = window.HISPARNESU_DATA;
  const biz = guestBizId ? data.bizById(guestBizId) : null;
  if (!guestName && !biz) return null;
  if (biz) {
    const cat = data.catById(biz.category);
    return (
      <button className="guest-chip" onClick={(e)=>{e.stopPropagation();setRoute('business/' + biz.id);}}
        title={'לעמוד העסק של ' + biz.name}>
        <div className="guest-chip-logo" style={{background: 'var(--bg-3)'}}>
          {biz.name.slice(0,2)}
        </div>
        <div className="guest-chip-info">
          <span className="guest-chip-label">אורח</span>
          <span className="guest-chip-name">{biz.name}</span>
          <span className="guest-chip-cat">{cat?.label}</span>
        </div>
        <Icon.External/>
      </button>
    );
  }
  // No biz linked — show name only
  return (
    <div className="guest-chip is-static">
      <div className="guest-chip-logo" style={{background: 'var(--bg-3)'}}>★</div>
      <div className="guest-chip-info">
        <span className="guest-chip-label">אורח</span>
        <span className="guest-chip-name">{guestName}</span>
      </div>
    </div>
  );
}

// ============================================================
// PodcastsPage — grid of series cards
// ============================================================
function PodcastsPage({ setRoute, likedSet, toggleLike }) {
  const data = window.HISPARNESU_DATA;
  const [search, setSearch] = useStateP('');
  const [sortBy, setSortBy] = useStateP('newest'); // newest | popular | hearts | episodes
  const [viewedSeries, setViewedSeries] = useStateP(() => {
    try { return new Set(JSON.parse(localStorage.getItem('hisparnesu:viewedSeries') || '[]')); }
    catch { return new Set(); }
  });

  const list = useMemoP(() => {
    let arr = data.PODCAST_SERIES.slice();
    const q = search.trim().toLowerCase();
    if (q) {
      arr = arr.filter(s =>
        s.title.toLowerCase().includes(q) ||
        s.subtitle.toLowerCase().includes(q) ||
        s.episodes.some(e => e.title.toLowerCase().includes(q) || (e.guest||'').toLowerCase().includes(q))
      );
    }
    if (sortBy === 'popular') arr.sort((a,b) => b.views - a.views);
    else if (sortBy === 'hearts') arr.sort((a,b) => b.hearts - a.hearts);
    else if (sortBy === 'episodes') arr.sort((a,b) => b.episodes.length - a.episodes.length);
    // newest = source order
    return arr;
  }, [search, sortBy, data.PODCAST_SERIES]);

  const totalEps = data.PODCAST_SERIES.reduce((a, s) => a + s.episodes.length, 0);

  return (
    <div className="podcasts-page">
      <PageHeader
        eyebrow="פודקאסט"
        title="עסקים מדברים מהשטח"
        subtitle="הפודקאסט של התפרנסו — שלוש סדרות, עשרות פרקים, ושיחות כנות עם יזמים שבנו עסק."
        stat={{ value: totalEps, label: 'פרקים בארכיון' }}
      />
      <div className="page">
        <div className="podcasts-layout">
          {/* Main grid — full width archive */}
          <main className="podcasts-main">
            {/* Toolbar */}
            <div className="podcasts-toolbar">
              <div className="podcasts-search-wrap">
                <Icon.Search/>
                <input className="podcasts-search" placeholder="חיפוש סדרה, פרק או אורח..."
                  value={search} onChange={(e)=>setSearch(e.target.value)}/>
                {search && <button className="podcasts-search-clear" onClick={()=>setSearch('')}>×</button>}
              </div>
              <div className="podcasts-sort">
                <span className="t-small" style={{color:'var(--text-3)'}}>מיון:</span>
                <select className="sort-select" value={sortBy} onChange={(e)=>setSortBy(e.target.value)}>
                  <option value="newest">חדש ביותר</option>
                  <option value="popular">הכי נצפה</option>
                  <option value="hearts">הכי אהוב</option>
                  <option value="episodes">הכי הרבה פרקים</option>
                </select>
              </div>
            </div>

            {/* Categories quick filter */}
            <div className="podcasts-cats-bar">
              <span className="t-small" style={{color:'var(--text-3)', marginInlineEnd:8}}>תחומים נפוצים:</span>
              {['food','tech','edu','finance','design','books'].map(catId => {
                const c = data.catById(catId);
                return c ? (
                  <button key={catId} className="chip chip-cat chip-cat-sm"
                    onClick={()=>setRoute('community/' + catId)}>
                    <Icon.Hash/> {c.label}
                  </button>
                ) : null;
              })}
            </div>

            {/* Series grid */}
            <div className="series-grid">
              {list.map(series => {
                const liked = likedSet.has('series:' + series.id);
                const viewed = viewedSeries.has(series.id);
                const onOpen = () => {
                  if (!viewed) {
                    const n = new Set(viewedSeries); n.add(series.id);
                    setViewedSeries(n);
                    localStorage.setItem('hisparnesu:viewedSeries', JSON.stringify([...n]));
                  }
                  setRoute('series/' + series.id);
                };
                return (
                  <article key={series.id} className="series-card" onClick={onOpen}>
                    <SeriesArt series={series} size="lg"/>
                    <div className="series-card-body">
                      <h3 className="series-card-title">{series.title}</h3>
                      <p className="series-card-sub">{series.subtitle}</p>
                      <CategoryChips categories={series.categories} setRoute={setRoute} size="sm"/>
                      <div className="series-card-foot">
                        <div className="series-card-stats">
                          <span className="view-pill"><Icon.Eye/>{(series.views + (viewed?1:0)).toLocaleString()}</span>
                          <span className="t-small" style={{color:'var(--text-3)'}}>·</span>
                          <span className="t-small" style={{color:'var(--text-3)'}}>{series.episodes.length} פרקים</span>
                        </div>
                        <button className={`heart-btn ${liked?'is-liked':''}`}
                          onClick={(e)=>{e.stopPropagation(); toggleLike('series:'+series.id);}}>
                          <Icon.Heart filled={liked}/>
                          {series.hearts + (liked?1:0)}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
              {list.length === 0 && (
                <div className="empty-state" style={{gridColumn: '1/-1'}}>
                  <p className="t-body">לא נמצאו תוצאות. נסו חיפוש אחר.</p>
                </div>
              )}
            </div>
          </main>
        </div>

        {/* Horizontal ad strip below archive */}
        <div style={{marginTop: 40, display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20}}>
          <SideAd kind="banner" label="באנר אופקי בארכיון"/>
          <div className="card card-pad">
            <h4 className="h-3" style={{marginTop: 0}}>הירשמו לפרק הבא</h4>
            <p className="t-small" style={{marginBottom: 12}}>נשלח לכם הודעה לוואטסאפ כשפרק חדש עולה.</p>
            <div style={{display: 'flex', gap: 8}}>
              <input className="input" placeholder="טלפון" style={{flex: 1}}/>
              <button className="btn btn-warm btn-sm">הירשם</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
window.PodcastsPage = PodcastsPage;

// ============================================================
// SeriesPage — internal page for a single series
// ============================================================
function SeriesPage({ seriesId, setRoute, likedSet, toggleLike }) {
  const data = window.HISPARNESU_DATA;
  const series = data.seriesById(seriesId);
  if (!series) return <div className="page" style={{padding:60}}><h2>סדרה לא נמצאה</h2></div>;

  const accent = series.color === 'navy' ? 'var(--navy)' :
                 series.color === 'teal' ? 'var(--teal)' : 'var(--warm-deep)';
  const liked = likedSet.has('series:' + series.id);

  const [epSearch, setEpSearch] = useStateP('');
  const [epSort, setEpSort] = useStateP('order'); // order | popular | hearts
  const filtered = useMemoP(() => {
    let arr = series.episodes.slice();
    const q = epSearch.trim().toLowerCase();
    if (q) arr = arr.filter(e =>
      e.title.toLowerCase().includes(q) ||
      e.excerpt.toLowerCase().includes(q) ||
      (e.guest||'').toLowerCase().includes(q));
    if (epSort === 'popular') arr.sort((a,b)=>b.views-a.views);
    else if (epSort === 'hearts') arr.sort((a,b)=>b.hearts-a.hearts);
    return arr;
  }, [epSearch, epSort, series.episodes]);

  return (
    <div className="series-page">
      <div className="series-hero" style={{background: `linear-gradient(135deg, ${accent} 0%, var(--navy) 100%)`}}>
        <div className="page">
          <button className="biz-back" onClick={()=>setRoute('podcasts')}>
            <Icon.ChevronRight/> חזרה לפודקאסט
          </button>
          <div className="series-hero-grid">
            <div className="series-hero-art-wrap">
              <SeriesArt series={series} size="hero"/>
            </div>
            <div className="series-hero-text">
              <div className="series-hero-eyebrow">סדרה · {series.episodes.length} פרקים · {series.views.toLocaleString()} צפיות</div>
              <h1 className="series-hero-title">{series.title}</h1>
              <p className="series-hero-sub">{series.subtitle}</p>
              <div className="series-hero-actions">
                <button className="btn btn-warm" onClick={()=>setRoute('episode/' + series.episodes[0].id)}>
                  <Icon.Play/> נגן את הפרק הראשון
                </button>
                <button className={`btn-ghost-light ${liked?'is-liked':''}`}
                  onClick={()=>toggleLike('series:'+series.id)}>
                  <Icon.Heart filled={liked}/> {liked?'אהובה':'סמן כאהובה'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="page">
        <div className="series-detail-layout">
          <aside className="podcasts-side-left">
            <SideAd kind="square" label="פרסומת בסדרה"/>
            <div style={{marginTop:16}}><SideAd kind="sponsor-biz"/></div>
            <div style={{marginTop:16}}><SideAd kind="tall" label="באנר אנכי"/></div>
          </aside>

          <main className="series-detail-main">
            <div className="podcasts-toolbar" style={{marginBottom: 20}}>
              <div className="podcasts-search-wrap">
                <Icon.Search/>
                <input className="podcasts-search" placeholder="חיפוש פרק או אורח..."
                  value={epSearch} onChange={(e)=>setEpSearch(e.target.value)}/>
              </div>
              <div className="podcasts-sort">
                <span className="t-small" style={{color:'var(--text-3)'}}>מיון:</span>
                <select className="sort-select" value={epSort} onChange={(e)=>setEpSort(e.target.value)}>
                  <option value="order">סדר הפרקים</option>
                  <option value="popular">הכי נצפה</option>
                  <option value="hearts">הכי אהוב</option>
                </select>
              </div>
            </div>

            <div className="ep-list-head">
              <h2 className="h-2" style={{margin:0}}>פרקים בסדרה</h2>
              <span className="t-small" style={{color:'var(--text-3)'}}>{filtered.length} פרקים</span>
            </div>
            <ul className="ep-list">
              {filtered.map(ep => {
                const epLiked = likedSet.has('episode:' + ep.id);
                return (
                  <li key={ep.id} className="ep-row" onClick={()=>setRoute('episode/' + ep.id)}>
                    <div className="ep-row-num" style={{background: accent}}>{String(ep.num).padStart(2,'0')}</div>
                    <button className="ep-row-play" onClick={(e)=>{e.stopPropagation();setRoute('episode/' + ep.id);}}>
                      <Icon.Play/>
                    </button>
                    <div className="ep-row-main">
                      <h3 className="ep-row-title">{ep.title}</h3>
                      <p className="ep-row-excerpt">{ep.excerpt}</p>
                      <div className="ep-row-meta">
                        <span>{ep.date}</span>
                        <span>·</span>
                        <span>{ep.duration}</span>
                        {ep.guest && <><span>·</span><span>אורח: {ep.guest}</span></>}
                      </div>
                    </div>
                    <div className="ep-row-stats">
                      <span className="view-pill"><Icon.Eye/>{ep.views.toLocaleString()}</span>
                      <button className={`heart-btn ${epLiked?'is-liked':''}`}
                        onClick={(e)=>{e.stopPropagation(); toggleLike('episode:'+ep.id);}}>
                        <Icon.Heart filled={epLiked}/>
                        {ep.hearts + (epLiked?1:0)}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </main>

          <aside className="podcasts-side-right">
            <SideAd kind="tall" label="פרסומת"/>
            <div style={{marginTop:16}}><SideAd kind="square" label="באנר ריבועי"/></div>
          </aside>
        </div>
      </div>
    </div>
  );
}
window.SeriesPage = SeriesPage;

// ============================================================
// EpisodePage — single episode
// ============================================================
function EpisodePage({ epId, setRoute, likedSet, toggleLike }) {
  const data = window.HISPARNESU_DATA;
  const found = data.episodeById(epId);
  if (!found) return <div className="page" style={{padding: 60}}><h2>פרק לא נמצא</h2></div>;
  const { series, episode } = found;

  const [playing, setPlaying] = useStateP(false);
  const [progress, setProgress] = useStateP(12);

  useEffectP(() => {
    if (!playing) return;
    const t = setInterval(() => setProgress(p => Math.min(100, p + 0.4)), 200);
    return () => clearInterval(t);
  }, [playing]);

  const idx = series.episodes.findIndex(e => e.id === episode.id);
  const prev = idx > 0 ? series.episodes[idx - 1] : null;
  const next = idx < series.episodes.length - 1 ? series.episodes[idx + 1] : null;
  const accentVar = series.color === 'navy' ? 'var(--navy)' :
                    series.color === 'teal' ? 'var(--teal)' : 'var(--warm-deep)';

  const [m, s] = episode.duration.split(':').map(Number);
  const total = m * 60 + s;
  const cur = Math.floor(total * progress / 100);
  const fmt = (sec) => `${Math.floor(sec/60)}:${String(sec%60).padStart(2,'0')}`;

  const epLiked = likedSet.has('episode:' + episode.id);

  return (
    <div className="episode-page">
      <PageHeader
        eyebrow={<button className="series-eyebrow-btn" onClick={()=>setRoute('series/' + series.id)}>סדרה: {series.title} →</button>}
        title={episode.title}
        subtitle={episode.excerpt}
      />
      <div className="page">
        <div className="episode-layout">
          <aside className="podcasts-side-left">
            <SideAd kind="tall" label="פרסומת"/>
            <div style={{marginTop: 16}}><SideAd kind="sponsor-biz"/></div>
          </aside>

          <main className="episode-main">
            <div className="episode-player">
              <div className="episode-player-art" style={{
                background: `linear-gradient(135deg, ${accentVar}, var(--navy))`,
              }}>
                <svg viewBox="0 0 200 200" style={{width: '50%', opacity: 0.18, position: 'absolute', inset: '25%'}}>
                  <circle cx="100" cy="100" r="90" fill="none" stroke="white" strokeWidth="1"/>
                  <circle cx="100" cy="100" r="70" fill="none" stroke="white" strokeWidth="1"/>
                  <circle cx="100" cy="100" r="50" fill="none" stroke="white" strokeWidth="1"/>
                </svg>
                <div style={{position: 'absolute', top: 20, right: 20, color: 'white', opacity: 0.7, fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase'}}>
                  פרק {episode.num}
                </div>
                <button className="episode-play-big" onClick={()=>setPlaying(!playing)}>
                  {playing ? <Icon.Pause/> : <Icon.Play/>}
                </button>
                <div className="episode-art-title">{series.title}</div>
              </div>
              <div className="episode-player-controls">
                <div className="episode-progress">
                  <span className="t-mono t-small">{fmt(cur)}</span>
                  <div className="episode-progress-bar" onClick={(e)=>{
                    const r = e.currentTarget.getBoundingClientRect();
                    const p = ((r.right - e.clientX) / r.width) * 100;
                    setProgress(Math.max(0, Math.min(100, p)));
                  }}>
                    <div className="episode-progress-fill" style={{width: progress + '%', background: accentVar}}/>
                    <div className="episode-progress-thumb" style={{right: progress + '%', background: accentVar}}/>
                  </div>
                  <span className="t-mono t-small">{episode.duration}</span>
                </div>
                <div className="episode-controls-row">
                  <button className="episode-control-btn" disabled={!next} onClick={()=>next && setRoute('episode/' + next.id)} title="פרק הבא">
                    <Icon.ChevronRight/>
                  </button>
                  <button className="episode-control-btn" onClick={()=>setProgress(Math.max(0, progress - 5))}>-15s</button>
                  <button className="episode-control-btn primary" onClick={()=>setPlaying(!playing)} style={{background: accentVar, color: 'white'}}>
                    {playing ? <Icon.Pause/> : <Icon.Play/>}
                  </button>
                  <button className="episode-control-btn" onClick={()=>setProgress(Math.min(100, progress + 5))}>+15s</button>
                  <button className="episode-control-btn" disabled={!prev} onClick={()=>prev && setRoute('episode/' + prev.id)} title="פרק קודם">
                    <Icon.ChevronLeft/>
                  </button>
                  <div style={{flex: 1}}></div>
                  <button className={`episode-control-btn ${epLiked?'is-active':''}`}
                    onClick={()=>toggleLike('episode:'+episode.id)}
                    style={epLiked?{color:'var(--warm-deep)'}:{}}
                    title="אהוב">
                    <Icon.Heart filled={epLiked}/>
                  </button>
                  <button className="episode-control-btn" title="שתף"><Icon.Share/></button>
                </div>
              </div>
            </div>

            <div className="episode-info">
              <div className="ep-info-meta">
                <span className="ep-info-meta-item"><Icon.Calendar/> {episode.date}</span>
                <span className="ep-info-meta-item"><Icon.Clock/> {episode.duration}</span>
                <span className="ep-info-meta-item"><Icon.Eye/> {episode.views.toLocaleString()} צפיות</span>
                <span className="ep-info-meta-item"><Icon.Heart filled={epLiked}/> {episode.hearts + (epLiked?1:0)} אוהבים</span>
              </div>

              <div className="ep-info-section">
                <h2 className="h-2" style={{margin: '0 0 12px'}}>על הפרק</h2>
                <p className="t-body" style={{fontSize: 16, lineHeight: 1.7, margin: '0 0 12px'}}>{episode.excerpt}</p>
                <p className="t-body" style={{fontSize: 16, lineHeight: 1.7, margin: 0}}>
                  בפרק הזה אנחנו צוללים פנימה לשאלה החשובה ביותר לכל בעל עסק — איך לבנות אמון אמיתי עם הלקוחות, איך להוביל צמיחה בקצב נכון, ומה ההבדל בין יוזמה לבזבוז משאבים. השיחה גלויה, לא נמנעת מהקשיים, ולא מנסה למכור פתרונות קלים.
                </p>
              </div>

              <div className="ep-info-aside">
                {(episode.guest || episode.guestBizId) && (
                  <div className="ep-info-block">
                    <div className="ep-info-label">אורח בפרק</div>
                    <GuestChip guestBizId={episode.guestBizId} guestName={episode.guest} setRoute={setRoute}/>
                  </div>
                )}
                {episode.categories && episode.categories.length > 0 && (
                  <div className="ep-info-block">
                    <div className="ep-info-label">תחומים</div>
                    <CategoryChips categories={episode.categories} setRoute={setRoute} size="sm"/>
                  </div>
                )}
                {episode.tags && episode.tags.length > 0 && (
                  <div className="ep-info-block">
                    <div className="ep-info-label">תגיות</div>
                    <div style={{display:'flex',gap:6,flexWrap:'wrap'}}>
                      {episode.tags.map(t => <span key={t} className="chip chip-outline">#{t}</span>)}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div style={{margin: '32px 0'}}><SideAd kind="banner" label="פרסומת באנר ארוך"/></div>

            <div className="episode-nav-grid">
              {prev ? (
                <button className="episode-nav-card" onClick={()=>setRoute('episode/' + prev.id)}>
                  <Icon.ChevronRight/>
                  <div style={{textAlign: 'right', flex: 1}}>
                    <div className="t-small">פרק קודם · פרק {prev.num}</div>
                    <div style={{fontWeight: 600, marginTop: 2}}>{prev.title}</div>
                  </div>
                </button>
              ) : <div></div>}
              {next ? (
                <button className="episode-nav-card" onClick={()=>setRoute('episode/' + next.id)} style={{textAlign: 'left'}}>
                  <div style={{textAlign: 'right', flex: 1}}>
                    <div className="t-small">פרק הבא · פרק {next.num}</div>
                    <div style={{fontWeight: 600, marginTop: 2}}>{next.title}</div>
                  </div>
                  <Icon.ChevronLeft/>
                </button>
              ) : <div></div>}
            </div>

            <div className="episode-all" style={{marginTop: 32}}>
              <h3 className="h-2">כל הפרקים בסדרה</h3>
              <div className="episode-list-compact">
                {series.episodes.map(e => (
                  <button key={e.id}
                    className={`episode-list-row ${e.id === episode.id ? 'is-current' : ''}`}
                    onClick={()=>setRoute('episode/' + e.id)}>
                    <span className="episode-list-num">פרק {e.num}</span>
                    <span style={{flex: 1, textAlign: 'right', fontWeight: e.id === episode.id ? 700 : 500}}>{e.title}</span>
                    <span className="t-mono t-small">{e.duration}</span>
                    {e.id === episode.id ? <span className="chip chip-teal" style={{fontSize: 10}}>מנגן</span> : <Icon.Play/>}
                  </button>
                ))}
              </div>
            </div>
          </main>

          <aside className="podcasts-side-right">
            <SideAd kind="tall" label="פרסומת"/>
            <div className="card card-pad" style={{marginTop: 16, background: 'var(--navy)', color: 'var(--paper)'}}>
              <div className="h-eyebrow" style={{color: 'var(--warm)'}}>פרק הבא</div>
              {next ? (
                <>
                  <div style={{fontWeight: 700, fontSize: 17, margin: '8px 0', lineHeight: 1.3}}>{next.title}</div>
                  <div className="t-small" style={{color: 'rgba(255,255,255,0.7)', marginBottom: 12}}>{next.duration} · {next.date}</div>
                  <button className="btn btn-warm btn-sm" style={{width: '100%'}} onClick={()=>setRoute('episode/' + next.id)}>
                    <Icon.Play/> נגן עכשיו
                  </button>
                </>
              ) : <div className="t-small" style={{color: 'rgba(255,255,255,0.7)'}}>זה הפרק האחרון בסדרה.</div>}
            </div>
            <div style={{marginTop: 16}}><SideAd kind="square" label="באנר ריבועי"/></div>
          </aside>
        </div>
      </div>
    </div>
  );
}
window.EpisodePage = EpisodePage;
