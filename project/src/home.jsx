// ============================================================
// Home page — about + vision + contact
// ============================================================
/* global React */
const { useState: useStateH } = React;

function HomePage({ setRoute }) {
  const data = window.HISPARNESU_DATA;
  return (
    <div className="home">
      {/* HERO */}
      <section className="home-hero arch-base">
        <div className="page home-hero-grid">
          <div className="home-hero-text">
            <div className="home-hero-eyebrow">
              <span className="dot" style={{background: 'var(--warm)'}}></span>
              איגוד העסקים של חסידי בעלזא · נוסד 2018
            </div>
            <h1 className="home-hero-title">
              הבית של אנ״ש
              <br/>
              <span className="home-hero-accent">לצמיחה עסקית</span>
            </h1>
            <p className="home-hero-sub">
              למעלה מ-450 בעלי עסקים מהקהילה החסידית פועלים יחד תחת קורת גג אחת —
              מקדמים זה את זה, נפגשים, לומדים, וקונים אחד אצל השני.
              כי כשהקהילה עובדת ביחד, כולנו מרוויחים.
            </p>
            <div className="home-hero-cta">
              <button className="btn btn-warm" onClick={()=>setRoute('contact')}>הצטרפות חינם</button>
              <button className="btn btn-ghost" onClick={()=>setRoute('community')}>לקהילת העסקים</button>
            </div>
            <div className="home-hero-stats">
              <div><strong>458</strong><span>חברים באיגוד</span></div>
              <div><strong>3,256</strong><span>עסקאות שנסגרו</span></div>
              <div><strong>189</strong><span>עסקאות בחודש</span></div>
            </div>
          </div>
          <div className="home-hero-visual">
            <div className="home-hero-card-stack">
              <div className="home-hero-card card-1">
                <img src="assets/brand-unity.png" alt=""/>
              </div>
              <div className="home-hero-card card-2">
                <div style={{padding: 20}}>
                  <div className="h-eyebrow">חדש</div>
                  <div style={{fontWeight: 700, fontSize: 18, margin: '6px 0 12px'}}>כנס נטו ביזנס הראשון התקיים באשדוד</div>
                  <button className="btn btn-teal btn-sm">להמשך קריאה</button>
                </div>
              </div>
              <div className="home-hero-card card-3">
                <div style={{padding: 18, display:'flex', gap: 12, alignItems:'center'}}>
                  <div style={{width: 40, height: 40, borderRadius: '50%', background: 'var(--warm)', display:'grid', placeItems:'center', color: 'var(--navy)'}}>
                    <Icon.Mic/>
                  </div>
                  <div>
                    <div style={{fontWeight: 600, fontSize: 14}}>פודקאסט שבועי</div>
                    <div style={{fontSize: 12, color: 'var(--text-3)'}}>פרק חדש כל יום שלישי</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <svg className="arch-divider" viewBox="0 0 1200 60" preserveAspectRatio="none">
          <path d="M0,60 C 200,0 400,40 600,20 C 800,0 1000,40 1200,60 Z" fill="var(--bg-2)"/>
        </svg>
      </section>

      {/* ABOUT */}
      <section className="home-about" style={{background: 'var(--bg-2)'}}>
        <div className="page">
          <div className="home-about-grid">
            <div>
              <div className="h-eyebrow">אודות האיגוד</div>
              <h2 className="h-1" style={{margin: '10px 0 18px'}}>התפרנסו זה מזה.<br/>פשוטו כמשמעו.</h2>
              <p className="t-body" style={{marginBottom: 14}}>
                דורות של מסחר יהודי נשענו על אמון, ערבות הדדית ויחסי אנושי.
                בעידן של שוק תחרותי ומורכב, נולדה יוזמה שמחזירה את הקהילה לעסקים.
              </p>
              <p className="t-body" style={{marginBottom: 14}}>
                <strong style={{color: 'var(--text)'}}>התפרנסו</strong> — איגוד העסקים של חסידי בעלזא,
                נועד לאחד את כוח העסקים בקהילה. ליצור רשת פנימית אמינה, ולבנות מערך תמיכה
                מקצועי מהעסק הקטן ועד החברה הגדולה.
              </p>
              <p className="t-body" style={{marginBottom: 18}}>
                כפי שאמר דוד המלך ע״ה: <em style={{color: 'var(--teal)'}}>״לכו והתפרנסו זה מזה״</em>
                — בשאיפה להקים עסקים ולנהל אותם במקצועיות, כדי לבנות כלכלה פנימית חזקה לכלל הקהילה.
              </p>
              <button className="btn btn-primary" onClick={()=>setRoute('contact')}>
                לפרטים נוספים על האיגוד
              </button>
            </div>
            <div className="home-about-pillars">
              {[
                { num: '01', t: 'אחדות עסקית', d: 'ריכוז כוחם של מאות עסקים למערכת משותפת היוצרת עוצמה אמיתית בשוק.' },
                { num: '02', t: 'צמיחה ורווחיות', d: 'כלים מקצועיים לקידום התייעלות, צמיחה והרחבת השוק לכל חבר באיגוד.' },
                { num: '03', t: 'קהילתיות כלכלית', d: 'עידוד מסחר פנימי, שיפור איכות החיים ושמירה על ההון בקהילה.' },
              ].map(p => (
                <div key={p.num} className="pillar">
                  <div className="pillar-num">{p.num}</div>
                  <div>
                    <div className="pillar-title">{p.t}</div>
                    <div className="pillar-desc">{p.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="home-services">
        <div className="page">
          <div style={{textAlign: 'center', marginBottom: 40}}>
            <div className="h-eyebrow">מה אנחנו עושים</div>
            <h2 className="h-1" style={{margin: '8px 0 12px'}}>שש זרועות פעילות. מטרה אחת.</h2>
            <p className="t-body" style={{maxWidth: 620, margin: '0 auto'}}>
              האיגוד פועל במספר חזיתות מקבילות — מליווי אישי של חברים, דרך פלטפורמה דיגיטלית מתקדמת, ועד כנסים, פודקאסט ומחקר.
            </p>
          </div>
          <div className="home-services-grid">
            {[
              { t: 'קהילת עסקים', d: 'אינדקס דיגיטלי של כל חברי האיגוד, עם סינון לפי תחום ואזור, וחישוב התאמה ללקוחות פוטנציאליים.' },
              { t: 'ריכוז כוח עסקי', d: 'הצעות מחיר משופרות לחברי האיגוד מספקים נבחרים — חשבונות, ביטוחים, שילוח ועוד.' },
              { t: 'מעטפת ליווי וייעוץ', d: 'ייעוץ אישי לחברים בנושאי שיווק, תמחור, מיתוג, וניהול עסקי — חינם לחברי איגוד.' },
              { t: 'כנסים ואירועים', d: 'כנסים שנתיים, מפגשי נטוורקינג, וכנס דגל "נטו ביזנס" — להזדמנויות חיבור בין חברים.' },
              { t: 'פודקאסט שבועי', d: 'תכנים מקצועיים שבועיים — שיחות עם יזמים, סדרות העמקה ופרקים קצרים על השאלות הבוערות.' },
              { t: 'מו"מ מרוכז', d: 'משאים ומתנים מרוכזים עם ספקים גדולים — להבטחת תנאים מועדפים לחברי האיגוד.' },
            ].map((s, i) => (
              <div key={i} className="service-card card">
                <div className="service-num t-mono">0{i+1}</div>
                <div className="h-3" style={{marginBottom: 8}}>{s.t}</div>
                <p className="t-body" style={{margin: 0, fontSize: 14}}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JOIN CTA */}
      <section className="home-join">
        <div className="page">
          <div className="home-join-card arch-base">
            <div className="home-join-content">
              <div className="h-eyebrow" style={{color: 'var(--warm)'}}>הצטרפות לאיגוד</div>
              <h2 className="h-display" style={{color: 'white', margin: '10px 0 16px'}}>
                בואו להיות חברים<br/>באיגוד העסקים של חסידי בעלזא
              </h2>
              <p style={{color: 'rgba(255,255,255,0.8)', fontSize: 17, maxWidth: 520, lineHeight: 1.55, marginBottom: 28}}>
                כל עסק נבדק כאמין ושירותי. קבלת מגוון הצעות מחיר וסחירים מומלצים. הצטרפו עוד היום לקהילה שבה כולם רוצים שתצליחו.
              </p>
              <div style={{display: 'flex', gap: 12, flexWrap: 'wrap'}}>
                <button className="btn btn-warm" onClick={()=>setRoute('contact')}>הצטרפות חינם</button>
                <button className="btn btn-ghost" style={{color: 'white', borderColor: 'rgba(255,255,255,0.3)'}} onClick={()=>setRoute('community')}>
                  לקהילת העסקים
                </button>
              </div>
            </div>
            <div className="home-join-benefits">
              {[
                'חשיפה במערכת הדיגיטלית', 'תוכן עסקי ברמה הכי גבוהה',
                'עמוד עסקי חינם', 'נטוורקינג קהילתי ייחודי',
                'משלוחים מהעסק עד בית הלקוח', 'ריכוז כוח צרכנות עסקית',
              ].map(b => (
                <div key={b} className="benefit-row">
                  <span className="benefit-check"><Icon.Check/></span>
                  {b}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
window.HomePage = HomePage;

// ============================================================
// Contact page
// ============================================================
function ContactPage() {
  const [form, setForm] = useStateH({ name: '', biz: '', phone: '', email: '', message: '' });
  const [sent, setSent] = useStateH(false);
  return (
    <div className="contact-page">
      <PageHeader
        eyebrow="יצירת קשר"
        title="נשמח לשמוע מכם"
        subtitle="שאלה, הצעה, הצטרפות, או רק רוצים להכיר — אנחנו זמינים בשבילכם."
      />
      <div className="page">
        <div className="contact-grid">
          <div className="contact-form card card-pad">
            {!sent ? (
              <form onSubmit={(e)=>{e.preventDefault(); setSent(true);}}>
                <h2 className="h-2" style={{marginTop: 0}}>בואו נתחיל</h2>
                <p className="t-body" style={{marginBottom: 24}}>ענו על כמה שאלות קצרות ואנחנו נחזור אליכם תוך 24 שעות.</p>
                <div className="form-grid">
                  <div className="field"><label>שם מלא</label><input className="input" required value={form.name} onChange={e=>setForm({...form, name: e.target.value})}/></div>
                  <div className="field"><label>שם העסק</label><input className="input" value={form.biz} onChange={e=>setForm({...form, biz: e.target.value})}/></div>
                  <div className="field"><label>טלפון</label><input className="input" required type="tel" value={form.phone} onChange={e=>setForm({...form, phone: e.target.value})}/></div>
                  <div className="field"><label>אימייל</label><input className="input" type="email" value={form.email} onChange={e=>setForm({...form, email: e.target.value})}/></div>
                </div>
                <div className="field" style={{marginTop: 16}}>
                  <label>הודעה</label>
                  <textarea className="textarea" rows="4" value={form.message} onChange={e=>setForm({...form, message: e.target.value})}/>
                </div>
                <div style={{marginTop: 24, display: 'flex', gap: 12}}>
                  <button type="submit" className="btn btn-primary">שלחו הודעה</button>
                  <button type="button" className="btn btn-ghost">לפעמים פשוט מתקשרים — 053-311-7676</button>
                </div>
              </form>
            ) : (
              <div style={{padding: '40px 0', textAlign: 'center'}}>
                <div style={{width: 64, height: 64, borderRadius: '50%', background: 'var(--warm-soft)', color: 'var(--warm-deep)', display: 'grid', placeItems: 'center', margin: '0 auto 18px'}}><Icon.Check/></div>
                <h2 className="h-2">הודעתכם נשלחה!</h2>
                <p className="t-body">נחזור אליכם תוך 24 שעות. בינתיים — שווה לרפרף בקהילת העסקים.</p>
              </div>
            )}
          </div>
          <div className="contact-info">
            <div className="card card-pad">
              <h3 className="h-3" style={{marginTop: 0}}>הנהלת האיגוד</h3>
              <div className="contact-row"><span style={{color: 'var(--teal)'}}><Icon.Phone/></span><div><strong>053-311-7676</strong><small>אהרן גרטנהויז</small></div></div>
              <div className="contact-row"><span style={{color: 'var(--teal)'}}><Icon.Mail/></span><div><strong>office@hisparnesu.org</strong><small>מענה תוך 24 שעות</small></div></div>
              <div className="contact-row"><span style={{color: 'var(--teal)'}}><Icon.Pin/></span><div><strong>רח׳ התעשייה 14, אשדוד</strong><small>בתיאום מראש</small></div></div>
            </div>
            <div className="card card-pad" style={{marginTop: 16}}>
              <h3 className="h-3" style={{marginTop: 0}}>שעות פעילות</h3>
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
window.ContactPage = ContactPage;
