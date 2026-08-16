import { useEffect, useState } from 'react'
import { portfolioContent } from './content'
import profileImage from './assets/profile.jpg'
import { ProjectCard } from './components/ProjectCard'
import { ProjectModal } from './components/ProjectModal'
import { SectionHeader } from './components/SectionHeader'

const locales = ['fr', 'en', 'ar']

function App() {
  const [locale, setLocale] = useState('fr')
  const [selectedProject, setSelectedProject] = useState(null)
  const content = portfolioContent[locale]

  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = content.dir
    document.title = `Marwen Hamdaoui | ${content.localeName}`
  }, [content.dir, content.localeName, locale])

  return (
    <div className="app-shell" data-dir={content.dir}>
      <div className="backdrop backdrop-a" aria-hidden="true" />
      <div className="backdrop backdrop-b" aria-hidden="true" />

      <header className="topbar">
        <div className="brand">
          <span className="brand-mark" aria-label="Marwen Hamdaoui">
            <img src={profileImage} alt="Marwen Hamdaoui" />
          </span>
          <div>
            <strong>Marwen Hamdaoui</strong>
            <p>{content.hero.eyebrow}</p>
          </div>
        </div>

        <div className="language-switch" role="tablist" aria-label="Language switcher">
          {locales.map((code) => (
            <button
              key={code}
              type="button"
              className={code === locale ? 'lang-button active' : 'lang-button'}
              onClick={() => setLocale(code)}
              aria-pressed={code === locale}
            >
              {portfolioContent[code].localeLabel}
            </button>
          ))}
        </div>
      </header>

      <main className="page">
        <section className="hero section-card">
          <div className="hero-copy">
            <p className="eyebrow">{content.hero.eyebrow}</p>
            <h1>{content.hero.title}</h1>
            <p className="subtitle">{content.hero.subtitle}</p>
            <p className="description">{content.hero.description}</p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                {content.hero.primaryAction}
              </a>
              <a className="button button-secondary" href="#contact">
                {content.hero.secondaryAction}
              </a>
            </div>

            <div className="availability">{content.hero.availability}</div>

            <div className="stat-grid">
              {content.hero.highlights.map((item) => (
                <article className="stat-card" key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </article>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <figure className="portrait-card">
              <img src={profileImage} alt="Marwen Hamdaoui portrait" />
              <figcaption>
                <strong>Marwen Hamdaoui</strong>
                <span>{content.hero.subtitle}</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="about" className="section-card about-card">
          <div className="about-layout">
            <div className="about-visual">
              <div className="about-image-frame">
                <img src={profileImage} alt="Portrait de Marwen Hamdaoui" />
              </div>
              <div className="about-badge">
                <span>{content.hero.availability}</span>
              </div>
            </div>

            <div className="about-content">
              <SectionHeader kicker={content.nav.about} title={content.about.title} />

              <div className="text-stack">
                <p>{content.about.text}</p>
                <ul className="check-list">
                  {content.about.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="section-card">
          <SectionHeader kicker={content.projects.eyebrow} title={content.projects.title} />

          <div className="projects-grid">
            {content.projects.items.map((project, index) => (
              <ProjectCard
                key={project.name}
                project={project}
                index={index}
                onSelect={() => setSelectedProject(project)}
              />
            ))}
          </div>
        </section>

        <section id="skills" className="section-card">
          <SectionHeader kicker={content.nav.skills} title={content.skills.title} />

          <div className="skills-grid">
            {content.skills.groups.map((group) => (
              <article className="skill-card" key={group.name}>
                <h3>{group.name}</h3>
                <div className="tag-row">
                  {group.items.map((item) => (
                    <span className="tag" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section-card">
          <SectionHeader kicker={content.nav.experience} title={content.experience.title} />

          <div className="timeline">
            {content.experience.items.map((item) => (
              <article className="timeline-item" key={item.title}>
                <div className="timeline-dot" />
                <div>
                  <h3>{item.title}</h3>
                  <p className="timeline-meta">{item.meta}</p>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section-card contact-card">
          <div className="section-heading compact">
            <div>
              <p className="section-kicker">{content.nav.contact}</p>
              <h2>{content.contact.title}</h2>
            </div>
            <p className="contact-intro">{content.contact.subtitle}</p>
          </div>

          <div className="contact-grid">
            <a href={`mailto:${content.contact.email}`} className="contact-link">
              <span>Email</span>
              <strong>{content.contact.email}</strong>
            </a>
            <a href="https://github.com/Marwen1A" className="contact-link" target="_blank" rel="noreferrer">
              <span>GitHub</span>
              <strong>{content.contact.github}</strong>
            </a>
            <a
              href="https://www.linkedin.com/in/hamdaoui-marwen-8492a939b/"
              className="contact-link"
              target="_blank"
              rel="noreferrer"
            >
              <span>LinkedIn</span>
              <strong>{content.contact.linkedin}</strong>
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">{content.footer}</footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  )
}

export default App