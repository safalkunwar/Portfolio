import { Fragment, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { profile } from '../content/portfolio';
import SkillsMapLoader from '../components/SkillsMapLoader';

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 18 18" className="arrow-icon">
      {diagonal ? <path d="M4 14 14 4M5 4h9v9" /> : <path d="M3 9h11m-4-4 4 4-4 4" />}
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 18 18" className="arrow-icon">
      <path d="M9 3v8m0 0 3-3m-3 3-3-3M4 14h10" />
    </svg>
  );
}

function Cloud({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 170 90" aria-hidden="true">
      <path d="M37 76h94c15 0 27-12 27-27 0-14-11-26-25-27C126 10 114 2 99 2 82 2 68 13 63 28c-5-4-11-6-18-6-16 0-29 13-29 29 0 14 9 25 21 25Z" />
    </svg>
  );
}

function Reveal({
  children,
  className,
  delay = 0,
  reducedMotion,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  reducedMotion: boolean;
}) {
  return (
    <motion.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: reducedMotion ? 0 : 0.58,
        delay: reducedMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

function SignalText({
  text,
  reducedMotion,
}: {
  text: string;
  reducedMotion: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.65 });
  const isOnScreen = useInView(ref, { amount: 0.45 });
  const highlightTiming = useHighlightTiming();

  return (
    <>
      <span className="visually-hidden">{text}</span>
      <span
        ref={ref}
        aria-hidden="true"
        className={[
          'signal-text',
          'highlight-text',
          isInView && !reducedMotion ? 'signal-text-active' : '',
          isOnScreen && !reducedMotion ? 'highlight-text-active' : '',
        ].filter(Boolean).join(' ')}
        data-signal={text}
        style={highlightTiming}
      >
        {text}
      </span>
    </>
  );
}

type HighlightStyle = CSSProperties & {
  '--highlight-period': string;
  '--highlight-delay': string;
};

function useHighlightTiming(): HighlightStyle {
  const [timing] = useState<HighlightStyle>(() => {
    const period = 13 + Math.random() * 11;

    return {
      '--highlight-period': String(period) + 's',
      '--highlight-delay': String(-Math.random() * period) + 's',
    };
  });

  return timing;
}

function HighlightText({
  text,
  reducedMotion,
  inline = false,
}: {
  text: string;
  reducedMotion: boolean;
  inline?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isOnScreen = useInView(ref, { amount: 0.45 });
  const highlightTiming = useHighlightTiming();

  return (
    <>
      <span className="visually-hidden">{text}</span>
      <span
        ref={ref}
        aria-hidden="true"
        className={[
          'highlight-text',
          inline ? 'keyword-highlight' : '',
          isOnScreen && !reducedMotion ? 'highlight-text-active' : '',
        ].filter(Boolean).join(' ')}
        style={highlightTiming}
      >
        {text}
      </span>
    </>
  );
}

const INLINE_HIGHLIGHT_PATTERN = /(?<![\p{L}\p{N}_])(36\+|2\+\s+years|CGPA\s*:?\s*\d+(?:\.\d+)?|Full-Stack Web Developer|full-stack web applications|Civil Engineering Sub-Engineer|Sub-Engineer \(Civil\)|React Native|GitHub Actions|Google Maps API|GPS\s*\/\s*Geolocation|Province-Level Hackathon Finalist|University Grants Commission|Green Technology|UK Knowledge Agent|IDP IELTS|Manus Academy|ICEF Academy|Spring Boot|Tailwind CSS|Express(?:\.js)?|Node\.js|Next\.js|AWS(?:\s+S3)?|AI\/ML|AutoCAD|PTE(?:\s+Academic)?|TypeScript|JavaScript|Python|Kotlin|Firebase|MongoDB|Docker|Leaflet|Vercel|Gandaki University|Hult Prize|cost estimation|site supervision|React|Django|MySQL|GitHub|Manus|AI|Java|PHP)(?![\p{L}\p{N}_])/giu;

function InlineHighlights({
  text,
  reducedMotion,
}: {
  text: string;
  reducedMotion: boolean;
}) {
  return (
    <>
      {text.split(INLINE_HIGHLIGHT_PATTERN).map((part, index) =>
        index % 2 === 1 ? (
          <HighlightText key={index} text={part} reducedMotion={reducedMotion} inline />
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </>
  );
}

function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {Array.from({ length: 24 }, (_, index) => {
        const duration = 18 + ((index * 7) % 13);
        const drift = ((index * 19) % 70) - 35;

        return (
          <i
            key={index}
            style={{
              left: `${(index * 37) % 100}%`,
              animationDelay: `-${(index * 11) % duration}s`,
              animationDuration: `${duration}s`,
              width: `${2 + (index % 4)}px`,
              height: `${2 + (index % 4)}px`,
              '--snow-drift': `${drift}px`,
            } as CSSProperties}
          />
        );
      })}
    </div>
  );
}

function ProjectArtwork({ index, name }: { index: number; name: string }) {
  return (
    <div className={`project-artwork project-artwork-${index + 1}`} aria-hidden="true">
      <div className="art-browser-bar">
        <span /><span /><span />
        <small>{name}</small>
      </div>
      <div className="art-canvas">
        {index === 0 ? (
          <div className="art-map-scene">
            <i className="map-road map-road-one" />
            <i className="map-road map-road-two" />
            <i className="map-road map-road-three" />
            <b className="map-pin map-pin-one" />
            <b className="map-pin map-pin-two" />
            <div className="art-place-card"><small>LOCAL EXPERIENCES</small><strong>Find your next story</strong><span>Culture · tea spots · hikes</span></div>
          </div>
        ) : index === 1 ? (
          <div className="art-assessment-scene">
            <div className="art-assessment-nav"><span>Practice session</span><b>Speaking</b></div>
            <div className="art-waveform"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
            <div className="art-feedback"><small>YOUR RESPONSE</small><strong>Practice · Review · Improve</strong><span>Feedback designed to guide the next attempt.</span></div>
          </div>
        ) : (
          <div className="art-language-scene">
            <div className="art-word-card"><small>DAILY PRACTICE</small><strong>One new word</strong><span>Listen · repeat · remember</span></div>
            <div className="art-word-stack"><i /><i /><i /></div>
            <span className="art-language-chip">LANGUAGE LAB</span>
          </div>
        )}
      </div>
      <span className="artwork-index">0{index + 1}</span>
    </div>
  );
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  const opensNewTab = href.startsWith('https://') || href.startsWith('http://');

  return (
    <a href={href} target={opensNewTab ? '_blank' : undefined} rel={opensNewTab ? 'noreferrer' : undefined}>
      {children}
      <Arrow diagonal />
    </a>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [interestsOpen, setInterestsOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const navItems = [
    ['About', '#about'],
    ['Journey', '#experience'],
    ['Research', '#research'],
    ['Projects', '#work'],
    ['Skills', '#skills'],
    ['Highlights', '#credentials'],
  ];

  return (
    <div className="portfolio-shell">
      <div className="background-scan" aria-hidden="true" />
      <Snowfall />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Back to top">
          <span className="brand-mark">SK</span>
          <span className="brand-name">
            Portfolio
            <small>{profile.location}</small>
          </span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav
          id="site-navigation"
          className={`main-nav${menuOpen ? ' nav-open' : ''}`}
          aria-label="Main navigation"
          onKeyDown={(event) => {
            if (event.key === 'Escape') setMenuOpen(false);
          }}
        >
          {navItems.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>
            Let’s talk <Arrow diagonal />
          </a>
        </nav>
      </header>

      <main id="main">
        <section className="hero section-wrap" id="top" aria-labelledby="hero-title">
          <motion.div
            className="hero-copy"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.62, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-console" aria-hidden="true">
              <span className="hero-console-host">portfolio@local</span>
              <span className="hero-console-command"><b>:~$</b> whoami</span>
              <i className="hero-console-cursor">_</i>
            </div>
            <p className="eyebrow"><span className="eyebrow-rule" /> CIVIL · SOFTWARE · RESEARCH</p>
            <h1 id="hero-title">
              <span className="visually-hidden">Safal Kunwar</span>
              <span aria-hidden="true">
                Safal <em data-text="Kunwar">Kunwar</em>
              </span>
            </h1>
            <p className="hero-subtitle">
              <SignalText text={profile.headline} reducedMotion={Boolean(reduceMotion)} />
            </p>
            <p className="hero-identity">
              <HighlightText text="Sub-Engineer (Civil)" reducedMotion={Boolean(reduceMotion)} />
              <span className="hero-divider">·</span>
              <HighlightText text="AI Research Enthusiast" reducedMotion={Boolean(reduceMotion)} />
              <span className="hero-divider">·</span>
              <HighlightText text="Aspiring Entrepreneur" reducedMotion={Boolean(reduceMotion)} />
            </p>
            <p className="hero-intro">
              <InlineHighlights text={profile.introduction} reducedMotion={Boolean(reduceMotion)} />
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore my work <Arrow />
              </a>
              <a className="button button-secondary" href="/cv/safal-kunwar-cv.pdf" download>
                Download CV <DownloadIcon />
              </a>
              <a className="hero-contact-link" href="#contact">
                Contact me <Arrow diagonal />
              </a>
            </div>
          </motion.div>

          <motion.aside
            className="hero-visual"
            aria-label="Portrait and professional highlights"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.66, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-info-card hero-info-card-research">
              <span>RESEARCH FOCUS</span>
              <strong>Trustworthy AI</strong>
            </div>
            <div className="hero-info-card hero-info-card-credential">
              <span>UK CREDENTIAL</span>
              <strong>Knowledge Agent</strong>
            </div>
            <span className="hero-float-tag hero-float-tag-top">Curious by nature</span>
            <div className="hero-portrait-wrap">
              <img
                className="hero-portrait"
                src="/images/portfolio/event-speaker.jpg"
                alt="Speaking at a technology event."
                fetchPriority="high"
              />
            </div>
          </motion.aside>
          <div className="hero-stats" aria-label="Portfolio highlights">
            {[
              [profile.repositoryCount, 'GitHub repositories'],
              [String(profile.certifications.length).padStart(2, '0'), 'Credentials'],
              ['2+ yrs', 'Teaching experience'],
            ].map((item, index) => (
              <motion.article
                className="hero-stat"
                key={item[1]}
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.48,
                  delay: reduceMotion ? 0 : 0.28 + index * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <strong>
                  <HighlightText text={item[0]} reducedMotion={Boolean(reduceMotion)} />
                </strong>
                <span>{item[1]}</span>
                <i>0{index + 1}</i>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="intro-section section-wrap" id="about">
          <div className="section-kicker">
            <span>01</span>
            <span>ABOUT</span>
          </div>
          <Reveal className="intro-reveal" reducedMotion={Boolean(reduceMotion)}>
          <div className="intro-content">
            <div className="about-photo-stack">
              <img src="/images/portfolio/hackathon-talk.jpg" alt="Speaking at a hackathon event." loading="lazy" />
              <span className="about-photo-note">A moment from the stage</span>
              <Cloud className="about-cloud" />
            </div>
            <div className="intro-copy">
              <p className="eyebrow">A LITTLE ABOUT ME</p>
              <h2>
                From physical blueprints
                <br />
                <em><SignalText text="to full-stack code." reducedMotion={Boolean(reduceMotion)} /></em>
              </h2>
              <p>
                <InlineHighlights
                  text="My engineering mindset started on real construction sites. After completing a civil sub-engineering program and handling AutoCAD drafting, cost estimation, and municipal site supervision, I transitioned into IT at Gandaki University. Now, instead of physical infrastructure, I architect full-stack web applications and modern software tools."
                  reducedMotion={Boolean(reduceMotion)}
                />
              </p>
              <p>
                <InlineHighlights
                  text="Outside of development, I’ve spent 2+ years coaching local and international students in English and PTE, which sharpened how I communicate complex ideas clearly. I also have a strong interest in trustworthy AI. Away from the screen, I’m an avid runner and athlete who loves staying active and pushing my endurance."
                  reducedMotion={Boolean(reduceMotion)}
                />
              </p>
            </div>
          </div>
          </Reveal>
          <div className="education-row">
            {profile.education.map((item, index) => (
              <Reveal className="education-reveal" key={item.title} delay={index * 0.08} reducedMotion={Boolean(reduceMotion)}>
              <article className="education-item">
                <span className="education-index">0{index + 1} / EDUCATION</span>
                <h3><HighlightText text={item.title} reducedMotion={Boolean(reduceMotion)} /></h3>
                <p><InlineHighlights text={item.qualification} reducedMotion={Boolean(reduceMotion)} /></p>
                <span className="education-status">{item.status}</span>
              </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="experience-section section-wrap" id="experience">
          <div className="section-kicker">
            <span>02</span>
            <span>EXPERIENCE</span>
          </div>
          <div className="section-heading-row">
            <h2>
              Teaching, site work,
              <br />
              <em><SignalText text="and research." reducedMotion={Boolean(reduceMotion)} /></em>
            </h2>
            <p>
              I’ve worked in teaching, municipal engineering, and research. Here are the details.
            </p>
          </div>
          <div className="experience-list">
            {profile.experience.map((item, index) => (
              <Reveal className="experience-reveal" key={item.title} delay={index * 0.07} reducedMotion={Boolean(reduceMotion)}>
              <article className="experience-item">
                <span className="experience-number">0{index + 1}</span>
                <div className="experience-main">
                  <p className="experience-context">
                    <InlineHighlights text={item.context} reducedMotion={Boolean(reduceMotion)} />
                  </p>
                  <h3><HighlightText text={item.title} reducedMotion={Boolean(reduceMotion)} /></h3>
                </div>
                <p className="experience-description">
                  <InlineHighlights text={item.description} reducedMotion={Boolean(reduceMotion)} />
                </p>
                {item.duration && <span className="experience-duration">{item.duration}</span>}
                {item.documentUrl && (
                  <div className="experience-document">
                    <a href={item.documentUrl} target="_blank" rel="noreferrer">
                      {item.documentLabel ?? 'Read document'} <Arrow diagonal />
                    </a>
                    {item.documentNote && <span>{item.documentNote}</span>}
                  </div>
                )}
              </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="research-section" id="research">
          <div className="research-inner section-wrap">
            <div className="section-kicker section-kicker-light">
              <span>03</span>
              <span>RESEARCH NOTE</span>
            </div>
            <Reveal className="research-reveal" reducedMotion={Boolean(reduceMotion)}>
            <div className="research-layout">
              <div className="research-title-block">
                <p className="eyebrow eyebrow-light">MY RESEARCH</p>
                <h2><SignalText text={profile.research.title} reducedMotion={Boolean(reduceMotion)} /></h2>
                <p className="research-type">{profile.research.type}</p>
              </div>
              <div className="research-copy">
                <p><InlineHighlights text={profile.research.description} reducedMotion={Boolean(reduceMotion)} /></p>
                <div className="research-themes" aria-label="Research themes">
                  {profile.research.themes.map((theme, index) => (
                    <span key={theme}>
                      <i>0{index + 1}</i>
                      {theme}
                    </span>
                  ))}
                </div>
                <a
                  className="research-document-link"
                  href={profile.research.documentUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {profile.research.documentLabel} <Arrow diagonal />
                </a>
                <p className="research-footnote">
                  {profile.research.documentNote} This is a review of existing research, not a clinical experiment.
                </p>
              </div>
            </div>
            </Reveal>
          </div>
        </section>

        <section className="work-section section-wrap" id="work">
          <div className="section-kicker">
            <span>04</span>
            <span>SELECTED PROJECTS</span>
          </div>
          <div className="section-heading-row work-heading">
            <h2>
              Things I’ve
              <br />
              <em><SignalText text="been building." reducedMotion={Boolean(reduceMotion)} /></em>
            </h2>
            <p>
              I have <HighlightText text={profile.repositoryCount} reducedMotion={Boolean(reduceMotion)} inline /> repositories on GitHub. These are a few projects I’d like to show;
              each has a live demo or source code to explore.
            </p>
          </div>
          <div className="project-grid">
            {profile.selectedProjects.map((project, index) => (
              <Reveal className="project-reveal" key={project.name} delay={index * 0.075} reducedMotion={Boolean(reduceMotion)}>
              <article className="project-card">
                <ProjectArtwork index={index} name={project.name} />
                <div className="project-copy">
                  <p className="project-category">
                    <InlineHighlights text={project.category} reducedMotion={Boolean(reduceMotion)} />
                  </p>
                  <h3><HighlightText text={project.name} reducedMotion={Boolean(reduceMotion)} /></h3>
                  <p className="project-description">
                    <InlineHighlights text={project.description} reducedMotion={Boolean(reduceMotion)} />
                  </p>
                  <ul className="technology-list" aria-label={`${project.name} technologies`}>
                    {project.technologies.map((technology) => (
                      <li key={technology}>
                        <HighlightText text={technology} reducedMotion={Boolean(reduceMotion)} inline />
                      </li>
                    ))}
                  </ul>
                  <div className="project-links">
                    <ExternalLink href={project.repositoryUrl}>Source code</ExternalLink>
                    <ExternalLink href={project.liveUrl}>Live demo</ExternalLink>
                  </div>
                </div>
              </article>
              </Reveal>
            ))}
          </div>
          <div className="additional-work">
            <div>
              <p className="eyebrow">OTHER REPOSITORIES</p>
              <h3>More work to explore</h3>
            </div>
            <ul>
              {profile.additionalProjects.map((project) => (
                <li key={project.name}>
                  <div>
                    <strong>{project.name}</strong>
                    <span><InlineHighlights text={project.description} reducedMotion={Boolean(reduceMotion)} /></span>
                  </div>
                  <small><InlineHighlights text={project.technologies} reducedMotion={Boolean(reduceMotion)} /></small>
                  <ExternalLink href={project.url}>Repository</ExternalLink>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="skills-section" id="skills">
          <div className="skills-inner section-wrap">
            <div className="section-kicker">
              <span>05</span>
              <span>SKILLS & TECHNOLOGIES</span>
            </div>
            <div className="section-heading-row skills-heading">
              <h2>
                Skills &
                <br />
                <em><SignalText text="Technologies." reducedMotion={Boolean(reduceMotion)} /></em>
              </h2>
              <p>
                The tools I’ve used to build projects, from the interface to the database.
              </p>
            </div>
            <Reveal className="skills-reveal" reducedMotion={Boolean(reduceMotion)}>
            <div className="skills-layout">
              <div className="skills-map-column">
                <div className="skills-map-heading">
                  <span className="skills-map-status"><i aria-hidden="true" /> INTERACTIVE TECHNOLOGY MAP</span>
                  <span>DRAG TO ROTATE</span>
                </div>
                <SkillsMapLoader reducedMotion={Boolean(reduceMotion)} />
                <p className="skills-map-note">Tools used in the projects listed here.</p>
              </div>
              <div className="skills-grid">
                {profile.skills.map((group, index) => (
                  <Reveal className="skill-reveal" key={group.category} delay={index * 0.055} reducedMotion={Boolean(reduceMotion)}>
                  <article className="skill-group">
                    <span className="skill-index">0{index + 1}</span>
                    <div>
                      <h3><HighlightText text={group.category} reducedMotion={Boolean(reduceMotion)} /></h3>
                      <p className="skill-note">
                        <InlineHighlights text={group.note} reducedMotion={Boolean(reduceMotion)} />
                      </p>
                      <ul>
                        {group.items.map((item) => (
                          <li key={item}>
                            <HighlightText text={item} reducedMotion={Boolean(reduceMotion)} inline />
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                  </Reveal>
                ))}
              </div>
            </div>
            </Reveal>
          </div>
        </section>

        <section className="credentials-section section-wrap" id="credentials">
          <div className="section-kicker">
            <span>06</span>
            <span>CERTIFICATES & ACHIEVEMENTS</span>
          </div>
          <Reveal className="credentials-reveal" reducedMotion={Boolean(reduceMotion)}>
          <div className="credentials-layout">
            <div className="credentials-heading">
              <h2>
                A few things<br />
                <em><SignalText text="I’m proud of." reducedMotion={Boolean(reduceMotion)} /></em>
              </h2>
              <p>Workshops, research, and community projects have all shaped my path.</p>
            </div>
            <div className="certificate-list">
              {profile.certifications.map((certificate, index) => (
                <Reveal className="certificate-reveal" key={certificate.title} delay={index * 0.06} reducedMotion={Boolean(reduceMotion)}>
                <article className={`certificate-item${certificate.title === 'Qualified UK Knowledge Agent' ? ' certificate-item-uk-agent' : ''}`}>
                  {certificate.imageUrl ? (
                    <img
                      className="certificate-image"
                      src={certificate.imageUrl}
                      alt={certificate.imageAlt ?? ''}
                      loading="lazy"
                    />
                  ) : (
                    <span className="certificate-mark" aria-hidden="true">M</span>
                  )}
                  <div className="certificate-copy">
                    <span className="certificate-label">0{index + 1} / CREDENTIAL</span>
                    <h3><HighlightText text={certificate.title} reducedMotion={Boolean(reduceMotion)} /></h3>
                    <p>
                      <InlineHighlights
                        text={`${certificate.issuer}${certificate.date ? ` · ${certificate.date}` : ''}`}
                        reducedMotion={Boolean(reduceMotion)}
                      />
                    </p>
                    {certificate.detail && (
                      <p className="certificate-detail">
                        <InlineHighlights text={certificate.detail} reducedMotion={Boolean(reduceMotion)} />
                      </p>
                    )}
                  </div>
                  {certificate.verificationUrl ? (
                    <ExternalLink href={certificate.verificationUrl}>View certificate</ExternalLink>
                  ) : (
                    <span className="certificate-type">{certificate.type}</span>
                  )}
                </article>
                </Reveal>
              ))}
            </div>
          </div>
          </Reveal>
          <div className="achievement-gallery" aria-label="Selected achievements and speaking events">
            {profile.highlights.map((highlight, index) => (
              <Reveal className="achievement-reveal" key={highlight.title} delay={index * 0.08} reducedMotion={Boolean(reduceMotion)}>
              <article className="achievement-card">
                <div className="achievement-image-wrap">
                  <img src={highlight.imageUrl} alt={highlight.imageAlt} loading="lazy" />
                  <span className="achievement-index">0{index + 1} / {highlight.label}</span>
                </div>
                <h3><HighlightText text={highlight.title} reducedMotion={Boolean(reduceMotion)} /></h3>
              </article>
              </Reveal>
            ))}
          </div>
          <div className="achievement-fact-grid" aria-label="Additional achievements">
            {profile.achievements.map((achievement, index) => (
              <Reveal className="achievement-fact-reveal" key={achievement.title} delay={index * 0.07} reducedMotion={Boolean(reduceMotion)}>
                <article className="achievement-fact">
                  <span>0{index + 1} / MILESTONE</span>
                  <h3><HighlightText text={achievement.title} reducedMotion={Boolean(reduceMotion)} /></h3>
                  <p><InlineHighlights text={achievement.detail} reducedMotion={Boolean(reduceMotion)} /></p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="athletics-reveal" reducedMotion={Boolean(reduceMotion)}>
          <article className="athletics-strip">
            <div className="athletics-copy">
              <span>OUTSIDE WORK</span>
              <h3><HighlightText text={profile.athletics.title} reducedMotion={Boolean(reduceMotion)} /></h3>
              <p><InlineHighlights text={profile.athletics.description} reducedMotion={Boolean(reduceMotion)} /></p>
            </div>
          </article>
          </Reveal>
        </section>

        <section className="interests-section section-wrap" id="hobbies">
          <div className="section-kicker">
            <span>07</span>
            <span>OUTSIDE WORK</span>
          </div>
          <div className="interests-intro">
            <div>
              <h2>Hobbies &amp; To-do List</h2>
              <p>Things I like doing—and a few I still want to try.</p>
            </div>
            <button
              className="interests-toggle"
              type="button"
              aria-expanded={interestsOpen}
              aria-controls="hobbies-panel"
              onClick={() => setInterestsOpen((open) => !open)}
            >
              <span>{interestsOpen ? 'Close list' : 'Open my list'}</span>
              <span className="interests-toggle-icon" aria-hidden="true">{interestsOpen ? '−' : '+'}</span>
            </button>
          </div>
          <motion.div
            id="hobbies-panel"
            className="interests-panel-clip"
            aria-hidden={!interestsOpen}
            inert={!interestsOpen}
            initial={false}
            animate={
              interestsOpen
                ? { height: 'auto', opacity: 1, y: 0, marginTop: 23 }
                : { height: 0, opacity: 0, y: 8, marginTop: 0 }
            }
            transition={{ duration: reduceMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="interests-panel">
              <figure className="interests-photo">
                <img
                  src="/images/portfolio/mountain-hike.jpg?v=213aacd"
                  alt="Standing in a snowy mountain landscape."
                  loading="lazy"
                />
                <figcaption>A day out in the mountains.</figcaption>
              </figure>
              <div className="interests-lists">
                <div className="interests-list-block">
                  <span className="interests-overline">HOBBIES</span>
                  <h3>Things I enjoy</h3>
                  <ul>
                    <li><span>01</span>Hiking</li>
                    <li><span>02</span>Exploring the world</li>
                    <li><span>03</span>Swimming</li>
                    <li><span>04</span>Walking</li>
                  </ul>
                </div>
                <div className="interests-list-block">
                  <span className="interests-overline">TO TRY</span>
                  <h3>On my list</h3>
                  <ul>
                    <li><span>01</span>Scuba diving</li>
                    <li><span>02</span>Solo skydiving</li>
                    <li><span>03</span>Try a giant swing</li>
                    <li><span>04</span>More adventures to come</li>
                  </ul>
                  </div>
                </div>
            </div>
          </motion.div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="section-kicker">
            <span>08</span>
            <span>CONTACT</span>
          </div>
          <Reveal className="contact-reveal" reducedMotion={Boolean(reduceMotion)}>
          <div className="contact-content">
            <div>
              <p className="eyebrow">LET’S CONNECT</p>
              <h2>
                Have a project
                <br />
                <em>in mind?</em>
              </h2>
              <p className="contact-intro">Email me, or find me on GitHub and LinkedIn. I’m happy to talk about web development, software, or research.</p>
            </div>
            <div className="contact-links">
              <ExternalLink href={'mailto:' + profile.links.email}>
                Email <span>{profile.links.email}</span>
              </ExternalLink>
              <ExternalLink href={profile.links.github}>
                GitHub <span>Projects and code</span>
              </ExternalLink>
              <ExternalLink href={profile.links.linkedin}>
                LinkedIn <span>Professional profile</span>
              </ExternalLink>
            </div>
          </div>
          </Reveal>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark">SK</span>
          <span className="brand-name">
            Portfolio
            <small>{profile.location}</small>
          </span>
        </a>
        <span className="footer-note">
          I build web apps and software in Nepal.
        </span>
        <a className="back-top" href="#top">
          Back to top ↑
        </a>
        <small>
          © {new Date().getFullYear()} safal9.com.np
        </small>
      </footer>
    </div>
  );
}
