# AAVIRI — Cinematic Dairy & Palakova Website

*From the Purity of Milk to the Sweetness of Memories.*

React + Vite + Tailwind CSS v4 + GSAP (ScrollTrigger) + Lenis smooth scroll + Lucide icons.

## Run it

```bash
npm install
npm run dev       # local dev server
npm run build     # production build in /dist
npm run preview   # preview the build
npm run images    # optimise photos in public/media/originals → WebP sizes
```

`/dist` is fully static, so you can deploy it to Netlify, Vercel, Cloudflare Pages, GitHub Pages or any web host.

## Before going live: 3 edits

1. **WhatsApp number**: in `src/config/site.js`, set `WHATSAPP_NUMBER` to the country code plus the number, digits only (e.g. `919876543210`). Every button on the site uses it.
2. **Brand name and tagline**: also in `src/config/site.js` (`BRAND`).
3. **Real photos/video**: see **PHOTOGRAPHY.md** for the 14 slots, the shot list and free stock candidates. In short: drop originals in `public/media/originals/`, run `npm run images`, and set `src` in `src/config/assets.js`. Empty slots show the built-in illustration.

The prefilled WhatsApp messages (milk / Palakova / general) live in `MESSAGES` in `site.js`.

## Structure

```
src/
  config/site.js        brand, WhatsApp number, messages, wa.me link builder
  config/assets.js      photo/video slots (heroMilkPour, villageSunrise, …)
  config/media.generated.json   written by npm run images (responsive sizes)
  components/Photo.jsx  responsive <img>/<video> for a slot, lazy below the fold
  App.jsx               Lenis + ScrollTrigger setup, section order, nav tone
  components/
    Loader.jsx          opening sequence (drop → ripple → name → curtain)
    Nav.jsx             adaptive header and full-screen mobile menu
    Hero.jsx            dark → golden morning, slow-motion pour, text reveal
    Beginning.jsx       Ch. I: pinned sunrise scrub
    Goodness.jsx        Ch. II: scroll fills the glass, milk macro textures
    ArtOfPalakova.jsx   Ch. III: pinned food film: boil → reduce → stir → serve
    Kitchen.jsx         Ch. IV: product spreads with clip-path reveals
    Closing.jsx         Ch. V: warm home scene and final CTA
    Extras.jsx          marquee, chapter rail, floating WhatsApp menu, footer
    ui.jsx              WhatsAppButton, Lines/Words text helpers, Media
    art/                all SVG illustrations (pour, landscape, vessel, plate, bottle, home)
  lib/shapes.js         organic blob and spiral generators
scripts/optimize-images.mjs     photo optimiser (sharp)
```

## Notes

- Respects `prefers-reduced-motion`: pins, scrubs and loops are switched off and the final states are shown.
- Keyboard: skip link, visible focus rings, Escape closes menus, `aria-expanded` on toggles.
- No certifications, health claims, prices, reviews or statistics are stated anywhere. Products say "Contact us for availability and pricing."
