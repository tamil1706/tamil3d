export interface RuntimeScrollState {
  /** Normalized document scroll progress in [0, 1] */
  progress: number
  /** Current scroll velocity (smoothed) */
  velocity: number
  /** Normalized pointer X in [-1, 1] */
  pointerX: number
  /** Normalized pointer Y in [-1, 1] */
  pointerY: number
  /** Currently active section id */
  activeSection: string
  /** Whether the user prefers reduced motion */
  reducedMotion: boolean
}

export const scrollState: RuntimeScrollState = {
  progress: 0,
  velocity: 0,
  pointerX: 0,
  pointerY: 0,
  activeSection: 'home',
  reducedMotion: false,
}
