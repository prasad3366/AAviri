import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import HomeScene, { HomeStill } from './art/HomeScene'
import { has } from '../config/assets'
import Photo from './Photo'
import { Lines, WhatsAppButton, waClick } from './ui'
import { whatsappLink } from '../config/site'

/** Chapter V — a little sweetness for your home. */
export default function Closing() {
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 60%' } })
      tl.from('.c-title .line > span', { yPercent: 115, stagger: .12, duration: 1.3, ease: 'power3.out' })
        .from('.c-reveal', { y: 26, opacity: 0, stagger: .1, duration: 1, ease: 'power3.out' }, '<.5')
        .from('.c-still', { y: 60, opacity: 0, duration: 1.4, ease: 'expo.out' }, '<')
      gsap.fromTo('.c-scene', { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
    })
  }, { scope: root })

  return (
    <section id="home" ref={root} data-tone="dark" data-chapter="V · A Little Sweetness" className="relative overflow-hidden bg-night text-milk" aria-labelledby="ch5-title">
      <div className="c-scene absolute inset-[-10%_0]">
        {has('warmHomeTable') ? <Photo slot="warmHomeTable" decorative /> : <HomeScene />}
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-night/70 via-night/30 to-night/85" />
      <div className="absolute inset-0 bg-gradient-to-r from-night/75 via-night/30 to-transparent" />
      <div className="vignette" />

      <div className="relative mx-auto grid min-h-[100svh] max-w-[1400px] items-center gap-12 px-5 py-28 sm:px-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
        <div>
          <p className="c-reveal chapter-label text-gold">Chapter five — A Little Sweetness for Your Home</p>
          <h2 id="ch5-title" className="c-title mt-5 text-[clamp(2.5rem,6vw,5.8rem)] leading-[.98]">
            <Lines lines={["Some things don't", 'need to be fancy.']} />
            <span className="line"><span className="italic text-gold">They just need</span></span>
            <span className="line"><span className="italic text-gold">to be real.</span></span>
          </h2>
          <p className="c-reveal mt-10 font-serif text-3xl">Bring home the goodness.</p>
          <div className="c-reveal mt-7 flex flex-wrap gap-3">
            <WhatsAppButton type="general" />
          </div>
          <div className="c-reveal mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-milk/75">
            <span>Or ask directly about</span>
            <WhatsLink type="milk">fresh milk</WhatsLink>
            <WhatsLink type="palakova">Palakova</WhatsLink>
          </div>
        </div>
        {!has('warmHomeTable') && (
          <div className="c-still">
            <HomeStill />
          </div>
        )}
      </div>
    </section>
  )
}

function WhatsLink({ type, children }) {
  return (
    <a href={whatsappLink(type)} onClick={waClick(type)} target="_blank" rel="noopener noreferrer" className="text-milk underline decoration-gold/70 underline-offset-4 transition-colors hover:text-gold">
      {children}
    </a>
  )
}
