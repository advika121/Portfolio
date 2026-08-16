import { projects } from '../../data/resume.js'

export default function ProjectsPanel() {
  return (
    <section className="panel">
      <p className="panel__eyebrow">Checkpoint 04</p>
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
  )
}
