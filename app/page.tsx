import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Github,
  GraduationCap,
  Mail,
  Terminal,
} from "lucide-react";
import {
  HeroEntrance,
  NotebookRun,
  ProjectsPin,
  Reveal,
} from "./components/ScrollAnimations";
import { portfolioData } from "./data/portfolio";

function ScatterPlot() {
  return (
    <div className="plot-card" aria-label="Decorative scatter plot preview">
      <div className="plot-card-top">
        <span className="plot-dot" />
        <span>{portfolioData.hero.chartCaption}</span>
        <span className="plot-menu" aria-hidden="true">···</span>
      </div>
      <div className="plot-title-row">
        <div>
          <p className="plot-overline">VISUALIZATION / 001</p>
          <h2>{portfolioData.hero.chartTitle}</h2>
        </div>
        <span className="plot-icon"><Braces size={18} /></span>
      </div>
      <div className="plot-stage">
        <div className="plot-grid" />
        <div className="plot-plane">
          <svg viewBox="0 0 440 300" role="img" aria-label="Abstract three-dimensional scatter plot">
            <g className="plot-axes">
              <path d="M55 222 202 260 389 212" />
              <path d="M55 222 55 66" />
              <path d="m55 222 127-117" />
              <path d="m202 260 0-156" />
              <path d="m389 212 0-155" />
              <path d="m55 66 147 38 187-47" />
              <path d="m182 105 0 155" />
              <path d="m55 144 147 38 187-47" />
            </g>
            <g className="plot-trails">
              <path d="m83 193 55-28 52-9 48-43 45 5 55-48" />
              <path d="m105 130 38 34 51-7 53 36 45-23 37 15" />
              <path d="m131 105 52 28 38-16 48 22 44-4 37 20" />
            </g>
            <g className="plot-points">
              <circle cx="83" cy="193" r="5" />
              <circle cx="105" cy="130" r="4" />
              <circle cx="131" cy="105" r="5" />
              <circle cx="138" cy="165" r="4" />
              <circle cx="143" cy="164" r="6" />
              <circle cx="158" cy="158" r="4" />
              <circle cx="183" cy="133" r="5" />
              <circle cx="190" cy="156" r="4" />
              <circle cx="198" cy="157" r="6" />
              <circle cx="221" cy="141" r="4" />
              <circle cx="228" cy="112" r="5" />
              <circle cx="236" cy="164" r="4" />
              <circle cx="245" cy="177" r="5" />
              <circle cx="255" cy="128" r="4" />
              <circle cx="263" cy="133" r="6" />
              <circle cx="278" cy="155" r="4" />
              <circle cx="283" cy="118" r="5" />
              <circle cx="298" cy="127" r="4" />
              <circle cx="313" cy="101" r="6" />
              <circle cx="324" cy="143" r="4" />
              <circle cx="338" cy="77" r="5" />
              <circle cx="354" cy="125" r="4" />
              <circle cx="371" cy="94" r="5" />
            </g>
          </svg>
        </div>
        <span className="axis-label axis-x">{portfolioData.hero.axisLabels[0]}</span>
        <span className="axis-label axis-y">{portfolioData.hero.axisLabels[1]}</span>
        <span className="axis-label axis-z">{portfolioData.hero.axisLabels[2]}</span>
        <span className="plot-watermark" aria-hidden="true">01</span>
      </div>
      <div className="plot-card-bottom">
        <span><i className="legend-point" /> Data points</span>
        <span>{portfolioData.hero.chartLabel}</span>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label={`${portfolioData.identity.name} — home`}>
          <span className="brand-mark">KC</span>
          <span className="brand-name">Kalpesh<span className="brand-period">.</span></span>
          <span className="brand-divider" />
          <span className="brand-lab">{portfolioData.siteLabel.toUpperCase()}</span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {portfolioData.navigation.map((item) => (
            <a href={item.href} key={item.href}>{item.label}</a>
          ))}
        </nav>
        <details className="mobile-nav">
          <summary aria-label="Open navigation menu"><span /><span /></summary>
          <nav aria-label="Mobile navigation">
            {portfolioData.navigation.map((item) => (
              <a href={item.href} key={item.href}>{item.label}</a>
            ))}
          </nav>
        </details>
      </header>

      <section className="hero section-shell" id="home">
        <HeroEntrance className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-mark" />{portfolioData.hero.eyebrow}</p>
          <h1>{portfolioData.identity.firstName}<br /><span>{portfolioData.identity.lastName}</span></h1>
          <p className="hero-role">{portfolioData.identity.title}</p>
          <p className="hero-summary">{portfolioData.identity.summary}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              {portfolioData.hero.primaryAction}<ArrowDownRight size={17} />
            </a>
            <a className="button button-secondary" href="#contact">
              {portfolioData.hero.secondaryAction}<ArrowRight size={16} />
            </a>
          </div>
          <div className="hero-meta">
            <span><span className="meta-indicator" /> {portfolioData.hero.opportunityLabel}</span>
            <span>{portfolioData.hero.meta}</span>
          </div>
        </HeroEntrance>
        <HeroEntrance className="hero-visual" delay={0.14}>
          <div className="visual-coordinate coordinate-top">{portfolioData.hero.chartPreviewLabel}</div>
          <ScatterPlot />
          <div className="visual-coordinate coordinate-bottom"><span>{portfolioData.hero.chartFigure}</span> {portfolioData.hero.chartDescription}</div>
        </HeroEntrance>
        <a className="scroll-cue" href="#about" aria-label="Scroll to about section">
          <span>SCROLL TO EXPLORE</span><span className="scroll-line" />
        </a>
      </section>

      <section className="content-section section-shell" id="about">
        <Reveal className="section-heading">
          <p className="section-kicker">{portfolioData.about.eyebrow}</p>
          <h2>{portfolioData.about.title}</h2>
          <p>{portfolioData.about.description}</p>
        </Reveal>
        <NotebookRun>
          <div className="notebook">
            <div className="notebook-bar">
              <div className="window-dots"><i /><i /><i /></div>
              <span><Terminal size={14} />{portfolioData.about.notebookLabel}</span>
              <span className="notebook-kernel"><i /> {portfolioData.about.notebookRuntime}</span>
            </div>
            <div className="notebook-cell" data-notebook-cell>
              <span className="cell-prompt">In&nbsp; [1]:</span>
              <code><span className="code-name">{portfolioData.about.notebookInput.variable}</span> = <span className="code-string">{portfolioData.about.notebookInput.value}</span></code>
              <span className="cell-status">{portfolioData.about.notebookCell}</span>
            </div>
            <div className="notebook-cell notebook-output" data-notebook-cell>
              <span className="cell-prompt">Out [1]:</span>
              <p>{portfolioData.about.notebookOutput}</p>
            </div>
            <div className="education-block" id="education">
              <div className="education-heading"><GraduationCap size={18} /><h3>Education</h3></div>
              <div className="education-list">
                {portfolioData.education.entries.map((entry) => (
                  <article className="education-entry" key={entry.qualification}>
                    <span className="education-mark" />
                    <div>
                      <h4>{entry.qualification}</h4>
                      <p>{entry.institution}</p>
                    </div>
                    {entry.period && <span className="education-period">{entry.period}</span>}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </NotebookRun>
      </section>

      <section className="content-section skills-section section-shell" id="skills">
        <Reveal className="section-heading">
          <p className="section-kicker">{portfolioData.skills.eyebrow}</p>
          <h2>{portfolioData.skills.title}</h2>
          <p>{portfolioData.skills.description}</p>
        </Reveal>
        <div className="skills-grid">
          {portfolioData.skills.groups.map((group, index) => (
            <Reveal className="skill-card" delay={index * 0.08} key={group.name}>
              <article>
                <div className="skill-card-heading">
                  <span className={`skill-index skill-index-${index + 1}`}>0{index + 1}</span>
                  <h3>{group.name}</h3>
                </div>
                <div className="skill-list">
                  {group.items.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <ProjectsPin className="content-section projects-section section-shell">
        <Reveal className="section-heading section-heading-row">
          <div>
            <p className="section-kicker">{portfolioData.projects.eyebrow}</p>
            <h2>{portfolioData.projects.title}</h2>
            <p>{portfolioData.projects.description}</p>
          </div>
          <span className="projects-hint">{portfolioData.projects.scrollHint} <ArrowRight size={15} /></span>
        </Reveal>
        <div className="projects-viewport">
          <div className="projects-track">
            {portfolioData.projects.items.map((project, index) => (
              <Reveal className="project-card-reveal" delay={index * 0.08} key={project.name}>
                <article className={`project-card project-card-${index + 1}`}>
                  <div className="project-card-top">
                    <span className="project-number">PROJECT / 0{index + 1}</span>
                    <span className="project-glyph">{index === 0 ? <Braces size={22} /> : <Terminal size={22} />}</span>
                  </div>
                  <div className="project-card-main">
                    <p className="project-subtitle">{project.subtitle}</p>
                    <h3>{project.name}</h3>
                    <p className="project-description">{project.description}</p>
                    <ul className="project-features">
                      {project.features.map((feature) => <li key={feature}>{feature}</li>)}
                    </ul>
                  </div>
                  <div className="project-card-bottom">
                    <div className="project-tags">
                      {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                    </div>
                    {(project.links.github || project.links.demo) && (
                      <div className="project-links">
                        {project.links.github && (
                          <a href={project.links.github} target="_blank" rel="noreferrer">
                            <Github size={15} /> {portfolioData.projects.githubLabel} <ArrowUpRight size={14} />
                          </a>
                        )}
                        {project.links.demo && (
                          <a href={project.links.demo} target="_blank" rel="noreferrer">
                            {portfolioData.projects.demoLabel} <ArrowUpRight size={14} />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </ProjectsPin>

      <section className="content-section certifications-section section-shell" id="certifications">
        <Reveal className="section-heading">
          <p className="section-kicker">{portfolioData.certifications.eyebrow}</p>
          <h2>{portfolioData.certifications.title}</h2>
        </Reveal>
        <div className="certification-list">
          {portfolioData.certifications.items.map((item, index) => (
            <Reveal className="certification-item-reveal" delay={index * 0.08} key={item}>
              <article className="certification-item">
                <span className="certification-number">0{index + 1}</span>
                <h3>{item}</h3>
                <ArrowUpRight size={19} />
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="contact-section section-shell" id="contact">
        <Reveal className="contact-copy">
          <p className="section-kicker">{portfolioData.contact.eyebrow}</p>
          <h2>{portfolioData.contact.title}</h2>
          <p>{portfolioData.contact.description}</p>
        </Reveal>
        <Reveal className="contact-actions" delay={0.12}>
          <a className="contact-link contact-email" href={`mailto:${portfolioData.identity.email}`}>
            <span className="contact-icon"><Mail size={18} /></span>
            <span><small>{portfolioData.contact.emailLabel}</small><strong>{portfolioData.identity.email}</strong></span>
            <ArrowUpRight size={18} />
          </a>
          <a className="contact-link" href={portfolioData.identity.github} target="_blank" rel="noreferrer">
            <span className="contact-icon"><Github size={18} /></span>
            <span><small>{portfolioData.contact.githubLabel}</small><strong>github.com/kalpeshchaudhari839049-netizen</strong></span>
            <ArrowUpRight size={18} />
          </a>
        </Reveal>
      </section>

      <footer className="site-footer section-shell">
        <a className="brand" href="#home"><span className="brand-mark">KC</span><span className="brand-name">Kalpesh<span className="brand-period">.</span></span></a>
        <span>{portfolioData.footer}</span>
        <span>© {new Date().getFullYear()} {portfolioData.identity.name}</span>
      </footer>
    </main>
  );
}
