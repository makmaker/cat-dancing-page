import { useState } from 'react'

export const DANCES = [
  { id: 'mix', label: '모둠 댄스' },
  { id: 'sway', label: '살랑살랑' },
  { id: 'jump', label: '폴짝폴짝' },
  { id: 'spin', label: '빙글빙글' },
]

// beat: 한 박자의 길이(초). 작을수록 빠르다.
export const SPEEDS = [
  { id: 'slow', label: '느리게', beat: 0.9 },
  { id: 'normal', label: '보통', beat: 0.6 },
  { id: 'fast', label: '빠르게', beat: 0.38 },
]

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function useAnimation() {
  const [playing, setPlaying] = useState(() => !prefersReducedMotion())
  const [dance, setDance] = useState('mix')
  const [speed, setSpeed] = useState('normal')

  return {
    playing,
    dance,
    speed,
    beat: SPEEDS.find((s) => s.id === speed).beat,
    toggle: () => setPlaying((p) => !p),
    setDance,
    setSpeed,
  }
}
