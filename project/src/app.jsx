// ============================================================
// App shell — router + state + Tweaks panel
// ============================================================
/* global React, ReactDOM, useTweaks, TweaksPanel, TweakSection, TweakRadio, TweakToggle, TweakSelect, TweakColor */
const { useState: useStateA, useEffect: useEffectA } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "light",
  "variant": "conservative",
  "gridCols": 3,
  "logoShape": "round",
  "userRole": "visitor",
  "userGender": "male"
}/*EDITMODE-END*/;

function App() {
  const [route, _setRoute] = useStateA(() => (window.location.hash.replace('#', '') || 'home'));
  const setRoute = (r) => { window.location.hash = r; };
  useEffectA(() => {
    const h = () => _setRoute(window.location.hash.replace('#', '') || 'home');
    window.addEventListener('hashchange', h);
    return () => window.removeEventListener('hashchange', h);
  }, []);
  useEffectA(() => { window.scrollTo({top: 0, behavior: 'auto'}); }, [route]);

  const [likedSet, setLikedSet] = useStateA(() => {
    try { return new Set(JSON.parse(localStorage.getItem('hisparnesu:liked') || '[]')); }
    catch { return new Set(); }
  });
  const toggleLike = (id) => {
    const next = new Set(likedSet);
    if (next.has(id)) next.delete(id); else next.add(id);
    setLikedSet(next);
    localStorage.setItem('hisparnesu:liked', JSON.stringify([...next]));
  };

  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  useEffectA(() => {
    document.documentElement.setAttribute('data-theme', t.theme);
    document.documentElement.setAttribute('data-variant', t.variant);
    document.documentElement.style.setProperty('--grid-cols', t.gridCols);
    document.documentElement.style.setProperty('--logo-radius', t.logoShape === 'round' ? '50%' : '14px');
  }, [t]);

  const [page, ...params] = route.split('/');
  const isOwner = t.userRole === 'owner';
  const role = t.userRole;
  const gender = t.userGender;

  let content;
  if (page === 'home' || page === '') content = <HomePage setRoute={setRoute}/>;
  else if (page === 'community') content = <CommunityPage setRoute={setRoute} likedSet={likedSet} toggleLike={toggleLike} initialCats={params[0] ? params[0].split(',') : []} viewerGender={gender}/>;
  else if (page === 'business') content = <BusinessDetailPage bizId={Number(params[0])} setRoute={setRoute} likedSet={likedSet} toggleLike={toggleLike} isOwner={isOwner}/>;
  else if (page === 'podcasts') content = <PodcastsPage setRoute={setRoute} likedSet={likedSet} toggleLike={toggleLike} viewerGender={gender}/>;
  else if (page === 'series') content = <SeriesPage seriesId={params[0]} setRoute={setRoute} likedSet={likedSet} toggleLike={toggleLike} viewerGender={gender}/>;
  else if (page === 'episode') content = <EpisodePage epId={params[0]} setRoute={setRoute} likedSet={likedSet} toggleLike={toggleLike}/>;
  else if (page === 'content') content = <ContentPage setRoute={setRoute} viewerGender={gender} viewerRole={role} likedSet={likedSet} toggleLike={toggleLike} catParam={params[0]}/>;
  else if (page === 'post') content = <PostPage postId={params[0]} setRoute={setRoute} viewerGender={gender} likedSet={likedSet} toggleLike={toggleLike}/>;
  else if (page === 'admin') content = <AdminPage setRoute={setRoute} viewerRole={role}/>;
  else if (page === 'contact') content = <ContactPage/>;
  else content = <HomePage setRoute={setRoute}/>;

  return (
    <div className="app" data-screen-label={page || 'home'} data-role={role} data-gender={gender}>
      <Header route={route} setRoute={setRoute} role={role}/>
      {content}
      <Footer setRoute={setRoute}/>
      <ProfileModal/>
      <TweaksPanel title="Tweaks">
        <TweakSection title="מצב כללי">
          <TweakRadio label="ערכת צבעים" value={t.theme} onChange={(v)=>setTweak('theme', v)}
            options={[{value:'light', label:'בהיר'}, {value:'dark', label:'כהה'}]}/>
          <TweakRadio label="סגנון" value={t.variant} onChange={(v)=>setTweak('variant', v)}
            options={[{value:'conservative', label:'שמרני'}, {value:'bold', label:'נועז'}]}/>
        </TweakSection>
        <TweakSection title="זהות הצופה">
          <TweakSelect label="תפקיד" value={t.userRole} onChange={(v)=>setTweak('userRole', v)}
            options={[
              {value:'visitor', label:'מבקר'},
              {value:'owner', label:'בעל עסק'},
              {value:'editor', label:'עורך'},
              {value:'admin', label:'מנהל'},
            ]}/>
          <TweakRadio label="מגדר" value={t.userGender} onChange={(v)=>setTweak('userGender', v)}
            options={[{value:'male', label:'גבר'}, {value:'female', label:'אישה'}]}/>
          <p className="t-small" style={{margin: '8px 0 0', color: 'var(--text-3)'}}>
            המגדר משפיע על תוכן ועסקים שמוצגים. תפקיד "מנהל"/"עורך" מציג גישה לאזור הניהול.
          </p>
        </TweakSection>
        <TweakSection title="קהילת העסקים">
          <TweakRadio label="עמודות בגריד" value={String(t.gridCols)} onChange={(v)=>setTweak('gridCols', Number(v))}
            options={[{value:'2', label:'2'}, {value:'3', label:'3'}, {value:'4', label:'4'}]}/>
          <TweakRadio label="צורת לוגו" value={t.logoShape} onChange={(v)=>setTweak('logoShape', v)}
            options={[{value:'round', label:'עגול'}, {value:'square', label:'מרובע'}]}/>
        </TweakSection>
        <TweakSection title="ניווט מהיר">
          <div style={{display:'grid', gap: 6}}>
            {[
              ['home', 'דף הבית'],
              ['community', 'קהילת העסקים'],
              ['business/1', 'עמוד עסק'],
              ['podcasts', 'ארכיון פודקאסט'],
              ['content', 'תוכן עסקי'],
              ['post/c1', 'מאמר לדוגמה'],
              ['admin', 'אזור ניהול'],
              ['contact', 'יצירת קשר'],
            ].map(([r, l]) => (
              <button key={r} className="btn btn-ghost btn-sm" style={{justifyContent:'flex-start'}} onClick={()=>setRoute(r)}>{l}</button>
            ))}
          </div>
        </TweakSection>
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
