import { AnimatePresence, motion } from 'framer-motion'
import { usePortfolioStore } from '../store/usePortfolioStore.js'
import { profile } from '../data/resume.js'

export default function StartOverlay() {
  const hasStarted = usePortfolioStore((s) => s.hasStarted)
  const setHasStarted = usePortfolioStore((s) => s.setHasStarted)
  const scrollEl = usePortfolioStore((s) => s.scrollEl)

  const handleStart = () => {
    setHasStarted(true)
    if (scrollEl) {
      scrollEl.scrollTo({ top: scrollEl.scrollHeight * 0.04, behavior: 'smooth' })
    }
  }

  return (
    <AnimatePresence>
      {!hasStarted && (
        <motion.div
          className="start-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="start-overlay__eyebrow">A Journey Through</p>
          <h1 className="start-overlay__title">{profile.name}</h1>
          <p className="start-overlay__subtitle">{profile.role}</p>
          <button type="button" className="start-overlay__button" onClick={handleStart}>
            Start the Run
          </button>
          <p className="start-overlay__hint">Scroll or click to begin</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
