import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { BRAND } from '../config/site'
import { has } from '../config/assets'
import Photo from './Photo'

/** Cinematic opening: a single drop falls, ripples, the name rises, the curtain lifts. */
export default function Loader({ onReveal, onDone }) {
  const root = useRef(null)

  useGSAP(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      onReveal(); gsap.to(root.current, { autoAlpha: 0, duration: .4, onComplete: onDone })
      return
    }
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    if (has('loaderDroplet')) tl.fromTo('.ld-photo', { opacity: 0, scale: 1.12 }, { opacity: 1, scale: 1, duration: 2.4, ease: 'power2.out' }, 0)
    tl.fromTo('.ld-drop', { y: -140, scaleY: 1.4, opacity: 0 }, { y: 0, scaleY: 1, opacity: 1, duration: .8, ease: 'power2.in' })
      .to('.ld-drop', { scaleY: .2, scaleX: 1.6, opacity: 0, duration: .2, ease: 'power1.out' })
      .fromTo('.ld-ring', { scale: .1, opacity: .9 }, { scale: 1, opacity: 0, duration: 1.4, stagger: .18, transformOrigin: '50% 50%' }, '<')
      .from('.ld-char', { yPercent: 120, duration: 1, stagger: .06 }, '<+.05')
      .from('.ld-tag', { opacity: 0, y: 10, duration: .8 }, '<+.4')
      .add(() => onReveal(), '+=.35')
      .to('.ld-inner', { y: -40, opacity: 0, duration: .6, ease: 'power2.in' }, '<')
      .to(root.current, { yPercent: -100, duration: 1.1, ease: 'expo.inOut', onComplete: onDone }, '<+.2')
  }, { scope: root })

  return (
    <div ref={root} className="fixed inset-0 z-[80] flex items-center justify-center bg-forest text-milk" role="status" aria-label="Loading">
      {has('loaderDroplet') && (
        <div className="ld-photo absolute inset-0 opacity-0"><Photo slot="loaderDroplet" priority decorative /><div className="absolute inset-0 bg-black/20" /></div>
      )}
      <div className="ld-inner relative flex flex-col items-center px-6 text-center">
        <div className="relative mb-8 h-24 w-40">
          <svg viewBox="0 0 160 96" className="absolute inset-0" aria-hidden="true">
            {!has('loaderDroplet') && <path className="ld-drop" d="M80 40 C74 52 71 58 71 64 a9 9 0 0 0 18 0 c0-6-3-12-9-24z" fill="#FFFDF8" style={{ transformOrigin: '80px 70px' }} />}
            {[0, 1, 2].map((i) => (
              <ellipse key={i} className="ld-ring" cx="80" cy="78" rx="70" ry="12" fill="none" stroke="#C7A56A" strokeWidth="1" opacity="0" />
            ))}
          </svg>
        </div>
        <p className="flex overflow-hidden font-serif text-5xl font-medium tracking-[0.3em] sm:text-6xl" aria-hidden="true">
          {BRAND.name.split('').map((c, i) => <span key={i} className="ld-char inline-block">{c}</span>)}
        </p>
        <p className="ld-tag mt-4 font-serif text-lg italic text-milk/70">{BRAND.concept}</p>
      </div>
    </div>
  )
}
