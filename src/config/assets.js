// ─────────────────────────────────────────────────────────────
//  AAVIRI — photography & video map
//
//  HOW TO ADD A PHOTO
//   1. Put the original in  public/media/originals/  named after the
//      slot, e.g.  public/media/originals/hero-milk-pour.jpg
//   2. Run  npm run images  → creates optimised WebP sizes
//      (640 / 1280 / 1920 px) in public/media/ and a manifest.
//   3. Set that slot's `src` below to 'media/hero-milk-pour.webp'
//      and fill in `credit` if it's a stock photo.
//
//  For video, set type: 'video', src: 'media/xyz.mp4' and a poster.
//  Any slot whose src is null shows the built-in illustration, so the
//  site never looks broken. Full shot list: PHOTOGRAPHY.md
// ─────────────────────────────────────────────────────────────

const slot = (alt, extra = {}) => ({ type: 'image', src: null, poster: null, alt, position: '50% 50%', credit: null, ...extra })

export const ASSETS = {
  // Opening
  loaderDroplet: slot('A single drop of milk falling onto a still milk surface', { position: '50% 60%', type: 'video', src: 'media/originals/loader-droplet.mp4' }),

  // Hero
  heroMilkPour: slot('Fresh milk pouring slowly into a clear glass in warm morning light', { position: '65% 50%', type: 'video', src: 'media/originals/hero-milk-pour.mp4' }),

  // Chapter I
  villageSunrise: slot('An Indian village at sunrise with coconut palms and green fields', { position: '50% 70%', type: 'video', src: 'media/originals/village-sunrise.mp4' }),

  // Chapter II
  milkGlassFill: slot('A clear glass filling with fresh white milk', { type: 'video', src: 'media/originals/milk-glass-fill.mp4' }),
  milkFlow: slot('Fresh white milk flowing across a surface, close up'),
  milkSurfaceTexture: slot('Thick, creamy milk surface with soft natural highlights'),
  milkSplash: slot('A splash of fresh milk, close up'),

  // Chapter III: the transformation, in order
  milkBoilingBrass: slot('Fresh milk boiling in a traditional brass vessel'),
  milkReduction: slot('Milk slowly reducing into a thick, creamy consistency'),
  palakovaPreparation: slot('Thickened golden milk being stirred into Palakova'),
  palakovaFinal: slot('Homemade Palakova served on a fresh banana leaf'),

  // Chapter IV
  freshMilkProduct: slot('Fresh milk in a glass bottle in natural morning light'),
  palakovaProduct: slot('A plate piled high with homemade Palakova', { src: 'media/products/palakova.webp', position: '50% 62%' }),

  // Chapter V
  warmHomeTable: slot('A glass of milk and Palakova on a wooden table in warm window light', { position: '60% 50%' }),
}

/** Returns the slot only when a real file has been set, else null. */
export const asset = (key) => (ASSETS[key]?.src ? ASSETS[key] : null)
export const has = (...keys) => keys.every((k) => !!asset(k))
