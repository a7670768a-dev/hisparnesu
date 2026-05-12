'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', biz: '', phone: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/admin/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        phone: form.phone,
        subject: form.biz ? `בקשת הצטרפות - ${form.biz}` : 'פנייה מהאתר',
        message: form.message,
      }),
    });
    setSent(true);
  };

  return (
    <div className="contact-page">
      <section className="page-header arch-base">
        <div className="page">
          <div className="page-header-grid">
            <div>
              <div className="h-eyebrow" style={{ marginBottom: 12 }}>יצירת קשר</div>
              <h1 className="h-display">נשמח לשמוע מכם</h1>
              <p className="page-header-sub">שאלה, הצעה, הצטרפות, או רק רוצים להכיר — אנחנו זמינים בשבילכם.</p>
            </div>
          </div>
        </div>
        <svg className="arch-divider" viewBox="0 0 1200 60" preserveAspectRatio="none">
          <path d="M0,60 C 200,0 400,40 600,20 C 800,0 1000,40 1200,60 Z" fill="var(--bg)" />
        </svg>
      </section>

      <div className="page">
        <div className="contact-grid">
          <div className="contact-form card card-pad">
            {!sent ? (
              <form onSubmit={handleSubmit}>
                <h2 className="h-2" style={{ marginTop: 0 }}>בואו נתחיל</h2>
                <p className="t-body" style={{ marginBottom: 24 }}>ענו על כמה שאלות קצרות ואנחנו נחזור אליכם תוך 24 שעות.</p>
                <div className="form-grid">
                  <div className="field">
                    <label>שם מלא</label>
                    <input className="input" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div className="field">
                    <label>שם העסק</label>
                    <input className="input" value={form.biz} onChange={e => setForm({ ...form, biz: e.target.value })} />
                  </div>
                  <div className="field">
                    <label>טלפון</label>
                    <input className="input" required type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                  </div>
                  <div className="field">
                    <label>אימייל</label>
                    <input className="input" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                  </div>
                </div>
                <div className="field" style={{ marginTop: 16 }}>
                  <label>הודעה</label>
                  <textarea className="textarea" rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
                </div>
                <div style={{ marginTop: 24, display: 'flex', gap: 12 }}>
                  <button type="submit" className="btn btn-primary">שלחו הודעה</button>
                  <a href="tel:053-311-7676" className="btn btn-ghost">053-311-7676</a>
                </div>
              </form>
            ) : (
              <div style={{ padding: '40px 0', textAlign: 'center' }}>
                <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--warm-soft)', color: 'var(--warm-deep)', display: 'grid', placeItems: 'center', margin: '0 auto 18px' }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: 32, height: 32 }}>
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h2 className="h-2">הודעתכם נשלחה!</h2>
                <p className="t-body">נחזור אליכם תוך 24 שעות. בינתיים — שווה לרפרף בקהילת העסקים.</p>
              </div>
            )}
          </div>

          <div className="contact-info">
            <div className="card card-pad">
              <h3 className="h-3" style={{ marginTop: 0 }}>הנהלת האיגוד</h3>
              <div className="contact-row">
                <span style={{ color: 'var(--teal)' }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 20, height: 20 }}>
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <div><strong>053-311-7676</strong><small>אהרן גרטנהויז</small></div>
              </div>
              <div className="contact-row">
                <span style={{ color: 'var(--teal)' }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 20, height: 20 }}>
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
                  </svg>
                </span>
                <div><strong>office@hisparnesu.org</strong><small>מענה תוך 24 שעות</small></div>
              </div>
              <div className="contact-row">
                <span style={{ color: 'var(--teal)' }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 20, height: 20 }}>
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <div><strong>רח׳ התעשייה 14, אשדוד</strong><small>בתיאום מראש</small></div>
              </div>
            </div>

            <div className="card card-pad" style={{ marginTop: 16 }}>
              <h3 className="h-3" style={{ marginTop: 0 }}>שעות פעילות</h3>
              <div className="hours-list">
                {[['א׳-ה׳', '09:00 — 18:00'], ['ו׳', '08:30 — 13:00'], ['מוצ״ש', 'בתיאום מראש']].map(([d, h]) => (
                  <div key={d} className="hours-row"><span>{d}</span><span className="t-mono">{h}</span></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
