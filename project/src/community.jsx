// ============================================================
// Community page — filterable index of businesses
// ============================================================
/* global React */
const { useState: useStateC, useMemo: useMemoC } = React;

function CommunityPage({ setRoute, likedSet, toggleLike, initialCats }) {
  const data = window.HISPARNESU_DATA;
  const [search, setSearch] = useStateC('');
  const [selectedCats, setSelectedCats] = useStateC(new Set(initialCats || []));
  const [selectedRegions, setSelectedRegions] = useStateC(new Set());
  const [sortBy, setSortBy] = useStateC('hearts'); // popular | views | new | random
  const [showFavoritesOnly, setShowFavoritesOnly] = useStateC(false);
  const [randomSeed, setRandomSeed] = useStateC(1);

  const filtered = useMemoC(() => {
    let list = data.BUSINESSES.filter((b) => {
      if (search) {
        const q = search.toLowerCase();
        if (!b.name.toLowerCase().includes(q) && !b.tagline.toLowerCase().includes(q)) return false;
      }
      if (selectedCats.size > 0 && !selectedCats.has(b.category)) return false;
      if (selectedRegions.size > 0 && !b.regions.some((r) => selectedRegions.has(r))) return false;
      if (showFavoritesOnly && !likedSet.has(b.id)) return false;
      return true;
    });
    if (sortBy === 'popular') list = [...list].sort((a, b) => (b.hearts + b.views/100) - (a.hearts + a.views/100));
    else if (sortBy === 'views') list = [...list].sort((a, b) => b.views - a.views);
    else if (sortBy === 'new') list = [...list].sort((a, b) => b.id - a.id);
    else if (sortBy === 'random') {
      // deterministic shuffle by seed
      list = [...list].map((b, i) => ({ b, k: Math.sin(b.id * 9973 + randomSeed * 31) }))
        .sort((x, y) => x.k - y.k).map(x => x.b);
    } else if (sortBy === 'hearts') list = [...list].sort((a, b) => b.hearts - a.hearts);
    // sponsored always first, max 3
    const sponsored = list.filter(b => b.sponsored).slice(0, 3);
    const rest = list.filter(b => !sponsored.includes(b));
    return [...sponsored, ...rest];
  }, [search, selectedCats, selectedRegions, sortBy, showFavoritesOnly, likedSet, randomSeed, data.BUSINESSES]);

  const toggleSet = (setter, set, val) => {
    const next = new Set(set);
    if (next.has(val)) next.delete(val);else next.add(val);
    setter(next);
  };

  const clearAll = () => {
    setSearch('');setSelectedCats(new Set());setSelectedRegions(new Set());setShowFavoritesOnly(false);
  };
  const hasFilters = search || selectedCats.size || selectedRegions.size || showFavoritesOnly;

  return (
    <div className="community-page">
      <PageHeader
        eyebrow="קהילת העסקים"
        title="קהילת העסקים"
        subtitle="כל החברים באיגוד — חיפוש, סינון לפי תחום ולפי מיקום, ולחיצה לעמוד העסק."
        stat={{ value: data.BUSINESSES.length + '+', label: 'עסקים באיגוד' }} />
      
      <div className="page">
        <div className="community-layout">
          {/* SIDEBAR FILTERS */}
          <aside className="community-sidebar">
            <div className="card card-pad" data-comment-anchor="fc01501504-div-57-13">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                <h3 className="h-3" style={{ margin: 0 }}>סינון</h3>
                {hasFilters && <button className="t-small" onClick={clearAll} style={{ color: 'var(--teal)', textDecoration: 'underline' }}>נקה הכל</button>}
              </div>
              <div className="field" style={{ marginBottom: 20 }}>
                <label>חיפוש שם עסק</label>
                <div style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-mute)' }}><Icon.Search /></span>
                  <input className="input" placeholder="חיפוש..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ paddingRight: 38 }} />
                </div>
              </div>
              <div style={{ marginBottom: 20 }}>
                <div className="filter-label">תחום העסק</div>
                <div className="filter-chips">
                  {data.CATEGORIES.map((c) =>
                  <button key={c.id}
                  className={`chip ${selectedCats.has(c.id) ? 'is-active' : 'chip-outline'}`}
                  onClick={() => toggleSet(setSelectedCats, selectedCats, c.id)}>
                      {c.label}
                    </button>
                  )}
                </div>
              </div>
              <div style={{ marginBottom: 20 }}>
                <div className="filter-label">אזור פעילות</div>
                <div className="filter-chips">
                  {data.REGIONS.map((r) =>
                  <button key={r}
                  className={`chip ${selectedRegions.has(r) ? 'is-active' : 'chip-outline'}`}
                  onClick={() => toggleSet(setSelectedRegions, selectedRegions, r)}>
                      {r}
                    </button>
                  )}
                </div>
              </div>
              <div className="sidebar-divider"></div>
              <div className="filter-label">מיון</div>
              <select id="sort-select" className="input sort-select" value={sortBy}
                onChange={(e) => { setSortBy(e.target.value); if (e.target.value === 'random') setRandomSeed(s => s + 1); }}
                style={{width:'100%'}}>
                <option value="popular">הכי פופולריים</option>
                <option value="views">הכי נצפים</option>
                <option value="hearts">הכי אהובים</option>
                <option value="new">הכי חדשים</option>
                <option value="random">אקראי</option>
              </select>
              {sortBy === 'random' && <button className="btn btn-ghost btn-sm" style={{marginTop:8, width:'100%'}} onClick={() => setRandomSeed(s => s + 1)}>↻ ערבב שוב</button>}
              <div className="sidebar-divider"></div>
              <div className="sidebar-count"><strong>{filtered.length}</strong> עסקים{hasFilters && <span className="t-small" style={{marginRight:6}}>· מתוך {data.BUSINESSES.length}</span>}</div>
            </div>
            <div style={{ marginTop: 16 }}><SideAd kind="tall" label="פרסם כאן את העסק שלך" /></div>
            <div style={{ marginTop: 16 }}><SideAd kind="sponsor-biz" /></div>
          </aside>

          {/* MAIN GRID */}
          <main className="community-main">
            {filtered.length === 0 ?
            <div className="empty-state card card-pad">
                <div style={{ fontSize: 40, marginBottom: 8 }}>🔍</div>
                <h3 className="h-3">לא נמצאו עסקים</h3>
                <p className="t-body">נסו לשנות את הסינון או לחפש משהו אחר.</p>
                <button className="btn btn-ghost" onClick={clearAll}>נקו את הסינון</button>
              </div> :

            <div className="biz-grid">
                {filtered.map((b, i) => {
                // Inject an in-feed ad every 6 cards
                const card =
                <BusinessCard key={b.id} biz={b} isLiked={likedSet.has(b.id)}
                onToggleLike={toggleLike}
                onClick={(biz) => setRoute('business/' + biz.id)}
                onCategoryClick={(catId) => { setSelectedCats(new Set([catId])); window.scrollTo({top: 0, behavior:'smooth'}); }} />;

                if (i > 0 && i % 6 === 0) {
                  return (
                    <React.Fragment key={'frag-' + b.id}>
                        <div className="biz-grid-ad"><SideAd kind="square" label="מודעה ממומנת בפיד" /></div>
                        {card}
                      </React.Fragment>);

                }
                return card;
              })}
              </div>
            }
          </main>
        </div>
      </div>
    </div>);

}
window.CommunityPage = CommunityPage;

// ============================================================
// Business Detail page
// ============================================================
function BusinessDetailPage({ bizId, setRoute, likedSet, toggleLike, isOwner = false }) {
  const data = window.HISPARNESU_DATA;
  const biz = data.bizById(bizId);
  const [activeTab, setActiveTab] = useStateC('about');
  const [editMode, setEditMode] = useStateC(false);
  const [galleryIdx, setGalleryIdx] = useStateC(0);
  if (!biz) return <div className="page" style={{ padding: 60 }}><h2>העסק לא נמצא</h2></div>;

  const cat = data.catById(biz.category);
  const hue = cat?.hue ?? 200;
  const liked = likedSet.has(biz.id);

  return (
    <div className="biz-detail">
      {/* COMPACT BANNER */}
      <section className="biz-hero biz-hero-slim" style={{
        background: `linear-gradient(135deg, oklch(0.45 0.13 ${hue}), oklch(0.22 0.08 ${(hue + 30) % 360}))`
      }}>
        <div className="page">
          <button className="biz-back" onClick={() => setRoute('community')} data-comment-anchor="9b49b2a699-button-176-13">
            <Icon.ChevronRight /> חזרה לקהילת העסקים
          </button>
          <h1 className="biz-hero-title biz-hero-title-slim">{biz.name}</h1>
          <p className="biz-hero-tag biz-hero-tag-slim">{biz.tagline}</p>
        </div>
        <svg className="arch-divider" viewBox="0 0 1200 60" preserveAspectRatio="none">
          <path d="M0,60 C 200,0 400,40 600,20 C 800,0 1000,40 1200,60 Z" fill="var(--bg)" />
        </svg>
      </section>

      {/* TWO-COL: right = business profile panel (sticky), left = tabs + content */}
      <div className="page">
        <div className="biz-detail-layout biz-detail-layout-v2">
          <div className="biz-detail-main">
            <nav className="biz-tabs" data-comment-anchor="b83ab7f63e-nav-228-13">
              {[
              ['about', 'אודות'],
              ['services', 'שירותים'],
              ['products', 'קטלוג'],
              ['gallery', 'גלריה'],
              ['hours', 'שעות ומיקום']].
              map(([id, l]) =>
              <button key={id} className={`biz-tab ${activeTab === id ? 'is-active' : ''}`} onClick={() => setActiveTab(id)}>{l}</button>
              )}
            </nav>

            {activeTab === 'about' &&
            <div className="biz-section card card-pad">
                <h2 className="h-2" style={{ marginTop: 0 }}>אודות העסק</h2>
                {editMode ?
              <textarea className="textarea" defaultValue={biz.about} rows="6" /> :

              <p className="t-body" style={{ fontSize: 16, lineHeight: 1.7 }}>{biz.about}</p>
              }
                <div className="divider"></div>
                <div className="biz-about-stats">
                  {[
                ['שנת ייסוד', biz.established],
                ['מספר עובדים', '12-18'],
                ['לקוחות פעילים', '450+'],
                ['שירות משלוחים', 'כן · חינם מעל ₪200']].
                map(([l, v]) =>
                <div key={l} className="biz-about-stat">
                      <div className="t-small">{l}</div>
                      <div style={{ fontWeight: 600, marginTop: 4 }}>{v}</div>
                    </div>
                )}
                </div>
              </div>
            }

            {activeTab === 'services' &&
            <div className="biz-section">
                <h2 className="h-2">השירותים שלנו</h2>
                <div className="biz-services-grid">
                  {biz.services.map((s, i) =>
                <div key={i} className="card card-pad">
                      <div className="service-num t-mono">0{i + 1}</div>
                      <div className="h-3" style={{ marginBottom: 8 }}>{s.title}</div>
                      <p className="t-body" style={{ margin: 0 }}>{s.desc}</p>
                    </div>
                )}
                </div>
              </div>
            }

            {activeTab === 'products' &&
            <div className="biz-section">
                <h2 className="h-2">קטלוג ומחירונים</h2>
                {biz.products && biz.products.length ?
              <div className="biz-products">
                    {biz.products.map((p, i) =>
                <div key={i} className="biz-product card">
                        <div className="biz-product-img" style={{ background: `linear-gradient(135deg, oklch(0.85 0.06 ${hue}), oklch(0.7 0.1 ${hue}))` }}>
                          <span className="t-tiny">תמונת מוצר</span>
                        </div>
                        <div style={{ padding: 16 }}>
                          <div style={{ fontWeight: 600 }}>{p.name}</div>
                          <div className="t-mono" style={{ color: 'var(--warm-deep)', fontSize: 18, fontWeight: 700, marginTop: 4 }}>{p.price}</div>
                        </div>
                      </div>
                )}
                  </div> :

              <div className="card card-pad" style={{ textAlign: 'center', padding: '48px 24px' }}>
                    <p className="t-body">העסק עדיין לא העלה קטלוג. לפרטים על מוצרים ושירותים — צור קשר ישיר.</p>
                    <button className="btn btn-primary" style={{ marginTop: 12 }}><Icon.Phone /> צור קשר</button>
                  </div>
              }
              </div>
            }

            {activeTab === 'gallery' &&
            <div className="biz-section">
                <h2 className="h-2">גלריית התמונות</h2>
                <div className="biz-gallery-main" style={{ background: `linear-gradient(135deg, oklch(0.7 0.1 ${hue}), oklch(0.45 0.12 ${hue}))` }}>
                  <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', color: 'rgba(255,255,255,0.7)' }}>
                    <span className="t-tiny">תמונה {galleryIdx + 1} מתוך {biz.gallery}</span>
                  </div>
                </div>
                <div className="biz-gallery-thumbs">
                  {Array.from({ length: biz.gallery }).map((_, i) =>
                <button key={i}
                className={`biz-gallery-thumb ${i === galleryIdx ? 'is-active' : ''}`}
                onClick={() => setGalleryIdx(i)}
                style={{ background: `linear-gradient(135deg, oklch(0.75 0.08 ${(hue + i * 40) % 360}), oklch(0.5 0.12 ${(hue + i * 40) % 360}))` }}>
                    </button>
                )}
                </div>
              </div>
            }

            {activeTab === 'hours' &&
            <div className="biz-section">
                <div className="biz-hours-grid">
                  <div className="card card-pad">
                    <h3 className="h-3" style={{ marginTop: 0 }}><Icon.Clock /> שעות פעילות</h3>
                    <div className="hours-list">
                      {[['יום א׳', biz.hours.sun], ['יום ב׳', biz.hours.mon], ['יום ג׳', biz.hours.tue], ['יום ד׳', biz.hours.wed], ['יום ה׳', biz.hours.thu], ['יום ו׳', biz.hours.fri], ['מוצ״ש', 'סגור']].map(([d, h]) =>
                    <div key={d} className="hours-row"><span>{d}</span><span className="t-mono">{h}</span></div>
                    )}
                    </div>
                  </div>
                  <div className="card card-pad" style={{ padding: 0, overflow: 'hidden' }}>
                    <div className="biz-map">
                      <svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }}>
                        <defs>
                          <pattern id="map-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(11,42,61,0.12)" strokeWidth="0.5" />
                          </pattern>
                        </defs>
                        <rect width="400" height="280" fill="oklch(0.93 0.02 200)" />
                        <rect width="400" height="280" fill="url(#map-grid)" />
                        {/* roads */}
                        <path d="M 0 140 L 400 140" stroke="white" strokeWidth="14" />
                        <path d="M 0 140 L 400 140" stroke="oklch(0.85 0.02 200)" strokeWidth="1" />
                        <path d="M 200 0 L 200 280" stroke="white" strokeWidth="10" />
                        <path d="M 60 200 Q 200 180 360 220" stroke="white" strokeWidth="6" fill="none" />
                        <path d="M 80 50 Q 220 60 380 30" stroke="white" strokeWidth="6" fill="none" />
                        {/* parks */}
                        <rect x="40" y="170" width="100" height="60" fill="oklch(0.88 0.06 150)" rx="6" />
                        <rect x="270" y="50" width="80" height="60" fill="oklch(0.88 0.06 150)" rx="6" />
                        {/* pin */}
                        <g transform="translate(200 140)">
                          <circle r="22" fill="var(--warm)" opacity="0.25" />
                          <circle r="14" fill="var(--warm)" opacity="0.5" />
                          <circle r="8" fill="var(--navy)" />
                          <circle r="3" fill="white" />
                        </g>
                      </svg>
                    </div>
                    <div style={{ padding: 16 }}>
                      <div style={{ fontWeight: 600 }}>{biz.address}</div>
                      <div className="t-small">{biz.regions[0]}</div>
                      <button className="btn btn-ghost btn-sm" style={{ marginTop: 10 }}><Icon.Pin /> פתח ב-Waze</button>
                    </div>
                  </div>
                </div>
              </div>
            }

            {/* Contact form for this business */}
            <div className="card card-pad" style={{ marginTop: 24 }} data-comment-anchor="14e575a29e-div-376-13">
              <h3 className="h-3" style={{ marginTop: 0 }}>פנייה ישירה לעסק</h3>
              <p className="t-small" style={{ marginBottom: 16 }}>נשלח אליכם תוך 24 שעות.</p>
              <div className="form-grid">
                <input className="input" placeholder="שמכם" />
                <input className="input" placeholder="טלפון" />
              </div>
              <textarea className="textarea" placeholder="במה אנחנו יכולים לעזור?" rows="3" style={{ marginTop: 12 }} />
              <button className="btn btn-primary" style={{ marginTop: 12 }}>שלח</button>
            </div>
          </div>

          <aside className="biz-detail-aside biz-profile-panel">
            {/* Sticky business profile panel — moved here from hero (per feedback) */}
            <div className="card card-pad biz-profile-card" data-comment-anchor="f0d17056d8-div-197-13">
              <div className="biz-profile-logo">
                <BizLogo biz={biz} size={96} />
              </div>
              <h2 className="biz-profile-name">{biz.name}</h2>
              <div className="biz-profile-chips">
                <button className="chip chip-warm" onClick={() => setRoute('community')} title="סינון לפי תחום">{cat?.label}</button>
                {biz.regions.map((r) => <span key={r} className="chip chip-outline">{r}</span>)}
              </div>
              <div className="biz-profile-stats">
                <div><Icon.Eye/> <strong>{biz.views.toLocaleString()}</strong><span>צפיות</span></div>
                <div style={{ color: liked ? 'var(--warm-deep)' : undefined }}>
                  <Icon.Heart filled={liked}/> <strong>{biz.hearts + (liked?1:0)}</strong><span>אוהבים</span>
                </div>
                <div><Icon.Clock/> <strong>{biz.established}</strong><span>נוסד</span></div>
              </div>
              <a className="biz-contact-row biz-contact-row-link" href={`tel:${biz.phone}`}><Icon.Phone/><span>{biz.phone}</span></a>
              <a className="biz-contact-row biz-contact-row-link" href={`https://wa.me/${biz.phone.replace(/[^0-9]/g,'')}`} target="_blank" rel="noopener"><Icon.WhatsApp/><span>WhatsApp</span></a>
              <div className="biz-contact-row"><Icon.Mail/><span>{biz.email}</span></div>
              <div className="biz-contact-row"><Icon.Globe/><span>{biz.website}</span></div>
              <div className="biz-contact-row"><Icon.Pin/><span>{biz.address}</span></div>
              <div style={{display:'flex', gap:8, marginTop:12}}>
                <button className={`heart-btn ${liked?'is-liked':''}`} style={{flex:1, justifyContent:'center'}} onClick={()=>toggleLike(biz.id)}>
                  <Icon.Heart filled={liked}/> {liked?'אהוב':'סמן כאהוב'}
                </button>
                <button className="heart-btn"><Icon.Share/></button>
              </div>
              {isOwner && <button className="btn btn-teal btn-sm" style={{width:'100%', marginTop:12}} onClick={()=>setEditMode(!editMode)}>
                <Icon.Edit/> {editMode?'סיום עריכה':'עריכת העמוד'}
              </button>}
            </div>
            <SideAd kind="square" label="מקום למודעה בעמוד עסק" />
            <div style={{ marginTop: 16 }}><SideAd kind="sponsor-biz" /></div>
            <div className="card card-pad" style={{ marginTop: 16 }}>
              <h4 className="h-3" style={{ marginTop: 0 }}>עסקים דומים</h4>
              {data.BUSINESSES.filter((b) => b.category === biz.category && b.id !== biz.id).slice(0, 3).map((b) =>
              <button key={b.id} className="related-biz" onClick={() => setRoute('business/' + b.id)}>
                  <BizLogo biz={b} size={40} />
                  <div style={{ textAlign: 'right', flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{b.name}</div>
                    <div className="t-small">{b.regions[0]}</div>
                  </div>
                  <Icon.ChevronLeft />
                </button>
              )}
            </div>
            <div style={{ marginTop: 16 }}><SideAd kind="tall" label="פרסומת רחבה" /></div>
          </aside>
        </div>
      </div>
    </div>);

}
window.BusinessDetailPage = BusinessDetailPage;