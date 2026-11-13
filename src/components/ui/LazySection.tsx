import { useEffect, useRef, useState, type ReactNode } from 'react'

/** Mounts its children only when scrolled near, so heavy parts (the map) don't slow the first paint. */
export function LazySection({ id, minHeight, children }: { id: string; minHeight: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [show, setShow] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (location.hash === `#${id}`) setShow(true)
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setShow(true), { rootMargin: '600px 0px' })
    io.observe(el)
    const onHash = () => location.hash === `#${id}` && setShow(true)
    window.addEventListener('hashchange', onHash)
    return () => {
      io.disconnect()
      window.removeEventListener('hashchange', onHash)
    }
  }, [id])
  return (
    <div ref={ref} id={id} style={{ minHeight: show ? undefined : minHeight }}>
      {show && children}
    </div>
  )
}
