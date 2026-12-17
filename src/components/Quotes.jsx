import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { QUOTES } from '../config/site'

/** The brand's own words, one line lighting up after another. */
export default function Quotes() {
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('.q-item', root.current).forEach((el) => {
        gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%' } })
          .from(el.querySelector('.q-rule'), { scaleX: 0, duration: 1.2, ease: 'expo.inOut' })
          .from(el.querySelector('.line > span'), { yPercent: 115, duration: 1.2, ease: 'power3.out' }, .25)
      })
    })
  }, { scope: root })

  return (
    <section ref={root} data-tone="dark" className="relative overflow-hidden bg-forest py-20 text-milk sm:py-28" aria-label="What makes our taste special">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_80%_20%,rgba(199,165,106,.22),transparent_70%)]" aria-hidden="true" />
      <ul className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        {QUOTES.map((q, i) => (
          <li key={q} className="q-item">
            <span className="q-rule block h-px origin-left bg-gold/40" aria-hidden="true" />
            <p className={`py-7 font-serif text-[clamp(2.1rem,6vw,5.2rem)] leading-[1.08] sm:py-9 ${i % 2 ? 'italic text-gold sm:text-right' : ''}`}>
              <span className="line !mb-0 !pb-[.18em]"><span>{q}</span></span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
