import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const COF_KEYS = [
  { name: 'C',  rel: 'A min',  acc: '0',   notes: 'C D E F G A B' },
  { name: 'G',  rel: 'E min',  acc: '1 ♯', notes: 'G A B C D E F♯' },
  { name: 'D',  rel: 'B min',  acc: '2 ♯', notes: 'D E F♯ G A B C♯' },
  { name: 'A',  rel: 'F♯ min', acc: '3 ♯', notes: 'A B C♯ D E F♯ G♯' },
  { name: 'E',  rel: 'C♯ min', acc: '4 ♯', notes: 'E F♯ G♯ A B C♯ D♯' },
  { name: 'B',  rel: 'G♯ min', acc: '5 ♯', notes: 'B C♯ D♯ E F♯ G♯ A♯' },
  { name: 'F♯', rel: 'D♯ min', acc: '6 ♯', notes: 'F♯ G♯ A♯ B C♯ D♯ E♯' },
  { name: 'D♭', rel: 'B♭ min', acc: '5 ♭', notes: 'D♭ E♭ F G♭ A♭ B♭ C' },
  { name: 'A♭', rel: 'F min',  acc: '4 ♭', notes: 'A♭ B♭ C D♭ E♭ F G' },
  { name: 'E♭', rel: 'C min',  acc: '3 ♭', notes: 'E♭ F G A♭ B♭ C D' },
  { name: 'B♭', rel: 'G min',  acc: '2 ♭', notes: 'B♭ C D E♭ F G A' },
  { name: 'F',  rel: 'D min',  acc: '1 ♭', notes: 'F G A B♭ C D E' },
];

const cx = 110, cy = 110, rO = 100, rI = 62;

function segPath(i: number) {
  const a0 = ((i * 30 - 105) * Math.PI) / 180;
  const a1 = (((i + 1) * 30 - 105) * Math.PI) / 180;
  const x0o = cx + rO * Math.cos(a0), y0o = cy + rO * Math.sin(a0);
  const x1o = cx + rO * Math.cos(a1), y1o = cy + rO * Math.sin(a1);
  const x0i = cx + rI * Math.cos(a0), y0i = cy + rI * Math.sin(a0);
  const x1i = cx + rI * Math.cos(a1), y1i = cy + rI * Math.sin(a1);
  return `M${x0o},${y0o} A${rO},${rO} 0 0 1 ${x1o},${y1o} L${x1i},${y1i} A${rI},${rI} 0 0 0 ${x0i},${y0i} Z`;
}

function labelPos(i: number) {
  const a0 = ((i * 30 - 105) * Math.PI) / 180;
  const a1 = (((i + 1) * 30 - 105) * Math.PI) / 180;
  const am = (a0 + a1) / 2;
  const lr = (rO + rI) / 2;
  return { x: cx + lr * Math.cos(am), y: cy + lr * Math.sin(am) + 4 };
}

export function CircleOfFifths() {
  const [keyIdx, setKeyIdx] = useState(0);
  const [step, setStep] = useState<number | null>(null);

  const k = COF_KEYS[keyIdx];
  const notes = k.notes.split(' ');
  const I = notes[0], V = notes[4], vi = notes[5], IV = notes[3];
  const chordList = [
    { num: 'I',  nm: I,        qual: 'Major', deg: 'root' },
    { num: 'V',  nm: V,        qual: 'Major', deg: 'fifth' },
    { num: 'vi', nm: vi + 'm', qual: 'Minor', deg: 'seventh' },
    { num: 'IV', nm: IV,       qual: 'Major', deg: 'third' },
  ];

  return (
    <div className="hero-stack">
      {/* Circle of fifths */}
      <motion.div
        className="panel"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1], delay: 0.1 }}
        aria-label="Circle of fifths preview"
      >
        <div className="panel-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="dots" aria-hidden="true"><span /><span /><span /></div>
            <span className="panel-title">Circle of fifths</span>
          </div>
          <span className="panel-title" style={{ color: 'var(--accent-text)' }}>{k.name} major</span>
        </div>
        <div className="panel-body">
          <div className="cof-wrap">
            <svg className="cof" viewBox="0 0 220 220" role="img" aria-label="Interactive circle of fifths">
              <circle cx={cx} cy={cy} r={rO} fill="none" stroke="#1F2730" strokeWidth="1" />
              <circle cx={cx} cy={cy} r={rI} fill="none" stroke="#1F2730" strokeWidth="1" />
              <g>
                {COF_KEYS.map((_, i) => {
                  const selected = i === keyIdx;
                  return (
                    <motion.path
                      key={i}
                      d={segPath(i)}
                      className="cof-segment"
                      animate={{ fill: selected ? '#7B8AB8' : '#161B22', stroke: selected ? '#A8B5D6' : '#1F2730' }}
                      transition={{ duration: 0.25 }}
                      onClick={() => setKeyIdx(i)}
                      style={{ cursor: 'pointer' }}
                    />
                  );
                })}
              </g>
              <g>
                {COF_KEYS.map((kk, i) => {
                  const { x, y } = labelPos(i);
                  const selected = i === keyIdx;
                  return (
                    <text
                      key={i}
                      x={x} y={y}
                      textAnchor="middle"
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="11"
                      fontWeight={selected ? 700 : 500}
                      fill={selected ? '#0E1117' : '#9CA8B5'}
                      className="cof-key-label"
                    >{kk.name}</text>
                  );
                })}
              </g>
              <text x={cx} y="106" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#6B7785" letterSpacing="1.4">SELECTED</text>
              <AnimatePresence mode="popLayout">
                <motion.text
                  key={k.name}
                  x={cx} y="126"
                  textAnchor="middle"
                  fontFamily="Inter, sans-serif"
                  fontSize="22"
                  fontWeight="600"
                  fill="#E6EDF3"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                >{k.name}</motion.text>
              </AnimatePresence>
            </svg>
            <div className="cof-meta">
              <div className="row"><span>Tonic</span><strong>{k.name}</strong></div>
              <div className="row"><span>Relative minor</span><strong>{k.rel}</strong></div>
              <div className="row"><span>Sharps / flats</span><strong>{k.acc}</strong></div>
              <div className="row" style={{ borderBottom: 0 }}>
                <span>Notes</span>
                <strong style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '11.5px' }}>{k.notes}</strong>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Progression */}
      <motion.div
        className="panel"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1], delay: 0.22 }}
        aria-label="Chord progression preview"
      >
        <div className="panel-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="dots" aria-hidden="true"><span /><span /><span /></div>
            <span className="panel-title">Progression — I&nbsp;V&nbsp;vi&nbsp;IV in <span>{k.name}</span></span>
          </div>
          <span className="panel-title">Tap a chord</span>
        </div>
        <div className="panel-body">
          <div className="progr">
            {chordList.map((c, i) => (
              <motion.button
                key={i}
                className={'chord' + (step === i ? ' playing' : '')}
                onClick={() => {
                  setStep(i);
                  window.setTimeout(() => setStep(null), 600);
                }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.12 }}
              >
                <span className="num">{c.num}</span>
                <span className="nm">{c.nm}</span>
                <span className="qual">{c.qual}</span>
              </motion.button>
            ))}
          </div>
          <div className="progr-toolbar">
            <span className="bpm" style={{ marginLeft: 'auto' }}>
              <span>4/4 · whole notes</span>
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
