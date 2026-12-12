import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import PourArt from './art/PourArt'
import CreamTexture from './art/CreamTexture'
import { Lines, WhatsAppButton } from './ui'
import Photo from './Photo'
import { has } from '../config/assets'

const MACROS = [
  { seed: 3, freq: '0.006 0.018', label: 'The pour', slot: 'milkFlow' },
  { seed: 11, freq: '0.012 0.012', label: 'The swirl', slot: 'milkSplash' },
  { seed: 27, freq: '0.004 0.009', label: 'The cream', slot: 'milkSurfaceTexture' },
]

/** Chapter II — scroll fills the glass. */
export default function Goodness() {
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    const build = (scrollTrigger) => {
      const tl = gsap.timeline({ scrollTrigger })
      tl.from('.g-stream', { scaleY: 0, transformOrigin: '50% 0%', duration: .5, ease: 'power2.in' }, 0)
        .fromTo('.g-milk', { y: 700 }, { y: 548, duration: 1.4, ease: 'power1.out' }, .4)
        .from('.g-title .line > span', { yPercent: 115, stagger: .12, duration: .6, ease: 'power3.out' }, .1)
        .from('.g-copy', { opacity: 0, y: 24, duration: .5 }, .5)
        .from('.g-macro', { scale: .6, opacity: 0, stagger: .15, duration: .6, ease: 'power3.out' }, .8)
        .to('.g-stream', { scaleY: 0, transformOrigin: '50% 100%', duration: .4 }, 1.7)
        .fromTo('.g-photo', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'power1.out' }, 0)
        .fromTo('.g-photo img, .g-photo video', { scale: 1.25 }, { scale: 1, duration: 1.8, ease: 'none' }, 0)
      return tl
    }
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      build({ trigger: root.current, start: 'top top', end: '+=140%', scrub: 1, pin: true, anticipatePin: 1 })
    })
    mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
      build({ trigger: root.current, start: 'top 75%', end: 'bottom 70%', scrub: 1 })
    })
    mm.add('(prefers-reduced-motion: reduce)', () => gsap.set('.g-milk', { y: 548 }))
  }, { scope: root })

  return (
    <section id="milk" ref={root} data-tone="light" data-chapter="II · The Goodness of Milk" className="relative overflow-hidden bg-milk md:h-[100svh] md:min-h-[680px]" aria-labelledby="ch2-title">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_25%_60%,#f3e6cd_0%,transparent_70%)]" />
      <div className="relative mx-auto grid h-full max-w-[1400px] grid-cols-1 items-center gap-8 px-5 pb-20 pt-24 sm:px-8 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:py-0">
        <div className="relative mx-auto h-[56svh] w-full max-w-[380px] md:h-[86svh] md:max-w-none">
          <div className="absolute inset-x-[10%] bottom-[2%] h-[40%] rounded-full bg-[radial-gradient(ellipse,#C7A56A55,transparent_70%)]" />
          {has('milkGlassFill') ? (
            <div className="g-photo relative h-full w-full overflow-hidden rounded-t-full shadow-[0_40px_80px_-30px_rgba(109,73,52,.55)]">
              <Photo slot="milkGlassFill" sizes="(min-width: 768px) 40vw, 90vw" />
            </div>
          ) : (
            <PourArt p="g" className="relative h-full w-full [filter:drop-shadow(0_30px_40px_rgba(109,73,52,.25))]" title="Fresh milk being poured into a glass" />
          )}
        </div>

        <div className="text-forest">
          <p className="chapter-label text-brown">Chapter two — The Goodness of Milk</p>
          <h2 id="ch2-title" className="g-title mt-5 text-[clamp(2.5rem,5.6vw,5.4rem)] leading-[.98]">
            <Lines lines={['Simple goodness.']} />
            <span className="line"><span className="italic text-brown">Naturally part</span></span>
            <Lines lines={['of your everyday.']} />
          </h2>
          <p className="g-copy mt-6 max-w-[42ch] text-[17px] leading-relaxed text-ink/75">
            Fresh milk for the quiet rituals of home — the morning chai, the warm glass before bed, and everything in between.
          </p>
          <ul className="mt-10 flex gap-4 sm:gap-6" aria-label="Milk textures">
            {MACROS.map((m) => (
              <li key={m.label} className="g-macro flex w-[30%] max-w-[150px] flex-col items-center gap-3">
                <div className="aspect-square w-full overflow-hidden rounded-full shadow-[0_18px_40px_-18px_rgba(109,73,52,.6)]">
                  {has(m.slot) ? <Photo slot={m.slot} sizes="150px" /> : <CreamTexture seed={m.seed} freq={m.freq} className="slow-spin h-full w-full" />}
                </div>
                <span className="font-serif text-lg italic text-brown">{m.label}</span>
              </li>
            ))}
          </ul>
          <WhatsAppButton type="milk" label="Enquire about fresh milk" variant="ghost-dark" className="mt-10" />
        </div>
      </div>
    </section>
  )
}
