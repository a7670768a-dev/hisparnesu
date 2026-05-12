'use client';

import { useState } from 'react';

interface Business { id: string; name: string; category: string; views: number; hearts: number; sponsored: boolean; }
interface Post { id: string; title: string; excerpt: string; body: string; author: string; category: string; audience: string; status: string; views: number; hearts: number; createdAt: string; }
interface Inquiry { id: string; name: string; email: string; phone: string; subject: string; message: string; status: string; createdAt: string; }
interface Ad { id: string; advertiser: string; placement: string; kind: string; status: string; impressions: number; clicks: number; ctr: string; starts: string; ends: string; }
interface User { id: string; fullName: string; email: string; role: string; gender: string; active?: boolean; createdAt: string; }
interface Episode { id: string; epNumber: number; title: string; guest: string | null; durationSec: number; views: number; }
interface Series { id: string; title: string; views: number; episodes: Episode[]; }

interface Props {
  role: string;
  businesses: Business[];
  posts: Post[];
  inquiries: Inquiry[];
  ads: Ad[];
  users: User[];
  series: Series[];
}

const CATEGORIES: Record<string, string> = {
  food: 'מזון ומשקאות', tech: 'טכנולוגיה ותוכנה', edu: 'חינוך והדרכה',
  finance: 'פיננסים וביטוח', design: 'עיצוב ויצירה', health: 'בריאות ורפואה',
  'real-estate': 'נדל"ן ובנייה', retail: 'מסחר וקמעונאות', events: 'אירועים ופנאי', books: 'ספרים ומדיה',
};

function Sparkline({ values }: { values: number[] }) {
  const max = Math.max(...values);
  const w = 200; const h = 40;
  const step = w / (values.length - 1);
  const path = values.map((v, i) => `${i === 0 ? 'M' : 'L'} ${i * step} ${h - v / max * h}`).join(' ');
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', height: 40, marginTop: 8 }}>
      <path d={path} fill="none" stroke="var(--teal)" strokeWidth="2" />
    </svg>
  );
}

export default function AdminClient({ role, businesses, posts, inquiries, ads, users, series }: Props) {
  const [tab, setTab] = useState('stats');
  const [localPosts, setPosts] = useState(posts);
  const [localInquiries, setInquiries] = useState(inquiries);
  const [localAds, setAds] = useState(ads);
  const [localUsers, setUsers] = useState(users);

  const pendingPosts = localPosts.filter(p => p.status === 'pending');
  const newInquiries = localInquiries.filter(i => i.status === 'new');

  const tabs = [
    { id: 'stats', label: 'סטטיסטיקות', count: null },
    { id: 'moderation', label: 'אישור תוכן', count: pendingPosts.length },
    { id: 'upload', label: 'העלאת תוכן', count: null },
    { id: 'inbox', label: 'יצירת קשר', count: newInquiries.length },
    { id: 'users', label: 'הרשאות משתמשים', count: null },
    { id: 'ads', label: 'פרסומות', count: null },
    { id: 'podcasts', label: 'פודקאסטים', count: null },
  ];

  return (
    <div className="admin-page">
      <div className="admin-topbar">
        <div className="page admin-topbar-inner">
          <div>
            <div className="h-eyebrow" style={{ color: 'var(--warm)' }}>אזור ניהול · {role === 'admin' ? 'מנהל ראשי' : 'עורך'}</div>
            <h1 style={{ margin: '4px 0 0', fontSize: 26 }}>לוח בקרה — התפרנסו</h1>
          </div>
          <div className="admin-quick-stats">
            <div><strong>{businesses.length}</strong><span>עסקים</span></div>
            <div><strong>{localPosts.filter(p => p.status === 'published').length}</strong><span>מאמרים</span></div>
            <div><strong>{pendingPosts.length}</strong><span>ממתינים</span></div>
            <div><strong>{newInquiries.length}</strong><span>פניות חדשות</span></div>
          </div>
        </div>
      </div>

      <div className="page admin-shell">
        <aside className="admin-side">
          <nav className="admin-nav">
            {tabs.map(t => (
              <button key={t.id} className={`admin-nav-item ${tab === t.id ? 'is-active' : ''}`} onClick={() => setTab(t.id)}>
                <span>{t.label}</span>
                {t.count !== null && t.count > 0 && <span className="admin-nav-badge">{t.count}</span>}
              </button>
            ))}
          </nav>
        </aside>

        <main className="admin-main">
          {tab === 'stats' && (
            <div>
              <h2 className="admin-h2">סטטיסטיקות</h2>
              <div className="admin-stat-grid">
                <div className="admin-stat-card">
                  <div className="h-eyebrow">מאמרים</div>
                  <div className="admin-stat-value">{localPosts.reduce((a, p) => a + p.views, 0).toLocaleString()}</div>
                  <div className="t-small">סך קריאות</div>
                  <Sparkline values={[12, 18, 22, 30, 28, 42, 55, 48, 62]} />
                </div>
                <div className="admin-stat-card">
                  <div className="h-eyebrow">פרסומות</div>
                  <div className="admin-stat-value">{localAds.reduce((a, ad) => a + ad.impressions, 0).toLocaleString()}</div>
                  <div className="t-small">חשיפות</div>
                  <Sparkline values={[40, 45, 50, 48, 60, 62, 70, 68, 75]} />
                </div>
                <div className="admin-stat-card">
                  <div className="h-eyebrow">פודקאסט</div>
                  <div className="admin-stat-value">{series.reduce((a, s) => a + s.views, 0).toLocaleString()}</div>
                  <div className="t-small">השמעות</div>
                  <Sparkline values={[20, 25, 28, 35, 40, 48, 55, 60, 68]} />
                </div>
                <div className="admin-stat-card">
                  <div className="h-eyebrow">חברים</div>
                  <div className="admin-stat-value">{localUsers.length}</div>
                  <div className="t-small">משתמשים רשומים</div>
                  <Sparkline values={[8, 12, 18, 22, 25, 30, 38, 42, 48]} />
                </div>
              </div>
              <h3 className="admin-h3">העסקים הפופולריים</h3>
              <div className="admin-table">
                <div className="admin-tr admin-th">
                  <span>עסק</span><span>תחום</span><span>צפיות</span><span>אוהבים</span><span>סטטוס</span>
                </div>
                {businesses.slice(0, 8).map(b => (
                  <div key={b.id} className="admin-tr">
                    <span><strong>{b.name}</strong></span>
                    <span>{CATEGORIES[b.category] || b.category}</span>
                    <span className="t-mono">{b.views.toLocaleString()}</span>
                    <span className="t-mono">{b.hearts}</span>
                    <span>{b.sponsored ? <span className="chip chip-warm">ממומן</span> : <span className="t-small">רגיל</span>}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'moderation' && (
            <ModerationTab posts={localPosts} setPosts={setPosts} />
          )}

          {tab === 'upload' && (
            <UploadTab posts={localPosts} setPosts={setPosts} setTab={setTab} />
          )}

          {tab === 'inbox' && (
            <InboxTab inquiries={localInquiries} setInquiries={setInquiries} />
          )}

          {tab === 'users' && (
            <UsersTab users={localUsers} setUsers={setUsers} />
          )}

          {tab === 'ads' && (
            <AdsTab ads={localAds} setAds={setAds} />
          )}

          {tab === 'podcasts' && (
            <PodcastsTab series={series} />
          )}
        </main>
      </div>
    </div>
  );
}

function ModerationTab({ posts, setPosts }: { posts: Post[]; setPosts: (p: Post[]) => void }) {
  const [filter, setFilter] = useState('pending');
  const [selected, setSelected] = useState<Post | null>(null);
  const visible = posts.filter(p => filter === 'all' || p.status === filter);

  const setStatus = (id: string, status: string) => {
    setPosts(posts.map(p => p.id === id ? { ...p, status } : p));
    if (selected?.id === id) setSelected({ ...selected, status });
  };

  return (
    <div className="admin-inbox-full">
      <h2 className="admin-h2" style={{ margin: 0 }}>אישור תוכן עסקי</h2>
      <div className="admin-filter-row" style={{ marginTop: 16 }}>
        {[['pending', 'ממתינים'], ['published', 'פורסמו'], ['all', 'הכל']].map(([v, l]) => (
          <button key={v} className={`chip ${filter === v ? 'chip-teal' : 'chip-outline'}`} onClick={() => setFilter(v)}>{l}</button>
        ))}
      </div>
      <div className="admin-mod-layout admin-mod-layout-inbox">
        <div className="admin-mod-list admin-mod-list-tall">
          {visible.length === 0 && <div className="empty-state">אין מאמרים במצב הזה.</div>}
          {visible.map(p => (
            <button key={p.id} className={`admin-mod-row ${selected?.id === p.id ? 'is-active' : ''}`} onClick={() => setSelected(p)}>
              <div className={`status-dot status-${p.status}`}></div>
              <div style={{ flex: 1, textAlign: 'right', minWidth: 0 }}>
                <div style={{ fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.title}</div>
                <div className="t-small" style={{ color: 'var(--text-3)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.author} · {CATEGORIES[p.category]}</div>
              </div>
              {p.audience !== 'all' && (
                <span className={`audience-tag audience-${p.audience}`}>{p.audience === 'women' ? 'נשים' : 'גברים'}</span>
              )}
            </button>
          ))}
        </div>
        <div className="admin-mod-detail admin-mod-detail-wide">
          {selected ? (
            <>
              <div className="h-eyebrow">{CATEGORIES[selected.category]}</div>
              <h3 className="admin-h3">{selected.title}</h3>
              <div className="t-small" style={{ color: 'var(--text-3)', marginBottom: 12 }}>נכתב על ידי: <strong>{selected.author}</strong></div>
              <p className="t-body" style={{ fontStyle: 'italic', borderInlineStart: '3px solid var(--teal)', paddingInlineStart: 12 }}>{selected.excerpt}</p>
              <p className="t-body">{selected.body}</p>
              <div className="admin-mod-actions">
                <button className="btn btn-warm" onClick={() => setStatus(selected.id, 'published')}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: 16, height: 16 }}><polyline points="20 6 9 17 4 12" /></svg>
                  אשר ופרסם
                </button>
                <button className="btn btn-ghost" onClick={() => setStatus(selected.id, 'revision_requested')}>בקש תיקונים</button>
                <button className="btn btn-ghost" style={{ color: 'crimson' }} onClick={() => setStatus(selected.id, 'rejected')}>דחה</button>
              </div>
              <textarea className="input" rows={3} placeholder="הערות לבעל העסק (אופציונלי)..." style={{ marginTop: 12 }}></textarea>
            </>
          ) : (
            <div className="empty-state">בחר מאמר מהרשימה כדי לסקור.</div>
          )}
        </div>
      </div>
    </div>
  );
}

function UploadTab({ posts, setPosts, setTab }: { posts: Post[]; setPosts: (p: Post[]) => void; setTab: (t: string) => void }) {
  const [form, setForm] = useState({ title: '', excerpt: '', body: '', category: 'food', audience: 'all', author: 'מערכת התפרנסו' });
  const [toast, setToast] = useState<string | null>(null);
  const update = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const save = (status: string) => {
    if (!form.title) { setToast('נדרשת כותרת'); return; }
    const newPost: Post = { id: 'new-' + Date.now(), ...form, status, views: 0, hearts: 0, createdAt: new Date().toISOString() };
    setPosts([newPost, ...posts]);
    setToast(status === 'published' ? 'הכתבה פורסמה!' : 'נשמרה כטיוטה');
    setForm({ title: '', excerpt: '', body: '', category: 'food', audience: 'all', author: 'מערכת התפרנסו' });
    setTimeout(() => setToast(null), 2400);
  };

  return (
    <div className="admin-upload">
      <div className="admin-upload-head">
        <div>
          <div className="h-eyebrow" style={{ color: 'var(--warm)' }}>אזור ניהול</div>
          <h2 className="admin-h2" style={{ margin: '4px 0 0' }}>העלאת תוכן חדש</h2>
        </div>
        <button className="btn btn-ghost" onClick={() => setTab('moderation')}>חזרה לאישור תוכן</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 24 }}>
        <div>
          <div className="card card-pad" style={{ marginBottom: 16 }}>
            <label className="form-field full-width">
              <span>כותרת *</span>
              <input className="input" value={form.title} onChange={e => update('title', e.target.value)} placeholder="כותרת ברורה ומושכת..." />
            </label>
            <label className="form-field full-width" style={{ marginTop: 12 }}>
              <span>תקציר</span>
              <textarea className="input" rows={2} value={form.excerpt} onChange={e => update('excerpt', e.target.value)} placeholder="תקציר קצר..." />
            </label>
            <label className="form-field full-width" style={{ marginTop: 12 }}>
              <span>גוף הכתבה</span>
              <textarea className="input" rows={14} value={form.body} onChange={e => update('body', e.target.value)} placeholder="כתוב כאן את גוף הכתבה..." />
            </label>
          </div>
        </div>
        <aside>
          <div className="card card-pad" style={{ marginBottom: 16 }}>
            <h3 className="admin-h3" style={{ margin: '0 0 12px' }}>סיווג</h3>
            <label className="form-field">
              <span>תחום</span>
              <select className="input" value={form.category} onChange={e => update('category', e.target.value)}>
                {Object.entries(CATEGORIES).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
              </select>
            </label>
            <label className="form-field" style={{ marginTop: 8 }}>
              <span>קהל יעד</span>
              <select className="input" value={form.audience} onChange={e => update('audience', e.target.value)}>
                <option value="all">לכולם</option>
                <option value="women">נשים בלבד</option>
                <option value="men">גברים בלבד</option>
              </select>
            </label>
          </div>
          <div className="card card-pad">
            <h3 className="admin-h3" style={{ margin: '0 0 12px' }}>כותב</h3>
            <label className="form-field">
              <span>שם הכותב</span>
              <input className="input" value={form.author} onChange={e => update('author', e.target.value)} />
            </label>
          </div>
        </aside>
      </div>
      <div className="admin-upload-foot">
        <button className="btn btn-ghost" onClick={() => setForm({ title: '', excerpt: '', body: '', category: 'food', audience: 'all', author: 'מערכת התפרנסו' })}>איפוס</button>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-ghost" onClick={() => save('pending')}>שמור כטיוטה</button>
          <button className="btn btn-warm" onClick={() => save('published')}>פרסם עכשיו</button>
        </div>
      </div>
      {toast && <div className="upload-toast upload-toast-ok">{toast}</div>}
    </div>
  );
}

function InboxTab({ inquiries, setInquiries }: { inquiries: Inquiry[]; setInquiries: (i: Inquiry[]) => void }) {
  const [selected, setSelected] = useState<Inquiry | null>(null);
  const [reply, setReply] = useState('');

  const setStatus = (id: string, status: string) => {
    setInquiries(inquiries.map(i => i.id === id ? { ...i, status } : i));
    if (selected?.id === id) setSelected({ ...selected, status });
  };

  return (
    <div className="admin-inbox-full">
      <h2 className="admin-h2">פניות יצירת קשר</h2>
      <div className="admin-mod-layout admin-mod-layout-inbox">
        <div className="admin-mod-list admin-mod-list-tall">
          {inquiries.map(i => (
            <button key={i.id} className={`admin-mod-row ${selected?.id === i.id ? 'is-active' : ''}`} onClick={() => { setSelected(i); setReply(''); }}>
              <div className={`status-dot status-${i.status === 'new' ? 'pending' : i.status === 'replied' ? 'published' : 'archived'}`}></div>
              <div style={{ flex: 1, textAlign: 'right', minWidth: 0 }}>
                <div style={{ fontWeight: i.status === 'new' ? 700 : 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{i.subject}</div>
                <div className="t-small" style={{ color: 'var(--text-3)' }}>{i.name} · {new Date(i.createdAt).toLocaleDateString('he-IL')}</div>
              </div>
              <span className="t-small">{i.status === 'new' ? 'חדש' : i.status === 'replied' ? 'נענה' : 'ארכיון'}</span>
            </button>
          ))}
        </div>
        <div className="admin-mod-detail admin-mod-detail-wide">
          {selected ? (
            <>
              <h3 className="admin-h3" style={{ marginTop: 0 }}>{selected.subject}</h3>
              <div className="t-small" style={{ color: 'var(--text-3)' }}>
                <strong>{selected.name}</strong> · {selected.email} · {selected.phone}
              </div>
              <div className="card card-pad" style={{ marginTop: 16, background: 'var(--bg-3)', padding: 18 }}>{selected.message}</div>
              <h4 className="admin-h3">מענה</h4>
              <textarea className="input" rows={8} value={reply} onChange={e => setReply(e.target.value)} placeholder="כתב מענה..."></textarea>
              <div className="admin-mod-actions">
                <button className="btn btn-warm" onClick={() => { setStatus(selected.id, 'replied'); setReply(''); }}>שלח מענה</button>
                <button className="btn btn-ghost" onClick={() => setStatus(selected.id, 'archived')}>ארכיון</button>
              </div>
            </>
          ) : (
            <div className="empty-state">בחר פנייה מהרשימה.</div>
          )}
        </div>
      </div>
    </div>
  );
}

function UsersTab({ users, setUsers }: { users: User[]; setUsers: (u: User[]) => void }) {
  const setRole = (id: string, role: string) => setUsers(users.map(u => u.id === id ? { ...u, role } : u));
  const setGender = (id: string, gender: string) => setUsers(users.map(u => u.id === id ? { ...u, gender } : u));

  return (
    <div>
      <h2 className="admin-h2">הרשאות משתמשים</h2>
      <div className="admin-table">
        <div className="admin-tr admin-th admin-tr-users">
          <span>שם</span><span>אימייל</span><span>תפקיד</span><span>מגדר</span><span></span>
        </div>
        {users.map(u => (
          <div key={u.id} className="admin-tr admin-tr-users">
            <span><strong>{u.fullName}</strong></span>
            <span className="t-small">{u.email}</span>
            <span>
              <select className="input input-sm" value={u.role} onChange={e => setRole(u.id, e.target.value)}>
                <option value="visitor">מבקר</option>
                <option value="owner">בעל עסק</option>
                <option value="editor">עורך</option>
                <option value="admin">מנהל</option>
              </select>
            </span>
            <span>
              <select className="input input-sm" value={u.gender} onChange={e => setGender(u.id, e.target.value)}>
                <option value="male">זכר</option>
                <option value="female">נקבה</option>
                <option value="unspecified">לא צוין</option>
              </select>
            </span>
            <span className="t-small" style={{ color: 'var(--text-3)' }}>
              {new Date(u.createdAt).toLocaleDateString('he-IL')}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function AdsTab({ ads, setAds }: { ads: Ad[]; setAds: (a: Ad[]) => void }) {
  const setStatus = (id: string, status: string) => setAds(ads.map(a => a.id === id ? { ...a, status } : a));

  return (
    <div>
      <div className="admin-section-head">
        <h2 className="admin-h2" style={{ margin: 0 }}>ניהול פרסומות</h2>
        <button className="btn btn-warm btn-sm">+ פרסומת חדשה</button>
      </div>
      <div className="admin-table">
        <div className="admin-tr admin-th admin-tr-ads">
          <span>מפרסם</span><span>מיקום</span><span>חשיפות</span><span>קליקים</span><span>CTR</span><span>סטטוס</span><span></span>
        </div>
        {ads.map(a => (
          <div key={a.id} className="admin-tr admin-tr-ads">
            <span><strong>{a.advertiser}</strong><div className="t-small" style={{ color: 'var(--text-3)' }}>{a.kind}</div></span>
            <span className="t-small">{a.placement}</span>
            <span className="t-mono">{a.impressions.toLocaleString()}</span>
            <span className="t-mono">{a.clicks.toLocaleString()}</span>
            <span className="t-mono">{a.ctr}</span>
            <span><span className={`chip chip-${a.status === 'active' ? 'teal' : a.status === 'pending' ? 'warm' : 'outline'}`}>
              {a.status === 'active' ? 'פעילה' : a.status === 'pending' ? 'ממתינה' : 'מושהית'}
            </span></span>
            <span style={{ display: 'flex', gap: 6 }}>
              {a.status !== 'active' && <button className="btn btn-ghost btn-sm" onClick={() => setStatus(a.id, 'active')}>הפעל</button>}
              {a.status === 'active' && <button className="btn btn-ghost btn-sm" onClick={() => setStatus(a.id, 'paused')}>השהה</button>}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PodcastsTab({ series }: { series: Series[] }) {
  return (
    <div>
      <div className="admin-section-head">
        <h2 className="admin-h2" style={{ margin: 0 }}>ניהול פודקאסטים</h2>
        <button className="btn btn-warm btn-sm">+ פרק חדש</button>
      </div>
      {series.map(s => (
        <div key={s.id} className="card card-pad" style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <div>
              <div className="h-eyebrow">{s.episodes.length} פרקים · {s.views.toLocaleString()} השמעות</div>
              <h3 className="admin-h3" style={{ margin: '4px 0 0' }}>{s.title}</h3>
            </div>
          </div>
          <div className="admin-table">
            <div className="admin-tr admin-th admin-tr-eps">
              <span>פרק</span><span>כותרת</span><span>אורח</span><span>אורך</span><span>השמעות</span>
            </div>
            {s.episodes.map(e => (
              <div key={e.id} className="admin-tr admin-tr-eps">
                <span className="t-mono">{e.epNumber}</span>
                <span><strong>{e.title}</strong></span>
                <span className="t-small">{e.guest || '—'}</span>
                <span className="t-mono">{Math.floor(e.durationSec / 60)}:{String(e.durationSec % 60).padStart(2, '0')}</span>
                <span className="t-mono">{e.views.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
