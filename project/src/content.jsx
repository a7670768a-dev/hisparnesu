// ============================================================
// Business Content (תוכן עסקי) — news-archive layout
// ============================================================
/* global React */
const { useState: useStateCo, useMemo: useMemoCo } = React;

function ContentCover({ cat, size }) {
  const data = window.HISPARNESU_DATA;
  const c = data.catById(cat);
  const hue = c ? c.hue : 200;
  return (
    <div className={`content-cover content-cover-${size || 'md'}`} style={{ background: `linear-gradient(135deg, oklch(0.55 0.12 ${hue}), oklch(0.32 0.08 ${hue + 30}))` }}>
      <svg viewBox="0 0 200 120" className="content-cover-pattern" preserveAspectRatio="none">
        <defs>
          <pattern id={'p' + cat + (size || 'md')} width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="7" cy="7" r="0.8" fill="white" opacity="0.4" />
          </pattern>
        </defs>
        <rect width="200" height="120" fill={'url(#p' + cat + (size || 'md') + ')'} />
      </svg>
      <div className="content-cover-cat">{c?.label}</div>
    </div>);

}

function ArticleMeta({ post, likedSet, toggleLike, compact }) {
  const data = window.HISPARNESU_DATA;
  const liked = likedSet.has('post:' + post.id);
  return (
    <div className={`art-meta ${compact ? 'art-meta-compact' : ''}`}>
      <span className="art-author">
        <span className="art-author-dot" style={{ background: `oklch(0.6 0.12 ${data.catById(post.cat)?.hue || 200})` }}>{post.author[0]}</span>
        <span>{post.author}</span>
      </span>
      <span className="art-dot">·</span>
      <span className="art-date">{post.date}</span>
      <span className="art-spacer"></span>
      <span className="view-pill view-pill-sm"><Icon.Eye />{post.reads.toLocaleString()}</span>
      <button className={`heart-btn heart-btn-sm ${liked ? 'is-liked' : ''}`} onClick={(e) => {e.stopPropagation();toggleLike('post:' + post.id);}}>
        <Icon.Heart filled={liked} />{post.hearts + (liked ? 1 : 0)}
      </button>
    </div>);

}

function ContentPage({ setRoute, viewerGender, viewerRole, likedSet, toggleLike, catParam }) {
  const data = window.HISPARNESU_DATA;
  const [search, setSearch] = useStateCo('');
  const [composeOpen, setComposeOpen] = useStateCo(false);

  const allPublished = useMemoCo(() => {
    return data.CONTENT_POSTS.
    filter((p) => p.status === 'published').
    filter((p) => data.visibleTo(p.audience, viewerGender));
  }, [viewerGender]);

  const visible = useMemoCo(() => {
    if (!search.trim()) return allPublished;
    const q = search.toLowerCase();
    return allPublished.filter((p) =>
    p.title.toLowerCase().includes(q) ||
    p.excerpt.toLowerCase().includes(q) ||
    p.author.toLowerCase().includes(q)
    );
  }, [allPublished, search]);

  const isOwner = viewerRole === 'owner';

  // === Category archive view ===
  if (catParam) {
    const c = data.catById(catParam);
    if (!c) return <div className="page" style={{ padding: 60 }}><h2>קטגוריה לא נמצאה</h2></div>;
    const inCat = allPublished.
    filter((p) => p.cat === catParam).
    filter((p) => !search.trim() || p.title.toLowerCase().includes(search.toLowerCase()) || p.excerpt.toLowerCase().includes(search.toLowerCase()));

    return (
      <div className="content-page">
        <div className="cat-archive-head" style={{ '--cat-hue': c.hue }}>
          <div className="page">
            <button className="biz-back" onClick={() => setRoute('content')}>
              <Icon.ChevronRight /> חזרה לתוכן עסקי
            </button>
            <div className="h-eyebrow" style={{ marginTop: 20 }}>קטגוריה</div>
            <h1 className="cat-archive-title">{c.label}</h1>
            <p className="cat-archive-sub">{inCat.length} מאמרים מפורסמים בקטגוריה זו</p>
          </div>
        </div>
        <div className="page">
          <div className="content-cat-toolbar">
            <div className="podcasts-search-wrap" style={{ maxWidth: 480 }}>
              <Icon.Search />
              <input className="podcasts-search" placeholder={`חיפוש בקטגוריית ${c.label}...`}
              value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
          </div>

          <div className="cat-archive-grid">
            {inCat.map((post, idx) =>
            <React.Fragment key={post.id}>
              <article className="cat-card" onClick={() => setRoute('post/' + post.id)}>
                <ContentCover cat={post.cat} size="sm" />
                <div className="cat-card-body">
                  <h3 className="cat-card-title">{post.title}</h3>
                  <p className="cat-card-excerpt">{post.excerpt}</p>
                  <ArticleMeta post={post} likedSet={likedSet} toggleLike={toggleLike} compact />
                </div>
              </article>
              {((idx + 1) % 4 === 0) &&
                <article className="cat-card cat-card-ad">
                  <span className="ad-tag">פרסומת</span>
                  <div className="cat-card-ad-inner">
                    <div className="cat-card-ad-eyebrow">מקודם · עסק בקהילה</div>
                    <div className="cat-card-ad-title">פרסם את העסק שלך כאן</div>
                    <div className="cat-card-ad-cta">לפרטים →</div>
                  </div>
                </article>
              }
            </React.Fragment>
            )}
            {inCat.length === 0 &&
            <div className="empty-state" style={{ gridColumn: '1/-1' }}>לא נמצאו מאמרים מתאימים.</div>
            }
          </div>
        </div>
      </div>);

  }

  // === Main archive (news layout) ===
  // Featured = top reads
  const sorted = [...visible].sort((a, b) => b.reads - a.reads);
  const featured = sorted[0];
  const sideBig = sorted.slice(1, 4); // 3 secondary leads
  const ticker = sorted.slice(4, 7); // 3 picks for ticker
  const usedIds = new Set([featured?.id, ...sideBig.map((p) => p.id), ...ticker.map((p) => p.id)]);

  // Group ALL visible posts by category (repeats with top block are OK — like real news sites)
  const catSections = data.CATEGORIES.
  map((c) => {
    const inCat = visible.filter((p) => p.cat === c.id).sort((a, b) => b.reads - a.reads);
    return {
      cat: c,
      posts: inCat.slice(0, 2),
      total: allPublished.filter((p) => p.cat === c.id).length
    };
  }).
  filter((s) => s.posts.length > 0);

  return (
    <div className="content-page content-news">
      {/* Slim hero */}
      <div className="content-news-head">
        <div className="page">
          <div className="content-news-head-row">
            <div className="content-news-brand" data-comment-anchor="d58faf99e1-div-150-13">
              <img src="assets/logo-busy.png" alt="ביזי" className="content-news-brand-logo" />
              <div>
                <div className="h-eyebrow">תוכן עסקי</div>
                <h1 className="content-news-title">איגוד התפרנסו</h1>
                <p className="content-news-sub">{allPublished.length} מאמרים · ידע מעשי שעובר אישור עורך לפני פרסום</p>
              </div>
            </div>
            <div className="content-news-actions">
              <div className="podcasts-search-wrap content-news-search">
                <Icon.Search />
                <input className="podcasts-search" placeholder="חיפוש בכל הארכיון..." value={search} onChange={(e) => setSearch(e.target.value)} />
              </div>
              {isOwner &&
              <button className="btn btn-warm" onClick={() => setComposeOpen(true)}>
                  <Icon.Edit /> כתיבת מאמר
                </button>
              }
            </div>
          </div>
        </div>
      </div>

      <div className="page">
        {/* Audience notice */}
        {viewerGender === 'female' &&
        <div className="audience-notice" style={{ marginTop: 20 }}>
            <Icon.Eye /> את צופה בתוכן שמתאים לנשים בלבד. תוכן שמיועד לגברים מוסתר.
          </div>
        }
        {viewerGender === 'male' &&
        <div className="audience-notice" style={{ marginTop: 20 }}>
            <Icon.Eye /> אתה צופה בתוכן שמתאים לגברים בלבד. תוכן שמיועד לנשים מוסתר.
          </div>
        }

        {/* === Top news block === */}
        {featured &&
        <div className="news-top">
            <article className="news-lead" onClick={() => setRoute('post/' + featured.id)}>
              <ContentCover cat={featured.cat} size="lg" />
              <div className="news-lead-body">
                <div className="news-tag" onClick={(e) => {e.stopPropagation();setRoute('content/' + featured.cat);}}>
                  {data.catById(featured.cat)?.label}
                </div>
                <h2 className="news-lead-title">{featured.title}</h2>
                <p className="news-lead-excerpt">{featured.excerpt}</p>
                <ArticleMeta post={featured} likedSet={likedSet} toggleLike={toggleLike} />
              </div>
            </article>

            <aside className="news-side" data-comment-anchor="ec39283381-aside-199-13">
              {sideBig.map((post) =>
            <article key={post.id} className="news-side-card" onClick={() => setRoute('post/' + post.id)}>
                  <ContentCover cat={post.cat} size="xs" />
                  <div className="news-side-body">
                    <div className="news-tag news-tag-sm" onClick={(e) => {e.stopPropagation();setRoute('content/' + post.cat);}}>
                      {data.catById(post.cat)?.label}
                    </div>
                    <h3 className="news-side-title">{post.title}</h3>
                    <ArticleMeta post={post} likedSet={likedSet} toggleLike={toggleLike} compact />
                  </div>
                </article>
            )}
              <div style={{ marginTop: 4 }}>
                <SideAd kind="square" label="פרסם כאן" />
              </div>
            </aside>
          </div>
        }

        {/* === Ticker strip with Busy logo === */}
        {ticker.length > 0 &&
        <div className="news-ticker" data-comment-anchor="da70839732-div-218-11">
            <div className="news-ticker-main">
              <div className="news-ticker-label">
                <span className="news-ticker-dot"></span>
                <span>קריאות מעניינות</span>
              </div>
              <div className="news-ticker-list">
                {ticker.map((post, i) =>
              <button key={post.id} className="news-ticker-item" onClick={() => setRoute('post/' + post.id)}>
                    <div className="news-ticker-thumb">
                      <ContentCover cat={post.cat} size="xs" />
                    </div>
                    <div className="news-ticker-text">
                      <div className="news-ticker-cat">{data.catById(post.cat)?.label}</div>
                      <div className="news-ticker-title">{post.title}</div>
                    </div>
                  </button>
              )}
              </div>
            </div>

          </div>
        }

        {/* === Category sections === */}
        {catSections.map(({ cat, posts, total }) =>
        <section key={cat.id} className="news-section" style={{ '--cat-hue': cat.hue }}>
            <header className="news-section-head">
              <div className="news-section-titlewrap">
                <span className="news-section-bar"></span>
                <h2 className="news-section-title">{cat.label}</h2>
                <span className="news-section-count">{total} מאמרים</span>
              </div>
              <button className="news-section-more" onClick={() => setRoute('content/' + cat.id)}>
                עוד מקטגוריית {cat.label}
                <Icon.ChevronLeft />
              </button>
            </header>
            <div className="news-section-grid news-section-grid-2-full">
              {posts.map((post) =>
            <article key={post.id} className="news-sec-card news-sec-card-full" onClick={() => setRoute('post/' + post.id)}>
                  <ContentCover cat={post.cat} size="md" />
                  <div className="news-sec-body">
                    <h3 className="news-sec-title">{post.title}</h3>
                    <p className="news-sec-excerpt">{post.excerpt}</p>
                    <ArticleMeta post={post} likedSet={likedSet} toggleLike={toggleLike} />
                  </div>
                </article>
            )}
            </div>
          </section>
        )}

        {visible.length === 0 &&
        <div className="empty-state" style={{ margin: '60px 0' }}>
            <p>לא נמצא תוכן מתאים. נסו חיפוש אחר.</p>
          </div>
        }

        {/* Compose CTA at bottom for owners */}
        {isOwner &&
        <div className="content-compose-cta" style={{ marginTop: 40 }}>
            <div>
              <div className="h-eyebrow">בעל עסק?</div>
              <div style={{ fontWeight: 700, fontSize: 20, margin: '4px 0' }}>שתפו את הידע שלכם</div>
              <p className="t-small" style={{ margin: 0, color: 'var(--text-3)' }}>
                כתבו מאמר על התחום שלכם. אחרי שתגישו, הוא יעבור אישור עורך ויפורסם תוך 48 שעות.
              </p>
            </div>
            <button className="btn btn-warm" onClick={() => setComposeOpen(true)}>
              <Icon.Edit /> כתיבת מאמר
            </button>
          </div>
        }
      </div>

      {composeOpen && <ComposeModal onClose={() => setComposeOpen(false)} />}
    </div>);

}
window.ContentPage = ContentPage;

// ---------- Single post page ----------
function PostPage({ postId, setRoute, viewerGender, likedSet, toggleLike }) {
  const data = window.HISPARNESU_DATA;
  const post = data.contentById(postId);
  if (!post || post.status !== 'published') {
    return <div className="page" style={{ padding: 60 }}><h2>המאמר לא נמצא או ממתין לאישור</h2></div>;
  }
  if (!data.visibleTo(post.audience, viewerGender)) {
    return (
      <div className="page" style={{ padding: 60, textAlign: 'center' }}>
        <h2>המאמר מיועד לקהל אחר</h2>
        <p>על פי סיווג המגדר במערכת, המאמר הזה אינו זמין כרגע.</p>
        <button className="btn btn-teal" onClick={() => setRoute('content')}>חזרה לארכיון התוכן</button>
      </div>);

  }
  const biz = post.authorBizId ? data.bizById(post.authorBizId) : null;
  const liked = likedSet.has('post:' + post.id);
  const cat = data.catById(post.cat);
  // Related: same category, excluding self
  const related = data.CONTENT_POSTS.
  filter((p) => p.status === 'published' && p.id !== post.id && p.cat === post.cat).
  filter((p) => data.visibleTo(p.audience, viewerGender)).
  slice(0, 3);

  return (
    <div className="post-page">
      <article className="post-article">
        <div className="page">
          <button className="biz-back" onClick={() => setRoute('content')}>
            <Icon.ChevronRight /> חזרה לתוכן עסקי
          </button>
          <button className="news-tag" style={{ marginTop: 16 }} onClick={() => setRoute('content/' + post.cat)}>
            {cat?.label}
          </button>
          <h1 className="post-title">{post.title}</h1>
          <p className="post-lede">{post.excerpt}</p>

          <div className="post-meta">
            {biz ?
            <button className="guest-chip" onClick={() => setRoute('business/' + biz.id)}>
                <div className="guest-chip-logo">{biz.name.slice(0, 2)}</div>
                <div className="guest-chip-info">
                  <span className="guest-chip-label">נכתב על ידי</span>
                  <span className="guest-chip-name">{biz.name}</span>
                </div>
                <Icon.External />
              </button> :
            <span>נכתב על ידי {post.author}</span>}
            <span className="view-pill"><Icon.Eye /> {post.reads.toLocaleString()} קריאות</span>
            <button className={`heart-btn ${liked ? 'is-liked' : ''}`} onClick={() => toggleLike('post:' + post.id)}>
              <Icon.Heart filled={liked} /> {post.hearts + (liked ? 1 : 0)}
            </button>
            <span className="t-small" style={{ color: 'var(--text-3)' }}>{post.date}</span>
          </div>

          <div className="post-body">
            <p>{post.body}</p>
            {post.media && post.media.length > 0 &&
            <div className="post-media-grid">
                {post.media.map((m, i) =>
              <div key={i} className={`post-media post-media-${m.kind}`}>
                    {m.kind === 'video' && <div className="post-media-play"><Icon.Play /></div>}
                    <div className="post-media-label">{m.kind === 'video' ? '🎬 ' : '📷 '}{m.label}</div>
                  </div>
              )}
              </div>
            }
            <p>השיחה ממשיכה — אם יש לכם תגובה או שאלה, פנו אלינו דרך עמוד יצירת הקשר. אנחנו מקבלים כל פנייה ועונים תוך 48 שעות. תוכן זה הוא חלק מהיוזמה של איגוד התפרנסו לעודד בעלי עסקים לחלוק ידע.</p>
          </div>

          {related.length > 0 &&
          <section className="post-related">
              <header className="news-section-head" style={{ '--cat-hue': cat?.hue || 200 }}>
                <div className="news-section-titlewrap">
                  <span className="news-section-bar"></span>
                  <h2 className="news-section-title">עוד מקטגוריית {cat?.label}</h2>
                </div>
                <button className="news-section-more" onClick={() => setRoute('content/' + post.cat)}>
                  כל המאמרים <Icon.ChevronLeft />
                </button>
              </header>
              <div className="news-section-grid news-section-grid-3">
                {related.map((p) =>
              <article key={p.id} className="news-sec-card" onClick={() => setRoute('post/' + p.id)}>
                    <ContentCover cat={p.cat} size="sm" />
                    <div className="news-sec-body">
                      <h3 className="news-sec-title">{p.title}</h3>
                      <ArticleMeta post={p} likedSet={likedSet} toggleLike={toggleLike} compact />
                    </div>
                  </article>
              )}
              </div>
            </section>
          }
        </div>
      </article>
    </div>);

}
window.PostPage = PostPage;

// ---------- Compose modal ----------
function ComposeModal({ onClose }) {
  const data = window.HISPARNESU_DATA;
  const [step, setStep] = useStateCo(1);
  const [form, setForm] = useStateCo({
    title: '', excerpt: '', body: '', cat: 'food', audience: 'all', media: []
  });
  const [submitted, setSubmitted] = useStateCo(false);

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const addMedia = (kind) => update('media', [...form.media, { kind, label: kind === 'video' ? 'סרטון חדש' : 'תמונה חדשה' }]);
  const removeMedia = (i) => update('media', form.media.filter((_, j) => j !== i));

  if (submitted) {
    return (
      <div className="modal-backdrop" onClick={onClose}>
        <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
          <div style={{ textAlign: 'center', padding: '30px 0' }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>✓</div>
            <h2 className="h-2" style={{ marginBottom: 8 }}>המאמר נשלח לאישור</h2>
            <p className="t-body" style={{ marginBottom: 20, color: 'var(--text-3)' }}>
              העורכים יבדקו את המאמר תוך 48 שעות. תקבלו הודעה במייל כשהוא יפורסם.
            </p>
            <button className="btn btn-warm" onClick={onClose}>סגור</button>
          </div>
        </div>
      </div>);

  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel modal-wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <div className="h-eyebrow">כתיבת מאמר · שלב {step} מתוך 3</div>
            <h2 style={{ margin: '4px 0 0', fontSize: 22 }}>
              {step === 1 ? 'פרטי המאמר' : step === 2 ? 'תוכן' : 'מדיה ופרסום'}
            </h2>
          </div>
          <button className="modal-close" onClick={onClose}><Icon.X /></button>
        </div>

        <div className="modal-body">
          {step === 1 &&
          <div className="form-grid">
              <label className="form-field">
                <span>כותרת המאמר</span>
                <input className="input" value={form.title} onChange={(e) => update('title', e.target.value)} placeholder="לדוגמה: 5 טיפים לעסק קטן" />
              </label>
              <label className="form-field">
                <span>תקציר (יוצג בתצוגה המקדימה)</span>
                <textarea className="input" rows="3" value={form.excerpt} onChange={(e) => update('excerpt', e.target.value)} placeholder="משפט-שניים שמתארים על מה המאמר"></textarea>
              </label>
              <label className="form-field">
                <span>תחום</span>
                <select className="input" value={form.cat} onChange={(e) => update('cat', e.target.value)}>
                  {data.CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
                </select>
              </label>
              <label className="form-field">
                <span>קהל יעד</span>
                <div className="form-radios">
                  {['all', 'men', 'women'].map((a) =>
                <label key={a} className={`form-radio ${form.audience === a ? 'is-active' : ''}`}>
                      <input type="radio" name="aud" checked={form.audience === a} onChange={() => update('audience', a)} />
                      {a === 'all' ? 'לכל הקהילה' : a === 'men' ? 'גברים בלבד' : 'נשים בלבד'}
                    </label>
                )}
                </div>
                <span className="t-small" style={{ color: 'var(--text-3)' }}>אם המאמר מיועד לקהל ספציפי על פי מין, בחר כאן.</span>
              </label>
            </div>
          }
          {step === 2 &&
          <div className="form-grid">
              <label className="form-field">
                <span>גוף המאמר</span>
                <textarea className="input" rows="14" value={form.body} onChange={(e) => update('body', e.target.value)} placeholder="כתבו את המאמר המלא כאן..."></textarea>
                <span className="t-small" style={{ color: 'var(--text-3)' }}>תוכלו לערוך גם אחרי השליחה, אבל כל עריכה תחזיר את המאמר לאישור.</span>
              </label>
            </div>
          }
          {step === 3 &&
          <div className="form-grid">
              <div className="form-field">
                <span>תמונות וסרטונים</span>
                <div className="media-upload-row">
                  <button className="btn btn-ghost btn-sm" onClick={() => addMedia('image')}>
                    <Icon.Plus /> הוסף תמונה
                  </button>
                  <button className="btn btn-ghost btn-sm" onClick={() => addMedia('video')}>
                    <Icon.Plus /> הוסף סרטון
                  </button>
                </div>
                <div className="media-preview-grid">
                  {form.media.length === 0 &&
                <div className="media-empty">עדיין לא הוספתם מדיה. תוכלו להמשיך גם בלי.</div>
                }
                  {form.media.map((m, i) =>
                <div key={i} className={`post-media post-media-${m.kind}`}>
                      {m.kind === 'video' && <div className="post-media-play"><Icon.Play /></div>}
                      <div className="post-media-label">{m.kind === 'video' ? '🎬 ' : '📷 '}{m.label}</div>
                      <button className="media-remove" onClick={() => removeMedia(i)}><Icon.X /></button>
                    </div>
                )}
                </div>
              </div>
              <div className="compose-summary">
                <h4 className="h-3" style={{ marginTop: 0 }}>סיכום לפני שליחה</h4>
                <div className="summary-row"><span>כותרת:</span><strong>{form.title || '—'}</strong></div>
                <div className="summary-row"><span>תחום:</span><strong>{data.catById(form.cat)?.label}</strong></div>
                <div className="summary-row"><span>קהל יעד:</span><strong>{form.audience === 'all' ? 'הכל' : form.audience === 'men' ? 'גברים' : 'נשים'}</strong></div>
                <div className="summary-row"><span>מדיה:</span><strong>{form.media.length} פריטים</strong></div>
              </div>
            </div>
          }
        </div>

        <div className="modal-foot">
          {step > 1 && <button className="btn btn-ghost" onClick={() => setStep((s) => s - 1)}>חזור</button>}
          <div style={{ flex: 1 }}></div>
          {step < 3 ?
          <button className="btn btn-warm" onClick={() => setStep((s) => s + 1)} disabled={step === 1 && !form.title}>המשך</button> :

          <button className="btn btn-warm" onClick={() => setSubmitted(true)}>
              <Icon.Check /> שלח לאישור
            </button>
          }
        </div>
      </div>
    </div>);

}
window.ComposeModal = ComposeModal;