import { readdir, readFile, mkdir, writeFile, access } from 'node:fs/promises';
import { join, parse, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import heicConvert from 'heic-convert';
import sharp from 'sharp';
import ffmpegPath from 'ffmpeg-static';

const execFileAsync = promisify(execFile);

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const ASSETS_DIR = join(ROOT, 'src', 'assets');
const OUT_DIR = join(ROOT, 'public', 'gallery');
const MANIFEST_PATH = join(ROOT, 'src', 'data', 'galleryItems.ts');

const COLLECTION_LABELS = {
  'guruvayurappan-oil-painting': 'Guruvayurappan',
  'sri-ram-sabha': 'Sri Ram Sabha',
};

function slugify(str) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function titleFromSlug(slug) {
  return slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

async function convertHeic(inputPath, outputPath) {
  if (await exists(outputPath)) {
    console.log(`  SKIP (exists) ${outputPath}`);
    return;
  }
  console.log(`  HEIC -> WebP: ${inputPath}`);
  const buf = await readFile(inputPath);

  // Some .HEIC files are actually JPEG/PNG inside — try sharp directly first
  try {
    await sharp(buf)
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(outputPath);
    return;
  } catch {
    // Not a format sharp can decode natively; fall back to heic-convert
  }

  const jpegBuf = await heicConvert({ buffer: buf, format: 'JPEG', quality: 0.92 });
  await sharp(Buffer.from(jpegBuf))
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(outputPath);
}

async function convertVideo(inputPath, outputMp4, posterPath) {
  if (await exists(outputMp4)) {
    console.log(`  SKIP video (exists) ${outputMp4}`);
  } else {
    console.log(`  MOV -> MP4: ${inputPath}`);
    await execFileAsync(ffmpegPath, [
      '-y', '-i', inputPath,
      '-vf', 'scale=-2:1080',
      '-c:v', 'libx264', '-crf', '24', '-preset', 'medium',
      '-c:a', 'aac', '-b:a', '128k',
      '-movflags', '+faststart',
      outputMp4,
    ], { timeout: 600_000 });
  }

  if (await exists(posterPath)) {
    console.log(`  SKIP poster (exists) ${posterPath}`);
  } else {
    console.log(`  Extracting poster: ${posterPath}`);
    await execFileAsync(ffmpegPath, [
      '-y', '-i', inputPath,
      '-frames:v', '1',
      '-vf', 'scale=-2:1080',
      posterPath,
    ], { timeout: 60_000 });
  }
}

async function main() {
  const items = [];
  const subDirs = await readdir(ASSETS_DIR, { withFileTypes: true });

  for (const dir of subDirs) {
    if (!dir.isDirectory()) continue;

    const slug = slugify(dir.name);
    const collectionLabel = COLLECTION_LABELS[slug] || titleFromSlug(slug);
    const folderPath = join(ASSETS_DIR, dir.name);
    const outFolder = join(OUT_DIR, slug);
    await mkdir(outFolder, { recursive: true });

    console.log(`\nProcessing: ${dir.name} -> ${slug}`);

    const files = (await readdir(folderPath)).sort();

    for (const file of files) {
      const { name, ext } = parse(file);
      const safeName = slugify(name);
      const inputPath = join(folderPath, file);

      if (ext.toLowerCase() === '.heic') {
        const webpName = `${safeName}.webp`;
        const outputPath = join(outFolder, webpName);
        await convertHeic(inputPath, outputPath);
        items.push({
          type: 'image',
          src: `/gallery/${slug}/${webpName}`,
          collection: collectionLabel,
          title: `${collectionLabel} — ${titleFromSlug(safeName)}`,
        });
      } else if (ext.toLowerCase() === '.mov') {
        const mp4Name = `${safeName}.mp4`;
        const posterName = `${safeName}-poster.webp`;
        const outputMp4 = join(outFolder, mp4Name);
        const posterPath = join(outFolder, posterName);
        await convertVideo(inputPath, outputMp4, posterPath);
        items.push({
          type: 'video',
          src: `/gallery/${slug}/${mp4Name}`,
          poster: `/gallery/${slug}/${posterName}`,
          collection: collectionLabel,
          title: `${collectionLabel} — ${titleFromSlug(safeName)}`,
        });
      }
    }
  }

  // Emit TypeScript manifest
  await mkdir(dirname(MANIFEST_PATH), { recursive: true });

  const ts = `export interface GalleryItem {
  type: 'image' | 'video';
  src: string;
  poster?: string;
  collection: string;
  title: string;
}

export const galleryItems: GalleryItem[] = ${JSON.stringify(items, null, 2)};
`;

  await writeFile(MANIFEST_PATH, ts, 'utf-8');
  console.log(`\nManifest written: ${MANIFEST_PATH}`);
  console.log(`Total items: ${items.length} (${items.filter((i) => i.type === 'image').length} images, ${items.filter((i) => i.type === 'video').length} videos)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
