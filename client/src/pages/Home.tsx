import { useState, type ReactNode } from 'react';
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
            transition={{ duration: reduceMotion ? 0 : 0.55, ease: 'easeOut' }}
          >
            <p className="eyebrow"><span className="eyebrow-rule" /> HELLO, I’M SAFAL</p>
            <h1 id="hero-title">Safal <em>Kunwar</em></h1>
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
            transition={{ duration: reduceMotion ? 0 : 0.55, delay: 0.08, ease: 'easeOut' }}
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
              <article className="hero-stat" key={item[1]}>
                <strong>{item[0]}</strong>
                <span>{item[1]}</span>
                <i>0{index + 1}</i>
              </article>
            ))}
          </div>
        </section>

        <section className="intro-section section-wrap" id="about">
          <div className="section-kicker">
            <span>01</span>
            <span>ABOUT</span>
          </div>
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
          <div className="education-row">
            {profile.education.map((item, index) => (
              <article className="education-item" key={item.title}>
                <span className="education-index">0{index + 1} / EDUCATION</span>
                <h3>{item.title}</h3>
                <p>{item.qualification}</p>
                <span className="education-status">{item.status}</span>
              </article>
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
              <article className="experience-item" key={item.title}>
                <span className="experience-number">0{index + 1}</span>
                <div className="experience-main">
                  <p className="experience-context">{item.context}</p>
                  <h3>{item.title}</h3>
                </div>
                <p className="experience-description">{item.description}</p>
                {item.duration && <span className="experience-duration">{item.duration}</span>}
              </article>
            ))}
          </div>
        </section>

        <section className="research-section" id="research">
          <div className="research-inner section-wrap">
            <div className="section-kicker section-kicker-light">
              <span>03</span>
              <span>RESEARCH NOTE</span>
            </div>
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
              <article className="project-card" key={project.name}>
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
            <div className="skills-layout">
              <div className="skills-map-column">
                <div className="skills-map-heading">
                  <span>INTERACTIVE TECHNOLOGY MAP</span>
                  <span>DRAG TO ROTATE</span>
                </div>
                <SkillsMapLoader reducedMotion={Boolean(reduceMotion)} />
                <p className="skills-map-note">Core technologies found across the selected project repositories.</p>
              </div>
              <div className="skills-grid">
                {profile.skills.map((group, index) => (
                  <article className="skill-group" key={group.category}>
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
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="credentials-section section-wrap" id="credentials">
          <div className="section-kicker">
            <span>06</span>
            <span>CERTIFICATES & ACHIEVEMENTS</span>
          </div>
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
                <article className="certificate-item" key={certificate.title}>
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
              ))}
            </div>
          </div>
          <div className="achievement-gallery" aria-label="Selected achievements and speaking events">
            {profile.highlights.map((highlight, index) => (
              <article className="achievement-card" key={highlight.title}>
                <div className="achievement-image-wrap">
                  <img src={highlight.imageUrl} alt={highlight.imageAlt} loading="lazy" />
                  <span className="achievement-index">0{index + 1} / {highlight.label}</span>
                </div>
                <h3>{highlight.title}</h3>
              </article>
            ))}
          </div>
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
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="section-kicker">
            <span>07</span>
            <span>CONTACT</span>
          </div>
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
