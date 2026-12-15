// Crops the two photos out of each old-website composite image
// (two photos side by side on top, caption boxes underneath).
// Usage: node scripts/crop-old-photos.mjs "<old images dir>" <out dir>
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const [srcDir, outDir] = process.argv.slice(2);
if (!srcDir || !outDir) {
  console.error("Usage: node scripts/crop-old-photos.mjs <srcDir> <outDir>");
  process.exit(1);
}
fs.mkdirSync(outDir, { recursive: true });

const isInk = (r, g, b) => r < 235 || g < 235 || b < 235;

function longestRun(flags, minLen) {
  let best = null;
  let start = -1;
  for (let i = 0; i <= flags.length; i++) {
    if (i < flags.length && flags[i]) {
      if (start < 0) start = i;
    } else if (start >= 0) {
      const len = i - start;
      if (len >= minLen && (!best || len > best[1] - best[0])) best = [start, i];
      start = -1;
    }
  }
  return best;
}

async function cropHalf(file, half) {
  const img = sharp(file);
  const { width, height } = await img.metadata();
  const left = half === "A" ? 0 : Math.floor(width / 2);
  const w = Math.floor(width / 2);
  const { data, info } = await sharp(file)
    .extract({ left, top: 0, width: w, height })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const ch = info.channels;
  const px = (x, y) => {
    const i = (y * info.width + x) * ch;
    return isInk(data[i], data[i + 1], data[i + 2]);
  };
  const rowFlags = [];
  for (let y = 0; y < info.height; y++) {
    let n = 0;
    for (let x = 0; x < info.width; x++) if (px(x, y)) n++;
    rowFlags.push(n / info.width > 0.55);
  }
  const rows = longestRun(rowFlags, 120);
  if (!rows) return null;
  const colFlags = [];
  for (let x = 0; x < info.width; x++) {
    let n = 0;
    for (let y = rows[0]; y < rows[1]; y++) if (px(x, y)) n++;
    colFlags.push(n / (rows[1] - rows[0]) > 0.6);
  }
  const cols = longestRun(colFlags, 120);
  if (!cols) return null;
  const inset = 6;
  return {
    left: left + cols[0] + inset,
    top: rows[0] + inset,
    width: cols[1] - cols[0] - inset * 2,
    height: rows[1] - rows[0] - inset * 2,
  };
}

const files = fs
  .readdirSync(srcDir)
  .filter((f) => /^project-\d+\.jpg$/.test(f))
  .sort();

for (const f of files) {
  const num = f.match(/\d+/)[0];
  for (const half of ["A", "B"]) {
    const box = await cropHalf(path.join(srcDir, f), half);
    if (!box) {
      console.log(`${f} ${half}: no photo found`);
      continue;
    }
    const out = path.join(outDir, `p${num}${half.toLowerCase()}.jpg`);
    await sharp(path.join(srcDir, f)).extract(box).jpeg({ quality: 90 }).toFile(out);
    console.log(`${path.basename(out)} ${box.width}x${box.height}`);
  }
}
