import { profile, about, skills, experience, projects } from '../data/resume.js'

export default function FallbackResume() {
  return (
    <main className="fallback-resume">
      <header className="fallback-resume__header">
        <p className="panel__eyebrow">Portfolio</p>
        <h1>{profile.name}</h1>
        <p className="start-overlay__subtitle">{profile.role}</p>
      </header>

      <section className="panel">
        <h2 className="panel__title">About</h2>
        <p className="panel__body">{about.body}</p>
        <div className="panel__education">
          {about.education.map((edu) => (
            <div key={edu.qualification} className="panel__education-row">
              <span className="panel__education-degree">{edu.qualification}</span>
              <span className="panel__education-institution">{edu.institution}</span>
              <span className="panel__education-score">{edu.score}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="panel">
        <h2 className="panel__title">Skills</h2>
        <div className="panel__skill-groups">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group} className="skill-group">
              <h3 className="skill-group__title">{group}</h3>
              <ul className="skill-group__list">
                {items.map((item) => (
                  <li key={item} className="skill-chip">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="panel">
        <h2 className="panel__title">Experience &amp; Achievements</h2>
        <ul className="panel__list">
          {experience.achievements.map((item) => (
            <li key={item.title}>
              <strong>{item.title}</strong>
              <span>{item.detail}</span>
            </li>
          ))}
        </ul>
        <h3 className="panel__subheading">Leadership &amp; Involvement</h3>
        <ul className="panel__list panel__list--plain">
          {experience.leadership.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <h3 className="panel__subheading">Participations</h3>
        <ul className="panel__list panel__list--plain">
          {experience.participations.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="panel">
        <h2 className="panel__title">Projects</h2>
        <div className="panel__project-grid">
          {projects.map((project) => (
            <article key={project.name} className="project-card">
              <span className="project-card__tag">{project.tag}</span>
              <h3 className="project-card__name">{project.name}</h3>
              <p className="project-card__description">{project.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="panel panel--contact">
        <h2 className="panel__title">Contact</h2>
        <div className="contact-buttons">
          <a className="contact-button" href={`mailto:${profile.email}`}>
            <span className="contact-button__icon" aria-hidden="true">
              ✉
            </span>
            <span>{profile.email}</span>
          </a>
          <a className="contact-button" href={`tel:${profile.phone.replace(/\s+/g, '')}`}>
            <span className="contact-button__icon" aria-hidden="true">
              ☎
            </span>
            <span>{profile.phone}</span>
          </a>
          <a className="contact-button" href={profile.linkedin} target="_blank" rel="noreferrer">
            <span className="contact-button__icon" aria-hidden="true">
              in
            </span>
            <span>LinkedIn</span>
          </a>
        </div>
      </section>
    </main>
  )
}
