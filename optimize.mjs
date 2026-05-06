import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const SRC = './source-images';
const OUT = './images';

// Map source hash to semantic name + role
const map = [
  // hero / foundation stud — golden hour, fence + palm
  { src: '335c2c6dbdbe4150a974a8a2c79d4ce5.jpg', name: 'hero-bear', widths: [1920, 1280, 800] },
  // smiling tongue-out tri at golden hour (also concrete pad shoot)
  { src: '9bcdd0e108ff47308942de0ba27dad15.jpg', name: 'mission-bear', widths: [1280, 800] },
  // lilac/champagne bully on grass with leash — Ace
  { src: '7a9d8e7bf41242c9808e6ddc6f8818ab.jpg', name: 'sire-ace', widths: [1280, 800, 480] },
  // tri sitting grass with gold-buckle leash — Zoey
  { src: '6f8e7145a35845a98a188215f9e96814.jpg', name: 'dam-zoey', widths: [1280, 800, 480] },
  // lilac smiling on grass — Luna
  { src: 'd056e6cf14f44743807d027c977a0ed6.jpg', name: 'dam-luna', widths: [1280, 800, 480] },
  // lilac tri puppy/young dog on concrete — Gwen
  { src: '455adb781dbb434d8efb19ee9b78c58c.jpg', name: 'dam-gwen', widths: [1280, 800, 480] },
  // small low-res tri thumb — Khaleesi (only output one size, it's tiny native)
  { src: 'cafd1e9c4cc24d52be740800472ed415.jpg', name: 'dam-khaleesi', widths: [480] },
  // BB monogram seal logo
  { src: '70d58baa4bf647a983287aa5911f4605.jpg', name: 'logo-bb', widths: [480, 240] },
];

if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });

const tasks = [];
for (const m of map) {
  for (const w of m.widths) {
    const suffix = m.widths.length > 1 ? `-${w}w` : '';
    const outBase = path.join(OUT, `${m.name}${suffix}`);
    tasks.push((async () => {
      const buf = fs.readFileSync(path.join(SRC, m.src));
      // WebP for photos (gives best size/quality ratio + universal support)
      await sharp(buf)
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: 82, effort: 5 })
        .toFile(outBase + '.webp');
      // Also write a JPG fallback for the largest size of each (just in case)
      if (w === Math.max(...m.widths) && !m.name.startsWith('logo')) {
        await sharp(buf)
          .resize({ width: w, withoutEnlargement: true })
          .jpeg({ quality: 82, mozjpeg: true })
          .toFile(outBase + '.jpg');
      }
    })());
  }
}

// Logo also needs PNG (preserves the gold ring transparency)
tasks.push((async () => {
  const buf = fs.readFileSync(path.join(SRC, '70d58baa4bf647a983287aa5911f4605.jpg'));
  await sharp(buf)
    .resize({ width: 240, withoutEnlargement: true })
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT, 'logo-bb.png'));
})());

await Promise.all(tasks);
console.log('Generated:');
fs.readdirSync(OUT).sort().forEach(f => {
  const sz = fs.statSync(path.join(OUT, f)).size;
  console.log(`  ${f.padEnd(34)} ${(sz/1024).toFixed(1)} KB`);
});
