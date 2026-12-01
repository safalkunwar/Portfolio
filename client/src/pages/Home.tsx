import { useState, type CSSProperties, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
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
  return (
    <a href={href} target="_blank" rel="noreferrer">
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
        <a className="brand" href="#top" aria-label={`${profile.name}, home`}>
          <span className="brand-mark">SK</span>
          <span className="brand-name">
            {profile.name}
            <small>Portfolio · Nepal</small>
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
              <span className="hero-console-host">safal@portfolio</span>
              <span className="hero-console-command"><b>:~$</b> whoami</span>
              <i className="hero-console-cursor">_</i>
            </div>
            <p className="eyebrow"><span className="eyebrow-rule" /> HELLO, I’M SAFAL</p>
            <h1 id="hero-title">Safal <em data-text="Kunwar">Kunwar</em></h1>
            <p className="hero-subtitle">Technology, research &amp; useful ideas.</p>
            <p className="hero-identity">
              Information Technology <span>·</span> Civil Engineering <span>·</span> AI research
            </p>
            <p className="hero-intro">{profile.introduction}</p>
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
            aria-label="Portrait and profile highlights"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.66, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <Cloud className="hero-cloud hero-cloud-back" />
            <Cloud className="hero-cloud hero-cloud-front" />
            <span className="hero-float-tag hero-float-tag-top">Curious by nature</span>
            <div className="hero-portrait-wrap">
              <img
                className="hero-portrait"
                src="/images/portfolio/event-speaker.jpg"
                alt="Safal speaking at a technology event."
                fetchPriority="high"
              />
              <span className="hero-photo-caption">{profile.name} · {profile.location}</span>
            </div>
            <span className="hero-float-tag hero-float-tag-bottom">400 m · 800 m athlete</span>
          </motion.aside>
          <div className="hero-stats" aria-label="Portfolio highlights">
            {[
              [String(profile.selectedProjects.length).padStart(2, '0'), 'Selected projects'],
              [String(profile.certifications.length).padStart(2, '0'), 'Credentials'],
              [String(profile.athletics.events.length).padStart(2, '0'), 'Race distances'],
              ['~2 yrs', 'Teaching experience'],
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
                <strong>{item[0]}</strong>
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
              <img src="/images/portfolio/hackathon-talk.jpg" alt="Safal speaking at a hackathon event." loading="lazy" />
              <span className="about-photo-note">A moment from the stage</span>
              <Cloud className="about-cloud" />
            </div>
            <div className="intro-copy">
              <p className="eyebrow">A LITTLE ABOUT ME</p>
              <h2>
                Different fields.
                <br />
                <em>One curious mind.</em>
              </h2>
              <p>
                My path brings together Information Technology and a Civil Engineering background.
                I’m interested in how clear thinking, useful software, and careful research can help
                solve everyday problems.
              </p>
              <p>
                Alongside building web projects, I’ve taught English and PTE preparation, explored
                trustworthy AI, and found focus and discipline through athletics.
              </p>
            </div>
          </div>
          </Reveal>
          <div className="education-row">
            {profile.education.map((item, index) => (
              <Reveal className="education-reveal" key={item.title} delay={index * 0.08} reducedMotion={Boolean(reduceMotion)}>
              <article className="education-item">
                <span className="education-index">0{index + 1} / EDUCATION</span>
                <h3>{item.title}</h3>
                <p>{item.qualification}</p>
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
              Learning by
              <br />
              <em>doing the work.</em>
            </h2>
            <p>
              Teaching and research have strengthened the way I listen, explain ideas, and think
              carefully about technology.
            </p>
          </div>
          <div className="experience-list">
            {profile.experience.map((item, index) => (
              <Reveal className="experience-reveal" key={item.title} delay={index * 0.07} reducedMotion={Boolean(reduceMotion)}>
              <article className="experience-item">
                <span className="experience-number">0{index + 1}</span>
                <div className="experience-main">
                  <p className="experience-context">{item.context}</p>
                  <h3>{item.title}</h3>
                </div>
                <p className="experience-description">{item.description}</p>
                {item.duration && <span className="experience-duration">{item.duration}</span>}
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
                <p className="eyebrow eyebrow-light">INDEPENDENT NARRATIVE LITERATURE REVIEW</p>
                <h2>{profile.research.title}</h2>
                <p className="research-type">{profile.research.type}</p>
              </div>
              <div className="research-copy">
                <p>{profile.research.description}</p>
                <div className="research-themes" aria-label="Research themes">
                  {profile.research.themes.map((theme, index) => (
                    <span key={theme}>
                      <i>0{index + 1}</i>
                      {theme}
                    </span>
                  ))}
                </div>
                <p className="research-footnote">
                  A review of existing literature; it is not an experimental clinical study.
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
              <em>been building.</em>
            </h2>
            <p>
              Selected projects from my GitHub, with live demos where available. Each link opens the
              project or its source repository.
            </p>
          </div>
          <div className="project-grid">
            {profile.selectedProjects.map((project, index) => (
              <Reveal className="project-reveal" key={project.name} delay={index * 0.075} reducedMotion={Boolean(reduceMotion)}>
              <article className="project-card">
                <ProjectArtwork index={index} name={project.name} />
                <div className="project-copy">
                  <p className="project-category">{project.category}</p>
                  <h3>{project.name}</h3>
                  <p className="project-description">{project.description}</p>
                  <ul className="technology-list" aria-label={`${project.name} technologies`}>
                    {project.technologies.map((technology) => (
                      <li key={technology}>{technology}</li>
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
                    <span>{project.description}</span>
                  </div>
                  <small>{project.technologies}</small>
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
                <em>Technologies.</em>
              </h2>
              <p>
                A comprehensive toolkit of modern technologies — built and battle-tested in
                production.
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
                <p className="skills-map-note">Core technologies found across the selected project repositories.</p>
              </div>
              <div className="skills-grid">
                {profile.skills.map((group, index) => (
                  <Reveal className="skill-reveal" key={group.category} delay={index * 0.055} reducedMotion={Boolean(reduceMotion)}>
                  <article className="skill-group">
                    <span className="skill-index">0{index + 1}</span>
                    <div>
                      <h3>{group.category}</h3>
                      <p className="skill-note">{group.note}</p>
                      <ul>
                        {group.items.map((item) => (
                          <li key={item}>{item}</li>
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
                Learning, sharing,<br />
                <em>showing up.</em>
              </h2>
              <p>Training, speaking, and athletics each give me a different way to learn and contribute.</p>
            </div>
            <div className="certificate-list">
              {profile.certifications.map((certificate, index) => (
                <Reveal className="certificate-reveal" key={certificate.title} delay={index * 0.06} reducedMotion={Boolean(reduceMotion)}>
                <article className="certificate-item">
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
                    <h3>{certificate.title}</h3>
                    <p>
                      {certificate.issuer}
                      {certificate.date ? ` · ${certificate.date}` : ''}
                    </p>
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
                <h3>{highlight.title}</h3>
              </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="athletics-reveal" reducedMotion={Boolean(reduceMotion)}>
          <article className="athletics-strip">
            <div className="athletics-number" aria-hidden="true">400<span>/</span>800</div>
            <div className="athletics-copy">
              <span>ATHLETICS</span>
              <h3>{profile.athletics.title}</h3>
              <p>{profile.athletics.description}</p>
            </div>
            <div className="athletics-events" aria-label="Race events">
              {profile.athletics.events.map((event) => <span key={event}>{event}</span>)}
            </div>
          </article>
          </Reveal>
        </section>

        <section className="interests-section section-wrap" id="hobbies">
          <div className="section-kicker">
            <span>07</span>
            <span>OUTSIDE THE ROUTINE</span>
          </div>
          <div className="interests-intro">
            <div>
              <h2>Hobbies &amp; To-do List</h2>
              <p>A few things I enjoy, and a few I hope to try.</p>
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
                  alt="Safal standing in a snowy mountain landscape."
                  loading="lazy"
                />
                <figcaption>Making room for the view.</figcaption>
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
                    <li><span>04</span>Many more places and experiences</li>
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
                Good work starts
                <br />
                <em>with a conversation.</em>
              </h2>
          <p className="contact-intro">I’m always glad to meet people building thoughtful things.</p>
            </div>
            <div className="contact-links">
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
            {profile.name}
            <small>{profile.location}</small>
          </span>
        </a>
        <span className="footer-note">
          Building practical technology. Exploring intelligent solutions.
        </span>
        <a className="back-top" href="#top">
          Back to top ↑
        </a>
        <small>
          © {new Date().getFullYear()} {profile.name}
        </small>
      </footer>
    </div>
  );
}
