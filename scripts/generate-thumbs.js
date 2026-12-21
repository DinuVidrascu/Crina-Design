/**
 * Generates 400px and 800px wide thumbnails into public/thumbs.
 * Originals are never modified. Run after adding images: npm run thumbs
 */
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'public', 'thumbs');
const WIDTHS = [400, 800]; // keep in sync with src/utils/thumbs.js
const NOT_COVERS = ['bg.webp', 'hero-img.webp', 'logo.webp'];

const webpIn = (dir) => fs.readdirSync(dir).filter((f) => f.endsWith('.webp'));

async function main() {
  const covers = path.join(ROOT, 'src', 'img');
  const projects = path.join(ROOT, 'public', 'project');

  const jobs = webpIn(covers)
    .filter((f) => !NOT_COVERS.includes(f))
    .map((f) => [path.join(covers, f), path.join(OUT, 'covers', f)]);
  for (const slug of fs.readdirSync(projects)) {
    for (const f of webpIn(path.join(projects, slug))) {
      jobs.push([path.join(projects, slug, f), path.join(OUT, 'project', slug, f)]);
    }
  }

  for (const [src, dest] of jobs) {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    for (const width of WIDTHS) {
      await sharp(src)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 78 })
        .toFile(dest.replace(/\.webp$/, `-${width}.webp`));
    }
  }
  console.log(`Generated thumbnails for ${jobs.length} images.`);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
