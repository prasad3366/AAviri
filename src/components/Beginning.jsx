import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import Landscape from './art/Landscape'
import { Words } from './ui'
import Photo from './Photo'
import { has } from '../config/assets'

/** Chapter I — night turns to golden morning as you scroll. */
export default function Beginning() {
  const root = useRef(null)
  const photo = has('villageSunrise')

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: 'top top', end: '+=170%', scrub: 1, pin: true, anticipatePin: 1 },
      })
      tl.to('.b-night', { opacity: 0, duration: 1, ease: 'power1.inOut' }, 0)
        .fromTo('.b-sun', { y: 120 }, { y: -320, duration: 1.3, ease: 'none' }, 0)
        .to('.b-far', { y: -40, duration: 1.3, ease: 'none' }, 0)
        .to('.b-mid', { y: -16, duration: 1.3, ease: 'none' }, 0)
        .fromTo('.b-photo', { scale: 1.14, filter: 'saturate(.35) brightness(.55)' }, { scale: 1, filter: 'saturate(1) brightness(1)', duration: 1.3, ease: 'none' }, 0)
      if (!photo) tl.fromTo('.b-text', { color: '#FFFDF8' }, { color: '#233B2B', duration: .8 }, .15)
      tl
        .fromTo('.b-w', { opacity: .12, y: 18 }, { opacity: 1, y: 0, stagger: .07, duration: .35, ease: 'power2.out' }, .2)
        .from('.b-note', { opacity: 0, y: 24, duration: .3 }, .95)
        .to('.b-mists', { opacity: .35, duration: .6 }, .8)
    })
    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set('.b-night', { opacity: 0 }); gsap.set('.b-sun', { y: -320 })
      if (!photo) gsap.set('.b-text', { color: '#233B2B' })
    })
  }, { scope: root })

  return (
    <section id="story" ref={root} data-tone={photo ? 'dark' : 'light'} data-chapter="I · The Beginning" className="relative h-[100svh] min-h-[600px] overflow-hidden bg-forest" aria-labelledby="ch1-title">
      {photo ? (
        <>
          <div className="b-photo absolute inset-0 origin-bottom will-change-transform"><Photo slot="villageSunrise" sizes="100vw" /></div>
          <div className="b-sun pointer-events-none absolute left-[55%] top-[40%] h-[70vmax] w-[70vmax] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,226,160,.55)_0%,rgba(255,200,120,.15)_35%,transparent_65%)] mix-blend-screen" />
          <div className="b-night absolute inset-0 bg-[linear-gradient(180deg,#0b141b_0%,#141c22_55%,#2a1f1a_100%)] opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-b from-night/70 via-night/10 to-night/40" />
        </>
      ) : <Landscape />}
      {!photo && <div className="b-mists pointer-events-none absolute inset-x-0 bottom-[14%] h-[30%]" aria-hidden="true">
        <div className="mist absolute -left-[10%] bottom-0 h-full w-[70%] bg-[radial-gradient(ellipse_at_center,rgba(255,250,238,.75),transparent_70%)]" />
        <div className="mist absolute right-[-10%] bottom-[10%] h-[80%] w-[60%] bg-[radial-gradient(ellipse_at_center,rgba(255,250,238,.6),transparent_70%)]" style={{ animationDelay: '-9s' }} />
      </div>}

      <div className="b-text relative z-10 mx-auto flex h-full max-w-[1400px] flex-col px-5 pt-[16svh] text-milk sm:px-8">
        <p className="chapter-label opacity-80">Chapter one — The Beginning</p>
        <h2 id="ch1-title" className="mt-5 max-w-[14ch] text-[clamp(2.6rem,7vw,6.4rem)] leading-[.98]">
          <Words text="Every morning begins with something pure." className="b-w" />
        </h2>
        <p className="b-note mt-7 max-w-[38ch] text-[17px] leading-relaxed opacity-85">
          Before the city wakes, there is quiet, first light — and fresh milk, the way every good day in an Indian home begins.
        </p>
      </div>
    </section>
  )
}
