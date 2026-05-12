import Link from 'next/link';
import Image from 'next/image';

export default function HomePage() {
  const pillars = [
    { num: '01', t: 'אחדות עסקית', d: 'ריכוז כוחם של מאות עסקים למערכת משותפת היוצרת עוצמה אמיתית בשוק.' },
    { num: '02', t: 'צמיחה ורווחיות', d: 'כלים מקצועיים לקידום התייעלות, צמיחה והרחבת השוק לכל חבר באיגוד.' },
    { num: '03', t: 'קהילתיות כלכלית', d: 'עידוד מסחר פנימי, שיפור איכות החיים ושמירה על ההון בקהילה.' },
  ];

  const services = [
    { t: 'קהילת עסקים', d: 'אינדקס דיגיטלי של כל חברי האיגוד, עם סינון לפי תחום ואזור, וחישוב התאמה ללקוחות פוטנציאליים.' },
    { t: 'ריכוז כוח עסקי', d: 'הצעות מחיר משופרות לחברי האיגוד מספקים נבחרים — חשבונות, ביטוחים, שילוח ועוד.' },
    { t: 'מעטפת ליווי וייעוץ', d: 'ייעוץ אישי לחברים בנושאי שיווק, תמחור, מיתוג, וניהול עסקי — חינם לחברי איגוד.' },
    { t: 'כנסים ואירועים', d: 'כנסים שנתיים, מפגשי נטוורקינג, וכנס דגל "נטו ביזנס" — להזדמנויות חיבור בין חברים.' },
    { t: 'פודקאסט שבועי', d: 'תכנים מקצועיים שבועיים — שיחות עם יזמים, סדרות העמקה ופרקים קצרים על השאלות הבוערות.' },
    { t: 'מו"מ מרוכז', d: 'משאים ומתנים מרוכזים עם ספקים גדולים — להבטחת תנאים מועדפים לחברי האיגוד.' },
  ];

  const benefits = [
    'חשיפה במערכת הדיגיטלית', 'תוכן עסקי ברמה הכי גבוהה',
    'עמוד עסקי חינם', 'נטוורקינג קהילתי ייחודי',
    'משלוחים מהעסק עד בית הלקוח', 'ריכוז כוח צרכנות עסקית',
  ];

  return (
    <div className="home">
      {/* HERO */}
      <section className="home-hero arch-base">
        <div className="page home-hero-grid">
          <div className="home-hero-text">
            <div className="home-hero-eyebrow">
              <span className="dot" style={{ background: 'var(--warm)' }}></span>
              איגוד העסקים של חסידי בעלזא · נוסד 2018
            </div>
            <h1 className="home-hero-title">
              הבית של אנ״ש
              <br />
              <span className="home-hero-accent">לצמיחה עסקית</span>
            </h1>
            <p className="home-hero-sub">
              למעלה מ-450 בעלי עסקים מהקהילה החסידית פועלים יחד תחת קורת גג אחת —
              מקדמים זה את זה, נפגשים, לומדים, וקונים אחד אצל השני.
              כי כשהקהילה עובדת ביחד, כולנו מרוויחים.
            </p>
            <div className="home-hero-cta">
              <Link href="/contact" className="btn btn-warm">הצטרפות חינם</Link>
              <Link href="/community" className="btn btn-ghost">לקהילת העסקים</Link>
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
                <Image src="/assets/brand-unity.png" alt="" width={300} height={220} />
              </div>
              <div className="home-hero-card card-2">
                <div style={{ padding: 20 }}>
                  <div className="h-eyebrow">חדש</div>
                  <div style={{ fontWeight: 700, fontSize: 18, margin: '6px 0 12px' }}>כנס נטו ביזנס הראשון התקיים באשדוד</div>
                  <Link href="/content" className="btn btn-teal btn-sm">להמשך קריאה</Link>
                </div>
              </div>
              <div className="home-hero-card card-3">
                <div style={{ padding: 18, display: 'flex', gap: 12, alignItems: 'center' }}>
                  <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--warm)', display: 'grid', placeItems: 'center', color: 'var(--navy)' }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 20, height: 20 }}>
                      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                      <path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4" />
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>פודקאסט שבועי</div>
                    <div style={{ fontSize: 12, color: 'var(--text-3)' }}>פרק חדש כל יום שלישי</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <svg className="arch-divider" viewBox="0 0 1200 60" preserveAspectRatio="none">
          <path d="M0,60 C 200,0 400,40 600,20 C 800,0 1000,40 1200,60 Z" fill="var(--bg-2)" />
        </svg>
      </section>

      {/* ABOUT */}
      <section className="home-about" style={{ background: 'var(--bg-2)' }}>
        <div className="page">
          <div className="home-about-grid">
            <div>
              <div className="h-eyebrow">אודות האיגוד</div>
              <h2 className="h-1" style={{ margin: '10px 0 18px' }}>התפרנסו זה מזה.<br />פשוטו כמשמעו.</h2>
              <p className="t-body" style={{ marginBottom: 14 }}>
                דורות של מסחר יהודי נשענו על אמון, ערבות הדדית ויחסי אנושי.
                בעידן של שוק תחרותי ומורכב, נולדה יוזמה שמחזירה את הקהילה לעסקים.
              </p>
              <p className="t-body" style={{ marginBottom: 14 }}>
                <strong style={{ color: 'var(--text)' }}>התפרנסו</strong> — איגוד העסקים של חסידי בעלזא,
                נועד לאחד את כוח העסקים בקהילה. ליצור רשת פנימית אמינה, ולבנות מערך תמיכה
                מקצועי מהעסק הקטן ועד החברה הגדולה.
              </p>
              <p className="t-body" style={{ marginBottom: 18 }}>
                כפי שאמר דוד המלך ע״ה: <em style={{ color: 'var(--teal)' }}>״לכו והתפרנסו זה מזה״</em>
                — בשאיפה להקים עסקים ולנהל אותם במקצועיות, כדי לבנות כלכלה פנימית חזקה לכלל הקהילה.
              </p>
              <Link href="/contact" className="btn btn-primary">לפרטים נוספים על האיגוד</Link>
            </div>
            <div className="home-about-pillars">
              {pillars.map((p) => (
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

      {/* SERVICES */}
      <section className="home-services">
        <div className="page">
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <div className="h-eyebrow">מה אנחנו עושים</div>
            <h2 className="h-1" style={{ margin: '8px 0 12px' }}>שש זרועות פעילות. מטרה אחת.</h2>
            <p className="t-body" style={{ maxWidth: 620, margin: '0 auto' }}>
              האיגוד פועל במספר חזיתות מקבילות — מליווי אישי של חברים, דרך פלטפורמה דיגיטלית מתקדמת, ועד כנסים, פודקאסט ומחקר.
            </p>
          </div>
          <div className="home-services-grid">
            {services.map((s, i) => (
              <div key={i} className="service-card card">
                <div className="service-num t-mono">0{i + 1}</div>
                <div className="h-3" style={{ marginBottom: 8 }}>{s.t}</div>
                <p className="t-body" style={{ margin: 0, fontSize: 14 }}>{s.d}</p>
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
              <div className="h-eyebrow" style={{ color: 'var(--warm)' }}>הצטרפות לאיגוד</div>
              <h2 className="h-display" style={{ color: 'white', margin: '10px 0 16px' }}>
                בואו להיות חברים<br />באיגוד העסקים של חסידי בעלזא
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 17, maxWidth: 520, lineHeight: 1.55, marginBottom: 28 }}>
                כל עסק נבדק כאמין ושירותי. קבלת מגוון הצעות מחיר וסחירים מומלצים. הצטרפו עוד היום לקהילה שבה כולם רוצים שתצליחו.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link href="/contact" className="btn btn-warm">הצטרפות חינם</Link>
                <Link href="/community" className="btn btn-ghost" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.3)' }}>
                  לקהילת העסקים
                </Link>
              </div>
            </div>
            <div className="home-join-benefits">
              {benefits.map((b) => (
                <div key={b} className="benefit-row">
                  <span className="benefit-check">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: 16, height: 16 }}>
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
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
