import data from '../data/photos.generated.json'
import type { Photo } from '../data/types'

export interface PhotoMeta {
  w: number
  h: number
  src: Record<string, string>
  page: string
  artist: string
  license: string
  licenseUrl?: string
  date?: string
}

const meta = data as unknown as Record<string, PhotoMeta>

export function photoMeta(p: Photo): PhotoMeta | undefined {
  return meta[p.file]
}

/** Commons standard thumbnail widths, so every URL is one Wikimedia already serves. */
export const WIDTHS = [500, 960, 1280, 1920] as const

export function srcSet(m: PhotoMeta) {
  const seen = new Set<string>()
  return WIDTHS.filter((w) => m.src[w] && !seen.has(m.src[w]) && seen.add(m.src[w]))
    .map((w) => `${m.src[w]} ${Math.min(w, m.w)}w`)
    .join(', ')
}

export function bestSrc(m: PhotoMeta, want: number) {
  const w = WIDTHS.find((x) => x >= want && m.src[x]) ?? WIDTHS.filter((x) => m.src[x]).at(-1)!
  return m.src[w]
}

export function creditLine(m: PhotoMeta) {
  return `${m.artist || 'Unknown author'} · ${m.license || 'see source'}`
}

export function allUsedPhotos() {
  return meta
}
