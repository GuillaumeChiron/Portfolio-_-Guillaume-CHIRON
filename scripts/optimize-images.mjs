/**
 * Génère les images WebP du site à partir des originaux de images-source/.
 * Lancer avec : pnpm images
 *
 * Pour ajouter une image : déposer l'original dans images-source/,
 * puis ajouter une ligne dans la liste ci-dessous (largeurs en pixels).
 */
import { mkdir } from 'node:fs/promises'
import sharp from 'sharp'

const SOURCE_DIR = 'images-source'
const OUTPUT_DIR = 'public/images'
const QUALITY = 80

const images = [
  { source: 'capocean-desktop.jpg', name: 'capocean-desktop', widths: [800, 1600] },
  { source: 'capocean-mobile.jpg', name: 'capocean-mobile', widths: [400] },
]

await mkdir(OUTPUT_DIR, { recursive: true })

for (const { source, name, widths } of images) {
  for (const width of widths) {
    const output = `${OUTPUT_DIR}/${name}-${width}.webp`
    const { size } = await sharp(`${SOURCE_DIR}/${source}`)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toFile(output)
    console.log(`${output}  ${(size / 1024).toFixed(0)} Ko`)
  }
}
