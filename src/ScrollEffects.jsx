import { useRef, useState } from 'react';
import { useScroll, useMotionValueEvent } from 'motion/react';
import SpotlightCard from './rb/SpotlightCard.jsx';

/* Scroll progress of a tall section -> active step index. */
function useStep(ref, count) {
  const [step, setStep] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', v => {
    const next = Math.min(count - 1, Math.max(0, Math.floor(v * count * 0.999)));
    setStep(s => (s === next ? s : next));
  });
  return step;
}

const Arrow = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M4 12 12 4M6 4h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
);

/* Effect 1: sticky list on the left, project windows slide through on the right. */
export function ProjectShowcase({ items, mint }) {
  const ref = useRef(null);
  const step = useStep(ref, items.length);
  return (
    <section className="showcase" id="work" ref={ref} style={{ '--n': items.length }}>
      <div className="showcase-sticky">
        <div className="wrap showcase-in">
          <div className="showcase-left">
            <h2>Selected work, built and shipped</h2>
            <ol className="steps">
              {items.map((p, i) => (
                <li key={p.name} className={i === step ? 'on' : ''}>
                  <span className="steps-n">{i + 1}</span>
                  <div>
                    <h3>{p.name}{p.live && <span className="live"><span className="dot" />Live</span>}</h3>
                    <div className="steps-more" aria-hidden={i !== step}>
                      <p>{p.text}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="panels">
            {items.map((p, i) => (
              <div key={p.name} className={'panel ' + (i < step ? 'past' : i > step ? 'next' : 'now')} aria-hidden={i !== step}>
                <SpotlightCard className="panel-card" spotlightColor={mint} intensity={0.12} borderGlow={0.5}>
                  <div className="win-bar"><i /><i /><i /><span>{p.name.toLowerCase()} · {p.tag}</span></div>
                  <div className="panel-body">
                    <ul className="panel-lines">{p.snippet.lines.map(l => <li key={l}>{l}</li>)}</ul>
                    {p.points && <ul className="points">{p.points.map(x => <li key={x}>{x}</li>)}</ul>}
                    <div className="chips">{p.stack.map(t => <span key={t}>{t}</span>)}</div>
                    <div className="links">
                      {p.live && <a className="mint-link" href={p.live} target="_blank" rel="noopener" tabIndex={i === step ? 0 : -1}>Open live app <Arrow /></a>}
                      <a href={p.repo} target="_blank" rel="noopener" tabIndex={i === step ? 0 : -1}>Source <Arrow /></a>
                    </div>
                  </div>
                </SpotlightCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* Effect 2: an isometric stack of layers that builds up as you scroll. */
const PLANES = [
  { label: 'Web & mobile', kind: 'ui' },
  { label: 'Machine learning', kind: 'ml' },
  { label: 'IoT & hardware', kind: 'iot' }
];

function PlaneArt({ kind }) {
  if (kind === 'ui') return (
    <div className="art art-ui"><b /><i /><i /><i className="short" /><span className="btn-art" /></div>
  );
  if (kind === 'ml') return (
    <div className="art art-ml">{Array.from({ length: 12 }, (_, k) => <span key={k} className={[2, 5, 9].includes(k) ? 'hot' : ''} />)}</div>
  );
  return (
    <div className="art art-iot">{Array.from({ length: 8 }, (_, k) => <span key={k} className={k === 5 ? 'hot' : ''} />)}</div>
  );
}

export function LayerStack({ layers }) {
  const ref = useRef(null);
  const step = useStep(ref, layers.length);
  return (
    <section className="stack3d" ref={ref} style={{ '--n': layers.length }} aria-labelledby="layers-h">
      <div className="stack3d-sticky">
        <div className="wrap stack3d-in">
          <div className="iso" aria-hidden="true">
            <div className="iso-scene">
              {PLANES.map((pl, i) => (
                <div key={pl.label} className={'plane' + (i <= step ? ' shown' : '') + (i === step ? ' active' : '')} style={{ '--i': i }}>
                  <PlaneArt kind={pl.kind} />
                  <span className="plane-label">{pl.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="stack3d-copy">
            <h2 id="layers-h">Three layers I work across</h2>
            <ol className="steps">
              {layers.map(([n, t, d], i) => (
                <li key={n} className={i === step ? 'on' : i < step ? 'done' : ''}>
                  <span className="steps-n">{i + 1}</span>
                  <div><h3>{t}</h3><div className="steps-more open"><p>{d}</p></div></div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
