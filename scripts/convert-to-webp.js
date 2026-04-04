/**
 * convert-to-webp.js
 * Converts all JPG/JPEG/PNG images in src/img and public/project to WebP.
 * Deletes originals after successful conversion.
 * Run with: node scripts/convert-to-webp.js
 */

const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const WEBP_QUALITY = 82; // Good balance: quality vs file size

// Directories to scan
const TARGET_DIRS = [
  path.join(ROOT, 'src', 'img'),
  path.join(ROOT, 'public', 'project'),
];

const EXTENSIONS = ['.jpg', '.jpeg', '.JPG', '.JPEG', '.png', '.PNG'];

// Gather all image files recursively
function getAllImages(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;

  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...getAllImages(fullPath));
    } else if (EXTENSIONS.includes(path.extname(entry.name))) {
      results.push(fullPath);
    }
  }
  return results;
}

async function convertAll() {
  const allImages = TARGET_DIRS.flatMap(getAllImages);

  if (allImages.length === 0) {
    console.log('No images found.');
    return;
  }

  console.log(`\nFound ${allImages.length} images to convert.\n`);

  let totalBefore = 0;
  let totalAfter = 0;
  let converted = 0;
  let skipped = 0;
  const errors = [];

  for (const imgPath of allImages) {
    const ext = path.extname(imgPath);
    const webpPath = imgPath.slice(0, -ext.length) + '.webp';

    // Skip if webp already exists
    if (fs.existsSync(webpPath)) {
      console.log(`  SKIP  ${path.relative(ROOT, imgPath)} (WebP already exists)`);
      skipped++;
      continue;
    }

    const sizeBefore = fs.statSync(imgPath).size;

    try {
      await sharp(imgPath)
        .webp({ quality: WEBP_QUALITY })
        .toFile(webpPath);

      const sizeAfter = fs.statSync(webpPath).size;
      const savedKB = ((sizeBefore - sizeAfter) / 1024).toFixed(0);
      const savedPct = (((sizeBefore - sizeAfter) / sizeBefore) * 100).toFixed(1);

      totalBefore += sizeBefore;
      totalAfter += sizeAfter;
      converted++;

      console.log(
        `  OK    ${path.relative(ROOT, imgPath).padEnd(60)} ` +
        `${(sizeBefore / 1024).toFixed(0).padStart(6)}KB → ` +
        `${(sizeAfter / 1024).toFixed(0).padStart(6)}KB  (-${savedPct}%)`
      );

      // Delete original after successful conversion
      fs.unlinkSync(imgPath);

    } catch (err) {
      errors.push({ file: imgPath, error: err.message });
      console.error(`  ERR   ${path.relative(ROOT, imgPath)}: ${err.message}`);
    }
  }

  // Summary
  const savedMB = ((totalBefore - totalAfter) / 1024 / 1024).toFixed(1);
  const savedPct = totalBefore > 0
    ? (((totalBefore - totalAfter) / totalBefore) * 100).toFixed(1)
    : 0;

  console.log('\n' + '─'.repeat(80));
  console.log(`  Converted : ${converted} files`);
  console.log(`  Skipped   : ${skipped} files (WebP already existed)`);
  console.log(`  Errors    : ${errors.length} files`);
  console.log(`  Before    : ${(totalBefore / 1024 / 1024).toFixed(1)} MB`);
  console.log(`  After     : ${(totalAfter / 1024 / 1024).toFixed(1)} MB`);
  console.log(`  Saved     : ${savedMB} MB  (-${savedPct}%)`);
  console.log('─'.repeat(80) + '\n');

  if (errors.length > 0) {
    console.log('Files with errors (originals kept):');
    errors.forEach(e => console.log(`  - ${e.file}: ${e.error}`));
  }
}

convertAll().catch(console.error);
