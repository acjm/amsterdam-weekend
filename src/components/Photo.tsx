import { useState } from 'react'
import { ImageOff } from 'lucide-react'
import type { Photo as PhotoT } from '../data/types'
import { bestSrc, photoMeta, srcSet } from '../lib/photos'

interface Props {
  photo: PhotoT
  fallback?: PhotoT
  sizes: string
  className?: string
  imgClassName?: string
  priority?: boolean
  /** Shown on the placeholder if no photo can be loaded. */
  label?: string
}

/**
 * Real photographs from Wikimedia Commons, with a shimmer while loading,
 * a second photo if the first fails, and a calm labelled placeholder as last resort.
 */
export function Photo({ photo, fallback, sizes, className = '', imgClassName = '', priority, label }: Props) {
  const [attempt, setAttempt] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const candidates = [photo, fallback].filter((p): p is PhotoT => !!p && !!photoMeta(p))
  const current = candidates[attempt]
  const m = current && photoMeta(current)

  return (
    <div className={`overflow-hidden ${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} ${className}`}>
      {!loaded && m && <div className="photo-skeleton absolute inset-0" aria-hidden />}
      {m ? (
        <img
          key={current.file}
          src={bestSrc(m, 960)}
          srcSet={srcSet(m)}
          sizes={sizes}
          alt={current.alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => {
            setLoaded(false)
            setAttempt((a) => a + 1)
          }}
          style={{ objectPosition: current.focus ?? 'center' }}
          className={`h-full w-full object-cover transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={label ? `Photo unavailable: ${label}` : 'Photo unavailable'}
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-green to-green-2 p-4 text-center text-green-ink"
        >
          <ImageOff className="h-5 w-5 opacity-70" aria-hidden />
          {label && <span className="font-display text-xl italic">{label}</span>}
        </div>
      )}
    </div>
  )
}
