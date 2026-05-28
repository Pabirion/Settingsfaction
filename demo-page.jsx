// demo-page.jsx — A realistic article-style "About" page that the
// accessibility plugin lets users customize live.

const DEMO_CONTENT = {
  navItems: ['Om kanintaxen', 'Hjälp', 'Kontakt'],
  signIn: 'Logga in',
  register: 'Skapa konto',

  heroTitle: 'Kanintaxen — den lilla hunden med stort hjärta',
  heroSub:   'Kanintaxen är taxens minsta variant, ursprungligen avlad för att jaga kanin i tätt gryt. Idag är den en social, envis och förvånansvärt mångsidig familjehund.',

  whyHeading: 'Varför kanintaxen passar så många',
  whySub:    'Tre saker som ofta överraskar nya kanintaxägare.',
  why: [
    {
      title: 'Liten på utsidan, stor inuti',
      body:  'Kanintaxen är fyra kilo självförtroende. Den hälsar på alla, sköter sig själv i parken och tar inte mer plats i hemmet än en katt — men har personligheten av en hund tre gånger så stor.',
      cta:   'Läs mer om personligheten',
    },
    {
      title: 'Lugn i lägenhet, vild i skogen',
      body:  'Få raser växlar så snabbt mellan soffa och spår. Hemma är kanintaxen stillsam och tillgiven. På promenad — i synnerhet där det luktar gnagare — vaknar jakthunden.',
      cta:   'Så bor en kanintax',
    },
    {
      title: 'En envishet du lär dig älska',
      body:  'Kanintaxen är klok, men sällan lydig på beställning. Träning fungerar bäst i korta pass med tydliga belöningar — och med en ägare som tycker att envishet är charmigt.',
      cta:   'Tips för träning',
    },
  ],

  whatHeading: 'Snabbfakta om rasen',
  whatSub:    'Sex saker att veta innan du skaffar en kanintax.',
  what: [
    { title: 'Storlek',     body: 'Vuxen vikt 3–4 kg. Bröstomfång under 30 cm — det är där gränsen mot dvärgtaxen går.' },
    { title: 'Pälsvariant', body: 'Tre varianter: korthårig, strävhårig och långhårig. Alla kräver olika skötsel.' },
    { title: 'Livslängd',   body: '12–16 år. Många kanintaxar håller sig pigga långt upp i åldrarna.' },
    { title: 'Aktivitet',   body: 'Behöver minst en timmes rörelse om dagen — gärna med nosen i marken.' },
    { title: 'Rygghälsa',   body: 'Den långa ryggen är känslig. Begränsa hopp från soffor och bär hunden i trappor.' },
    { title: 'Temperament', body: 'Modig, social och tillgiven. Vaktar gärna sitt revir — och säger gärna ifrån.' },
  ],

  footerCols: [
    { title: 'Om rasen',  items: ['Historia','Storlekar','Pälsvarianter','Hälsa','Beteende','Träning','Aktiviteter'] },
    { title: 'Utforska',  items: ['Bildgalleri','Berättelser','Uppfödare','Klubbar','Forum','Kalender','Nyheter'] },
    { title: 'Resurser',  items: ['Hjälp','Tillgänglighet','Kontakt','Veterinärtips','Källor','Om oss','Villkor'] },
  ],
};

function DemoHeader() {
  return (
    <header className="dp-section dp-header">
      <div className="dp-logo" aria-label="EnSnellSida" />
      <nav className="dp-nav">
        {DEMO_CONTENT.navItems.map((n, i) => (
          <DSPill key={n} active={i === 0}>{n}</DSPill>
        ))}
      </nav>
      <div className="dp-auth">
        <DSButton size="sm" variant="neutral">{DEMO_CONTENT.signIn}</DSButton>
        <DSButton size="sm" variant="primary">{DEMO_CONTENT.register}</DSButton>
      </div>
    </header>
  );
}

function DemoHero() {
  return (
    <section className="dp-section dp-hero">
      <h1 className="dp-hero-title">{DEMO_CONTENT.heroTitle}</h1>
      <p className="dp-hero-sub">{DEMO_CONTENT.heroSub}</p>
      <div className="dp-hero-cta">
        <DSButton variant="primary" size="md">Läs mer om rasen</DSButton>
        <DSButton variant="subtle" size="md">Se bildgalleri</DSButton>
      </div>
    </section>
  );
}

function DemoImageStrip() {
  return (
    <section className="dp-section dp-image-strip">
      <image-slot id="kt-strip-1" style={{width:'100%',height:'272px'}}
        shape="rounded" radius="4" placeholder="Bild av en kanintax"></image-slot>
      <image-slot id="kt-strip-2" style={{width:'100%',height:'272px'}}
        shape="rounded" radius="4" placeholder="Bild av en kanintax"></image-slot>
    </section>
  );
}

function DemoCardListItem({ item, index }) {
  return (
    <article className="dp-list-card">
      <image-slot id={`kt-list-${index}`} style={{width:'160px',height:'160px',flexShrink:0}}
        shape="rounded" radius="4" placeholder="Kanintax-bild"></image-slot>
      <div className="dp-list-card-body">
        <h3 className="dp-list-card-title">{item.title}</h3>
        <p className="dp-list-card-text">{item.body}</p>
        <DSButton variant="primary" size="sm">{item.cta}</DSButton>
      </div>
    </article>
  );
}

function DemoCardList() {
  return (
    <section className="dp-section dp-card-list">
      <header className="dp-section-head">
        <h2 className="dp-section-title">{DEMO_CONTENT.whyHeading}</h2>
        <p className="dp-section-sub">{DEMO_CONTENT.whySub}</p>
      </header>
      <div className="dp-card-list-items">
        {DEMO_CONTENT.why.map((it, i) => <DemoCardListItem key={i} item={it} index={i} />)}
      </div>
    </section>
  );
}

function DemoGridCard({ item, index }) {
  return (
    <article className="dp-grid-card">
      <image-slot id={`kt-grid-${index}`} style={{width:'100%',height:'140px',display:'block'}}
        shape="rounded" radius="4" placeholder="Kanintax-bild"></image-slot>
      <h3 className="dp-grid-card-title">{item.title}</h3>
      <p className="dp-grid-card-text">{item.body}</p>
    </article>
  );
}

function DemoCardGrid() {
  return (
    <section className="dp-section dp-card-grid">
      <header className="dp-section-head">
        <h2 className="dp-section-title">{DEMO_CONTENT.whatHeading}</h2>
        <p className="dp-section-sub">{DEMO_CONTENT.whatSub}</p>
      </header>
      <div className="dp-card-grid-items">
        {DEMO_CONTENT.what.map((it, i) => <DemoGridCard key={i} item={it} index={i} />)}
      </div>
    </section>
  );
}

function DemoFooter() {
  return (
    <footer className="dp-section dp-footer">
      <div className="dp-footer-brand">
        <div className="dp-logo" />
        <p className="dp-footer-tagline">Allt om Sveriges minsta jakthund.</p>
        <div className="dp-footer-social">
          {['X','IG','YT','Li'].map(n => <span key={n} className="dp-footer-social-icon">{n}</span>)}
        </div>
      </div>
      {DEMO_CONTENT.footerCols.map(c => (
        <div key={c.title} className="dp-footer-col">
          <h4 className="dp-footer-col-title">{c.title}</h4>
          {c.items.map(it => <a key={it} href="#" className="dp-footer-link">{it}</a>)}
        </div>
      ))}
    </footer>
  );
}

function DemoPage() {
  return (
    <div className="dp-page" lang="sv">
      <DemoHeader />
      <DemoHero />
      <DemoImageStrip />
      <DemoCardList />
      <DemoCardGrid />
      <DemoFooter />
    </div>
  );
}

Object.assign(window, { DemoPage, DEMO_CONTENT });
