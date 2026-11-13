import { useEffect, useLayoutEffect, useRef } from 'react'
import { animate, useReducedMotion } from 'motion/react'

/** Counts smoothly to a new value (instantly when reduced motion is on). The DOM text is owned here, not by React. */
export function AnimatedNumber({ value, format }: { value: number; format: (n: number) => string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const prev = useRef(value)
  const fmt = useRef(format)
  const reduce = useReducedMotion()

  useLayoutEffect(() => {
    fmt.current = format
  })

  useLayoutEffect(() => {
    if (ref.current) ref.current.textContent = fmt.current(prev.current)
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el || prev.current === value) return
    const from = prev.current
    prev.current = value
    if (reduce) {
      el.textContent = fmt.current(value)
      return
    }
    const controls = animate(from, value, {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (n) => (el.textContent = fmt.current(n)),
    })
    return () => {
      controls.stop()
      el.textContent = fmt.current(value)
    }
  }, [value, reduce])

  return <span ref={ref} />
}
