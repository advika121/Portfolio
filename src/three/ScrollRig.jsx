import { useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { useScroll } from '@react-three/drei'
import { usePortfolioStore } from '../store/usePortfolioStore.js'

export default function ScrollRig() {
  const scroll = useScroll()
  const setProgress = usePortfolioStore((s) => s.setProgress)
  const setScrollEl = usePortfolioStore((s) => s.setScrollEl)

  useEffect(() => {
    setScrollEl(scroll.el)
  }, [scroll.el, setScrollEl])

  useFrame(() => {
    setProgress(scroll.offset)
  })

  return null
}
