import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import Vessel from './art/Vessel'
import PalakovaPlate from './art/PalakovaPlate'
import Photo from './Photo'
import { asset } from '../config/assets'

const STEPS = [
  { t: 'The boil', d: 'Fresh milk, slowly brought to a gentle boil.' },
  { t: 'The patience', d: 'Reduced slowly, never rushed, until it begins to thicken.' },
  { t: 'The stir', d: 'Stirred patiently, again and again, as it turns golden and creamy.' },
  { t: 'The sweet', d: 'Shaped into Palakova and served the traditional way.' },
]
// One photo per step, in order. Missing ones simply hold the previous frame.
const SEQUENCE = ['milkBoilingBrass', 'milkReduction', 'palakovaPreparation', 'palakovaFinal']
const PHRASES = ['Slowly made.', 'Carefully prepared.', 'Sweetness worth remembering.']

/** Chapter III — a pinned, scroll-scrubbed food film. */
export default function ArtOfPalakova() {
  const root = useRef(null)
  const [step, setStep] = useState(0)
  const stepRef = useRef(0)
  const frames = SEQUENCE.map((slot, i) => ({ slot, i })).filter((f) => asset(f.slot))
  const photoMode = frames.length >= 2

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root.current, start: 'top top', end: '+=320%', scrub: 1, pin: true, anticipatePin: 1,
          onUpdate: (self) => {
            const s = Math.min(3, Math.floor(self.progress * 4.2))
            if (s !== stepRef.current) { stepRef.current = s; setStep(s) }
          },
        },
      })
      tl.from('.p-bar', { scaleY: 0, duration: .25, ease: 'power2.out' }, 0)
      if (photoMode) {
        gsap.utils.toArray('.p-frame', root.current).forEach((el, k) => {
          const at = Number(el.dataset.step)
          if (k > 0) tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: .45, ease: 'power1.inOut' }, at - .1)
          tl.fromTo(el.querySelector('img, video'), { scale: 1.16 }, { scale: 1, duration: 1.6 }, Math.max(0, at - .1))
        })
        tl.to('.p-steam', { opacity: 0, duration: .5 }, 1.6)
      } else tl
        .to('.v-milk', { attr: { fill: '#F5E7CA' }, duration: 1 }, .1)
        .to('.v-bubbles', { opacity: 0, duration: .5 }, .9)
        .to('.v-swirl', { opacity: 1, duration: .5 }, .8)
        .to('.v-milk', { attr: { fill: '#E8C995' }, duration: 1 }, 1.1)
        .to('.v-swirl', { rotation: 520, duration: 2.2 }, .8)
        .to('.v-ladle', { rotation: 720, duration: 2.8 }, .2)
        .to('.v-milk', { attr: { fill: '#D9AE74' }, duration: .8 }, 2.1)
        .to('.p-steam', { opacity: .3, duration: .6 }, 2.4)
        .to('.p-vessel', { scale: .82, opacity: 0, rotation: -12, duration: .6, ease: 'power2.in' }, 2.9)
        .fromTo('.p-plate', { scale: 1.15, opacity: 0, rotation: 10 }, { scale: 1, opacity: 1, rotation: 0, duration: .7, ease: 'power3.out' }, 3.1)
      tl.fromTo('.p-phrase', { opacity: .14 }, { opacity: 1, stagger: 1.1, duration: .35 }, .3)
        .to({}, { duration: .4 })
    })
    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set('.p-vessel', { opacity: 0 }); gsap.set('.p-plate', { opacity: 1 }); setStep(3)
      gsap.set('.p-frame', { opacity: 0 }); gsap.set('.p-frame:last-child', { opacity: 1 })
    })
  }, { scope: root })

  return (
    <section id="palakova" ref={root} data-tone="dark" data-chapter="III · The Art of Palakova" className="relative h-[100svh] min-h-[640px] overflow-hidden bg-night text-milk" aria-labelledby="ch3-title">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_32%_55%,#5a3a22_0%,#2a1d12_45%,#120e09_100%)]" />
      <div className="vignette" />
      {/* Letterbox */}
      <div className="p-bar absolute inset-x-0 top-0 z-20 h-[5svh] origin-top bg-black" aria-hidden="true" />
      <div className="p-bar absolute inset-x-0 bottom-0 z-20 h-[5svh] origin-bottom bg-black" aria-hidden="true" />

      <div className="relative mx-auto grid h-full max-w-[1400px] grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)_auto] content-center items-center gap-4 px-5 py-[8svh] sm:px-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:grid-rows-1 lg:gap-12">
        {/* Art */}
        <div className="relative mx-auto aspect-square w-[min(100%,46svh)] lg:w-[min(100%,78svh)]">
          <div className="p-steam pointer-events-none absolute inset-0 z-10" aria-hidden="true">
            {[22, 42, 60, 74].map((l, i) => (
              <div key={i} className="steam absolute top-[18%] h-[36%] w-[16%] rounded-full bg-[radial-gradient(ellipse,rgba(255,250,240,.5),transparent_70%)]" style={{ left: `${l}%`, animationDelay: `${i * 1.1}s` }} />
            ))}
          </div>
          {photoMode ? (
            <div className="absolute inset-0 overflow-hidden rounded-[3px] shadow-[0_50px_100px_-40px_rgba(0,0,0,.8)]">
              {frames.map((f, k) => (
                <div key={f.slot} data-step={f.i} className="p-frame absolute inset-0" style={{ opacity: k === 0 ? 1 : 0 }}>
                  <Photo slot={f.slot} sizes="(min-width: 1024px) 50vw, 90vw" className="[filter:saturate(.95)_contrast(1.05)]" />
                </div>
              ))}
              <div className="absolute inset-0 shadow-[inset_0_0_120px_rgba(0,0,0,.55)]" />
            </div>
          ) : (
            <>
              <div className="p-vessel absolute inset-0"><Vessel /></div>
              <div className="p-plate absolute inset-0 opacity-0"><PalakovaPlate className="h-full w-full" /></div>
            </>
          )}
        </div>

        {/* Copy */}
        <div className="relative z-10">
          <p className="chapter-label text-gold">Chapter three — The Art of Palakova</p>
          <h2 id="ch3-title" className="mt-4 text-[clamp(1.9rem,4.6vw,4.4rem)] leading-[1.02]">
            {PHRASES.map((p, i) => (
              <span key={p} className={`p-phrase block ${i === 2 ? 'italic text-gold' : ''}`}>{p}</span>
            ))}
          </h2>
          <ol className="mt-8 hidden space-y-1 sm:block" aria-label="How Palakova is made">
            {STEPS.map((s, i) => (
              <li key={s.t} className={`grid grid-cols-[2.2rem_minmax(0,1fr)] border-t border-milk/15 py-3 transition-opacity duration-700 ${i === step ? 'opacity-100' : 'opacity-40'}`}>
                <span className="relative mt-3.5 h-px w-6 bg-milk/40" aria-hidden="true">
                  <span className={`absolute inset-0 origin-left bg-gold transition-transform duration-700 ${i <= step ? 'scale-x-100' : 'scale-x-0'}`} />
                </span>
                <span>
                  <span className="font-serif text-xl">{s.t}</span>
                  <span className={`block overflow-hidden text-[15px] text-milk/75 transition-all duration-700 ${i === step ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'}`}>{s.d}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-[15px] text-milk/75 sm:hidden" aria-live="polite">
            <span className="font-serif text-lg text-milk">{STEPS[step].t}.</span> {STEPS[step].d}
          </p>
        </div>
      </div>
    </section>
  )
}
