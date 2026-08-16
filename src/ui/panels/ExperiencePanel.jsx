import { experience } from '../../data/resume.js'

export default function ExperiencePanel() {
  return (
    <section className="panel">
      <p className="panel__eyebrow">Checkpoint 03</p>
      <h2 className="panel__title">Experience &amp; Achievements</h2>
      <div className="panel__experience-columns">
        <div>
          <h3 className="panel__subheading">Achievements</h3>
          <ul className="panel__list">
            {experience.achievements.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong>
                <span>{item.detail}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="panel__subheading">Leadership &amp; Involvement</h3>
          <ul className="panel__list panel__list--plain">
            {experience.leadership.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h3 className="panel__subheading">Participations</h3>
          <ul className="panel__list panel__list--plain">
            {experience.participations.slice(0, 4).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
