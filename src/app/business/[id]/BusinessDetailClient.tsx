'use client';

import { useState } from 'react';
import Link from 'next/link';
import AdSlot from '@/components/AdSlot';
import HeartButton from '@/components/HeartButton';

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

interface Service { id: string; title: string; description: string; }
interface Product { id: string; name: string; price: string; }
interface BusinessHours { id: string; day: string; hours: string; }
interface GalleryImage { id: string; url: string; alt: string; }
interface Business {
  id: string; name: string; tagline: string; about: string; category: string;
  regions: string[]; phone: string; email: string; website: string; address: string;
  hearts: number; views: number; established: number; sponsored: boolean;
  services: Service[]; products: Product[]; hours: BusinessHours[];
  gallery: GalleryImage[];
}

function BizLogo({ biz, size = 56 }: { biz: Business; size?: number }) {
  const cat = CATEGORIES.find(c => c.id === biz.category);
  const initials = biz.name.split(' ').slice(0, 2).map((w: string) => w[0]).join('');
  const hue = cat?.hue ?? 200;
  return (
    <div style={{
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

interface Props {
  business: Business;
  related: { id: string; name: string; category: string; regions: string[] }[];
}

export default function BusinessDetailClient({ business, related }: Props) {
  const [activeTab, setActiveTab] = useState('about');
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [contactSent, setContactSent] = useState(false);

  const cat = CATEGORIES.find(c => c.id === business.category);
  const hue = cat?.hue ?? 200;

  const hoursMap: Record<string, string> = {};
  business.hours.forEach(h => { hoursMap[h.day] = h.hours; });

  const dayLabels: [string, string][] = [
    ['sun', 'יום א׳'], ['mon', 'יום ב׳'], ['tue', 'יום ג׳'],
    ['wed', 'יום ד׳'], ['thu', 'יום ה׳'], ['fri', 'יום ו׳'],
  ];

  return (
    <div className="biz-detail">
      <section className="biz-hero biz-hero-slim" style={{
        background: `linear-gradient(135deg, oklch(0.45 0.13 ${hue}), oklch(0.22 0.08 ${(hue + 30) % 360}))`,
      }}>
        <div className="page">
          <Link href="/community" className="biz-back">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: 20, height: 20 }}>
              <polyline points="15 6 9 12 15 18" />
            </svg>
            חזרה לקהילת העסקים
          </Link>
          <h1 className="biz-hero-title biz-hero-title-slim">{business.name}</h1>
          <p className="biz-hero-tag biz-hero-tag-slim">{business.tagline}</p>
        </div>
        <svg className="arch-divider" viewBox="0 0 1200 60" preserveAspectRatio="none">
          <path d="M0,60 C 200,0 400,40 600,20 C 800,0 1000,40 1200,60 Z" fill="var(--bg)" />
        </svg>
      </section>

      <div className="page">
        <div className="biz-detail-layout biz-detail-layout-v2">
          <div className="biz-detail-main">
            <nav className="biz-tabs">
              {[['about', 'אודות'], ['services', 'שירותים'], ['products', 'קטלוג'], ['gallery', 'גלריה'], ['hours', 'שעות ומיקום']].map(([id, l]) => (
                <button key={id} className={`biz-tab ${activeTab === id ? 'is-active' : ''}`} onClick={() => setActiveTab(id)}>{l}</button>
              ))}
            </nav>

            {activeTab === 'about' && (
              <div className="biz-section card card-pad">
                <h2 className="h-2" style={{ marginTop: 0 }}>אודות העסק</h2>
                <p className="t-body" style={{ fontSize: 16, lineHeight: 1.7 }}>{business.about}</p>
                <div className="divider"></div>
                <div className="biz-about-stats">
                  {[['שנת ייסוד', business.established], ['שירות משלוחים', 'כן · חינם מעל ₪200']].map(([l, v]) => (
                    <div key={String(l)} className="biz-about-stat">
                      <div className="t-small">{l}</div>
                      <div style={{ fontWeight: 600, marginTop: 4 }}>{v}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'services' && (
              <div className="biz-section">
                <h2 className="h-2">השירותים שלנו</h2>
                <div className="biz-services-grid">
                  {business.services.map((s, i) => (
                    <div key={s.id} className="card card-pad">
                      <div className="service-num t-mono">0{i + 1}</div>
                      <div className="h-3" style={{ marginBottom: 8 }}>{s.title}</div>
                      <p className="t-body" style={{ margin: 0 }}>{s.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'products' && (
              <div className="biz-section">
                <h2 className="h-2">קטלוג ומחירונים</h2>
                {business.products.length > 0 ? (
                  <div className="biz-products">
                    {business.products.map((p) => (
                      <div key={p.id} className="biz-product card">
                        <div className="biz-product-img" style={{ background: `linear-gradient(135deg, oklch(0.85 0.06 ${hue}), oklch(0.7 0.1 ${hue}))` }}>
                          <span className="t-tiny">תמונת מוצר</span>
                        </div>
                        <div style={{ padding: 16 }}>
                          <div style={{ fontWeight: 600 }}>{p.name}</div>
                          <div className="t-mono" style={{ color: 'var(--warm-deep)', fontSize: 18, fontWeight: 700, marginTop: 4 }}>{p.price}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="card card-pad" style={{ textAlign: 'center', padding: '48px 24px' }}>
                    <p className="t-body">העסק עדיין לא העלה קטלוג. לפרטים על מוצרים ושירותים — צור קשר ישיר.</p>
                    <a className="btn btn-primary" href={`tel:${business.phone}`} style={{ marginTop: 12, display: 'inline-flex' }}>צור קשר</a>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'gallery' && (
              <div className="biz-section">
                <h2 className="h-2">גלריית התמונות</h2>
                <div className="biz-gallery-main" style={{ background: `linear-gradient(135deg, oklch(0.7 0.1 ${hue}), oklch(0.45 0.12 ${hue}))` }}>
                  <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', color: 'rgba(255,255,255,0.7)' }}>
                    <span className="t-tiny">גלריה</span>
                  </div>
                </div>
                {business.gallery.length > 0 && (
                  <div className="biz-gallery-thumbs">
                    {business.gallery.map((img, i) => (
                      <button key={img.id}
                        className={`biz-gallery-thumb ${i === galleryIdx ? 'is-active' : ''}`}
                        onClick={() => setGalleryIdx(i)}
                        style={{ background: `linear-gradient(135deg, oklch(0.75 0.08 ${(hue + i * 40) % 360}), oklch(0.5 0.12 ${(hue + i * 40) % 360}))` }}>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'hours' && (
              <div className="biz-section">
                <div className="biz-hours-grid">
                  <div className="card card-pad">
                    <h3 className="h-3" style={{ marginTop: 0 }}>שעות פעילות</h3>
                    <div className="hours-list">
                      {dayLabels.map(([key, label]) => (
                        <div key={key} className="hours-row">
                          <span>{label}</span>
                          <span className="t-mono">{hoursMap[key] || 'סגור'}</span>
                        </div>
                      ))}
                      <div className="hours-row"><span>מוצ״ש</span><span className="t-mono">סגור</span></div>
                    </div>
                  </div>
                  <div className="card card-pad" style={{ padding: 0, overflow: 'hidden' }}>
                    <div className="biz-map">
                      <svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }}>
                        <rect width="400" height="280" fill="oklch(0.93 0.02 200)" />
                        <path d="M 0 140 L 400 140" stroke="white" strokeWidth="14" />
                        <path d="M 200 0 L 200 280" stroke="white" strokeWidth="10" />
                        <g transform="translate(200 140)">
                          <circle r="22" fill="var(--warm)" opacity="0.25" />
                          <circle r="14" fill="var(--warm)" opacity="0.5" />
                          <circle r="8" fill="var(--navy)" />
                          <circle r="3" fill="white" />
                        </g>
                      </svg>
                    </div>
                    <div style={{ padding: 16 }}>
                      <div style={{ fontWeight: 600 }}>{business.address}</div>
                      <div className="t-small">{business.regions[0]}</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="card card-pad" style={{ marginTop: 24 }}>
              <h3 className="h-3" style={{ marginTop: 0 }}>פנייה ישירה לעסק</h3>
              <p className="t-small" style={{ marginBottom: 16 }}>נשלח אליכם תוך 24 שעות.</p>
              {contactSent ? (
                <p className="t-body" style={{ color: 'var(--teal)' }}>הפנייה נשלחה! נחזור אליך בקרוב.</p>
              ) : (
                <>
                  <div className="form-grid">
                    <input className="input" placeholder="שמכם" value={contactName} onChange={e => setContactName(e.target.value)} />
                    <input className="input" placeholder="טלפון" value={contactPhone} onChange={e => setContactPhone(e.target.value)} />
                  </div>
                  <textarea className="textarea" placeholder="במה אנחנו יכולים לעזור?" rows={3} style={{ marginTop: 12 }} value={contactMsg} onChange={e => setContactMsg(e.target.value)} />
                  <button className="btn btn-primary" style={{ marginTop: 12 }} onClick={() => setContactSent(true)}>שלח</button>
                </>
              )}
            </div>
          </div>

          <aside className="biz-detail-aside biz-profile-panel">
            <div className="card card-pad biz-profile-card">
              <div className="biz-profile-logo">
                <BizLogo biz={business} size={96} />
              </div>
              <h2 className="biz-profile-name">{business.name}</h2>
              <div className="biz-profile-chips">
                <span className="chip chip-warm">{cat?.label}</span>
                {business.regions.map((r) => <span key={r} className="chip chip-outline">{r}</span>)}
              </div>
              <div className="biz-profile-stats">
                <div>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ height: '20px', width: '20px' }}>
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
                  </svg>
                  <strong>{business.views.toLocaleString()}</strong><span>צפיות</span>
                </div>
                <div>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ height: '20px', width: '20px' }}>
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                  <strong>{business.hearts}</strong><span>אוהבים</span>
                </div>
                <div>
                  <strong>{business.established}</strong><span>נוסד</span>
                </div>
              </div>
              <a className="biz-contact-row biz-contact-row-link" href={`tel:${business.phone}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 18, height: 18 }}>
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>{business.phone}</span>
              </a>
              <div className="biz-contact-row">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 18, height: 18 }}>
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
                </svg>
                <span>{business.email}</span>
              </div>
              {business.website && (
                <div className="biz-contact-row">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 18, height: 18 }}>
                    <circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                  <span>{business.website}</span>
                </div>
              )}
              <div className="biz-contact-row">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 18, height: 18 }}>
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
                </svg>
                <span>{business.address}</span>
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                <HeartButton targetType="business" targetId={business.id} initialCount={business.hearts} className="flex-1" showCount />
              </div>
            </div>

            <AdSlot kind="square" label="מקום למודעה בעמוד עסק" />

            {related.length > 0 && (
              <div className="card card-pad" style={{ marginTop: 16 }}>
                <h4 className="h-3" style={{ marginTop: 0 }}>עסקים דומים</h4>
                {related.map((b) => {
                  const rc = CATEGORIES.find(c => c.id === b.category);
                  const initials = b.name.split(' ').slice(0, 2).map((w: string) => w[0]).join('');
                  return (
                    <Link key={b.id} className="related-biz" href={`/business/${b.id}`}>
                      <div style={{ width: 40, height: 40, borderRadius: 10, background: `linear-gradient(135deg, oklch(0.72 0.12 ${rc?.hue ?? 200}), oklch(0.55 0.14 ${rc?.hue ?? 200}))`, color: 'white', display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: 13 }}>
                        {initials}
                      </div>
                      <div style={{ textAlign: 'right', flex: 1 }}>
                        <div style={{ fontWeight: 600, fontSize: 14 }}>{b.name}</div>
                        <div className="t-small">{b.regions[0]}</div>
                      </div>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ height: '30px', width: '30px' }}>
                        <polyline points="9 6 15 12 9 18" />
                      </svg>
                    </Link>
                  );
                })}
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
