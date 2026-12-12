import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ArrowDown } from 'lucide-react'
import PourArt from './art/PourArt'
import { has } from '../config/assets'
import Photo from './Photo'
import { Lines, WhatsAppButton, scrollToId } from './ui'

export default function Hero({ ready }) {
  const root = useRef(null)

  useGSAP(() => {
    if (!ready) return
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.to('.h-dark', { opacity: .1, duration: 3, ease: 'power2.inOut' }, 0)
        .from('.h-sun', { scale: .4, opacity: 0, duration: 2.8 }, 0)
        .from('.h-rays', { opacity: 0, duration: 3 }, .4)
        .from('.h-title .line > span', { yPercent: 115, duration: 1.4, stagger: .14 }, .5)
        .from('.h-sub', { y: 24, opacity: 0, duration: 1 }, 1.3)
        .from('.h-cta > *', { y: 20, opacity: 0, stagger: .1, duration: .9 }, 1.45)
        .from('.h-stream', { scaleY: 0, transformOrigin: '50% 0%', duration: 1.2, ease: 'power2.in' }, .8)
        .fromTo('.h-milk', { y: 700 }, { y: 548, duration: 3.4, ease: 'power2.out' }, 1.9)
        .from('.h-meta', { opacity: 0, duration: 1.2 }, 1.8)
        .fromTo('.h-photo', { scale: 1.18 }, { scale: 1, duration: 6, ease: 'power2.out' }, 0)

      const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }
      gsap.to('.h-content', { yPercent: -22, opacity: 0, ease: 'none', scrollTrigger: st })
      gsap.to('.h-art', { yPercent: 10, scale: 1.08, ease: 'none', scrollTrigger: st })
      // fromTo so scrolling back up returns to the intro's .1, not the pre-intro black
      gsap.fromTo('.h-dark', { opacity: .1 }, { opacity: .55, ease: 'none', immediateRender: false, scrollTrigger: { ...st, start: '30% top' } })
    })
    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set('.h-dark', { opacity: .1 }); gsap.set('.h-milk', { y: 548 })
    })
  }, { scope: root, dependencies: [ready] })

  return (
    <section id="top" ref={root} data-tone="dark" className="relative h-[100svh] min-h-[640px] overflow-hidden bg-night text-milk" aria-labelledby="hero-title">
      {/* Golden morning light */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_70%_at_70%_30%,#f9e1aa_0%,#e2b36c_16%,#9a6a3c_40%,#3a2a1b_68%,#15110c_100%)]" />
      <div className="h-sun absolute right-[8%] top-[6%] h-[46vmax] w-[46vmax] rounded-full bg-[radial-gradient(circle,rgba(255,244,214,.9)_0%,rgba(247,214,150,.35)_30%,transparent_65%)]" />
      <div className="h-rays rays absolute right-[-30vmax] top-[-40vmax] h-[120vmax] w-[120vmax] opacity-40 mix-blend-screen [background:repeating-conic-gradient(from_0deg_at_50%_50%,rgba(255,236,190,.22)_0deg_3deg,transparent_3deg_14deg)] [mask-image:radial-gradient(circle,black_10%,transparent_60%)]" />

      {/* Art or video */}
      <div className="h-art absolute inset-0 will-change-transform">
        {has('heroMilkPour') ? (
          <div className="h-photo absolute inset-0 origin-[65%_50%]">
            <Photo slot="heroMilkPour" priority className="[filter:saturate(.92)_contrast(1.04)]" />
            <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/45 to-night/10 lg:bg-gradient-to-r lg:from-night/85 lg:via-night/40 lg:to-transparent" />
          </div>
        ) : (
          <div className="absolute bottom-0 right-[-14%] top-0 w-[86%] sm:right-[-4%] sm:w-[60%] lg:right-[4%] lg:w-[44%]">
            <PourArt p="h" className="h-full w-full opacity-55 sm:opacity-100" />
          </div>
        )}
      </div>

      <div className="h-dark absolute inset-0 bg-[#0b0906]" />
      <div className="vignette" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-night/80 to-transparent" />

      {/* Copy */}
      <div className="h-content relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-end px-5 pb-[12svh] sm:px-8 lg:justify-center lg:pb-0">
        <h1 id="hero-title" className="h-title max-w-[11ch] text-[clamp(2.5rem,6vw,5.5rem)] leading-[.95]">
          <Lines lines={['Before it became', 'a sweet,']} />
          <span className="line"><span className="italic text-gold">it was a story.</span></span>
        </h1>
        <p className="h-sub mt-7 max-w-[34ch] text-[17px] leading-relaxed text-milk/85 sm:text-lg">
          Fresh milk. Traditional sweetness. A little goodness for every home.
        </p>
        <div className="h-cta mt-9 flex flex-wrap gap-3">
          <button onClick={() => scrollToId('story')} className="btn btn-ghost-light">
            <span>Discover our story</span>
            <ArrowDown size={16} strokeWidth={1.8} className="btn-arrow" aria-hidden="true" />
          </button>
          <WhatsAppButton type="general" />
        </div>
      </div>

      <div className="h-meta absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-milk/60 sm:flex" aria-hidden="true">
        <span>Scroll</span>
        <span className="block h-10 w-px overflow-hidden bg-milk/20"><span className="block h-1/2 w-full bg-milk" style={{ animation: 'scrollcue 1.8s cubic-bezier(.65,0,.35,1) infinite' }} /></span>
      </div>
      <style>{`@keyframes scrollcue{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`}</style>
    </section>
  )
}
