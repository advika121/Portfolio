import { AnimatePresence, motion } from 'framer-motion'
import { usePortfolioStore } from '../store/usePortfolioStore.js'
import AboutPanel from './panels/AboutPanel.jsx'
import SkillsPanel from './panels/SkillsPanel.jsx'
import ExperiencePanel from './panels/ExperiencePanel.jsx'
import ProjectsPanel from './panels/ProjectsPanel.jsx'
import ContactPanel from './panels/ContactPanel.jsx'

const PANELS = {
  about: AboutPanel,
  skills: SkillsPanel,
  experience: ExperiencePanel,
  projects: ProjectsPanel,
  contact: ContactPanel,
}

export default function CheckpointPanel() {
  const activeCheckpoint = usePortfolioStore((s) => s.activeCheckpoint)
  const hasStarted = usePortfolioStore((s) => s.hasStarted)

  const ActivePanel = activeCheckpoint ? PANELS[activeCheckpoint] : null

  return (
    <div className="checkpoint-panel-layer" aria-live="polite">
      <AnimatePresence mode="wait">
        {hasStarted && ActivePanel && (
          <motion.div
            key={activeCheckpoint}
            className="checkpoint-panel"
            initial={{ opacity: 0, x: 60, filter: 'blur(6px)' }}
            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, x: -60, filter: 'blur(6px)' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="checkpoint-panel__glow" aria-hidden="true" />
            <ActivePanel />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
