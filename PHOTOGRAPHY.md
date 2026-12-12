# AAVIRI: shot list and photo slots

The site has **14 photo slots**. Each one is wired into its chapter's animation already. Fill a slot and the illustration for that scene is replaced; leave it empty and the illustration stays.

## Adding a photo (3 steps)

1. Save the original into `public/media/originals/` using the **file name** from the table below (any of .jpg, .png, .webp or .heic).
2. Run `npm run images`. This makes WebP versions at 640, 1280 and 1920 px, which the site picks between automatically for phone, tablet and desktop.
3. In `src/config/assets.js`, set that slot's `src` to `'media/<file-name>.webp'`. For stock photos, also add a credit:
   `credit: { name: 'Photographer Name', url: 'https://unsplash.com/photos/…', source: 'Unsplash' }`
   Credits appear automatically in the footer.

For **video** (hero pour, droplet, boiling milk), use `type: 'video'`, `src: 'media/xyz.mp4'` and a `poster` still. Keep clips 6–10 seconds long, looping, with no audio, H.264 and under 4 MB.

## Status

| Slot | File name | Shot | Shape | Status |
|---|---|---|---|---|
| `loaderDroplet` | loader-droplet | Macro: one milk drop hitting a milk surface, soft light | 16:9, dark | Missing (stock or video) |
| `heroMilkPour` | hero-milk-pour | Milk pouring into a clear glass, dark warm background, golden side light. **Keep the left half dark** for the headline | 16:9 landscape | Missing (stock) |
| `villageSunrise` | village-sunrise | Indian village or fields at sunrise with coconut palms | 16:9, sky in top half | Candidates below |
| `milkGlassFill` | milk-glass-fill | Glass filling with milk, close up | 3:4 portrait | Missing (stock) |
| `milkFlow` | milk-flow | Milk flowing across a surface, extreme close up | square | Missing (stock) |
| `milkSplash` | milk-splash | Milk splash, close up | square | Candidate below |
| `milkSurfaceTexture` | milk-surface-texture | Thick creamy surface, top view, natural highlights | square | Missing (stock) |
| `milkBoilingBrass` | milk-boiling-brass | **Your milk boiling in your brass vessel**, top or 45° view | square | **Needs own photo** |
| `milkReduction` | milk-reduction | Milk thickening while you stir: the creamy middle stage | square | **Needs own photo** |
| `palakovaPreparation` | palakova-preparation | Golden, dense khoa being stirred or shaped by hand | square | **Needs own photo** |
| `palakovaFinal` | palakova-final | Finished Palakova on a fresh banana leaf | square | **Needs own photo** |
| `freshMilkProduct` | fresh-milk-product | Your milk in a bottle, can or glass; rustic surface, morning light | 4:5 portrait | Candidates below |
| `palakovaProduct` | palakova-product | Palakova macro on banana leaf, warm highlights | 4:5 portrait | **Needs own photo** |
| `warmHomeTable` | warm-home-table | Wooden table by a window, glass of milk and Palakova, sunlight. **Keep the left side calm and dark** for text | 16:9 landscape | Missing (stock or own) |

### Why four slots say "Needs own photo"
I searched Unsplash, Pexels and Pixabay and found no genuine photos of Palakova, or of milk being reduced in a brass vessel. Rather than insert another sweet (peda, burfi, laddu) and pass it off as Palakova, these slots are left for your own photos. They are also the photos that sell the product, so they're worth shooting yourself. Chapter III needs at least 2 of the 4 before it switches from the illustration to the photo sequence.

## Free stock candidates (check each licence before use)

These are free under the Unsplash License, which allows commercial use; credit is appreciated but not required.

- **Village sunrise:** [coconut trees at golden hour, Munroe Island, Kerala](https://unsplash.com/photos/coconut-tree-during-golden-hour-astOH0KB9IM)
- **Village sunrise:** [rural village countryside, Regupalem, Andhra Pradesh](https://unsplash.com/photos/a-large-open-field-with-trees-in-the-distance-3YnUjVISr1o)
- **Village sunrise:** [field with trees at sunset, Rajasthan](https://unsplash.com/photos/a-field-with-trees-in-the-background-3JxfLgxg_bM)
- **Fresh milk product:** [a bottle of milk next to a glass of milk](https://unsplash.com/photos/a-bottle-of-milk-next-to-a-glass-of-milk-c6TKtsi8C1k)
- **Fresh milk product:** [glass bottle of milk on wood](https://unsplash.com/photos/clear-glass-bottle-with-white-liquid-inside-MHVheSetqEE)
- **Milk splash:** [milk splash in a glass](https://unsplash.com/photos/white-candle-in-clear-glass-holder-c7PT4PZMcNA)

Search terms that work on Unsplash and Pexels for the rest: `milk pouring glass dark`, `milk pour slow motion` (Pexels Videos), `milk drop macro`, `milk texture top view`, `cream swirl macro`, `wooden table window light glass of milk`.

**Avoid:** anything tagged "3d rendering" or "illustration" (many milk splashes on Unsplash+ are 3D renders by Getty), Unsplash+ images (paid licence), and AI-generated stock.

## Shooting your own (phone is fine)

- **Light:** a window at morning, side-on, with no flash and overhead lights off. This matches the site's golden tone.
- **Brass vessel:** shoot from directly above or at 45°. Take one photo at each stage (boil, thickening, golden, shaped) **from the same spot** so the scroll crossfade looks like one continuous shot.
- **Palakova:** a fresh banana leaf, shot close with the background out of focus (portrait mode). Take a square version and a portrait version.
- **Video bonus:** a 10-second clip of the milk stirring makes a great `milkReduction` slot.
- Send the originals at full resolution; `npm run images` handles the compression.
