import { useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const github = 'https://github.com/safalkunwar';

const skillGroups = [
  {
    id: 'frontend',
    label: 'Frontend',
    note: 'Interfaces, responsive layouts, and motion on the web.',
    glyph: '01',
    skills: [
      ['React', 'R'], ['Next.js', 'N'], ['TypeScript', 'TS'],
      ['Tailwind CSS', 'TW'], ['Framer Motion', 'FM'], ['Three.js', '3D'],
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    note: 'APIs, data stores, and the connective tissue behind products.',
    glyph: '02',
    skills: [
      ['Node.js', 'JS'], ['Express', 'EX'], ['Firebase', 'FB'],
      ['MongoDB', 'DB'], ['PostgreSQL', 'PG'], ['REST APIs', 'API'],
    ],
  },
  {
    id: 'ai',
    label: 'AI & ML',
    note: 'Language, evaluation, and analytics—applied where they help.',
    glyph: '03',
    skills: [
      ['Machine Learning', 'ML'], ['NLP', 'NLP'], ['Data Analysis', '∑'],
      ['Python', 'Py'], ['TensorFlow', 'TF'], ['OpenAI', 'AI'],
    ],
  },
  {
    id: 'devops',
    label: 'DevOps',
    note: 'Version control, deployment, containers, and build tooling.',
    glyph: '04',
    skills: [
      ['Git', 'G'], ['Docker', 'DK'], ['AWS', 'AWS'],
      ['GitHub Actions', 'GH'], ['Webpack', 'WP'], ['Vite', 'VT'],
    ],
  },
];

const moreTools = ['GraphQL', 'Redis', 'Kubernetes', 'Linux', 'Jest', 'Prisma', 'tRPC', 'Socket.io'];
function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 18 18" className="arrow-icon">
      {diagonal ? (
        <path d="M4 14 14 4M5 4h9v9" />
      ) : (
        <path d="M3 9h11m-4-4 4 4-4 4" />
      )}
    </svg>
  );
}

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: reduceMotion ? 0 : 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function ThinkingGraphic() {
  return (
    <div className="thinking-graphic" aria-label="A human-led creative process, with AI as one of the tools">
      <div className="graphic-topline">
        <span>FIELD NOTE&nbsp; / &nbsp;001</span>
        <span className="graphic-status"><i /> IN GOOD COMPANY</span>
      </div>
      <div className="graphic-stage">
        <div className="graphic-orbit orbit-a" />
        <div className="graphic-orbit orbit-b" />
        <div className="orbit-label label-idea">IDEA</div>
        <div className="orbit-label label-build">BUILD</div>
        <div className="orbit-label label-review">REVIEW</div>
        <div className="graphic-core">
          <span className="core-spark">✳</span>
          <span>HUMAN<br />INTENT</span>
        </div>
        <div className="graphic-satellite"><span>✦</span></div>
      </div>
      <div className="graphic-caption">
        <span>01 — 03</span>
        <span>AI CAN HELP MAKE THE FIRST DRAFT.<br />TASTE DECIDES WHAT STAYS.</span>
      </div>
    </div>
  );
}

type Project = {
  number: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  stack: string[];
  href: string;
  visualLabel: string;
};

const projects: Project[] = [
  {
    number: '01',
    slug: 'pte',
    title: 'PTE Practice',
    category: 'AI · LANGUAGE LEARNING',
    summary: 'An English test practice platform exploring AI-assisted scoring, feedback, and skill diagnostics.',
    stack: ['TypeScript', 'React', 'AI / ML'],
    href: 'https://github.com/safalkunwar/PTE',
    visualLabel: 'PRACTICE, LISTEN, IMPROVE',
  },
  {
    number: '02',
    slug: 'track',
    title: 'V-TRACK',
    category: 'MOBILITY · REAL-TIME',
    summary: 'A campus vehicle tracking project focused on clearer location updates and more predictable journeys.',
    stack: ['JavaScript', 'GPS', 'Firebase'],
    href: 'https://github.com/safalkunwar/V-TRACK',
    visualLabel: 'A BETTER VIEW OF THE ROUTE',
  },
  {
    number: '03',
    slug: 'agri',
    title: 'AgriSense',
    category: 'AGRICULTURE · DATA',
    summary: 'A practical farm dashboard concept bringing crop recommendations, weather, and market context together.',
    stack: ['JavaScript', 'Data', 'AI experiments'],
    href: 'https://github.com/safalkunwar/Agrisense',
    visualLabel: 'GROW WITH BETTER CONTEXT',
  },
  {
    number: '04',
    slug: 'office',
    title: 'Office Management',
    category: 'WORKFLOW · WEB APP',
    summary: 'An internal operations tool for student applications, class enrollments, documents, and staff activity.',
    stack: ['JavaScript', 'Firebase', 'Operations'],
    href: 'https://github.com/safalkunwar/office',
    visualLabel: 'LESS ADMIN, MORE CLARITY',
  },
];

function ProjectArtwork({ project }: { project: Project }) {
  return (
    <div className={`project-artwork artwork-${project.slug}`} aria-hidden="true">
      <span className="artwork-index">{project.number} / PROJECT</span>
      {project.slug === 'pte' && (
        <div className="pte-sheet"><div className="sheet-head"><span>LISTENING PRACTICE</span><span>01 — 04</span></div><strong>Hear the idea.<br /><em>Find your words.</em></strong><div className="waveform">{Array.from({ length: 25 }, (_, i) => <i key={i} style={{ height: `${9 + ((i * 29 + 11) % 35)}px` }} />)}</div><div className="sheet-progress"><i /></div><span className="sheet-foot">A LITTLE PRACTICE ADDS UP&nbsp; ↗</span></div>
      )}
      {project.slug === 'track' && (
        <div className="track-map"><div className="map-grid" /><svg viewBox="0 0 300 150" role="presentation"><path className="route-under" d="M28 108 C72 111 55 43 113 54 S166 133 211 88 S241 45 279 39" /><path className="route-line" d="M28 108 C72 111 55 43 113 54 S166 133 211 88 S241 45 279 39" /></svg><span className="map-pin pin-start">START</span><span className="map-pin pin-end">CAMPUS</span><span className="map-time">NEXT STOP <b>04 MIN</b></span></div>
      )}
      {project.slug === 'agri' && (
        <div className="agri-board"><div className="agri-top"><span>FIELD NOTES</span><span>GROW / 01</span></div><div className="agri-sun" /><div className="agri-plant"><i /><i /><i /><i /><b /></div><div className="agri-ground" /><div className="agri-crop"><span>RICE</span><span>MAIZE</span><span>LENTIL</span></div><span className="agri-caption">SMALL SIGNALS.<br />BETTER DECISIONS.</span></div>
      )}
      {project.slug === 'office' && (
        <div className="office-board"><div className="office-head"><span>DAILY OPERATIONS</span><span>↗</span></div><div className="office-stat-row"><div><small>APPLICATIONS</small><b>08</b></div><div><small>CLASSES</small><b>04</b></div><div><small>TO REVIEW</small><b>03</b></div></div><div className="office-list"><div><i /><span>Student application</span><b>REVIEW</b></div><div><i /><span>PTE enrollment</span><b>READY</b></div><div><i /><span>Document check</span><b>IN PROGRESS</b></div></div></div>
      )}
      <span className="artwork-label">{project.visualLabel}</span>
    </div>
  );
}

export default function Home() {
  const reduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSkillGroup, setActiveSkillGroup] = useState(skillGroups[0].id);
  const activeSkills = skillGroups.find((group) => group.id === activeSkillGroup) ?? skillGroups[0];
  return (
    <div className="portfolio-shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Safal Kunwar, home">
          <span className="brand-mark">s<span>·</span>9</span>
          <span className="brand-name">SAFAL KUNWAR <i>PORTFOLIO</i></span>
        </a>
        <nav className={`main-nav${menuOpen ? ' nav-open' : ''}`} id="site-navigation" aria-label="Main navigation" onKeyDown={(event) => { if (event.key === 'Escape') setMenuOpen(false); }}>
          <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
          <a href="#toolkit" onClick={() => setMenuOpen(false)}>Toolkit</a>
          <a href="#journey" onClick={() => setMenuOpen(false)}>Journey</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>Let’s talk <Arrow diagonal /></a>
        </nav>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="site-navigation" onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
      </header>

      <main id="main">
        <section className="hero section-wrap" id="top">
          <motion.div
            className="hero-copy"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow"><span className="eyebrow-dot" /> DEVELOPER&nbsp; / &nbsp;DESIGN-MINDED&nbsp; / &nbsp;AI-CURIOUS</p>
            <h1>Build with care.<br /><em>Think with curiosity.</em></h1>
            <p className="hero-intro">I’m Safal, a full-stack developer who cares about the details people feel. I build for the web and explore where AI can make useful work better.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">See what I’m making <Arrow /></a>
              <a className="button button-quiet" href={github} target="_blank" rel="noreferrer">Find me on GitHub <Arrow diagonal /></a>
            </div>
            <div className="hero-location"><span>NEPAL</span><span className="location-rule" /><span>OPEN TO LEARNING & GOOD IDEAS</span></div>
          </motion.div>
          <motion.div
            className="hero-art-wrap"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96, rotate: -1.5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <ThinkingGraphic />
            <span className="art-index">CURIOUS BY DESIGN&nbsp; ↗</span>
          </motion.div>
        </section>

        <div className="ticker" aria-label="Things I enjoy working with">
          <div className="ticker-track"><span>THOUGHTFUL INTERFACES</span><i>✳</i><span>FULL-STACK BUILDING</span><i>✳</i><span>PRACTICAL AI</span><i>✳</i><span>ALWAYS LEARNING</span><i>✳</i><span>THOUGHTFUL INTERFACES</span><i>✳</i><span>FULL-STACK BUILDING</span><i>✳</i><span>PRACTICAL AI</span><i>✳</i><span>ALWAYS LEARNING</span><i>✳</i></div>
        </div>

        <section className="work-section section-wrap" id="work">
          <Reveal className="section-head">
            <div><p className="eyebrow">01 / SELECTED WORK</p><h2>Useful ideas,<br /><em>made real.</em></h2></div>
            <p className="section-intro">A few projects exploring how technology can make learning, getting around, and everyday work a little clearer.</p>
          </Reveal>
          <div className="project-grid">
            {projects.map((project, index) => (
              <Reveal className={`work-card work-card-${project.slug}`} delay={index * 0.07} key={project.slug}>
                <a className="work-card-link" href={project.href} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`}>
                  <ProjectArtwork project={project} />
                  <div className="work-card-copy">
                    <div className="work-card-meta"><span>{project.category}</span><span>{project.number} ↗</span></div>
                    <h3>{project.title}<Arrow diagonal /></h3>
                    <p>{project.summary}</p>
                    <div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
          <a className="all-work-link" href={`${github}?tab=repositories`} target="_blank" rel="noreferrer">There’s more where that came from <Arrow diagonal /></a>
        </section>

        <section className="skills-section" id="toolkit">
          <div className="skills-inner section-wrap">
            <Reveal className="skills-intro">
              <p className="eyebrow eyebrow-light">02 / SKILLS & TECHNOLOGIES</p>
              <div className="skills-intro-row"><h2>A practical<br />toolkit<span>.</span></h2><p>Different problems call for different tools. Explore the stack by area—no rankings, just the technologies in my GitHub portfolio.</p></div>
            </Reveal>
            <Reveal className="skills-terminal" delay={0.08}>
              <div className="terminal-topbar"><div className="terminal-lights"><i /><i /><i /></div><span className="terminal-title">SAFAL / STACK INDEX</span><span className="terminal-status"><i /> ONLINE</span></div>
              <div className="terminal-body">
                <aside className="skill-sidebar" aria-label="Filter technologies by area">
                  <p className="terminal-command"><span>~/</span> skills --list</p>
                  <div className="skill-filters">{skillGroups.map((group) => <button className={`skill-filter${activeSkillGroup === group.id ? ' is-active' : ''}`} type="button" key={group.id} aria-pressed={activeSkillGroup === group.id} onClick={() => setActiveSkillGroup(group.id)}><span className="filter-index">{group.glyph}</span><span>{group.label}</span><span className="filter-count">06</span></button>)}</div>
                  <div className="sidebar-status"><span className="sidebar-status-dot" /> INDEXED FROM THE TOOLKIT<br />USED ACROSS WEB & AI PROJECTS</div>
                </aside>
                <div className="skill-output" aria-live="polite">
                  <div className="output-heading"><div><span className="output-path">~/skills/{activeSkills.id}</span><h3>{activeSkills.label}<span className="cursor">_</span></h3><p>{activeSkills.note}</p></div><span className="output-page">{activeSkills.glyph} <i>/</i> 04</span></div>
                  <div className="technology-grid">{activeSkills.skills.map(([name, mark], index) => <div className="technology-tile" key={name} style={{ transitionDelay: `${index * 35}ms` }}><span className="technology-mark">{mark}</span><span className="technology-name">{name}</span><i className="technology-dot" /></div>)}</div>
                  <details className="more-tools"><summary>More tools in the wider stack <span>+ EXPAND</span></summary><div className="more-tool-list">{moreTools.map((tool) => <span key={tool}>{tool}</span>)}</div></details>
                </div>
              </div>
              <div className="terminal-bottombar"><span>24 CORE TECHNOLOGIES <i>·</i> 4 AREAS</span><span>TOOLS ARE A MEANS, NOT THE MEASURE.</span></div>
            </Reveal>
          </div>
        </section>

        <section className="approach-section" id="approach">
          <div className="approach-inner section-wrap">
            <Reveal className="approach-intro">
              <p className="eyebrow eyebrow-light">03 / A PRACTICAL TAKE ON AI</p>
              <h2>Let the tools<br />be smart.<br /><em>Keep the work<br />human.</em></h2>
              <p>AI is interesting when it gives people more room to think, make, and solve real problems. The goal isn’t to automate the point of view; it’s to spend more time on it.</p>
              <a className="text-link text-link-light" href={github} target="_blank" rel="noreferrer">Follow what I’m exploring <Arrow diagonal /></a>
            </Reveal>
            <Reveal className="approach-cards" delay={0.1}>
              <article className="approach-card"><span className="approach-count">01</span><div><h3>Explore more paths</h3><p>Use AI to get past the blank page and compare directions sooner.</p></div><span className="approach-symbol symbol-spark">✳</span></article>
              <article className="approach-card"><span className="approach-count">02</span><div><h3>Make the useful bits</h3><p>Look for small, clear ways technology can take friction out of everyday work.</p></div><span className="approach-symbol symbol-loop">↗</span></article>
              <article className="approach-card"><span className="approach-count">03</span><div><h3>Keep a human in charge</h3><p>Good tools can suggest. People bring context, judgment, and care.</p></div><span className="approach-symbol symbol-dot">●</span></article>
              <div className="approach-footnote"><span>THE SHORT VERSION</span><span>AI FOR MOMENTUM.<br />HUMANS FOR MEANING.</span></div>
            </Reveal>
          </div>
          <div className="approach-orbit" aria-hidden="true"><i /><i /><i /></div>
        </section>

        <section className="journey-section section-wrap" id="journey">
          <Reveal className="section-head journey-head">
            <div><p className="eyebrow">04 / A FEW STOPS ALONG THE WAY</p><h2>Different paths.<br /><em>Shared curiosity.</em></h2></div>
            <p className="section-intro">Teaching, engineering, entrepreneurship, and AI have all shaped how I think about building useful things.</p>
          </Reveal>
          <div className="journey-grid">
            <Reveal className="journey-item"><span className="journey-count">01</span><span className="journey-date">FOUNDATIONS</span><h3>Civil engineering</h3><p>A diploma in civil engineering built my interest in practical systems, careful planning, and how ideas work in the real world.</p></Reveal>
            <Reveal className="journey-item" delay={0.06}><span className="journey-count">02</span><span className="journey-date">2022 — PRESENT</span><h3>English teaching</h3><p>PTE teaching and an IDP IELTS Train the Trainer workshop helped me learn to explain complex things clearly.</p></Reveal>
            <Reveal className="journey-item" delay={0.12}><span className="journey-count">03</span><span className="journey-date">2023</span><h3>Entrepreneurship</h3><p>A six-month UGC entrepreneurship program at Gandaki University introduced me to idea validation and pitching.</p></Reveal>
            <Reveal className="journey-item journey-ai" delay={0.18}><span className="journey-count">04</span><span className="journey-date">MAY 2026</span><h3>AI workflow design</h3><p>Completed the Manus Advanced Certificate, focused on AI-assisted workflows, automation, and business execution.</p><a href="https://academy.manus.im/certificate/manus-advanced-certificate-f7479f52-930e-4192-8798-7079f3a2604d" target="_blank" rel="noreferrer">View certificate <Arrow diagonal /></a></Reveal>
          </div>
        </section>

        <section className="about-section section-wrap" id="about">
          <Reveal className="about-label"><p className="eyebrow">05 / THE PERSON BEHIND THE PIXELS</p><span className="about-star">✳</span></Reveal>
          <Reveal className="about-main" delay={0.06}>
            <h2>Curiosity is a<br />pretty good<br /><em>starting point.</em></h2>
            <div className="about-copy"><p className="about-lede">I’m Safal Kunwar—a full-stack developer and creative problem solver.</p><p>I like figuring out how things work, turning tangled ideas into clear interfaces, and learning by making. Right now, I’m especially curious about how AI can help people do thoughtful work without losing the human touch.</p><div className="about-tools"><span className="tools-label">CURRENT TOOLKIT</span><div className="tag-list"><span>React</span><span>TypeScript</span><span>Vite</span><span>Framer Motion</span></div></div></div>
          </Reveal>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <Reveal className="contact-card">
            <div><p className="eyebrow eyebrow-light">06 / YOUR TURN</p><h2>Got a good<br /><em>question?</em></h2><p>Have an idea, a project, or just want to talk about making things? I’m one GitHub message away.</p><a className="button button-lime" href={`${github}?tab=repositories`} target="_blank" rel="noreferrer">Say hello on GitHub <Arrow diagonal /></a></div>
            <div className="contact-art" aria-hidden="true"><div className="contact-ring ring-one" /><div className="contact-ring ring-two" /><div className="contact-core">s<span>·</span>9</div><span className="contact-spark">✳</span><span className="contact-art-caption">MAKE SOMETHING<br />THAT MATTERS</span></div>
          </Reveal>
        </section>
      </main>

      <footer className="site-footer section-wrap"><a className="brand footer-brand" href="#top"><span className="brand-mark">s<span>·</span>9</span><span className="brand-name">SAFAL KUNWAR <i>NEPAL</i></span></a><span className="footer-note">MADE WITH CURIOSITY & A HUMAN EYE</span><a className="back-top" href="#top">BACK TO TOP ↑</a><small>© {new Date().getFullYear()} SAFAL KUNWAR</small></footer>
    </div>
  );
}
