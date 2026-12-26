// Converts every .png / .jpg / .jpeg inside src/assets into a smaller .webp next to it.
// Usage: npm run images   (then import the .webp file in your data files)
import { readdir, stat } from 'node:fs/promises'
import { join, extname } from 'node:path'
import sharp from 'sharp'

const ROOT = 'src/assets'
const MAX_WIDTH = 1600

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) {
      await walk(path)
      continue
    }
    if (!['.png', '.jpg', '.jpeg'].includes(extname(path).toLowerCase())) continue

    const out = path.replace(/\.(png|jpe?g)$/i, '.webp')
    const outStat = await stat(out).catch(() => null)
    if (outStat && outStat.mtimeMs >= (await stat(path)).mtimeMs) continue

    const info = await sharp(path)
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(out)
    const before = (await stat(path)).size
    console.log(
      `${path} -> ${out}  (${Math.round(before / 1024)} KB -> ${Math.round(info.size / 1024)} KB)`,
    )
  }
}

await walk(ROOT)
