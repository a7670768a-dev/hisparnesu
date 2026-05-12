import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 18 }}>
            <Image src="/assets/logo.png" alt="" width={56} height={56} style={{ filter: 'brightness(0) invert(1)' }} />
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
            <li><Link href="/">דף הבית</Link></li>
            <li><Link href="/community">קהילת העסקים</Link></li>
            <li><Link href="/podcasts">פודקאסטים</Link></li>
            <li><Link href="/contact">צור קשר</Link></li>
          </ul>
        </div>
        <div>
          <h4>לבעלי עסקים</h4>
          <ul>
            <li><Link href="/contact">הצטרפות לאיגוד</Link></li>
            <li><Link href="/contact">פרסום באתר</Link></li>
            <li><Link href="/contact">מנוי לחבר</Link></li>
            <li><Link href="/contact">תקנון</Link></li>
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
    </footer>
  );
}
