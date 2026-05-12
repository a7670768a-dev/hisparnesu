interface AdSlotProps {
  kind?: 'square' | 'tall' | 'skyscraper' | 'banner' | 'sponsor-biz';
  label?: string;
}

export default function AdSlot({ kind = 'square', label = 'מודעה' }: AdSlotProps) {
  if (kind === 'sponsor-biz') {
    return (
      <div className="ad-sponsored">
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
      </div>
    );
  }

  const sizes: Record<string, { h: number; tag: string }> = {
    square: { h: 280, tag: '300×280' },
    tall: { h: 420, tag: '300×600' },
    skyscraper: { h: 600, tag: '160×600' },
    banner: { h: 120, tag: '728×120' },
  };

  const s = sizes[kind] || sizes.square;

  return (
    <div className="ad-slot" style={{ height: s.h }}>
      <span className="ad-tag">פרסומת · {s.tag}</span>
      <strong>{label}</strong>
      <p>מקום למודעה ממומנת</p>
    </div>
  );
}
