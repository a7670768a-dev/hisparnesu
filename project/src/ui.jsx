// ============================================================
// Shared UI components — Header, Footer, AdSlots, BusinessCard
// ============================================================
/* global React */
const { useState, useEffect, useRef, useMemo } = React;

// ---------- Icon set ----------
const Icon = {
  Heart: ({ filled }) =>
  <svg viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" style={{ height: "20px", width: "20px" }}>
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>,

  Eye: () =>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ height: "20px", width: "20px" }}>
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
    </svg>,

  Phone: () =>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>,

  Mail: () =>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
    </svg>,

  Globe: () =>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>,

  Pin: () =>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
    </svg>,

  Calendar: () =>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
  </svg>,

  Clock: () =>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: "20px", height: "20px" }}>
      <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
    </svg>,

  Hash: () =>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ height: "14px", width: "14px" }}>
    <line x1="4" y1="9" x2="20" y2="9" /><line x1="4" y1="15" x2="20" y2="15" /><line x1="10" y1="3" x2="8" y2="21" /><line x1="16" y1="3" x2="14" y2="21" />
  </svg>,

  External: () =>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ height: "14px", width: "14px" }}>
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
  </svg>,

  Search: () =>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ height: "20px", width: "20px", strokeWidth: "2px", opacity: "2" }}>
      <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>,

  Filter: () =>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
    </svg>,

  Play: () =>
  <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4" /></svg>,

  Pause: () =>
  <svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" /></svg>,

  ChevronRight: () =>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 6 9 12 15 18" /></svg>,

  ChevronLeft: () =>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ height: "30px", width: "30px" }}><polyline points="9 6 15 12 9 18" /></svg>,

  ChevronDown: () =>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="6 9 12 15 18 9" /></svg>,

  WhatsApp: () =>
  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.6-.8-1.9-.9-.3-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.7-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.4-.3.3-1 1-1 2.4 0 1.4 1 2.7 1.1 2.9.1.2 2 3 4.8 4.2.7.3 1.2.4 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.6-.7 1.9-1.3.2-.6.2-1.2.2-1.3-.1-.2-.3-.2-.5-.3zM12 2C6.5 2 2 6.5 2 12c0 1.7.4 3.4 1.3 4.9L2 22l5.3-1.4c1.4.8 3 1.2 4.7 1.2 5.5 0 10-4.5 10-10S17.5 2 12 2z" /></svg>,

  Share: () =>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" /></svg>,

  Plus: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>,
  Trash: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /><path d="M10 11v6M14 11v6" /><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" /></svg>,
  Image: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="9" cy="9" r="2" fill="currentColor" stroke="none" /><path d="M21 15l-5-5L5 21" /></svg>,
  Upload: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></svg>,
  Check: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>,
  Mic: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" /><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4" /></svg>,
  X: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>,
  Download: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>,
  Edit: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
};
window.Icon = Icon;

// ---------- Header / Top bar ----------
function Header({ route, setRoute, role }) {
  const items = [
  { id: 'home', label: 'דף הבית' },
  { id: 'community', label: 'קהילת העסקים' },
  { id: 'content', label: 'תוכן עסקי' },
  { id: 'podcasts', label: 'פודקאסטים' },
  { id: 'contact', label: 'יצירת קשר' }];
  if (role === 'admin' || role === 'editor') items.push({ id: 'admin', label: 'ניהול' });

  const cur = route.split('/')[0];
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <a href="#home" className="brand" onClick={(e) => {e.preventDefault();setRoute('home');}}>
          <div className="brand-mark"><img src="assets/logo.png" alt="התפרנסו" /></div>
          <div className="brand-text">
            <strong>התפרנסו</strong>
            <small>איגוד העסקים החסידי</small>
          </div>
        </a>
        <nav className="nav">
          {items.map((it) =>
          <a key={it.id}
          href={`#${it.id}`}
          className={cur === it.id ? 'active' : ''}
          onClick={(e) => {e.preventDefault();setRoute(it.id);}}>
              {it.label}
            </a>
          )}
        </nav>
        <div className="top-actions">
          <button className="btn btn-warm btn-sm" onClick={() => setRoute('contact')}>הצטרפות חינם</button>
          <button className="user-chip" data-comment-anchor="e1d6c03fd3-div-112-11" onClick={() => window.dispatchEvent(new CustomEvent('open-profile'))}>
            <div className="avatar">אג</div>
            <span>אהרן ג.</span>
          </button>
        </div>
      </div>
    </header>);

}
window.Header = Header;

// ---------- Footer ----------
function Footer({ setRoute }) {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 18 }}>
            <img src="assets/logo.png" alt="" style={{ width: 56, filter: 'brightness(0) invert(1)' }} />
            <div>
              <div style={{ fontSize: 22, fontWeight: 700 }}>התפרנסו</div>
              <div style={{ fontSize: 12, opacity: 0.7, letterSpacing: '0.1em' }}>יוזמים אחדות עסקית</div>
            </div>
          </div>
          <p style={{ fontSize: 14, opacity: 0.75, lineHeight: 1.65, maxWidth: 360 }}>
            איגוד העסקים של חסידי בעלזא — תנועה כלכלית קהילתית שמייצרת חיבורים, תמיכה הדדית וצמיחה משותפת לבעלי עסקים בקהילה.
          </p>
        </div>
        <div>
          <h4>ניווט</h4>
          <ul>
            <li><a href="#home" onClick={(e) => {e.preventDefault();setRoute('home');}}>דף הבית</a></li>
            <li><a href="#community" onClick={(e) => {e.preventDefault();setRoute('community');}}>קהילת העסקים</a></li>
            <li><a href="#podcasts" onClick={(e) => {e.preventDefault();setRoute('podcasts');}}>פודקאסטים</a></li>
            <li><a href="#contact" onClick={(e) => {e.preventDefault();setRoute('contact');}}>צור קשר</a></li>
          </ul>
        </div>
        <div>
          <h4>לבעלי עסקים</h4>
          <ul>
            <li><a href="#contact" onClick={(e) => {e.preventDefault();setRoute('contact');}}>הצטרפות לאיגוד</a></li>
            <li><a href="#contact">פרסום באתר</a></li>
            <li><a href="#contact">מנוי לחבר</a></li>
            <li><a href="#contact">תקנון</a></li>
          </ul>
        </div>
        <div>
          <h4>צור קשר</h4>
          <ul>
            <li>053-311-7676</li>
            <li>office@hisparnesu.org</li>
            <li>רחוב התעשייה 14, אשדוד</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 התפרנסו — איגוד העסקים של חסידי בעלזא. כל הזכויות שמורות.</span>
        <span>נבנה על-ידי SHMILI</span>
      </div>
    </footer>);

}
window.Footer = Footer;

// ---------- Profile Modal ----------
function ProfileModal() {
  const [open, setOpen] = React.useState(false);
  const [tab, setTab] = React.useState('overview');
  React.useEffect(() => {
    const h = () => setOpen(true);
    window.addEventListener('open-profile', h);
    return () => window.removeEventListener('open-profile', h);
  }, []);
  React.useEffect(() => {
    if (!open) return;
    const k = (e) => {if (e.key === 'Escape') setOpen(false);};
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open]);
  if (!open) return null;
  return (
    <div className="profile-overlay" onClick={() => setOpen(false)}>
      <div className="profile-modal" onClick={(e) => e.stopPropagation()}>
        <button className="profile-close" onClick={() => setOpen(false)} aria-label="סגור">✕</button>
        <div className="profile-header">
          <div className="profile-avatar">אג</div>
          <div className="profile-id">
            <h2>אהרן גרטנהויז</h2>
            <p className="t-small">חבר איגוד מאז 2022 · מנהל איגוד</p>
            <div className="profile-chips">
              <span className="chip chip-warm">בעל עסק</span>
              <span className="chip chip-outline">מנוי פרימיום</span>
            </div>
          </div>
        </div>
        <nav className="profile-tabs">
          {[
          ['overview', 'סקירה'],
          ['businesses', 'העסקים שלי'],
          ['liked', 'מועדפים'],
          ['settings', 'הגדרות']].
          map(([id, label]) =>
          <button key={id} className={'profile-tab ' + (tab === id ? 'active' : '')} onClick={() => setTab(id)}>{label}</button>
          )}
        </nav>
        <div className="profile-body">
          {tab === 'overview' &&
          <div className="profile-grid">
              <div className="profile-stat"><strong>4</strong><span>עסקים פעילים</span></div>
              <div className="profile-stat"><strong>1,284</strong><span>צפיות החודש</span></div>
              <div className="profile-stat"><strong>47</strong><span>לבבות החודש</span></div>
              <div className="profile-stat"><strong>12</strong><span>פניות חדשות</span></div>
              <div className="profile-section">
                <h4>פעילות אחרונה</h4>
                <ul className="profile-feed">
                  <li><span>הזמנה חדשה התקבלה</span><time>לפני 2 שעות</time></li>
                  <li><span>שתי לחיצות "אהבתי" חדשות על העסק שלך</span><time>אתמול</time></li>
                  <li><span>פנייה חדשה דרך אתר האיגוד</span><time>אתמול</time></li>
                  <li><span>עידכון פרטי שעות פעילות נשמר</span><time>לפני 3 ימים</time></li>
                </ul>
              </div>
            </div>
          }
          {tab === 'businesses' &&
          <ul className="profile-biz-list">
              <li><strong>דפוס דיגיטלי מתקדם</strong><span>521 צפיות · 38 לבבות</span><button className="btn btn-ghost btn-sm">נהל</button></li>
              <li><strong>קייטרינג בעלזא</strong><span>847 צפיות · 62 לבבות</span><button className="btn btn-ghost btn-sm">נהל</button></li>
              <li><strong>סטודיו אורות</strong><span>312 צפיות · 14 לבבות</span><button className="btn btn-ghost btn-sm">נהל</button></li>
              <li><strong>שיווק דיגיטלי הוד</strong><span>198 צפיות · 9 לבבות</span><button className="btn btn-ghost btn-sm">נהל</button></li>
            </ul>
          }
          {tab === 'liked' &&
          <div className="profile-empty">
              <p>אין עדיין עסקים שמורים. לחצו על הלב בעמוד עסק כדי לשמור.</p>
            </div>
          }
          {tab === 'settings' &&
          <div className="profile-form">
              <label>שם מלא <input className="input" defaultValue="אהרן גרטנהויז" /></label>
              <label>אימייל <input className="input" defaultValue="aharon@hisparnesu.org" /></label>
              <label>טלפון <input className="input" defaultValue="053-311-7676" /></label>
              <label className="profile-toggle"><input type="checkbox" defaultChecked /> קבל התראות במייל</label>
              <label className="profile-toggle"><input type="checkbox" defaultChecked /> הופע בדף "בעלי עסקים מובילים"</label>
              <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                <button className="btn btn-primary btn-sm">שמירה</button>
                <button className="btn btn-ghost btn-sm">התנתקות</button>
              </div>
            </div>
          }
        </div>
      </div>
    </div>);

}
window.ProfileModal = ProfileModal;
function BizLogo({ biz, size = 56 }) {
  const cat = window.HISPARNESU_DATA.catById(biz.category);
  const initials = biz.name.split(' ').slice(0, 2).map((w) => w[0]).join('');
  const hue = cat?.hue ?? 200;
  return (
    <div className="biz-logo" style={{
      width: size, height: size,
      background: `linear-gradient(135deg, oklch(0.72 0.12 ${hue}), oklch(0.55 0.14 ${hue}))`,
      color: 'white',
      display: 'grid', placeItems: 'center',
      fontWeight: 700, fontSize: size * 0.32,
      fontFamily: "'Rubik', sans-serif",
      boxShadow: '0 4px 12px -4px rgba(0,0,0,0.25)'
    }}>{initials}</div>);

}
window.BizLogo = BizLogo;

// ---------- Business card ----------
function BusinessCard({ biz, onClick, isLiked, onToggleLike, onCategoryClick, sponsored }) {
  const cat = window.HISPARNESU_DATA.catById(biz.category);
  const hue = cat?.hue ?? 200;
  return (
    <article className="biz-card" data-sponsored={sponsored || biz.sponsored || undefined}>
      <div className="biz-card-banner" style={{
        background: `linear-gradient(135deg, oklch(0.55 0.13 ${hue}), oklch(0.32 0.09 ${(hue + 30) % 360}))`
      }}>
        {(sponsored || biz.sponsored) && <span className="biz-card-sponsor-tag">מקודם</span>}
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
          <button className="chip chip-clickable" style={{ background: `color-mix(in srgb, oklch(0.7 0.13 ${hue}) 18%, transparent)`, color: `oklch(0.35 0.13 ${hue})` }}
          onClick={(e) => {e.stopPropagation();onCategoryClick && onCategoryClick(biz.category);}}>{cat?.label}</button>
          {biz.regions.slice(0, 2).map((r) => <span key={r} className="chip chip-outline">{r}</span>)}
        </div>
        <p className="biz-card-tagline">{biz.tagline}</p>
        <div className="biz-card-meta">
          <div className="biz-card-stats">
            <span className="view-pill"><Icon.Eye />{biz.views.toLocaleString()}</span>
          </div>
          <span className="t-small" style={{ color: 'var(--text-3)' }}>{biz.hearts + (isLiked ? 1 : 0)} אוהבים</span>
        </div>
        <button
          className={`biz-card-heart-bar ${isLiked ? 'is-liked' : ''}`}
          onClick={(e) => {e.stopPropagation();onToggleLike(biz.id);}}>
          <Icon.Heart filled={isLiked} /> {isLiked ? 'אהוב' : 'סמן כאהוב'}
        </button>
        <button className="biz-card-cta" onClick={() => onClick(biz)}>
          לעמוד העסק
          <Icon.ChevronLeft />
        </button>
      </div>
    </article>);

}
window.BusinessCard = BusinessCard;

// ---------- Ad slots ----------
function SideAd({ kind = 'square', label = 'מודעה' }) {
  if (kind === 'sponsor-biz') {
    return (
      <div className="ad-sponsored" data-comment-anchor="1b659a27e9-div-244-7">
        <span className="ad-tag">ממומן</span>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 12 }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: 'linear-gradient(135deg, var(--navy), var(--teal))', display: 'grid', placeItems: 'center', color: 'white', fontWeight: 700 }}>מק</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>מטעמי הקהילה</div>
            <div style={{ fontSize: 12, color: 'var(--text-3)' }}>קייטרינג חסידי</div>
          </div>
        </div>
        <p style={{ margin: '8px 0 12px', fontSize: 13, color: 'var(--text-2)', lineHeight: 1.55 }}>
          הזמינו עד יום חמישי וקבלו 10% הנחה על תפריט שבת לאירוע משפחתי.
        </p>
        <button className="btn btn-warm btn-sm" style={{ width: '100%' }}>לעמוד העסק</button>
      </div>);

  }
  const sizes = {
    square: { w: '100%', h: 280, tag: '300×280' },
    tall: { w: '100%', h: 420, tag: '300×600' },
    skyscraper: { w: '100%', h: 600, tag: '160×600' },
    banner: { w: '100%', h: 120, tag: '728×120' }
  };
  const s = sizes[kind] || sizes.square;
  return (
    <div className="ad-slot" style={{ height: s.h }}>
      <span className="ad-tag">פרסומת · {s.tag}</span>
      <strong>{label}</strong>
      <p>מקום למודעה ממומנת</p>
    </div>);

}
window.SideAd = SideAd;

// ---------- Page header strip ----------
function PageHeader({ title, subtitle, eyebrow, stat, motif }) {
  return (
    <section className="page-header arch-base">
      <div className="page">
        <div className="page-header-grid">
          <div>
            {eyebrow && <div className="h-eyebrow" style={{ marginBottom: 12 }}>{eyebrow}</div>}
            <h1 className="h-display">{title}</h1>
            {subtitle && <p className="page-header-sub">{subtitle}</p>}
          </div>
          {stat &&
          <div className="page-header-stat">
              <div className="page-header-stat-num">{stat.value}</div>
              <div className="page-header-stat-label">{stat.label}</div>
            </div>
          }
        </div>
      </div>
      <svg className="arch-divider" viewBox="0 0 1200 60" preserveAspectRatio="none">
        <path d="M0,60 C 200,0 400,40 600,20 C 800,0 1000,40 1200,60 Z" fill="var(--bg)" />
      </svg>
    </section>);

}
window.PageHeader = PageHeader;

// ---------- Toast ----------
function useToast() {
  const [toast, setToast] = useState(null);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);
  const node = toast ?
  <div className="toast">{toast}</div> :
  null;
  return [node, setToast];
}
window.useToast = useToast;