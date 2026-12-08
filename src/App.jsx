import Aurora from './rb/Aurora.jsx';
import BlurText from './rb/BlurText.jsx';
import CountUp from './rb/CountUp.jsx';
import ShinyText from './rb/ShinyText.jsx';
import ScrollVelocity from './rb/ScrollVelocity.jsx';
import Magnet from './rb/Magnet.jsx';
import SpotlightCard from './rb/SpotlightCard.jsx';
import { ProjectShowcase, LayerStack } from './ScrollEffects.jsx';

/* The whole site uses three colours: ink, bone and mint (see styles.css). */
const MINT = '#3DDC97';
const INK = '#040807';
const BONE = '#EAF0EA';

const GITHUB = 'https://github.com/nagulog1';
const LINKEDIN = 'https://www.linkedin.com/in/nataraj-v-k-3539b831b/';

const featured = [
  {
    name: 'RideLog',
    tag: 'Web + Android app',
    live: 'https://ridelog-lime.vercel.app',
    repo: 'https://github.com/nagulog1/Ridelog',
    text: 'A ride diary that fills itself in. Tap Start, ride, hold Stop: RideLog draws your route on a real map, times it and pins every spot where you braked hard.',
    points: [
      'One React codebase runs the website and an Android app that keeps recording GPS with the screen off.',
      'Offline-first: rides are stored on the phone and sync to a Hono API on Vercel backed by Neon Postgres.',
      'Sign-in with email, Google or GitHub; GitHub Actions builds and signs the APK.'
    ],
    snippet: { label: 'Example ride', lines: ['18 km in 35 min', 'Top speed 62 km/h', '3 hard-braking spots'] },
    stack: ['React', 'TypeScript', 'MapLibre', 'Capacitor', 'Hono', 'Postgres'],
    wide: true
  },
  {
    name: 'PhishGuard',
    tag: 'Machine learning · Chrome extension',
    repo: 'https://github.com/nagulog1/PhishGuard',
    text: 'Warns you before you click a phishing link. A Manifest V3 extension asks a FastAPI service for a verdict and shows a green, amber or red badge, with the top reasons from SHAP.',
    snippet: { label: 'Held-out test', lines: ['99.4% precision at red', 'ROC-AUC 0.959', '101k URLs evaluated'] },
    stack: ['Python', 'XGBoost', 'SHAP', 'FastAPI']
  },
  {
    name: 'RepoLens',
    tag: 'AI developer tool',
    repo: 'https://github.com/nagulog1/Repolens-',
    text: 'Connect a GitHub repo, ask how it works and get streamed answers that cite the source. Every pull request gets an automatic review for security and performance issues.',
    snippet: { label: 'Under the hood', lines: ['Hybrid vector + keyword RAG', 'HMAC-verified webhooks', 'Token-bucket LLM budgets'] },
    stack: ['TypeScript', 'React', 'Express', 'MongoDB', 'Claude API']
  },
  {
    name: 'DevDeck',
    tag: 'Web + mobile',
    live: 'https://devdeck-t9ed.onrender.com',
    repo: 'https://github.com/nagulog1/DevDeck',
    text: 'One shareable developer card. Sign in with Google, link GitHub, LeetCode and Codeforces, and share your stats, projects and badges in one place.',
    snippet: { label: 'Platforms', lines: ['Website (React 19)', 'iOS + Android (Expo)', 'One Express API'] },
    stack: ['React 19', 'Express', 'PostgreSQL', 'Expo']
  },
  {
    name: 'FitMon',
    tag: 'Computer vision · IoT',
    repo: 'https://github.com/nagulog1/Internship_Fitmon',
    text: 'Checks bicep-curl form through a webcam: counts reps, scores posture on each one and warns when your elbow drifts. A wrist band with a force sensor adds grip pressure to the score.',
    snippet: { label: 'Per set', lines: ['Rep count + grade', 'Rep-by-rep chart', 'PDF report'] },
    stack: ['MediaPipe', 'React', 'Node.js', 'Socket.IO', 'C++']
  }
];

const more = [
  ['RNN vs LSTM vs GRU for IoT', 'Course study on real sensor data, weighing accuracy against edge-device cost. GRU reached 96.1% on occupancy.', 'Python · Keras · JAX', 'https://github.com/nagulog1/iot-rnn-lstm-gru'],
  ['Relay chat', 'Real-time chat with rooms, private messages, typing indicators, presence and saved history.', 'Node · Socket.IO · MongoDB', 'https://github.com/nagulog1/Realtime-Chat-app'],
  ['Meshwatch sign-up', 'SaaS landing page with an email-verified sign-up flow and a leads admin.', 'Express · MongoDB · Nodemailer', 'https://github.com/nagulog1/Saas-landing-signup'],
  ['Uni-O', 'Hackathons, coding challenges, teams and a leaderboard for college students.', 'Next.js · Prisma · NextAuth', 'https://github.com/nagulog1/Unio'],
  ['Secure file transfer', 'File transfer system with a Spring Boot API and a React front end.', 'Java · Spring Boot · React', 'https://github.com/nagulog1/Filetransfer'],
  ['Movie booking', 'Browse films, pick seats across show times and manage bookings.', 'React · Express · MongoDB', 'https://github.com/nagulog1/movie-booking-app-']
];

const layers = [
  ['01', 'Web & mobile', 'React, Next.js and Expo front ends on Node, Hono, FastAPI or Spring Boot APIs, deployed to Vercel and Render.'],
  ['02', 'Machine learning', 'Models measured honestly on held-out data: XGBoost with SHAP explanations, recurrent nets, pose detection and RAG.'],
  ['03', 'IoT & hardware', 'Sensors and microcontrollers that feed the cloud: Arduino builds, force sensors and edge-friendly models.']
];

const skills = ['TypeScript', 'React', 'Next.js', 'Node.js', 'Python', 'FastAPI', 'Java', 'Spring Boot', 'PostgreSQL', 'MongoDB', 'XGBoost', 'Keras', 'MediaPipe', 'Arduino', 'Docker', 'Vercel'];

const Arrow = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M4 12 12 4M6 4h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
);

function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <a href="#top" className="mark">nataraj<span>.</span></a>
        <nav className="nav-links" aria-label="Sections">
          <a href="#work">Work</a>
          <a href="#stack">Stack</a>
          <a href="#about">About</a>
        </nav>
        <a className="btn btn-sm" href="#contact">Get in touch</a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true">
        <Aurora colorStops={[INK, MINT, INK]} amplitude={1.1} blend={0.55} speed={0.6} height={0.5} glow={0.5} mouseInteraction={false} />
      </div>
      <div className="wrap hero-in">
        <p className="pill"><span className="dot" /> <ShinyText text="Open to internships and entry-level roles" color="rgba(234,240,234,.7)" shineColor={BONE} speed={3} /></p>
        <BlurText as="h1" text="I build software that ships, from the browser to the sensor." className="h1" delay={70} animateBy="words" direction="top" />
        <p className="sub">I'm Nataraj VK, a B.Tech CSE (IoT) student making full-stack apps, honest machine-learning models and hardware that talks to the cloud.</p>
        <div className="cta">
          <Magnet padding={60} magnetStrength={4}>
            <a className="btn btn-mint" href="#work">See my work</a>
          </Magnet>
          <a className="btn btn-ghost" href={GITHUB} target="_blank" rel="noopener">GitHub <Arrow /></a>
          <a className="btn btn-ghost" href={LINKEDIN} target="_blank" rel="noopener">LinkedIn <Arrow /></a>
        </div>
        <a className="scroll-cue" href="#stack">Scroll to see more</a>
      </div>
    </section>
  );
}

function Strip() {
  return (
    <section className="strip" id="stack" aria-label="Tools I use">
      <p className="wrap eyebrow">Tools I build with every week</p>
      <ScrollVelocity texts={[skills.join('  ·  ') + '  ·  ']} velocity={40} numCopies={4} fadeEdges className="strip-text" />
    </section>
  );
}

function Snippet({ s }) {
  return (
    <div className="snippet" aria-label={s.label}>
      <div className="snippet-bar"><i /><i /><i /><span>{s.label}</span></div>
      <ul>{s.lines.map(l => <li key={l}>{l}</li>)}</ul>
    </div>
  );
}

function Work() {
  return (
    <section className="section work-mobile">
      <div className="wrap">
        <div className="head">
          <h2>Selected work: products I designed, built and shipped</h2>
          <p>Every project has its source on GitHub. Two of them are live right now.</p>
        </div>
        <div className="grid">
          {featured.map(p => (
            <SpotlightCard key={p.name} className={'card' + (p.wide ? ' wide' : '')} spotlightColor={MINT} intensity={0.12} borderGlow={0.5}>
              <div className="card-body">
                <div className="card-copy">
                  <div className="card-top">
                    <span className="tag">{p.tag}</span>
                    {p.live && <span className="live"><span className="dot" />Live</span>}
                  </div>
                  <h3>{p.name}</h3>
                  <p>{p.text}</p>
                  {p.points && <ul className="points">{p.points.map(x => <li key={x}>{x}</li>)}</ul>}
                  <div className="chips">{p.stack.map(t => <span key={t}>{t}</span>)}</div>
                  <div className="links">
                    {p.live && <a className="mint-link" href={p.live} target="_blank" rel="noopener">Open live app <Arrow /></a>}
                    <a href={p.repo} target="_blank" rel="noopener">Source <Arrow /></a>
                  </div>
                </div>
                <Snippet s={p.snippet} />
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const items = [
    { to: 12, suffix: '+', label: 'projects on GitHub' },
    { to: 2, label: 'apps live on the web' },
    { to: 99.4, decimals: 1, suffix: '%', label: 'PhishGuard precision at red' },
    { to: 96.1, decimals: 1, suffix: '%', label: 'GRU occupancy accuracy' }
  ];
  return (
    <section className="stats" aria-label="Numbers">
      <div className="wrap stats-in">
        {items.map(s => (
          <div key={s.label} className="stat">
            <span className="stat-n"><CountUp to={s.to} decimals={s.decimals} suffix={s.suffix || ''} duration={1.6} /></span>
            <span className="stat-l">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function More() {
  return (
    <section className="section" aria-labelledby="more-h">
      <div className="wrap">
        <div className="head"><h2 id="more-h">More projects</h2><p>Smaller builds, studies and experiments.</p></div>
        <div className="rows">
          {more.map(([n, d, t, u]) => (
            <a key={n} className="row" href={u} target="_blank" rel="noopener">
              <span className="row-n">{n}</span><span className="row-d">{d}</span><span className="row-t">{t}</span><span className="row-a"><Arrow /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-h">
      <div className="wrap about">
        <div>
          <h2 id="about-h">Education</h2>
        </div>
        <div className="about-cards">
          <SpotlightCard className="card" spotlightColor={MINT} intensity={0.1}>
            <div className="card-copy">
              <span className="tag">Undergraduate</span>
              <h3>B.Tech, Computer Science & Engineering (IoT)</h3>
              <p>B.S. Abdur Rahman Crescent Institute of Science & Technology</p>
            </div>
          </SpotlightCard>
          <SpotlightCard className="card" spotlightColor={MINT} intensity={0.1}>
            <div className="card-copy">
              <span className="tag">Coursework project</span>
              <h3>Artificial Intelligence and IoT</h3>
              <p>A comparative study of RNN, LSTM and GRU models on IoT sensor data, weighing accuracy against edge-device cost.</p>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-bg" aria-hidden="true">
        <Aurora colorStops={[INK, MINT, INK]} amplitude={0.8} blend={0.6} speed={0.4} height={0.4} glow={0.4} direction="bottom" mouseInteraction={false} />
      </div>
      <div className="wrap contact-in">
        <BlurText as="h2" text="Let's build the next thing together." className="contact-h" delay={60} />
        <p>The quickest way to see what I can do is my GitHub. For anything else, message me on LinkedIn.</p>
        <div className="cta center">
          <Magnet padding={60} magnetStrength={4}>
            <a className="btn btn-mint" href={LINKEDIN} target="_blank" rel="noopener">Message me on LinkedIn</a>
          </Magnet>
          <a className="btn btn-ghost" href={GITHUB} target="_blank" rel="noopener">github.com/nagulog1 <Arrow /></a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#work">Skip to main content</a>
      <Nav />
      <main>
        <Hero />
        <Strip />
        <div id="work">
          <ProjectShowcase items={featured} mint={MINT} />
          <Work />
        </div>
        <LayerStack layers={layers} />
        <Stats />
        <More />
        <About />
        <Contact />
      </main>
      <footer className="foot">
        <div className="wrap foot-in">
          <span className="mark">nataraj<span>.</span></span>
          <span>© 2026 Nataraj VK</span>
          <span className="foot-links"><a href={GITHUB} target="_blank" rel="noopener">GitHub</a><a href={LINKEDIN} target="_blank" rel="noopener">LinkedIn</a></span>
        </div>
      </footer>
    </>
  );
}
