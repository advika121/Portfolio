import { skills } from '../../data/resume.js'

export default function SkillsPanel() {
  return (
    <section className="panel">
      <p className="panel__eyebrow">Checkpoint 02</p>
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
  )
}
