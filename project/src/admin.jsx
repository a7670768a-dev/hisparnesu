// ============================================================
// Admin area — permissions, content moderation, contact inbox,
// ads management, podcast uploads, statistics
// ============================================================
/* global React */
const { useState: useStateAd, useMemo: useMemoAd } = React;

function AdminPage({ setRoute, viewerRole }) {
  const data = window.HISPARNESU_DATA;
  const [tab, setTab] = useStateAd('stats');

  // Local mutable copies so the admin can take actions
  const [users, setUsers] = useStateAd(data.USERS);
  const [posts, setPosts] = useStateAd(data.CONTENT_POSTS);
  const [inquiries, setInquiries] = useStateAd(data.INQUIRIES);
  const [ads, setAds] = useStateAd(data.ADS);

  if (viewerRole !== 'admin' && viewerRole !== 'editor') {
    return (
      <div className="page" style={{ padding: 60, textAlign: 'center' }}>
        <h2>אין הרשאה</h2>
        <p>אזור הניהול זמין רק למנהלים ועורכים. שנה את התפקיד בלוח ה-Tweaks כדי לבדוק.</p>
        <button className="btn btn-teal" onClick={() => setRoute('home')}>חזרה לדף הבית</button>
      </div>);

  }

  const pendingPosts = posts.filter((p) => p.status === 'pending');
  const newInquiries = inquiries.filter((i) => i.status === 'new');

  const tabs = [
  { id: 'stats', label: 'סטטיסטיקות', count: null },
  { id: 'moderation', label: 'אישור תוכן', count: pendingPosts.length },
  { id: 'upload', label: 'העלאת תוכן', count: null },
  { id: 'inbox', label: 'יצירת קשר', count: newInquiries.length },
  { id: 'users', label: 'הרשאות משתמשים', count: null },
  { id: 'ads', label: 'פרסומות', count: null },
  { id: 'podcasts', label: 'פודקאסטים', count: null }];


  return (
    <div className="admin-page">
      <div className="admin-topbar">
        <div className="page admin-topbar-inner">
          <div>
            <div className="h-eyebrow" style={{ color: 'var(--warm)' }}>אזור ניהול · {viewerRole === 'admin' ? 'מנהל ראשי' : 'עורך'}</div>
            <h1 style={{ margin: '4px 0 0', fontSize: 26 }}>לוח בקרה — התפרנסו</h1>
          </div>
          <div className="admin-quick-stats">
            <div><strong>{data.BUSINESSES.length}</strong><span>עסקים</span></div>
            <div><strong>{posts.filter((p) => p.status === 'published').length}</strong><span>מאמרים</span></div>
            <div><strong>{pendingPosts.length}</strong><span>ממתינים</span></div>
            <div><strong>{newInquiries.length}</strong><span>פניות חדשות</span></div>
          </div>
        </div>
      </div>

      <div className="page admin-shell">
        <aside className="admin-side">
          <nav className="admin-nav">
            {tabs.map((t) =>
            <button key={t.id} className={`admin-nav-item ${tab === t.id ? 'is-active' : ''}`} onClick={() => setTab(t.id)}>
                <span>{t.label}</span>
                {t.count !== null && t.count > 0 && <span className="admin-nav-badge">{t.count}</span>}
              </button>
            )}
          </nav>
        </aside>

        <main className="admin-main">
          {tab === 'stats' && <AdminStats data={data} posts={posts} ads={ads} />}
          {tab === 'moderation' && <AdminModeration posts={posts} setPosts={setPosts} data={data} />}
          {tab === 'upload' && <AdminUpload posts={posts} setPosts={setPosts} data={data} setTab={setTab} />}
          {tab === 'inbox' && <AdminInbox inquiries={inquiries} setInquiries={setInquiries} />}
          {tab === 'users' && <AdminUsers users={users} setUsers={setUsers} data={data} />}
          {tab === 'ads' && <AdminAds ads={ads} setAds={setAds} />}
          {tab === 'podcasts' && <AdminPodcasts data={data} />}
        </main>
      </div>
    </div>);

}
window.AdminPage = AdminPage;

// ---------- Stats ----------
function AdminStats({ data, posts, ads }) {
  const totalReads = posts.reduce((a, p) => a + p.reads, 0);
  const totalImp = ads.reduce((a, p) => a + p.impressions, 0);
  const totalEpViews = data.PODCAST_SERIES.reduce((a, s) => a + s.views, 0);
  return (
    <div>
      <h2 className="admin-h2">סטטיסטיקות</h2>
      <div className="admin-stat-grid">
        <div className="admin-stat-card">
          <div className="h-eyebrow">מאמרים</div>
          <div className="admin-stat-value">{totalReads.toLocaleString()}</div>
          <div className="t-small">סך קריאות החודש</div>
          <Sparkline values={[12, 18, 22, 30, 28, 42, 55, 48, 62]} />
        </div>
        <div className="admin-stat-card">
          <div className="h-eyebrow">פרסומות</div>
          <div className="admin-stat-value">{totalImp.toLocaleString()}</div>
          <div className="t-small">חשיפות החודש</div>
          <Sparkline values={[40, 45, 50, 48, 60, 62, 70, 68, 75]} />
        </div>
        <div className="admin-stat-card">
          <div className="h-eyebrow">פודקאסט</div>
          <div className="admin-stat-value">{totalEpViews.toLocaleString()}</div>
          <div className="t-small">השמעות בארכיון</div>
          <Sparkline values={[20, 25, 28, 35, 40, 48, 55, 60, 68]} />
        </div>
        <div className="admin-stat-card">
          <div className="h-eyebrow">חברים</div>
          <div className="admin-stat-value">{data.USERS.length * 56 + 12}</div>
          <div className="t-small">משתמשים רשומים</div>
          <Sparkline values={[8, 12, 18, 22, 25, 30, 38, 42, 48]} />
        </div>
      </div>

      <h3 className="admin-h3">העסקים הפופולריים החודש</h3>
      <div className="admin-table">
        <div className="admin-tr admin-th">
          <span>עסק</span><span>תחום</span><span>צפיות</span><span>אוהבים</span><span>סטטוס</span>
        </div>
        {data.BUSINESSES.slice().sort((a, b) => b.views - a.views).slice(0, 8).map((b) =>
        <div key={b.id} className="admin-tr">
            <span><strong>{b.name}</strong></span>
            <span>{data.catById(b.category)?.label}</span>
            <span className="t-mono">{b.views.toLocaleString()}</span>
            <span className="t-mono">{b.hearts}</span>
            <span>{b.sponsored ? <span className="chip chip-warm">ממומן</span> : <span className="t-small">רגיל</span>}</span>
          </div>
        )}
      </div>
    </div>);

}

function Sparkline({ values }) {
  const max = Math.max(...values);
  const w = 200,h = 40;
  const step = w / (values.length - 1);
  const path = values.map((v, i) => `${i === 0 ? 'M' : 'L'} ${i * step} ${h - v / max * h}`).join(' ');
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', height: 40, marginTop: 8 }}>
      <path d={path} fill="none" stroke="var(--teal)" strokeWidth="2" />
    </svg>);

}

// ---------- Content moderation ----------
function AdminModeration({ posts, setPosts, data }) {
  const [filter, setFilter] = useStateAd('pending');
  const [selected, setSelected] = useStateAd(null);
  const [composing, setComposing] = useStateAd(null); // null | post object being edited/created
  const visible = posts.filter((p) => filter === 'all' || p.status === filter);

  const setStatus = (id, status) => {
    setPosts(posts.map((p) => p.id === id ? { ...p, status } : p));
    if (selected && selected.id === id) setSelected({ ...selected, status });
  };

  const blankPost = () => ({
    id: 'new-' + Date.now(),
    title: '', author: 'מערכת התפרנסו', authorBizId: null,
    cat: 'food', audience: 'all', status: 'pending',
    date: new Date().toLocaleDateString('he-IL', { month: 'long', year: 'numeric' }),
    reads: 0, hearts: 0, cover: 'food',
    excerpt: '', body: '', media: [],
    isNew: true
  });

  const savePost = (p) => {
    const idx = posts.findIndex((x) => x.id === p.id);
    const { isNew, ...clean } = p;
    if (idx >= 0) {
      const next = [...posts];next[idx] = clean;setPosts(next);
      if (selected?.id === p.id) setSelected(clean);
    } else {
      setPosts([clean, ...posts]);
    }
    setComposing(null);
  };

  return (
    <div className="admin-inbox-full">
      <h2 className="admin-h2" style={{ margin: 0 }}>אישור תוכן עסקי</h2>
      <div className="admin-filter-row" style={{ marginTop: 16 }}>
        {[['pending', 'ממתינים'], ['changes', 'בקשת תיקונים'], ['published', 'פורסמו'], ['all', 'הכל']].map(([v, l]) =>
        <button key={v} className={`chip ${filter === v ? 'chip-teal' : 'chip-outline'}`} onClick={() => setFilter(v)}>{l}</button>
        )}
      </div>

      <div className="admin-mod-layout admin-mod-layout-inbox">
        <div className="admin-mod-list admin-mod-list-tall" data-comment-anchor="240939d0f8-div-170-9">
          {visible.length === 0 && <div className="empty-state">אין מאמרים במצב הזה.</div>}
          {visible.map((p) =>
          <button key={p.id} className={`admin-mod-row ${selected?.id === p.id ? 'is-active' : ''}`} onClick={() => setSelected(p)}>
              <div className={`status-dot status-${p.status}`}></div>
              <div style={{ flex: 1, textAlign: 'right', minWidth: 0 }}>
                <div style={{ fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.title}</div>
                <div className="t-small" style={{ color: 'var(--text-3)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.author} · {data.catById(p.cat)?.label} · {p.date}</div>
              </div>
              {p.audience !== 'all' &&
            <span className={`audience-tag audience-${p.audience}`} style={{ flexShrink: 0 }}>{p.audience === 'women' ? 'נשים' : 'גברים'}</span>
            }
            </button>
          )}
        </div>

        <div className="admin-mod-detail admin-mod-detail-wide" data-comment-anchor="7c70ba6d48-div-186-9">
          {selected ?
          <>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="h-eyebrow">{selected.date} · {data.catById(selected.cat)?.label}</div>
                  <h3 className="admin-h3" style={{ marginTop: 4 }}>{selected.title}</h3>
                  <div className="t-small" style={{ color: 'var(--text-3)', marginBottom: 12 }}>
                    נכתב על ידי: <strong>{selected.author}</strong>
                  </div>
                </div>
                <button className="btn btn-warm btn-sm btn-edit" onClick={() => setComposing({ ...selected })} title="עריכת תוכן">
                  <Icon.Edit /> עריכה
                </button>
              </div>
              <p className="t-body" style={{ fontStyle: 'italic', borderInlineStart: '3px solid var(--teal)', paddingInlineStart: 12 }}>{selected.excerpt}</p>
              <p className="t-body">{selected.body}</p>
              {selected.media && selected.media.length > 0 &&
            <div className="post-media-grid">
                  {selected.media.map((m, i) =>
              <div key={i} className={`post-media post-media-${m.kind}`}>
                      <div className="post-media-label">{m.kind === 'video' ? '🎬 ' : '📷 '}{m.label}</div>
                    </div>
              )}
                </div>
            }
              <div className="admin-mod-actions">
                <button className="btn btn-warm" onClick={() => setStatus(selected.id, 'published')}>
                  <Icon.Check /> אשר ופרסם
                </button>
                <button className="btn btn-ghost" onClick={() => setStatus(selected.id, 'changes')}>
                  בקש תיקונים
                </button>
                <button className="btn btn-ghost" style={{ color: 'crimson' }} onClick={() => setStatus(selected.id, 'rejected')}>
                  <Icon.X /> דחה
                </button>
              </div>
              <textarea className="input" rows="3" placeholder="הערות לבעל העסק (אופציונלי)..." style={{ marginTop: 12 }}></textarea>
            </> :

          <div className="empty-state">בחר מאמר מהרשימה כדי לסקור.</div>
          }
        </div>
      </div>

      {composing && <ContentComposer post={composing} setPost={setComposing} onSave={savePost} onCancel={() => setComposing(null)} data={data} />}
    </div>);

}

// ---------- Rich Text Toolbar (for body editor) ----------
function RichTextToolbar({ onAction, data }) {
  const [color, setColor] = useStateAd('#29261b');
  const [showAds, setShowAds] = useStateAd(false);
  const [showColor, setShowColor] = useStateAd(false);
  const [showTable, setShowTable] = useStateAd(false);
  const activeAds = (data?.ADS || []).filter(a => a.status === 'active');
  const Btn = ({ title, children, onClick, isActive }) => (
    <button type="button" className={`rte-btn ${isActive ? 'is-active' : ''}`} title={title} onClick={(e) => { e.preventDefault(); onClick && onClick(); onAction && onAction(title); }}>
      {children}
    </button>
  );
  const Sep = () => <span className="rte-sep" />;
  return (
    <div className="rte-toolbar">
      <div className="rte-group">
        <Btn title="גודל פונט קטן"><span style={{ fontSize: 11, fontWeight: 700 }}>A−</span></Btn>
        <Btn title="גודל פונט גדול"><span style={{ fontSize: 16, fontWeight: 700 }}>A+</span></Btn>
        <select className="rte-select" title="כותרת מקטע" defaultValue="">
          <option value="" disabled>סגנון</option>
          <option>פסקה</option>
          <option>כותרת H1</option>
          <option>כותרת H2</option>
          <option>כותרת H3</option>
          <option>ציטוט גדול</option>
        </select>
      </div>
      <Sep />
      <div className="rte-group">
        <Btn title="הדגשה (B)"><b style={{ fontSize: 14 }}>B</b></Btn>
        <Btn title="נטוי (I)"><i style={{ fontSize: 14, fontFamily: 'serif' }}>I</i></Btn>
        <Btn title="קו תחתון (U)"><span style={{ fontSize: 14, textDecoration: 'underline', fontWeight: 600 }}>U</span></Btn>
        <Btn title="סימון רקע (HL)">
          <span style={{ fontSize: 13, fontWeight: 700, background: '#ffe27a', padding: '0 4px', borderRadius: 3 }}>H</span>
        </Btn>
        <div className="rte-color-wrap">
          <Btn title="צבע פונט (C)" onClick={() => setShowColor(s => !s)}>
            <span style={{ fontSize: 13, fontWeight: 700, color: color }}>A</span>
            <span style={{ display: 'block', width: 18, height: 3, background: color, marginTop: 2, borderRadius: 1 }} />
          </Btn>
          {showColor &&
            <div className="rte-pop rte-color-pop">
              {['#29261b', '#d97757', '#2a6fdb', '#1f8a5b', '#c92d4a', '#7a4cd6', '#e0a000', '#6b7280'].map(c =>
                <button key={c} type="button" className="rte-color-chip" style={{ background: c }} onClick={() => { setColor(c); setShowColor(false); }} />
              )}
            </div>
          }
        </div>
      </div>
      <Sep />
      <div className="rte-group">
        <Btn title="ציטוט (Q)"><svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M7 7h4v4H8c0 2 1 3 3 3v2c-3 0-5-2-5-5V7zm9 0h4v4h-3c0 2 1 3 3 3v2c-3 0-5-2-5-5V7z" /></svg></Btn>
        <Btn title="תיבת טקסט (TB)"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M7 10h6M7 14h10" /></svg></Btn>
        <Btn title="רשימת בולטים (BL)"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="5" cy="6" r="1.2" fill="currentColor" /><circle cx="5" cy="12" r="1.2" fill="currentColor" /><circle cx="5" cy="18" r="1.2" fill="currentColor" /><line x1="9" y1="6" x2="20" y2="6" /><line x1="9" y1="12" x2="20" y2="12" /><line x1="9" y1="18" x2="20" y2="18" /></svg></Btn>
        <Btn title="רשימה ממוספרת (NL)"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><text x="3" y="9" fontSize="6" fill="currentColor" stroke="none" fontWeight="700">1</text><text x="3" y="15" fontSize="6" fill="currentColor" stroke="none" fontWeight="700">2</text><text x="3" y="21" fontSize="6" fill="currentColor" stroke="none" fontWeight="700">3</text><line x1="9" y1="7" x2="20" y2="7" /><line x1="9" y1="13" x2="20" y2="13" /><line x1="9" y1="19" x2="20" y2="19" /></svg></Btn>
      </div>
      <Sep />
      <div className="rte-group">
        <div className="rte-color-wrap">
          <Btn title="טבלה (T)" onClick={() => setShowTable(s => !s)}>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="5" width="18" height="14" rx="1" /><line x1="3" y1="10" x2="21" y2="10" /><line x1="3" y1="15" x2="21" y2="15" /><line x1="9" y1="5" x2="9" y2="19" /><line x1="15" y1="5" x2="15" y2="19" /></svg>
          </Btn>
          {showTable &&
            <div className="rte-pop rte-table-pop">
              <div className="t-small" style={{ marginBottom: 6, color: 'var(--text-3)' }}>בחר גודל</div>
              <div className="rte-table-grid">
                {Array.from({ length: 25 }).map((_, i) => {
                  const r = Math.floor(i / 5), c = i % 5;
                  return <div key={i} className="rte-table-cell" title={`${r + 1}×${c + 1}`} onClick={() => setShowTable(false)} />;
                })}
              </div>
            </div>
          }
        </div>
        <Btn title="לינק (L)"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 14a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5" /><path d="M14 10a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5" /></svg></Btn>
      </div>
      <Sep />
      <div className="rte-group">
        <Btn title="הוסף תמונה"><Icon.Image /></Btn>
        <Btn title="הוסף וידאו"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="6" width="14" height="12" rx="2" /><polygon points="21,8 21,16 17,12" fill="currentColor" /></svg></Btn>
        <Btn title="קו הפרדה"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12" /><circle cx="6" cy="8" r=".8" fill="currentColor" /><circle cx="18" cy="16" r=".8" fill="currentColor" /></svg></Btn>
        <div className="rte-color-wrap">
          <Btn title="הוסף תיבת פרסומת" onClick={() => setShowAds(s => !s)}>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.5px', background: 'var(--warm)', color: '#fff', padding: '2px 6px', borderRadius: 4 }}>AD</span>
          </Btn>
          {showAds &&
            <div className="rte-pop rte-ads-pop">
              <div className="t-small" style={{ marginBottom: 8, fontWeight: 600 }}>פרסומות בתוקף</div>
              {activeAds.length === 0 ?
                <div className="t-small" style={{ color: 'var(--text-3)' }}>אין פרסומות פעילות במאגר</div>
                :
                activeAds.map(ad =>
                  <button key={ad.id} type="button" className="rte-ad-row" onClick={() => setShowAds(false)}>
                    <div className="rte-ad-thumb" style={{ background: ad.color || 'var(--warm-50)' }}>{(ad.advertiser || ad.title || '').slice(0, 2)}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 600, fontSize: 13, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{ad.advertiser || ad.title}</div>
                      <div className="t-small" style={{ color: 'var(--text-3)' }}>{ad.slot || ad.placement} · {ad.format || 'באנר'}</div>
                    </div>
                  </button>
                )
              }
            </div>
          }
        </div>
      </div>
    </div>
  );
}

// ---------- Upload (dedicated tab) ----------
function AdminUpload({ posts, setPosts, data, setTab }) {
  const blank = () => ({
    id: 'new-' + Date.now(),
    title: '', author: 'מערכת התפרנסו', authorBizId: null,
    cat: 'food', audience: 'all',
    date: new Date().toLocaleDateString('he-IL', { month: 'long', year: 'numeric' }),
    reads: 0, hearts: 0, cover: 'food',
    excerpt: '', body: '', media: [],
  });
  const [post, setPost] = useStateAd(blank());
  const [toast, setToast] = useStateAd(null);
  const update = (k, v) => setPost({ ...post, [k]: v });
  const addMedia = (kind) => setPost({ ...post, media: [...(post.media || []), { kind, label: kind === 'video' ? 'וידאו חדש' : 'תמונה חדשה' }] });
  const removeMedia = (i) => setPost({ ...post, media: post.media.filter((_, idx) => idx !== i) });
  const updateMedia = (i, key, val) => {
    setPost({ ...post, media: post.media.map((m, idx) => idx === i ? { ...m, [key]: val } : m) });
  };
  const save = (status) => {
    if (!post.title) { setToast({ kind: 'err', msg: 'נדרשת כותרת' }); return; }
    setPosts([{ ...post, status }, ...posts]);
    setToast({ kind: 'ok', msg: status === 'published' ? 'הכתבה פורסמה!' : 'נשמרה כממתינה לאישור' });
    setPost(blank());
    setTimeout(() => setToast(null), 2400);
  };

  const cat = data.catById(post.cat);
  const hue = cat?.hue ?? 200;

  return (
    <div className="admin-upload">
      <div className="admin-upload-head">
        <div>
          <div className="h-eyebrow" style={{ color: 'var(--warm)' }}>אזור ניהול</div>
          <h2 className="admin-h2" style={{ margin: '4px 0 0' }}>העלאת תוכן חדש</h2>
          <p className="t-small" style={{ color: 'var(--text-3)', maxWidth: 600 }}>
            צור כתבה חדשה לארכיון התוכן העסקי. ניתן לשמור כטיוטה לבדיקה, או לפרסם מיידית בקטגוריה.
          </p>
        </div>
        <button className="btn btn-ghost" onClick={() => setTab('moderation')}>
          <Icon.ChevronRight /> חזרה לאישור תוכן
        </button>
      </div>

      <div className="admin-upload-grid">
        {/* === Main form === */}
        <div className="admin-upload-main">
          <section className="card card-pad upload-section">
            <div className="upload-section-head">
              <span className="upload-step">1</span>
              <h3 className="admin-h3" style={{ margin: 0 }}>פרטי הכתבה</h3>
            </div>
            <label className="form-field full-width">
              <span>כותרת *</span>
              <input className="input input-lg" value={post.title} onChange={(e) => update('title', e.target.value)} placeholder="כותרת ברורה ומושכת..." />
            </label>
            <label className="form-field full-width">
              <span>תקציר / כותרת משנית</span>
              <textarea className="input" rows="2" value={post.excerpt} onChange={(e) => update('excerpt', e.target.value)} placeholder="תקציר של שורה-שתיים שיוצג ברשימת הכתבות..."></textarea>
            </label>
            <label className="form-field full-width">
              <span>גוף הכתבה</span>
              <div className="rte-wrap">
                <RichTextToolbar onAction={(a) => {/* visual demo */}} data={data}/>
                <textarea className="input rte-area" rows="14" value={post.body} onChange={(e) => update('body', e.target.value)} placeholder="כתוב כאן את גוף הכתבה במלואו..."></textarea>
              </div>
              <div className="t-small" style={{ color: 'var(--text-3)', marginTop: 4 }}>{(post.body || '').length} תווים · ~{Math.max(1, Math.round((post.body || '').split(/\s+/).filter(Boolean).length / 200))} דקות קריאה</div>
            </label>
          </section>

          <section className="card card-pad upload-section">
            <div className="upload-section-head">
              <span className="upload-step">2</span>
              <h3 className="admin-h3" style={{ margin: 0 }}>מדיה מצורפת</h3>
            </div>
            <div className="upload-dropzone">
              <Icon.Upload />
              <div style={{ fontSize: 16, fontWeight: 600, marginTop: 8 }}>גרור קבצי מדיה לכאן</div>
              <div className="t-small" style={{ color: 'var(--text-3)' }}>או בחר מהמחשב — JPG / PNG / MP4 · עד 30MB</div>
              <div style={{ display: 'flex', gap: 8, marginTop: 14, justifyContent: 'center' }}>
                <button className="btn btn-ghost btn-sm" onClick={() => addMedia('image')}><Icon.Plus /> תמונה</button>
                <button className="btn btn-ghost btn-sm" onClick={() => addMedia('video')}><Icon.Plus /> וידאו</button>
              </div>
            </div>
            {post.media && post.media.length > 0 &&
              <div className="upload-media-list">
                {post.media.map((m, i) =>
                  <div key={i} className="upload-media-row">
                    <span className={`upload-media-kind upload-media-${m.kind}`}>{m.kind === 'video' ? '🎬' : '📷'}</span>
                    <input className="input" value={m.label} onChange={(e) => updateMedia(i, 'label', e.target.value)} placeholder="תיאור / Alt" />
                    <button type="button" className="upload-media-delete" title="מחיקת המדיה" onClick={() => removeMedia(i)}>
                      <Icon.Trash />
                      <span>מחיקה</span>
                    </button>
                  </div>
                )}
              </div>
            }
          </section>
        </div>

        {/* === Sidebar settings === */}
        <aside className="admin-upload-side">
          <section className="card card-pad upload-section upload-preview" style={{ '--cat-hue': hue }}>
            <div className="h-eyebrow">תצוגה מקדימה</div>
            <div className="upload-preview-card">
              <div className="upload-preview-cover"></div>
              <div className="upload-preview-body">
                <span className="upload-preview-tag">{cat?.label}</span>
                <div className="upload-preview-title">{post.title || 'כותרת הכתבה תופיע כאן'}</div>
                <div className="upload-preview-meta">{post.author} · {post.date}</div>
              </div>
            </div>
          </section>

          <section className="card card-pad upload-section">
            <h3 className="admin-h3" style={{ margin: '0 0 12px' }}>סיווג</h3>
            <label className="form-field"><span>תחום</span>
              <select className="input" value={post.cat} onChange={(e) => update('cat', e.target.value)}>
                {data.CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
              </select>
            </label>
            <label className="form-field"><span>קהל יעד</span>
              <select className="input" value={post.audience} onChange={(e) => update('audience', e.target.value)}>
                <option value="all">לכולם</option>
                <option value="women">נשים בלבד</option>
                <option value="men">גברים בלבד</option>
              </select>
            </label>
          </section>

          <section className="card card-pad upload-section">
            <h3 className="admin-h3" style={{ margin: '0 0 12px' }}>פרטי כותב</h3>
            <label className="form-field"><span>שם הכותב</span>
              <input className="input" value={post.author} onChange={(e) => update('author', e.target.value)} />
            </label>
            <label className="form-field"><span>קישור לעסק</span>
              <select className="input" value={post.authorBizId || ''} onChange={(e) => update('authorBizId', e.target.value ? Number(e.target.value) : null)}>
                <option value="">— ללא —</option>
                {data.BUSINESSES.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
              </select>
            </label>
            <label className="form-field"><span>תאריך פרסום</span>
              <input className="input" value={post.date} onChange={(e) => update('date', e.target.value)} />
            </label>
          </section>
        </aside>
      </div>

      <div className="admin-upload-foot">
        <button className="btn btn-ghost" onClick={() => setPost(blank())}>איפוס טופס</button>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-ghost" onClick={() => save('pending')}>שמור כטיוטה</button>
          <button className="btn btn-warm" onClick={() => save('published')}><Icon.Check /> פרסם עכשיו</button>
        </div>
      </div>

      {toast &&
        <div className={`upload-toast upload-toast-${toast.kind}`}>{toast.msg}</div>
      }
    </div>
  );
}
window.AdminUpload = AdminUpload;

// ---------- Content Composer (admin upload/edit) ----------
function ContentComposer({ post, setPost, onSave, onCancel, data }) {
  const update = (k, v) => setPost({ ...post, [k]: v });
  const addMedia = (kind) => setPost({ ...post, media: [...(post.media || []), { kind, label: kind === 'video' ? 'וידאו חדש' : 'תמונה חדשה' }] });
  const removeMedia = (i) => setPost({ ...post, media: post.media.filter((_, idx) => idx !== i) });
  const updateMedia = (i, key, val) => {
    const next = post.media.map((m, idx) => idx === i ? { ...m, [key]: val } : m);
    setPost({ ...post, media: next });
  };
  return (
    <div className="modal-backdrop" onClick={onCancel}>
      <div className="modal-panel modal-panel-wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h3 className="admin-h3" style={{ margin: 0 }}>
            {post.isNew ? 'העלאת תוכן עסקי חדש' : 'עריכת תוכן: ' + post.title}
          </h3>
          <button className="modal-close" onClick={onCancel}><Icon.X /></button>
        </div>
        <div className="modal-body">
          <div className="form-grid">
            <label className="form-field full-width">
              <span>כותרת הכתבה</span>
              <input className="input" value={post.title} onChange={(e) => update('title', e.target.value)} placeholder="כותרת בולטת וברורה..." />
            </label>
            <label className="form-field">
              <span>שם הכותב / שם העסק</span>
              <input className="input" value={post.author} onChange={(e) => update('author', e.target.value)} />
            </label>
            <label className="form-field">
              <span>קישור לעסק (אופציונלי)</span>
              <select className="input" value={post.authorBizId || ''} onChange={(e) => update('authorBizId', e.target.value ? Number(e.target.value) : null)}>
                <option value="">— ללא —</option>
                {data.BUSINESSES.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
              </select>
            </label>
            <label className="form-field">
              <span>תחום</span>
              <select className="input" value={post.cat} onChange={(e) => update('cat', e.target.value)}>
                {data.CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
              </select>
            </label>
            <label className="form-field">
              <span>קהל יעד</span>
              <select className="input" value={post.audience} onChange={(e) => update('audience', e.target.value)}>
                <option value="all">לכולם</option>
                <option value="women">נשים בלבד</option>
                <option value="men">גברים בלבד</option>
              </select>
            </label>
            <label className="form-field">
              <span>תאריך</span>
              <input className="input" value={post.date} onChange={(e) => update('date', e.target.value)} placeholder="לדוגמה: מאי 2026" />
            </label>
            <label className="form-field">
              <span>סטטוס</span>
              <select className="input" value={post.status} onChange={(e) => update('status', e.target.value)}>
                <option value="pending">ממתין לאישור</option>
                <option value="changes">בקשת תיקונים</option>
                <option value="published">מפורסם</option>
                <option value="rejected">נדחה</option>
              </select>
            </label>
            <label className="form-field full-width">
              <span>תקציר (כותרת משנית)</span>
              <textarea className="input" rows="2" value={post.excerpt} onChange={(e) => update('excerpt', e.target.value)} placeholder="תקציר קצר של 1-2 שורות שיופיע ברשימת הכתבות..."></textarea>
            </label>
            <label className="form-field full-width">
              <span>גוף הכתבה</span>
              <textarea className="input" rows="10" value={post.body} onChange={(e) => update('body', e.target.value)} placeholder="טקסט מלא של הכתבה..."></textarea>
            </label>
          </div>

          {/* Media manager */}
          <div style={{ marginTop: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
              <h4 className="admin-h3" style={{ margin: 0 }}>מדיה מצורפת</h4>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn btn-ghost btn-sm" onClick={() => addMedia('image')}><Icon.Plus /> הוסף תמונה</button>
                <button className="btn btn-ghost btn-sm" onClick={() => addMedia('video')}><Icon.Plus /> הוסף וידאו</button>
              </div>
            </div>
            {(!post.media || post.media.length === 0) && <p className="t-small" style={{ color: 'var(--text-3)', margin: 0 }}>אין קבצי מדיה. הוסף תמונה או וידאו כדי להעשיר את הכתבה.</p>}
            {post.media && post.media.length > 0 &&
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {post.media.map((m, i) =>
              <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: 10, background: 'var(--bg-3)', borderRadius: 'var(--r-md)' }}>
                  <span className="chip chip-outline" style={{ minWidth: 60 }}>{m.kind === 'video' ? '🎬 וידאו' : '📷 תמונה'}</span>
                  <input className="input" value={m.label} onChange={(e) => updateMedia(i, 'label', e.target.value)} placeholder="תיאור הקובץ" style={{ flex: 1 }} />
                  <button className="btn btn-ghost btn-sm" style={{ color: 'crimson' }} onClick={() => removeMedia(i)}><Icon.X /></button>
                </div>
              )}
              </div>
            }
            <div className="ad-upload-zone" style={{ marginTop: 10 }}>
              <Icon.Upload />
              <div>גרור לכאן קבצי מדיה או <strong>בחר מהמחשב</strong></div>
              <div className="t-small" style={{ color: 'var(--text-3)' }}>JPG / PNG / MP4 · עד 30MB</div>
            </div>
          </div>
        </div>

        <div className="modal-foot">
          <button className="btn btn-ghost" onClick={onCancel}>ביטול</button>
          <button className="btn btn-ghost" onClick={() => onSave({ ...post, status: 'pending' })}>שמור כטיוטה</button>
          <button className="btn btn-warm" onClick={() => onSave({ ...post, status: 'published' })}><Icon.Check /> {post.isNew ? 'פרסם עכשיו' : 'שמור ופרסם'}</button>
        </div>
      </div>
    </div>);
}

// ---------- Inbox ----------
function AdminInbox({ inquiries, setInquiries }) {
  const [selected, setSelected] = useStateAd(null);
  const [reply, setReply] = useStateAd('');
  const [editing, setEditing] = useStateAd(null);
  const setStatus = (id, status) => {
    setInquiries(inquiries.map((i) => i.id === id ? { ...i, status } : i));
    if (selected && selected.id === id) setSelected({ ...selected, status });
  };
  const saveEdit = (i) => {setInquiries(inquiries.map((x) => x.id === i.id ? i : x));if (selected?.id === i.id) setSelected(i);setEditing(null);};
  return (
    <div className="admin-inbox-full">
      <h2 className="admin-h2">פניות יצירת קשר</h2>
      <div className="admin-mod-layout admin-mod-layout-inbox">
        <div className="admin-mod-list admin-mod-list-tall">
          {inquiries.map((i) =>
          <button key={i.id} className={`admin-mod-row ${selected?.id === i.id ? 'is-active' : ''}`} onClick={() => {setSelected(i);setReply('');}}>
              <div className={`status-dot status-${i.status === 'new' ? 'pending' : i.status === 'replied' ? 'published' : 'archived'}`}></div>
              <div style={{ flex: 1, textAlign: 'right', minWidth: 0 }}>
                <div style={{ fontWeight: i.status === 'new' ? 700 : 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{i.subject}</div>
                <div className="t-small" style={{ color: 'var(--text-3)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{i.name} · {i.date}</div>
              </div>
              <span className="t-small" style={{ flexShrink: 0 }}>{i.status === 'new' ? 'חדש' : i.status === 'replied' ? 'נענה' : 'בארכיון'}</span>
            </button>
          )}
        </div>
        <div className="admin-mod-detail admin-mod-detail-wide">
          {selected ?
          <>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                <h3 className="admin-h3" style={{ marginTop: 0 }}>{selected.subject}</h3>
                <button className="btn btn-warm btn-sm btn-edit" onClick={() => setEditing({ ...selected })} title="עריכת פרטי פנייה"><Icon.Edit /> עריכה</button>
              </div>
              <div className="t-small" style={{ color: 'var(--text-3)' }}>
                <strong>{selected.name}</strong> · {selected.email} · {selected.phone} · {selected.date}
              </div>
              <div className="card card-pad" style={{ marginTop: 16, background: 'var(--bg-3)', padding: 18 }}>
                {selected.message}
              </div>
              <h4 className="admin-h3">מענה</h4>
              <textarea className="input" rows="8" value={reply} onChange={(e) => setReply(e.target.value)} placeholder="כתב מענה..."></textarea>
              <div className="admin-mod-actions">
                <button className="btn btn-warm" onClick={() => {setStatus(selected.id, 'replied');setReply('');}}>שלח מענה</button>
                <button className="btn btn-ghost" onClick={() => setStatus(selected.id, 'archived')}>העבר לארכיון</button>
              </div>
            </> :

          <div className="empty-state">בחר פנייה מהרשימה.</div>
          }
        </div>
      </div>
      {editing &&
      <div className="modal-backdrop" onClick={() => setEditing(null)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head"><h3 className="admin-h3" style={{ margin: 0 }}>עריכת פנייה</h3><button className="modal-close" onClick={() => setEditing(null)}><Icon.X /></button></div>
            <div className="modal-body form-grid">
              <label className="form-field"><span>שם הפונה</span><input className="input" value={editing.name || ''} onChange={(e) => setEditing({ ...editing, name: e.target.value })} /></label>
              <label className="form-field"><span>אימייל</span><input className="input" value={editing.email || ''} onChange={(e) => setEditing({ ...editing, email: e.target.value })} /></label>
              <label className="form-field"><span>טלפון</span><input className="input" value={editing.phone || ''} onChange={(e) => setEditing({ ...editing, phone: e.target.value })} /></label>
              <label className="form-field"><span>תאריך</span><input className="input" type="date" value={editing.date || ''} onChange={(e) => setEditing({ ...editing, date: e.target.value })} /></label>
              <label className="form-field full-width"><span>נושא</span><input className="input" value={editing.subject || ''} onChange={(e) => setEditing({ ...editing, subject: e.target.value })} /></label>
              <label className="form-field"><span>סטטוס</span>
                <select className="input" value={editing.status || 'new'} onChange={(e) => setEditing({ ...editing, status: e.target.value })}>
                  <option value="new">חדש</option>
                  <option value="replied">נענה</option>
                  <option value="archived">בארכיון</option>
                </select>
              </label>
              <label className="form-field"><span>תיוג</span>
                <select className="input" value={editing.tag || 'general'} onChange={(e) => setEditing({ ...editing, tag: e.target.value })}>
                  <option value="general">כללי</option>
                  <option value="join">בקשת הצטרפות</option>
                  <option value="business">בעניין עסק</option>
                  <option value="podcast">פודקאסט</option>
                  <option value="ad">פרסום</option>
                </select>
              </label>
              <label className="form-field full-width"><span>תוכן הפנייה</span><textarea className="input" rows="6" value={editing.message || ''} onChange={(e) => setEditing({ ...editing, message: e.target.value })} /></label>
              <label className="form-field full-width"><span>הערות פנימיות</span><textarea className="input" rows="3" value={editing.internalNotes || ''} placeholder="הערות שלא נשלחות לפונה" onChange={(e) => setEditing({ ...editing, internalNotes: e.target.value })} /></label>
            </div>
            <div className="modal-foot">
              <button className="btn btn-ghost" onClick={() => setEditing(null)}>ביטול</button>
              <button className="btn btn-warm" onClick={() => saveEdit(editing)}>שמור</button>
            </div>
          </div>
        </div>
      }
    </div>);

}

// ---------- Users / permissions ----------
function AdminUsers({ users, setUsers, data }) {
  const [openRoles, setOpenRoles] = useStateAd(null);
  const [editing, setEditing] = useStateAd(null);
  const ROLE_OPTIONS = [
  { id: 'visitor', label: 'מבקר' },
  { id: 'owner', label: 'בעל עסק' },
  { id: 'editor', label: 'עורך' },
  { id: 'admin', label: 'מנהל' }];

  const getRoles = (u) => Array.isArray(u.roles) ? u.roles : u.roles ? [u.roles] : u.role ? [u.role] : [];
  const toggleRole = (id, role) => setUsers(users.map((u) => {
    if (u.id !== id) return u;
    const current = getRoles(u);
    const next = current.includes(role) ? current.filter((r) => r !== role) : [...current, role];
    return { ...u, roles: next.length ? next : ['visitor'], role: next[0] || 'visitor' };
  }));
  const setGender = (id, gender) => setUsers(users.map((u) => u.id === id ? { ...u, gender } : u));
  const toggleActive = (id) => setUsers(users.map((u) => u.id === id ? { ...u, active: !u.active } : u));
  const saveEdit = (u) => {setUsers(users.map((x) => x.id === u.id ? u : x));setEditing(null);};
  const roleLabels = (u) => getRoles(u).map((r) => ROLE_OPTIONS.find((o) => o.id === r)?.label).filter(Boolean).join(' · ') || 'מבקר';

  return (
    <div>
      <h2 className="admin-h2">הרשאות משתמשים</h2>
      <p className="t-small" style={{ color: 'var(--text-3)', marginBottom: 20 }}>
        כאן ניתן לנהל הרשאות, סיווג מגדר וסטטוס פעיל לכל משתמש. סיווג המגדר משפיע על איזה תוכן ועסקים נחשפים למשתמש בפלטפורמה.
      </p>
      <div className="admin-table">
        <div className="admin-tr admin-th admin-tr-users">
          <span>שם</span><span>אימייל</span><span>תפקיד</span><span>מגדר</span><span>עסק משויך</span><span>סטטוס</span><span></span>
        </div>
        {users.map((u) =>
        <div key={u.id} className="admin-tr admin-tr-users">
            <span><strong>{u.name}</strong></span>
            <span className="t-small">{u.email}</span>
            <span style={{ position: 'relative' }}>
              <button type="button" className="input input-sm role-multi-trigger" onClick={() => setOpenRoles(openRoles === u.id ? null : u.id)}>
                <span className="role-multi-label">{roleLabels(u)}</span>
                <Icon.ChevronDown />
              </button>
              {openRoles === u.id &&
            <>
                  <div className="role-multi-backdrop" onClick={() => setOpenRoles(null)}></div>
                  <div className="role-multi-menu">
                    <div className="role-multi-head">בחר תפקידים (אפשר יותר מאחד)</div>
                    {ROLE_OPTIONS.map((o) => {
                  const checked = getRoles(u).includes(o.id);
                  return (
                    <label key={o.id} className={`role-multi-item ${checked ? 'is-checked' : ''}`}>
                          <input type="checkbox" checked={checked} onChange={() => toggleRole(u.id, o.id)} />
                          <span className="role-multi-check">{checked && <Icon.Check />}</span>
                          <span>{o.label}</span>
                        </label>);

                })}
                  </div>
                </>
            }
            </span>
            <span>
              <select className="input input-sm" value={u.gender} onChange={(e) => setGender(u.id, e.target.value)}>
                <option value="male">זכר</option>
                <option value="female">נקבה</option>
                <option value="unspecified">לא צוין</option>
              </select>
            </span>
            <span className="t-small">{u.bizId ? data.bizById(u.bizId)?.name : '—'}</span>
            <span>
              <span className={`chip ${u.active ? 'chip-teal' : 'chip-outline'}`}>{u.active ? 'פעיל' : 'מושעה'}</span>
            </span>
            <span style={{ display: 'flex', gap: 6 }}>
              <button className="btn-icon" onClick={() => setEditing({ ...u })} title="עריכה" aria-label="עריכה"><Icon.Edit /></button>
              <button className="btn btn-ghost btn-sm" onClick={() => toggleActive(u.id)}>
                {u.active ? 'השעה' : 'הפעל'}
              </button>
            </span>
          </div>
        )}
      </div>
      {editing &&
      <div className="modal-backdrop" onClick={() => setEditing(null)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()} data-comment-anchor="367a9e6913-div-382-11">
            <div className="modal-head"><h3 className="admin-h3" style={{ margin: 0 }}>עריכת משתמש</h3><button className="modal-close" onClick={() => setEditing(null)}><Icon.X /></button></div>
            <div className="modal-body form-grid">
              <label className="form-field"><span>שם מלא</span><input className="input" value={editing.name || ''} onChange={(e) => setEditing({ ...editing, name: e.target.value })} /></label>
              <label className="form-field"><span>אימייל</span><input className="input" value={editing.email || ''} onChange={(e) => setEditing({ ...editing, email: e.target.value })} /></label>
              <label className="form-field"><span>טלפון</span><input className="input" value={editing.phone || ''} onChange={(e) => setEditing({ ...editing, phone: e.target.value })} /></label>
              <label className="form-field"><span>נייד</span><input className="input" placeholder="052-1234567" value={editing.mobile || ''} onChange={(e) => setEditing({ ...editing, mobile: e.target.value })} /></label>
              <label className="form-field"><span>תאריך לידה</span><input className="input" type="date" value={editing.birthDate || ''} onChange={(e) => setEditing({ ...editing, birthDate: e.target.value })} /></label>
              <label className="form-field"><span>מגדר</span>
                <select className="input" value={editing.gender || 'unspecified'} onChange={(e) => setEditing({ ...editing, gender: e.target.value })}>
                  <option value="male">זכר</option>
                  <option value="female">נקבה</option>
                  <option value="unspecified">לא צוין</option>
                </select>
              </label>
              <div className="form-field full-width" style={{ marginTop: 4 }}>
                <span style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 13 }}>כתובת</span>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 100px 120px', gap: 8 }}>
                  <input className="input" placeholder="עיר" value={editing.city || ''} onChange={(e) => setEditing({ ...editing, city: e.target.value })} />
                  <input className="input" placeholder="רחוב" value={editing.street || ''} onChange={(e) => setEditing({ ...editing, street: e.target.value })} />
                  <input className="input" placeholder="מס׳ בית" value={editing.houseNum || ''} onChange={(e) => setEditing({ ...editing, houseNum: e.target.value })} />
                  <input className="input" placeholder="מיקוד" value={editing.zip || ''} onChange={(e) => setEditing({ ...editing, zip: e.target.value })} />
                </div>
              </div>
              <label className="form-field"><span>מתפלל בשטיבל</span><input className="input" placeholder="שם השטיבל / בית הכנסת" value={editing.shtiebel || ''} onChange={(e) => setEditing({ ...editing, shtiebel: e.target.value })} /></label>
              <label className="form-field"><span>עיסוק</span><input className="input" placeholder="מקצוע / תפקיד" value={editing.occupation || ''} onChange={(e) => setEditing({ ...editing, occupation: e.target.value })} /></label>
              <label className="form-field full-width"><span>הכשרות מקצועיות</span><textarea className="input" rows="2" placeholder="תארים, קורסים, תעודות, ניסיון מקצועי..." value={editing.qualifications || ''} onChange={(e) => setEditing({ ...editing, qualifications: e.target.value })}></textarea></label>
              <div className="form-field full-width">
                <span style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 13 }}>תעודות מצורפות</span>
                {(editing.certificates || []).length > 0 &&
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 8 }}>
                    {(editing.certificates || []).map((cert, i) =>
                <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'center', padding: 8, background: 'var(--bg-3)', borderRadius: 'var(--r-md)' }}>
                        <span style={{ flex: 1 }}>📄 {cert}</span>
                        <button className="btn btn-ghost btn-sm" style={{ color: 'crimson' }} onClick={() => setEditing({ ...editing, certificates: editing.certificates.filter((_, idx) => idx !== i) })}><Icon.X /></button>
                      </div>
                )}
                  </div>
              }
                <div className="ad-upload-zone" onClick={() => setEditing({ ...editing, certificates: [...(editing.certificates || []), 'תעודה ' + ((editing.certificates?.length || 0) + 1) + '.pdf'] })} style={{ cursor: 'pointer' }}>
                  <Icon.Upload />
                  <div>גרור לכאן תעודות או <strong>בחר מהמחשב</strong></div>
                  <div className="t-small" style={{ color: 'var(--text-3)' }}>PDF / JPG / PNG · עד 10MB</div>
                </div>
              </div>
              <label className="form-field full-width"><span>עסק משויך</span>
                <select className="input" value={editing.bizId || ''} onChange={(e) => setEditing({ ...editing, bizId: e.target.value || null })}>
                  <option value="">— ללא —</option>
                  {data.BUSINESSES.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                </select>
              </label>
              <label className="form-field"><span>תאריך הצטרפות</span><input className="input" type="date" value={editing.joined || ''} onChange={(e) => setEditing({ ...editing, joined: e.target.value })} /></label>
              <label className="form-field"><span>סטטוס</span>
                <select className="input" value={editing.active ? 'active' : 'suspended'} onChange={(e) => setEditing({ ...editing, active: e.target.value === 'active' })}>
                  <option value="active">פעיל</option>
                  <option value="suspended">מושעה</option>
                </select>
              </label>
              <label className="form-field full-width"><span>הערות מנהל</span><textarea className="input" rows="3" value={editing.notes || ''} onChange={(e) => setEditing({ ...editing, notes: e.target.value })} /></label>
            </div>
            <div className="modal-foot">
              <button className="btn btn-ghost" onClick={() => setEditing(null)}>ביטול</button>
              <button className="btn btn-warm" onClick={() => saveEdit(editing)}>שמור</button>
            </div>
          </div>
        </div>
      }
    </div>);

}

// ---------- Ads ----------
function AdminAds({ ads, setAds }) {
  const [composing, setComposing] = useStateAd(false);
  const [editing, setEditing] = useStateAd(null);
  const setStatus = (id, status) => setAds(ads.map((a) => a.id === id ? { ...a, status } : a));
  const saveEdit = (a) => {setAds(ads.map((x) => x.id === a.id ? a : x));setEditing(null);};
  return (
    <div>
      <div className="admin-section-head">
        <h2 className="admin-h2" style={{ margin: 0 }}>ניהול פרסומות</h2>
        <button className="btn btn-warm btn-sm" onClick={() => setComposing(true)}><Icon.Plus /> פרסומת חדשה</button>
      </div>
      <div className="admin-table">
        <div className="admin-tr admin-th admin-tr-ads">
          <span>מפרסם</span><span>מיקום</span><span>חשיפות</span><span>קליקים</span><span>CTR</span><span>תוקף</span><span>סטטוס</span><span></span>
        </div>
        {ads.map((a) =>
        <div key={a.id} className="admin-tr admin-tr-ads">
            <span><strong>{a.advertiser}</strong><div className="t-small" style={{ color: 'var(--text-3)' }}>{a.kind}</div></span>
            <span className="t-small">{a.placement}</span>
            <span className="t-mono">{a.impressions.toLocaleString()}</span>
            <span className="t-mono">{a.clicks.toLocaleString()}</span>
            <span className="t-mono">{a.ctr}</span>
            <span className="t-small">{a.starts} - {a.ends}</span>
            <span><span className={`chip chip-${a.status === 'active' ? 'teal' : a.status === 'pending' ? 'warm' : 'outline'}`}>{a.status === 'active' ? 'פעילה' : a.status === 'pending' ? 'ממתינה' : 'מושהית'}</span></span>
            <span style={{ display: 'flex', gap: 6 }}>
              <button className="btn-icon" onClick={() => setEditing({ ...a })} title="עריכה" aria-label="עריכה"><Icon.Edit /></button>
              {a.status !== 'active' && <button className="btn btn-ghost btn-sm" onClick={() => setStatus(a.id, 'active')}>הפעל</button>}
              {a.status === 'active' && <button className="btn btn-ghost btn-sm" onClick={() => setStatus(a.id, 'paused')}>השהה</button>}
            </span>
          </div>
        )}
      </div>
      {composing &&
      <div className="modal-backdrop" onClick={() => setComposing(false)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head"><h3 className="admin-h3" style={{ margin: 0 }}>פרסומת חדשה</h3><button className="modal-close" onClick={() => setComposing(false)}><Icon.X /></button></div>
            <div className="modal-body form-grid">
              <label className="form-field"><span>שם המפרסם</span><input className="input" /></label>
              <label className="form-field"><span>מיקום</span>
                <select className="input">
                  <option>community-side</option>
                  <option>podcast-side</option>
                  <option>content-side</option>
                  <option>home-banner</option>
                </select>
              </label>
              <label className="form-field"><span>סוג</span>
                <select className="input">
                  <option>square</option><option>tall</option><option>banner</option>
                </select>
              </label>
              <div className="form-field">
                <span>קובץ באנר</span>
                <div className="upload-zone">📁 גרור קובץ או לחץ להעלאה</div>
              </div>
            </div>
            <div className="modal-foot">
              <button className="btn btn-ghost" onClick={() => setComposing(false)}>ביטול</button>
              <button className="btn btn-warm" onClick={() => setComposing(false)}>שמור</button>
            </div>
          </div>
        </div>
      }
      {editing &&
      <div className="modal-backdrop" onClick={() => setEditing(null)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()} data-comment-anchor="c774d603a0-div-471-11">
            <div className="modal-head"><h3 className="admin-h3" style={{ margin: 0 }}>עריכת פרסומת</h3><button className="modal-close" onClick={() => setEditing(null)}><Icon.X /></button></div>
            <div className="modal-body form-grid">
              <label className="form-field"><span>שם המפרסם</span><input className="input" value={editing.advertiser} onChange={(e) => setEditing({ ...editing, advertiser: e.target.value })} /></label>
              <label className="form-field"><span>מיקום</span>
                <select className="input" value={editing.placement} onChange={(e) => setEditing({ ...editing, placement: e.target.value })}>
                  <option>community-side</option>
                  <option>podcast-side</option>
                  <option>content-side</option>
                  <option>home-banner</option>
                </select>
              </label>
              <label className="form-field"><span>תחילת תוקף (תאריך ושעה)</span><input className="input" type="datetime-local" value={editing.starts} onChange={(e) => setEditing({ ...editing, starts: e.target.value })} /></label>
              <label className="form-field"><span>סיום תוקף (תאריך ושעה)</span><input className="input" type="datetime-local" value={editing.ends} onChange={(e) => setEditing({ ...editing, ends: e.target.value })} /></label>
            </div>
            <div className="modal-foot">
              <button className="btn btn-ghost" onClick={() => setEditing(null)}>ביטול</button>
              <button className="btn btn-warm" onClick={() => saveEdit(editing)}>שמור</button>
            </div>
          </div>
        </div>
      }
    </div>);

}

function AdminPodcasts({ data }) {
  const [uploading, setUploading] = useStateAd(false);
  return (
    <div>
      <div className="admin-section-head">
        <h2 className="admin-h2" style={{ margin: 0 }}>ניהול פודקאסטים</h2>
        <button className="btn btn-warm btn-sm" onClick={() => setUploading(true)}><Icon.Plus /> העלאת פרק חדש</button>
      </div>
      {data.PODCAST_SERIES.map((s) =>
      <div key={s.id} className="card card-pad" style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <div>
              <div className="h-eyebrow">{s.episodes.length} פרקים · {s.views.toLocaleString()} השמעות</div>
              <h3 className="admin-h3" style={{ margin: '4px 0 0' }}>{s.title}</h3>
            </div>
            <button className="btn btn-ghost btn-sm"><Icon.Edit /> ערוך סדרה</button>
          </div>
          <div className="admin-table">
            <div className="admin-tr admin-th admin-tr-eps">
              <span>פרק</span><span>כותרת</span><span>אורח</span><span>אורך</span><span>השמעות</span><span></span>
            </div>
            {s.episodes.slice(0, 4).map((e) =>
          <div key={e.id} className="admin-tr admin-tr-eps">
                <span className="t-mono">{e.num}</span>
                <span><strong>{e.title}</strong></span>
                <span className="t-small">{e.guest || '—'}</span>
                <span className="t-mono">{e.duration}</span>
                <span className="t-mono">{e.views.toLocaleString()}</span>
                <span><button className="btn btn-ghost btn-sm"><Icon.Edit /></button></span>
              </div>
          )}
          </div>
        </div>
      )}
      {uploading &&
      <div className="modal-backdrop" onClick={() => setUploading(false)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head"><h3 className="admin-h3" style={{ margin: 0 }}>פרק חדש</h3><button className="modal-close" onClick={() => setUploading(false)}><Icon.X /></button></div>
            <div className="modal-body form-grid">
              <label className="form-field"><span>סדרה</span>
                <select className="input">
                  {data.PODCAST_SERIES.map((s) => <option key={s.id}>{s.title}</option>)}
                </select>
              </label>
              <label className="form-field"><span>כותרת הפרק</span><input className="input" /></label>
              <label className="form-field"><span>תקציר</span><textarea className="input" rows="3"></textarea></label>
              <label className="form-field"><span>שם האורח</span><input className="input" /></label>
              <label className="form-field"><span>קהל יעד</span>
                <select className="input">
                  <option value="all">כל הקהל</option>
                  <option value="men">גברים</option>
                  <option value="women">נשים</option>
                </select>
              </label>
              <div className="form-field">
                <span>קובץ אודיו</span>
                <div className="upload-zone">🎙️ גרור קובץ MP3 או לחץ להעלאה</div>
              </div>
            </div>
            <div className="modal-foot">
              <button className="btn btn-ghost" onClick={() => setUploading(false)}>ביטול</button>
              <button className="btn btn-warm" onClick={() => setUploading(false)}>פרסם</button>
            </div>
          </div>
        </div>
      }
    </div>);

}