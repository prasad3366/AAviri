import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ArrowUpRight, CheckCheck, X } from 'lucide-react'
import { BRAND, MESSAGES, TOPICS, WHATSAPP_DISPLAY, orderMessage, rupees, whatsappLink } from '../config/site'
import { WA_EVENT, WhatsAppIcon } from './ui'

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Delivery details are kept only in this browser, to prefill the next order.
const STORE = 'aaviri:customer'
const EMPTY = { name: '', phone: '', address: '' }
const loadCustomer = () => {
  try { return { ...EMPTY, ...JSON.parse(localStorage.getItem(STORE) || '{}') } } catch { return EMPTY }
}

/** Indian mobile: 10 digits starting 6–9, optionally with +91 / 0 in front. */
const validPhone = (v) => {
  const d = v.replace(/\D/g, '')
  const local = d.length === 12 && d.startsWith('91') ? d.slice(2) : d.length === 11 && d.startsWith('0') ? d.slice(1) : d
  return /^[6-9]\d{9}$/.test(local)
}
function validate(c) {
  const e = {}
  if (c.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!validPhone(c.phone)) e.phone = 'Please enter a valid 10-digit mobile number.'
  if (c.address.trim().length < 10) e.address = 'Please enter your full delivery address.'
  return e
}

/**
 * Cinematic WhatsApp popup. Any WhatsApp button calls openWhatsApp(type, el);
 * a gold burst grows from that button, the card rises (a bottom sheet on
 * phones), the welcome message "types" in, and "Let's Talk" opens wa.me with
 * the prefilled message. Orders from the price list first ask for the
 * customer's name, phone and address, which go into the message.
 */
export default function WhatsAppPopup() {
  const root = useRef(null)
  const card = useRef(null)
  const burst = useRef(null)
  const origin = useRef({ x: 0, y: 0 })
  const returnFocus = useRef(null)
  const intro = useRef(null)
  const closing = useRef(false)
  const prev = useRef({ stopped: false, overflow: '' })
  const [open, setOpen] = useState(false)
  const [type, setType] = useState('general')
  const [order, setOrder] = useState(null) // { name, size, price } from the price list
  const [customer, setCustomer] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const message = order ? orderMessage(order, customer) : MESSAGES[type]

  // Open on request from any WhatsApp button.
  useEffect(() => {
    const onOpen = (e) => {
      const { type: t, from, order: o } = e.detail || {}
      setType(MESSAGES[t] ? t : 'general')
      setOrder(o || null)
      setErrors({})
      if (o) setCustomer(loadCustomer())
      returnFocus.current = from || document.activeElement
      const r = from?.getBoundingClientRect?.()
      origin.current = r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : { x: window.innerWidth - 48, y: window.innerHeight - 48 }
      const glyph = from?.querySelector?.('.wa-glyph')
      if (glyph && !reduced()) gsap.fromTo(glyph, { scale: 1, rotate: 0 }, { scale: 1.45, rotate: -16, duration: .18, ease: 'power2.out', yoyo: true, repeat: 1 })
      setOpen(true)
    }
    window.addEventListener(WA_EVENT, onOpen)
    return () => window.removeEventListener(WA_EVENT, onOpen)
  }, [])

  // Entrance.
  useLayoutEffect(() => {
    if (!open) return
    closing.current = false
    // Remember the scroll state (the mobile menu may already have paused it).
    prev.current = { stopped: !!window.__lenis?.isStopped, overflow: document.documentElement.style.overflow }
    window.__lenis?.stop()
    document.documentElement.style.overflow = 'hidden'
    const q = gsap.utils.selector(root)
    const { x, y } = origin.current
    const reach = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.set(root.current, { autoAlpha: 1 })
    if (reduced()) {
      tl.fromTo([q('.wa-backdrop'), card.current], { opacity: 0 }, { opacity: 1, duration: .25 })
      gsap.set([q('.wa-in'), q('.wa-out'), q('.wa-chip'), q('.wa-field'), q('.wa-cta')], { autoAlpha: 1 })
      gsap.set(q('.wa-typing'), { autoAlpha: 0 })
    } else {
      tl.set(burst.current, { left: x, top: y, xPercent: -50, yPercent: -50 })
        .fromTo(burst.current, { scale: 0, opacity: .95 }, { scale: reach / 20, opacity: 0, duration: 1.2, ease: 'power2.out' }, 0)
        .fromTo(q('.wa-backdrop'), { opacity: 0 }, { opacity: 1, duration: .6 }, .05)
        .fromTo(card.current, { y: 110, opacity: 0, scale: .93, rotateX: 12 }, { y: 0, opacity: 1, scale: 1, rotateX: 0, duration: 1, ease: 'expo.out' }, .12)
        .fromTo(q('.wa-avatar'), { scale: 0, rotate: -140 }, { scale: 1, rotate: 0, duration: 1.1, ease: 'elastic.out(1, .55)' }, .3)
        .fromTo(q('.wa-head-copy > *'), { y: 14, opacity: 0 }, { y: 0, opacity: 1, stagger: .07, duration: .6 }, .4)
        .fromTo(q('.wa-day'), { opacity: 0 }, { opacity: 1, duration: .4 }, .5)
        .fromTo(q('.wa-typing'), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: .3 }, .55)
        .to(q('.wa-typing'), { autoAlpha: 0, duration: .2 }, 1.1)
        .fromTo(q('.wa-in'), { autoAlpha: 0, scale: .82, y: 12 }, { autoAlpha: 1, scale: 1, y: 0, duration: .6, ease: 'back.out(1.7)', transformOrigin: '0% 100%' }, 1.15)
        .fromTo(q('.wa-chip'), { y: 14, opacity: 0 }, { y: 0, opacity: 1, stagger: .07, duration: .45 }, 1.4)
        .fromTo(q('.wa-field'), { y: 18, opacity: 0 }, { y: 0, opacity: 1, stagger: .08, duration: .55 }, 1.35)
        .fromTo(q('.wa-out'), { autoAlpha: 0, scale: .82, y: 12 }, { autoAlpha: 1, scale: 1, y: 0, duration: .6, ease: 'back.out(1.7)', transformOrigin: '100% 100%' }, 1.6)
        .fromTo(q('.wa-cta'), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .7 }, 1.45)
    }
    intro.current = tl
    q('.wa-close')[0]?.focus({ preventScroll: true })
    return () => tl.kill()
  }, [open])

  const close = useCallback(() => {
    if (!open || closing.current) return
    closing.current = true
    intro.current?.kill()
    const done = () => {
      gsap.set(root.current, { autoAlpha: 0 })
      document.documentElement.style.overflow = prev.current.overflow
      if (!prev.current.stopped) window.__lenis?.start()
      setOpen(false)
      returnFocus.current?.focus?.({ preventScroll: true })
    }
    if (reduced()) return done()
    gsap.timeline({ onComplete: done })
      .to(card.current, { y: 90, opacity: 0, scale: .95, duration: .45, ease: 'power3.in' })
      .to(root.current.querySelector('.wa-backdrop'), { opacity: 0, duration: .4 }, '<.12')
  }, [open])

  // Esc to close, Tab stays inside the dialog.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') return close()
      if (e.key !== 'Tab') return
      const f = card.current.querySelectorAll('a[href], button:not([disabled]), input, textarea')
      const first = f[0], last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, close])

  // Swipe the sheet down to dismiss (touch).
  const drag = useRef(null)
  const onDown = (e) => {
    if (e.pointerType === 'mouse' || e.target.closest('button')) return
    e.currentTarget.setPointerCapture?.(e.pointerId)
    drag.current = { y: e.clientY, dy: 0 }
  }
  const onMove = (e) => {
    if (!drag.current) return
    drag.current.dy = Math.max(0, e.clientY - drag.current.y)
    gsap.set(card.current, { y: drag.current.dy })
  }
  const onUp = () => {
    if (!drag.current) return
    const { dy } = drag.current
    drag.current = null
    if (dy > 90) close()
    else gsap.to(card.current, { y: 0, duration: .5, ease: 'expo.out' })
  }

  const pick = (t) => {
    if (t === type) return
    setType(t)
    if (!reduced()) gsap.fromTo(root.current.querySelector('.wa-out'), { scale: .94, opacity: .3 }, { scale: 1, opacity: 1, duration: .5, ease: 'back.out(2)', transformOrigin: '100% 100%' })
  }

  const edit = (k) => (e) => {
    const v = e.target.value
    setCustomer((c) => ({ ...c, [k]: v }))
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }))
  }

  const onTalk = (e) => {
    if (order) {
      const errs = validate(customer)
      if (Object.keys(errs).length) {
        // Stay here: show what's missing, nudge the form, focus the first gap.
        e.preventDefault()
        setErrors(errs)
        const first = ['name', 'phone', 'address'].find((k) => errs[k])
        const input = root.current.querySelector(`#wa-${first}`)
        input?.focus({ preventScroll: true })
        input?.scrollIntoView({ block: 'center', behavior: reduced() ? 'auto' : 'smooth' })
        if (!reduced()) gsap.fromTo(root.current.querySelector('.wa-form'), { x: 0 }, { keyframes: { x: [-10, 9, -6, 4, 0] }, duration: .45, ease: 'power1.out' })
        return
      }
      try { localStorage.setItem(STORE, JSON.stringify(customer)) } catch { /* private mode */ }
    }
    if (!reduced()) gsap.fromTo(root.current.querySelector('.wa-cta-btn'), { scale: .96 }, { scale: 1, duration: .5, ease: 'elastic.out(1, .5)' })
    setTimeout(close, 350)
  }

  const field = 'w-full rounded-xl border bg-white px-4 py-3 text-[16px] text-ink shadow-sm outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-ink/35 focus:border-forest focus:shadow-[0_0_0_4px_rgba(35,59,43,.12)]'
  const border = (k) => (errors[k] ? 'border-[#b4442f]' : 'border-forest/15')

  return (
    <div ref={root} className="invisible fixed inset-0 z-[95] flex items-end justify-center [perspective:1400px] sm:items-center sm:p-6" style={{ opacity: 0 }} aria-hidden={!open}>
      <div ref={burst} className="pointer-events-none fixed left-0 top-0 h-10 w-10 rounded-full bg-[radial-gradient(circle,#E8CD95_0%,#C7A56A_45%,rgba(199,165,106,0)_72%)] opacity-0" aria-hidden="true" />
      <div className="wa-backdrop absolute inset-0 bg-night/60 backdrop-blur-[6px]" onClick={close} aria-hidden="true" />

      <div
        ref={card}
        role="dialog" aria-modal="true" aria-labelledby="wa-title" aria-describedby="wa-desc"
        className="relative flex max-h-[92svh] w-full flex-col overflow-hidden rounded-t-[28px] bg-milk text-forest shadow-[0_50px_120px_-30px_rgba(0,0,0,.7)] will-change-transform sm:max-w-[430px] sm:rounded-[28px]"
      >
        {/* Header */}
        <div className="relative touch-none bg-forest px-5 pb-5 pt-3 text-milk sm:pt-5" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
          <span className="mx-auto mb-3 block h-1 w-10 rounded-full bg-milk/30 sm:hidden" aria-hidden="true" />
          <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="absolute -right-16 -top-24 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(199,165,106,.35),transparent_70%)]" />
          </div>
          <div className="relative flex items-center gap-4">
            <div className="wa-avatar relative grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_0_30px_rgba(37,211,102,.45)]">
              <span className="wa-ring" aria-hidden="true" />
              <span className="wa-ring" style={{ animationDelay: '1.1s' }} aria-hidden="true" />
              <WhatsAppIcon size={28} />
            </div>
            <div className="wa-head-copy min-w-0 flex-1">
              <p id="wa-title" className="font-serif text-2xl leading-tight">{order ? 'Your order, over WhatsApp' : "Let's talk, over WhatsApp"}</p>
              <p className="mt-1 flex items-center gap-2 text-[13px] text-milk/70">
                <span className="h-2 w-2 rounded-full bg-[#25D366]" aria-hidden="true" />
                {BRAND.name} · {WHATSAPP_DISPLAY}
              </p>
            </div>
            <button onClick={close} className="wa-close relative -mr-1 grid h-11 w-11 shrink-0 place-items-center self-start rounded-full text-milk/80 transition-colors hover:bg-milk/10 hover:text-milk" aria-label="Close">
              <X size={22} />
            </button>
          </div>
        </div>

        {/* Conversation */}
        <div className="wa-chat min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5 sm:px-5" data-lenis-prevent>
          <p className="wa-day mx-auto mb-4 w-max rounded-full bg-milk/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[.12em] text-forest/60 shadow-sm">Today</p>

          <div className="relative mb-4 max-w-[88%]">
            <div className="wa-typing absolute left-0 top-0 flex gap-1.5 rounded-2xl rounded-bl-md bg-white px-4 py-3.5 shadow-sm" aria-hidden="true">
              <i /><i /><i />
            </div>
            <div id="wa-desc" className="wa-in rounded-2xl rounded-bl-md bg-white px-4 py-3 text-[15px] leading-relaxed text-ink shadow-sm">
              {order ? (
                <>
                  <p className="font-serif text-xl text-forest">Lovely choice 🙏</p>
                  <p className="mt-1 text-ink/80">
                    <strong className="font-semibold text-forest">{order.name} · {order.size} · {rupees(order.price)}</strong>. Tell us who it's for and where to deliver, and we'll confirm on WhatsApp.
                  </p>
                </>
              ) : (
                <>
                  <p className="font-serif text-xl text-forest">Namaste 🙏 Welcome to {BRAND.name}.</p>
                  <p className="mt-1 text-ink/80">Fresh milk every morning, and Palakova made the slow, traditional way. What would you like to talk about?</p>
                </>
              )}
              <span className="mt-1 block text-right text-[11px] text-ink/40">now</span>
            </div>
          </div>

          {order ? (
            <form className="wa-form mb-4 space-y-3 rounded-2xl bg-milk/85 p-4 shadow-sm ring-1 ring-forest/10" onSubmit={(e) => e.preventDefault()} noValidate aria-label="Delivery details">
              <p className="wa-field font-serif text-lg text-forest">Delivery details</p>
              <div className="wa-field">
                <label htmlFor="wa-name" className="mb-1.5 block text-[13px] font-semibold text-forest/80">Your name</label>
                <input id="wa-name" value={customer.name} onChange={edit('name')} autoComplete="name" placeholder="e.g. Lakshmi Reddy" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'wa-name-err' : undefined} className={`${field} ${border('name')}`} />
                {errors.name && <p id="wa-name-err" className="mt-1 text-[13px] text-[#b4442f]">{errors.name}</p>}
              </div>
              <div className="wa-field">
                <label htmlFor="wa-phone" className="mb-1.5 block text-[13px] font-semibold text-forest/80">Phone number</label>
                <input id="wa-phone" type="tel" inputMode="tel" value={customer.phone} onChange={edit('phone')} autoComplete="tel" placeholder="10-digit mobile number" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'wa-phone-err' : undefined} className={`${field} ${border('phone')}`} />
                {errors.phone && <p id="wa-phone-err" className="mt-1 text-[13px] text-[#b4442f]">{errors.phone}</p>}
              </div>
              <div className="wa-field">
                <label htmlFor="wa-address" className="mb-1.5 block text-[13px] font-semibold text-forest/80">Delivery address</label>
                <textarea id="wa-address" rows={3} value={customer.address} onChange={edit('address')} autoComplete="street-address" placeholder="House no., street, area, city, PIN code" aria-invalid={!!errors.address} aria-describedby={errors.address ? 'wa-address-err' : undefined} className={`${field} ${border('address')} resize-none`} />
                {errors.address && <p id="wa-address-err" className="mt-1 text-[13px] text-[#b4442f]">{errors.address}</p>}
              </div>
            </form>
          ) : (
            <div className="mb-4 flex flex-wrap gap-2" role="radiogroup" aria-label="Topic">
              {TOPICS.map(([t, label]) => (
                <button
                  key={t} role="radio" aria-checked={type === t} onClick={() => pick(t)}
                  className={`wa-chip min-h-[40px] rounded-full border px-4 text-[14px] font-medium transition-colors duration-300 ${type === t ? 'border-forest bg-forest text-milk' : 'border-forest/25 bg-milk/70 text-forest hover:border-forest/60'}`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}

          <div className="wa-out ml-auto max-w-[88%] rounded-2xl rounded-br-md bg-[#DCF3D0] px-4 py-3 text-[15px] leading-relaxed text-ink shadow-sm">
            <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[.1em] text-forest/55">Your message</span>
            <p className="whitespace-pre-line break-words">{message}</p>
            <span className="mt-1 flex items-center justify-end gap-1 text-[11px] text-ink/40">ready to send <CheckCheck size={14} className="text-[#34B7F1]" aria-hidden="true" /></span>
          </div>
        </div>

        {/* Action */}
        <div className="wa-cta border-t border-forest/10 bg-milk px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 sm:px-5 sm:pb-5">
          <a
            href={whatsappLink(type, order ? message : null)} target="_blank" rel="noopener noreferrer" onClick={onTalk}
            className="wa-cta-btn btn btn-gold wa-sheen w-full !min-h-[56px] text-base"
          >
            <WhatsAppIcon size={20} />
            <span>{order ? 'Send order on WhatsApp' : "Let's Talk"}</span>
            <ArrowUpRight size={18} strokeWidth={1.8} className="btn-arrow" aria-hidden="true" />
          </a>
          <p className="mt-3 text-center text-[12.5px] text-ink/55">
            {order ? 'Your details are saved only on this device, for next time, and go nowhere but this WhatsApp message. Nothing is sent until you tap send.' : 'Opens WhatsApp with your message ready. Nothing is sent until you tap send.'}
          </p>
        </div>
      </div>
    </div>
  )
}
