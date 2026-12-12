// Optimise photos for the web.
//   input:  public/media/originals/<name>.(jpg|jpeg|png|webp|tif|heic)
//   output: public/media/<name>.webp (1920px) + <name>-640/-1280/-1920.webp
//           src/config/media.generated.json  (widths per file → srcset)
// Usage: npm run images
import { readdir, mkdir, writeFile } from 'node:fs/promises'
import { join, parse } from 'node:path'
import sharp from 'sharp'

const IN = 'public/media/originals'
const OUT = 'public/media'
const WIDTHS = [640, 1280, 1920]
const manifest = {}

await mkdir(OUT, { recursive: true })
const files = (await readdir(IN)).filter((f) => /\.(jpe?g|png|webp|tiff?|heic|avif)$/i.test(f))
if (!files.length) console.log(`No photos in ${IN} yet. Add files named after the slots in src/config/assets.js.`)

for (const file of files) {
  const { name } = parse(file)
  const img = sharp(join(IN, file)).rotate()
  const { width } = await img.metadata()
  const sizes = WIDTHS.filter((w) => w <= width)
  if (!sizes.length) sizes.push(width)
  for (const w of sizes) {
    await img.clone().resize({ width: w, withoutEnlargement: true }).webp({ quality: 78, effort: 5 }).toFile(join(OUT, `${name}-${w}.webp`))
  }
  await img.clone().resize({ width: Math.max(...sizes), withoutEnlargement: true }).webp({ quality: 80, effort: 5 }).toFile(join(OUT, `${name}.webp`))
  manifest[name] = sizes
  console.log(`✓ ${file} → ${sizes.map((w) => `${name}-${w}.webp`).join(', ')}`)
}

await writeFile('src/config/media.generated.json', JSON.stringify(manifest, null, 2) + '\n')
console.log(`\nDone. Now set src: 'media/<name>.webp' for each slot in src/config/assets.js.`)
