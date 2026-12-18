/**
 * One-shot asset optimizer for Phase 3.
 * Writes .webp beside originals for images referenced by the app.
 * Re-run after replacing source raster files.
 */
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const root = path.resolve('public/images')

const jobs = [
  { file: 'footer_top_bg.png', width: 1920, quality: 72 },
  { file: 'passport-documents-overview.png', width: 960, quality: 75 },
  { file: 'passports.png', width: 800, quality: 78 },
  { file: 'bd-epassport.png', width: 512, quality: 78 },
  { file: 'home-hero-bangladesh.jpeg', width: 1600, quality: 72 },
  { file: 'hero-bangladesh-background.jpeg', width: 1280, quality: 72 },
  { file: 'page-hero-bangladesh.jpeg', width: 1600, quality: 72 },
  { file: 'page-hero-background.jpeg', width: 1600, quality: 72 },
  { file: 'services-apply-bg.jpg', width: 747, quality: 75 },
  { file: 'services-passport-office.jpeg', width: 768, quality: 75 },
]

const logoDir = path.join(root, 'payment-logos')
for (const name of fs.readdirSync(logoDir)) {
  if (/\.(png|jpe?g)$/i.test(name)) {
    jobs.push({
      file: path.join('payment-logos', name),
      width: 256,
      quality: 80,
    })
  }
}

let saved = 0

for (const job of jobs) {
  const input = path.join(root, job.file)
  if (!fs.existsSync(input)) {
    console.warn('skip missing', job.file)
    continue
  }

  const out = input.replace(/\.(png|jpe?g)$/i, '.webp')
  const before = fs.statSync(input).size

  await sharp(input)
    .rotate()
    .resize({ width: job.width, withoutEnlargement: true })
    .webp({ quality: job.quality, effort: 5 })
    .toFile(out)

  const after = fs.statSync(out).size
  saved += Math.max(0, before - after)
  console.log(
    `${job.file} → ${path.basename(out)}  ${(before / 1024).toFixed(0)}KB → ${(after / 1024).toFixed(0)}KB`,
  )
}

console.log(`approx bytes saved vs originals: ${(saved / 1024 / 1024).toFixed(2)} MB`)
