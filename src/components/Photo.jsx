import { useEffect, useRef } from 'react'
import manifest from '../config/media.generated.json'
import { asset } from '../config/assets'

const BASE = import.meta.env.BASE_URL

/** Responsive srcset when `npm run images` produced sizes for this file. */
function sources(src) {
  const name = src.split('/').pop().replace(/\.[a-z0-9]+$/i, '')
  const widths = manifest[name]
  if (!widths) return {}
  const dir = src.slice(0, src.lastIndexOf('/') + 1)
  return { srcSet: widths.map((w) => `${BASE}${dir}${name}-${w}.webp ${w}w`).join(', ') }
}

/**
 * Looping background video. React doesn't write the `muted` attribute to the
 * DOM, and iOS Safari refuses to autoplay without it, so it's set by hand.
 * Plays only while on screen, to save battery and keep scrolling smooth.
 */
function Video({ a, cls, style, priority }) {
  const ref = useRef(null)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    v.muted = true; v.defaultMuted = true; v.setAttribute('muted', '')
    const play = () => v.play().catch(() => {})
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? play() : v.pause()), { rootMargin: '200px 0px' })
    io.observe(v)
    return () => io.disconnect()
  }, [a.src])
  return (
    <video
      ref={ref} className={cls} style={style} src={BASE + a.src} poster={a.poster ? BASE + a.poster : undefined}
      autoPlay muted loop playsInline disablePictureInPicture preload={priority ? 'auto' : 'metadata'} aria-hidden="true"
    />
  )
}

/**
 * Real photo or video for a slot in src/config/assets.js.
 * Renders nothing when the slot is empty, so callers can fall back to artwork.
 */
export default function Photo({ slot, className = '', priority = false, sizes = '100vw', decorative = false }) {
  const a = asset(slot)
  if (!a) return null
  const style = { objectPosition: a.position }
  const cls = `h-full w-full object-cover ${className}`
  if (a.type === 'video') {
    return <Video a={a} cls={cls} style={style} priority={priority} />
  }
  return (
    <img
      src={BASE + a.src} {...sources(a.src)} sizes={sizes} alt={decorative ? '' : a.alt}
      loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} decoding="async"
      className={cls} style={style} draggable="false"
    />
  )
}
