import { useEffect, useState, ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CircleOfFifths } from './components/CircleOfFifths';

const APP_URL = 'https://app.boshetto.com';

function Reveal({ children, delay = 0, as = 'div', className }: { children: ReactNode; delay?: number; as?: 'div' | 'p' | 'section'; className?: string }) {
  const reduce = useReducedMotion();
  const Comp: any = as === 'p' ? motion.p : as === 'section' ? motion.section : motion.div;
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1], delay }}
    >
      {children}
    </Comp>
  );
}

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Boshetto home">
      <span className="monogram" aria-hidden="true"><img src="/logo.png" alt="" /></span>
      <span>Boshetto</span>
    </a>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header className={'nav' + (scrolled ? ' scrolled' : '')}>
      <div className="wrap nav-inner">
        <Brand />
        <nav className="nav-links" aria-label="Primary">
          <span className="nav-pill" aria-hidden="true"><span className="pulse" />Tier 5 — Modal interchange · live</span>
          <a href="#features">Features</a>
          <a href="#tiers">Curriculum</a>
          <a href="#plans">Plans</a>
          <a className="nav-cta" href={APP_URL}>Open the app <span className="arr" aria-hidden="true">→</span></a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <div className="eyebrow">Music theory · Interactive</div>
          <h1>Learn music theory the way <span className="accent">it actually works.</span></h1>
          <p className="sub">Boshetto is a calm, hands-on environment for understanding chords, scales, rhythm, and ear — across guitar, piano, and drums. Built for people who'd rather see a fretboard than read a paragraph. No streaks. No mascot. No founder waving at you from a video.</p>
          <div className="ctas">
            <motion.a className="btn btn-primary" href={APP_URL} whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}>Open the app <span className="arr" aria-hidden="true">→</span></motion.a>
            <motion.a className="btn btn-secondary" href="#features" whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}>See what's inside <span className="arr" aria-hidden="true">↓</span></motion.a>
          </div>
          <div className="hero-meta">
            <span><span className="ck">✓</span>Free tier, no card</span>
            <span><span className="ck">✓</span>Mobile-friendly</span>
            <span><span className="ck">✓</span>No install</span>
          </div>
        </motion.div>

        <CircleOfFifths />
      </div>
    </section>
  );
}

function Trust() {
  const cells = [
    { k: 'Lesson tiers', v: <><span className="num">9</span><span className="tail">tier 0 → tier 8</span></> },
    { k: 'Interactive tools', v: <><span className="num">12</span><span className="tail">and counting</span></> },
    { k: 'Instruments', v: <>Guitar · Piano · Drums</> },
    { k: 'No emoji budget', v: <><span className="num">0</span><span className="tail">zero, none</span></> },
  ];
  return (
    <section className="trust" aria-label="At a glance">
      <div className="wrap">
        <div className="trust-grid">
          {cells.map((c, i) => (
            <motion.div
              key={i} className="trust-cell"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
            >
              <span className="k">{c.k}</span>
              <span className="v">{c.v}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const TIERS = [
  { cls: '',      num: 'Tier 0', tag: 'Free',  title: 'Hearing the building blocks',  desc: 'Half-steps, whole-steps, the chromatic ladder, the major scale.', fill: 100 },
  { cls: 'peri',  num: 'Tier 1', tag: 'Learn', title: 'Intervals, by sound',           desc: 'Why a fifth feels open and a second feels tense.', fill: 100 },
  { cls: 'teal',  num: 'Tier 2', tag: 'Learn', title: 'Triads on the fretboard',       desc: 'Major, minor, diminished — the three shapes everything is built from.', fill: 100 },
  { cls: 'mauve', num: 'Tier 3', tag: 'Learn', title: 'Diatonic harmony',              desc: 'Why I, IV, V, and vi can run a song by themselves.', fill: 100 },
  { cls: 'gold',  num: 'Tier 4', tag: 'Learn', title: 'Sevenths and tension',          desc: 'Maj7, m7, dom7 — the move from triads to color.', fill: 100 },
  { cls: 'peri',  num: 'Tier 5', tag: 'Learn', title: "Modes you'll actually use",     desc: 'Dorian, mixolydian, lydian — by sound, then by shape.', fill: 100 },
  { cls: 'teal',  num: 'Tier 6', tag: 'Learn', title: 'Borrowed chords',               desc: 'Modal interchange. Where the bittersweet chord came from.', fill: 80 },
  { cls: 'mauve', num: 'Tier 7', tag: 'Learn', title: 'Secondary dominants',           desc: 'Tonicization — chords that briefly pretend to be home.', fill: 60 },
  { cls: 'gold',  num: 'Tier 8', tag: 'Learn', title: 'Altered dominants',             desc: 'Tritone subs, ♭9 and ♯11. The vocabulary jazz writers steal from.', fill: 40 },
];

function Tiers() {
  return (
    <section className="section" id="tiers">
      <div className="wrap">
        <Reveal className="section-head">
          <div className="eyebrow">Curriculum · 9 tiers</div>
          <h2>From "what is a half-step" to altered dominants — without filler.</h2>
          <p>Each tier ends with something you can play, not something you can recite. Spaced-rep brings yesterday's almost-forgotten thing back today. Nothing is gated behind a "congratulations" screen.</p>
        </Reveal>

        <Reveal className="roadmap">
          <div className="roadmap-grid">
            {TIERS.map((t, i) => (
              <motion.div
                key={i}
                className={'tier ' + t.cls}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                whileHover={{ y: -2 }}
              >
                <div className="t-head"><span className="t-num">{t.num}</span><span>{t.tag}</span></div>
                <div className="t-title">{t.title}</div>
                <div className="t-desc">{t.desc}</div>
                <div className="t-rule">
                  <motion.span
                    className="fill"
                    initial={{ width: 0 }}
                    whileInView={{ width: t.fill + '%' }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.9, delay: 0.2 + i * 0.04, ease: [0.2, 0.8, 0.2, 1] }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const FEATURES = [
  { dot: 'root',    title: 'Lessons',             body: 'Nine tiers. Each ends with a hands-on payoff, not a quiz.', meta: '9 tiers' },
  { dot: 'third',   title: 'Practical drills',    body: 'Auto-ramping metronome. Speeds up only when you lock in.', meta: '40–240 BPM' },
  { dot: 'fifth',   title: 'Spaced repetition',   body: 'SM-2 scheduling. Today shows the thing you almost forgot.', meta: 'SM-2 algorithm' },
  { dot: 'seventh', title: 'Interactive fretboard', body: 'Map any scale, any tuning. See intervals, not just dots.', meta: 'Custom tunings' },
  { dot: 'root',    title: 'Chord library',       body: 'Every voicing, with diagrams. Save progressions; audition any key.', meta: '500+ voicings' },
  { dot: 'third',   title: 'Scale library',       body: 'Every mode, every key, with the degrees actually colored.', meta: '34 scales' },
  { dot: 'fifth',   title: 'Tuner',               body: 'Any tuning, any string — including the one you invented at 2 a.m.', meta: '±1 cent' },
  { dot: 'seventh', title: 'Metronome',           body: 'Accent beats, subdivisions, swing. Quietly judges your timing.', meta: '0–80% swing' },
  { dot: 'root',    title: 'Ear training',        body: "Intervals, qualities, progressions. Streaks that don't shame.", meta: '14 drills' },
  { dot: 'third',   title: 'Beat sandbox',        body: 'Drum kit and step sequencer. Save grooves and bring them back.', meta: '16-step grid' },
  { dot: 'fifth',   title: 'Time lab',            body: 'Subdivision and polyrhythm trainer. Feel 5:4 before you can count to it.', meta: 'up to 7:5' },
  { dot: 'seventh', title: 'Tabs',                body: 'Browse and play tabs alongside the fretboard, powered by Songsterr.', meta: 'Songsterr' },
];

function Features() {
  return (
    <section className="section" id="features" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Reveal className="section-head">
          <div className="eyebrow">What's inside · 12 tools</div>
          <h2>A whole map. Twelve places to poke at it.</h2>
          <p>Every tool is a small, focused environment — not a kitchen-sink dashboard. Open one, learn a thing, close it.</p>
        </Reveal>

        <Reveal className="features">
          {FEATURES.map((f, i) => (
            <motion.article
              key={i} className="feat"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: i * 0.03 }}
            >
              <div className="top"><span className={'dot dot--' + f.dot} aria-hidden="true" /><h3>{f.title}</h3></div>
              <p>{f.body}</p>
              <div className="num-tag">{String(i + 1).padStart(2, '0')}</div>
              <div className="meta"><span>{f.meta}</span></div>
            </motion.article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function Instruments() {
  return (
    <section className="section" id="instruments" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Reveal className="section-head">
          <div className="eyebrow">Three instruments · one engine</div>
          <h2>Not a guitar app with a piano bolted on.</h2>
          <p>The same theory engine, expressed natively in each instrument's idiom. Switch tracks whenever your curiosity does.</p>
        </Reveal>

        <Reveal className="instruments">
          {/* GUITAR */}
          <motion.article className="instr" whileHover={{ y: -3 }} transition={{ duration: 0.2 }}>
            <div className="illus">
              <svg viewBox="0 0 280 130" width="100%" height="100%" aria-hidden="true">
                <rect x="6" y="14" width="4" height="100" fill="#3D4856" />
                <g stroke="#2D3743" strokeWidth="1">
                  <line x1="48"  y1="14" x2="48"  y2="114" />
                  <line x1="92"  y1="14" x2="92"  y2="114" />
                  <line x1="136" y1="14" x2="136" y2="114" />
                  <line x1="180" y1="14" x2="180" y2="114" />
                  <line x1="224" y1="14" x2="224" y2="114" />
                  <line x1="268" y1="14" x2="268" y2="114" />
                </g>
                <g stroke="#2D3743">
                  <line x1="10" y1="22"  x2="278" y2="22"  strokeWidth="0.6" />
                  <line x1="10" y1="40"  x2="278" y2="40"  strokeWidth="0.7" />
                  <line x1="10" y1="58"  x2="278" y2="58"  strokeWidth="0.85" />
                  <line x1="10" y1="76"  x2="278" y2="76"  strokeWidth="1" />
                  <line x1="10" y1="94"  x2="278" y2="94"  strokeWidth="1.1" />
                  <line x1="10" y1="112" x2="278" y2="112" strokeWidth="1.3" />
                </g>
                <g fill="#1F2730">
                  <circle cx="114" cy="68" r="3" />
                  <circle cx="158" cy="68" r="3" />
                  <circle cx="202" cy="68" r="3" />
                  <circle cx="246" cy="60" r="3" />
                  <circle cx="246" cy="76" r="3" />
                </g>
                <g fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="500" textAnchor="middle">
                  <g><circle cx="70"  cy="22" r="9" fill="#D4A843" /><text x="70"  y="25"  fill="#0E1117">1</text></g>
                  <g><circle cx="114" cy="40" r="9" fill="#7B8AB8" /><text x="114" y="43"  fill="#0E1117">3</text></g>
                  <g><circle cx="158" cy="58" r="9" fill="#6B9499" /><text x="158" y="61"  fill="#0E1117">5</text></g>
                  <g><circle cx="202" cy="76" r="9" fill="#A87BA8" /><text x="202" y="79"  fill="#0E1117">7</text></g>
                  <g><circle cx="158" cy="94" r="9" fill="#1C232C" stroke="#2D3743" /><text x="158" y="97"  fill="#9CA8B5">2</text></g>
                  <g><circle cx="114" cy="112" r="9" fill="#7B8AB8" /><text x="114" y="115" fill="#0E1117">3</text></g>
                </g>
              </svg>
            </div>
            <div className="body">
              <div className="eyebrow" style={{ color: 'var(--deg-third)' }}>Guitar · Most-developed track</div>
              <h3>Where the curriculum lives today.</h3>
              <p className="lead">Six strings, every tier, every tool — already shipping.</p>
              <ul>
                <li>Standard, drop, open, and your own tunings.</li>
                <li>CAGED, three-notes-per-string, intervallic.</li>
                <li>Color-coded scale and interval overlays.</li>
              </ul>
              <div className="footrow">
                <span>9 tiers · live</span>
                <span className="pill live"><span className="dot" style={{ background: 'var(--state-success)' }} />Shipping</span>
              </div>
            </div>
          </motion.article>

          {/* PIANO */}
          <motion.article className="instr" whileHover={{ y: -3 }} transition={{ duration: 0.2 }}>
            <div className="illus">
              <svg viewBox="0 0 280 130" width="100%" height="100%" aria-hidden="true">
                <g>
                  {[6,44,82,120,158,196,234].map((x,i) => (
                    <rect key={i} x={x} y="20" width="38" height="92" fill="#161B22" stroke="#2D3743" />
                  ))}
                </g>
                <g fill="#0A0D12" stroke="#2D3743">
                  {[32,70,146,184,222].map((x,i) => (
                    <rect key={i} x={x} y="20" width="24" height="56" />
                  ))}
                </g>
                <circle cx="25"  cy="98" r="6" fill="#D4A843" />
                <circle cx="101" cy="98" r="6" fill="#7B8AB8" />
                <circle cx="177" cy="98" r="6" fill="#6B9499" />
                <circle cx="253" cy="98" r="6" fill="#A87BA8" />
                <text x="25"  y="102" fontFamily="JetBrains Mono, monospace" fontSize="8" textAnchor="middle" fill="#0E1117">1</text>
                <text x="101" y="102" fontFamily="JetBrains Mono, monospace" fontSize="8" textAnchor="middle" fill="#0E1117">3</text>
                <text x="177" y="102" fontFamily="JetBrains Mono, monospace" fontSize="8" textAnchor="middle" fill="#0E1117">5</text>
                <text x="253" y="102" fontFamily="JetBrains Mono, monospace" fontSize="8" textAnchor="middle" fill="#0E1117">7</text>
              </svg>
            </div>
            <div className="body">
              <div className="eyebrow" style={{ color: 'var(--deg-fifth)' }}>Piano · Built for sight</div>
              <h3>The instrument theory was written on.</h3>
              <p className="lead">A keyboard view that uses the same color system everywhere else does.</p>
              <ul>
                <li>Voicings, inversions, voice leading.</li>
                <li>Two-handed comping with rhythm overlays.</li>
                <li>Chord and scale shapes through tier 5.</li>
              </ul>
              <div className="footrow">
                <span className="pill soon"><span className="dot" style={{ background: 'var(--deg-root)' }} />Coming soon</span>
              </div>
            </div>
          </motion.article>

          {/* DRUMS */}
          <motion.article className="instr" whileHover={{ y: -3 }} transition={{ duration: 0.2 }}>
            <div className="illus">
              <svg viewBox="0 0 280 130" width="100%" height="100%" aria-hidden="true">
                {[
                  { y: 18, label: 'KICK', color: '#D4A843', hits: [0, 4, 8, 12] },
                  { y: 46, label: 'SNR',  color: '#7B8AB8', hits: [4, 12] },
                  { y: 74, label: 'HAT',  color: '#6B9499', hits: [0, 2, 4, 6, 8, 10, 12] },
                ].map((row, ri) => (
                  <g key={ri} transform={`translate(8,${row.y})`}>
                    <text x="0" y="8" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#6B7785">{row.label}</text>
                    <g fill="#1C232C" stroke="#2D3743">
                      {Array.from({ length: 14 }).map((_, i) => (
                        <rect key={i} x={40 + i * 16} y="0" width="14" height="16" rx="2" />
                      ))}
                    </g>
                    <g fill={row.color}>
                      {row.hits.map((h, i) => (
                        <rect key={i} x={40 + h * 16} y="0" width="14" height="16" rx="2" />
                      ))}
                    </g>
                  </g>
                ))}
              </svg>
            </div>
            <div className="body">
              <div className="eyebrow" style={{ color: 'var(--deg-seventh)' }}>Drums · Time as a first-class citizen</div>
              <h3>Where rhythm gets its own curriculum.</h3>
              <p className="lead">Subdivision, swing, and polyrhythm explored as patterns you build, not paragraphs you read.</p>
              <ul>
                <li>Step sequencer with swing and accents.</li>
                <li>Subdivision drills and polyrhythm trainer.</li>
                <li>Save grooves; audition them at any tempo.</li>
              </ul>
              <div className="footrow">
                <span className="pill soon"><span className="dot" style={{ background: 'var(--deg-root)' }} />Coming soon</span>
              </div>
            </div>
          </motion.article>
        </Reveal>
      </div>
    </section>
  );
}

function Philosophy() {
  return (
    <section className="philosophy" aria-label="Why we built it differently">
      <div className="wrap">
        <Reveal className="quote" as="p">
          {'"Music theory isn\'t a vocabulary test. It\'s a '}
          <span className="root">map</span>
          {' of why music sounds the way it does."'}
        </Reveal>
        <Reveal className="twocol">
          <div className="col">
            <h4>01 · Tools, not paragraphs</h4>
            <p>Every concept inside Boshetto has a thing you can poke at. You don't read about voice leading; you drag a note down a half-step and hear what changes. You don't memorize the modes; you toggle them on a fretboard you already understand.</p>
          </div>
          <div className="col">
            <h4>02 · Play, not recite</h4>
            <p>Progress is measured by what you can play, not what you can name. The lessons end when you can do the thing — slowly is fine — and the spaced-rep system makes sure you still can a month from now.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const PLANS = [
  { eb: 'Free',       ebCls: '',                  name: 'Free',       price: '$0',  per: 'forever', tag: 'Browse, preview, get a feel.',                          items: ['Chord library', 'Tier 0 preview · 2 lessons', 'Interactive fretboard', 'Unlimited local saves'], cta: 'Start free' },
  { eb: 'Learn',      ebCls: 'deg-third-eb',      name: 'Learn',      price: '$7',  per: '/ month', tag: 'The full curriculum. Every lesson, every tier.',        items: ['All learning tiers', 'Practical drills', 'Spaced-repetition review', 'Progress sync across devices'], cta: 'Start Learn' },
  { eb: 'Tool',       ebCls: 'deg-fifth-eb',      name: 'Tool',       price: '$7',  per: '/ month', tag: 'Every interactive tool we make.',                       items: ['Fretboard, tuner, metronome', 'Scale and chord libraries', 'Ear training and time lab', 'Beat sandbox'], cta: 'Start Tool' },
  { eb: 'All Access', ebCls: 'deg-root-eb',       name: 'All Access', price: '$12', per: '/ month', tag: 'Everything. Learn + Tool + whatever ships next.',      items: ['Everything in Learn and Tool', 'First access to new features', 'Composition tools (soon)', 'Priority support'], cta: 'Get All Access', featured: true },
];

function Plans() {
  return (
    <section className="section" id="plans">
      <div className="wrap">
        <Reveal className="section-head">
          <div className="eyebrow">Plans · Pay for the part you'll use</div>
          <h2>Two specialized tracks. One that includes everything.</h2>
          <p>Same price for Learn and Tool — pick the one that matches how you want to spend the next month, or grab All Access and stop choosing.</p>
        </Reveal>

        <Reveal className="plans">
          {PLANS.map((p, i) => (
            <motion.article
              key={i} className={'plan' + (p.featured ? ' featured' : '')}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              whileHover={{ y: -3 }}
            >
              {p.featured && <span className="recommend">Recommended</span>}
              <div className={'eyebrow ' + p.ebCls}>{p.eb}</div>
              <h3>{p.name}</h3>
              <div className="price"><span className="amt">{p.price}</span><span className="per">{p.per}</span></div>
              <p className="tagline">{p.tag}</p>
              <ul>{p.items.map((it, j) => <li key={j}>{it}</li>)}</ul>
              <a className="plan-cta" href={APP_URL}>{p.cta}</a>
            </motion.article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

const FAQ_ITEMS = [
  { q: 'Do I need to read music?',                       a: 'No. We teach it the way working musicians actually use it: shapes, intervals, ear. Standard notation is available where it helps, never as a gate.', open: true },
  { q: 'Is this guitar-only?',                            a: 'No. Guitar is the most-developed track right now, and piano and drums are rolling out tier by tier. The same theory engine drives all three.' },
  { q: 'Will this replace a teacher?',                    a: 'No. It will make every lesson with a teacher worth more. You walk in with the vocabulary and the muscle memory; they spend the hour on the things only a human can give you.' },
  { q: 'Can I try it without paying?',                    a: 'Yes. The free tier covers the chord library, the first two lessons of Tier 0, and the interactive fretboard. No credit card.' },
  { q: 'Where does my progress live?',                    a: "In your account. Practice on your laptop, review on your phone, pretend you didn't skip a day on either." },
  { q: 'What about audio? Can I plug a guitar in?',       a: 'Yes. The tuner and ear-training tools accept a microphone or audio input directly in the browser. No drivers, no extra app.' },
];

function FAQ() {
  return (
    <section className="section" id="faq" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="faq-layout">
          <Reveal>
            <div className="eyebrow">Questions</div>
            <h2 style={{ fontSize: 'clamp(26px,2.6vw,32px)', fontWeight: 600, letterSpacing: '-0.02em', margin: '8px 0 14px', lineHeight: 1.1 }}>The ones we actually get asked.</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14.5px', margin: '0 0 22px' }}>
              The honest, slightly-too-direct ones are below.
            </p>
            <div className="cta-card">
              <h4>Still on the fence?</h4>
              <p>The free tier covers the chord library, two Tier 0 lessons, and the interactive fretboard. No credit card.</p>
              <a className="btn btn-primary" href={APP_URL}>Open the app <span className="arr" aria-hidden="true">→</span></a>
              <div className="small"><span className="dot" style={{ background: 'var(--state-success)' }} />No card · No timer</div>
            </div>
          </Reveal>

          <Reveal className="faq-grid">
            {FAQ_ITEMS.map((f, i) => (
              <details key={i} className="faq" open={f.open}>
                <summary>{f.q}<span className="plus" aria-hidden="true" /></summary>
                <div className="answer">{f.a}</div>
              </details>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="final-cta" aria-label="Open the app">
      <div className="wrap inner">
        <Reveal>
          <div className="eyebrow">Ready when you are</div>
          <h2>The first useful thing is fifteen minutes away.</h2>
          <p>Open the app, pick an instrument, and the first lesson takes about as long as making a coffee. No onboarding survey. No mascot. No streak guilt.</p>
          <div className="ctas">
            <motion.a className="btn btn-primary" href={APP_URL} whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}>Open the app <span className="arr" aria-hidden="true">→</span></motion.a>
            <motion.a className="btn btn-secondary" href="#tiers" whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}>Skim the curriculum</motion.a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <Brand />
            <p>A calm place to learn music theory through tools you can poke at — across guitar, piano, and drums.</p>
          </div>
          <div className="foot-col">
            <h4>Product</h4>
            <ul>
              <li><a href="#features">Features</a></li>
              <li><a href="#tiers">Curriculum</a></li>
              <li><a href="#instruments">Instruments</a></li>
              <li><a href="#plans">Plans</a></li>
              <li><a href={APP_URL}>Open the app</a></li>
            </ul>
          </div>
          <div className="foot-col">
            <h4>Company</h4>
            <ul>
              <li><a href="#">About</a></li>
              <li><a href="#">Changelog</a></li>
              <li><a href="#">Roadmap</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
          <div className="foot-col">
            <h4>Legal</h4>
            <ul>
              <li><a href="#">Terms</a></li>
              <li><a href="#">Privacy</a></li>
              <li><a href="#">Acceptable use</a></li>
              <li><a href="#">DMCA</a></li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <span>Boshetto · Music theory that makes sense</span>
          <span>© <span className="num">2026</span> Boshetto · The app is still tuning</span>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <Trust />
        <Tiers />
        <Features />
        <Instruments />
        <Philosophy />
        <Plans />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
