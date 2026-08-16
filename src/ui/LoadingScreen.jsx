import { useEffect, useState } from 'react'
import { useProgress } from '@react-three/drei'
import { AnimatePresence, motion } from 'framer-motion'

const MIN_VISIBLE_MS = 600
const MAX_WAIT_MS = 4000

export default function LoadingScreen() {
  const { progress, active } = useProgress()
  const [minTimeElapsed, setMinTimeElapsed] = useState(false)
  const [forceReady, setForceReady] = useState(false)

  useEffect(() => {
    const minTimer = setTimeout(() => setMinTimeElapsed(true), MIN_VISIBLE_MS)
    const maxTimer = setTimeout(() => setForceReady(true), MAX_WAIT_MS)
    return () => {
      clearTimeout(minTimer)
      clearTimeout(maxTimer)
    }
  }, [])

  const ready = forceReady || (progress >= 100 && !active && minTimeElapsed)

  return (
    <AnimatePresence>
      {!ready && (
        <motion.div
          className="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="loading-screen__emblem">A · K</div>
          <div className="loading-screen__bar">
            <div className="loading-screen__bar-fill" style={{ width: `${Math.min(progress, 100)}%` }} />
          </div>
          <p className="loading-screen__hint">Entering the battlefield…</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
