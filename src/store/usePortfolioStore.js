import { create } from 'zustand'
import { getActiveCheckpoint, getUnlockedIds } from '../three/path.js'

export const usePortfolioStore = create((set, get) => ({
  progress: 0,
  activeCheckpoint: null,
  unlockedSections: [],

  hasStarted: false,
  assetsReady: false,
  isMobile: false,
  reducedMotion: false,
  webglSupported: true,
  manualFallback: false,
  scrollEl: null,

  setProgress: (next) => {
    const activeCheckpoint = getActiveCheckpoint(next)
    const unlockedSections = getUnlockedIds(next)
    set({
      progress: next,
      activeCheckpoint: activeCheckpoint ? activeCheckpoint.id : null,
      unlockedSections,
      hasStarted: get().hasStarted || next > 0.01,
    })
  },

  setHasStarted: (value) => set({ hasStarted: value }),
  setAssetsReady: (value) => set({ assetsReady: value }),
  setIsMobile: (value) => set({ isMobile: value }),
  setReducedMotion: (value) => set({ reducedMotion: value }),
  setWebglSupported: (value) => set({ webglSupported: value }),
  setManualFallback: (value) => set({ manualFallback: value }),
  setScrollEl: (value) => set({ scrollEl: value }),
}))
