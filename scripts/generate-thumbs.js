/**
 * Generates 400px and 800px wide thumbnails into public/thumbs, plus 1600px ones
 * for wide project photos (for all photos if a project has no wide one), and
 * writes the photo proportions to src/data/imageSizes.json.
 * Originals are never modified. Run after adding images: npm run thumbs
 */
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'public', 'thumbs');
const WIDTHS = [400, 800]; // keep in sync with src/utils/thumbs.js
const LARGE = 1600;
const NOT_COVERS = ['bg.webp', 'hero-img.webp', 'logo.webp'];

const webpIn = (dir) => fs.readdirSync(dir).filter((f) => f.endsWith('.webp'));

async function main() {
  const covers = path.join(ROOT, 'src', 'img');
  const projects = path.join(ROOT, 'public', 'project');

  const jobs = webpIn(covers)
    .filter((f) => !NOT_COVERS.includes(f))
    .map((f) => ({ src: path.join(covers, f), dest: path.join(OUT, 'covers', f), widths: WIDTHS }));

  const sizes = {};
  for (const slug of fs.readdirSync(projects)) {
    const photos = [];
    for (const f of webpIn(path.join(projects, slug))) {
      const src = path.join(projects, slug, f);
      const { width, height } = await sharp(src).metadata();
      photos.push({ f, src, ratio: Number((width / height).toFixed(4)) });
    }
    const noWide = photos.every(({ ratio }) => ratio <= 1);
    for (const { f, src, ratio } of photos) {
      const large = noWide || ratio > 1;
      sizes[`/project/${slug}/${f}`] = large ? { ratio, large } : { ratio };
      jobs.push({ src, dest: path.join(OUT, 'project', slug, f), widths: large ? [...WIDTHS, LARGE] : WIDTHS });
    }
  }
  fs.writeFileSync(path.join(ROOT, 'src', 'data', 'imageSizes.json'), `${JSON.stringify(sizes, null, 2)}\n`);

  for (const { src, dest, widths } of jobs) {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    await Promise.all(widths.map((width) => sharp(src)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(dest.replace(/\.webp$/, `-${width}.webp`))));
  }
  console.log(`Generated thumbnails for ${jobs.length} images.`);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
