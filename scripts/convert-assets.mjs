import { readdir, readFile, mkdir, writeFile, access, stat } from 'node:fs/promises';
import { join, parse, resolve, dirname, extname } from 'node:path';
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

const IMAGE_EXTS = new Set(['.heic', '.jpg', '.jpeg', '.png', '.webp', '.tiff', '.avif']);
const VIDEO_EXTS = new Set(['.mov', '.mp4', '.avi', '.mkv', '.webm']);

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

async function dirExists(p) {
  try {
    const s = await stat(p);
    return s.isDirectory();
  } catch {
    return false;
  }
}

async function convertImage(inputPath, outputPath) {
  if (await exists(outputPath)) {
    console.log(`  SKIP (exists) ${outputPath}`);
    return;
  }
  const ext = extname(inputPath).toLowerCase();
  console.log(`  ${ext.slice(1).toUpperCase()} -> WebP: ${inputPath}`);
  const buf = await readFile(inputPath);

  // Try sharp directly first (handles JPG, PNG, WebP, TIFF, AVIF, some HEIC)
  try {
    await sharp(buf)
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(outputPath);
    return;
  } catch {
    // Fall back to heic-convert for true HEIC files
  }

  if (ext === '.heic') {
    const jpegBuf = await heicConvert({ buffer: buf, format: 'JPEG', quality: 0.92 });
    await sharp(Buffer.from(jpegBuf))
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(outputPath);
  } else {
    throw new Error(`Cannot convert ${inputPath} — unsupported format`);
  }
}

async function convertVideo(inputPath, outputMp4, posterPath) {
  if (await exists(outputMp4)) {
    console.log(`  SKIP video (exists) ${outputMp4}`);
  } else {
    console.log(`  Video -> MP4: ${inputPath}`);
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

async function collectMediaFiles(dirPath) {
  const entries = await readdir(dirPath, { withFileTypes: true });
  const mediaFiles = [];

  for (const entry of entries) {
    const fullPath = join(dirPath, entry.name);
    if (entry.isDirectory()) {
      const nested = await collectMediaFiles(fullPath);
      mediaFiles.push(...nested);
    } else {
      const ext = extname(entry.name).toLowerCase();
      if (IMAGE_EXTS.has(ext) || VIDEO_EXTS.has(ext)) {
        mediaFiles.push(fullPath);
      }
    }
  }

  return mediaFiles;
}

function deriveCollectionName(filePath) {
  const rel = filePath.replace(ASSETS_DIR, '').replace(/^[\\/]/, '');
  const parts = rel.split(/[\\/]/);
  // Walk the path segments and pick the best human-readable folder name:
  // skip the filename (last segment), prefer innermost folder that isn't just a wrapper
  for (let i = parts.length - 2; i >= 0; i--) {
    const name = parts[i];
    // Skip Google Drive zip wrapper names (contain timestamps like -20260709T...)
    if (!/-\d{8}T\d{6}Z/.test(name)) {
      return name;
    }
  }
  // Fallback to the top-level folder
  return parts[0];
}

async function processSourceAssets(items) {
  if (!(await dirExists(ASSETS_DIR))) {
    console.log(`\nNo src/assets directory found — skipping source conversion.`);
    return;
  }

  const topEntries = await readdir(ASSETS_DIR, { withFileTypes: true });
  if (topEntries.length === 0) {
    console.log(`\nsrc/assets is empty — skipping source conversion.`);
    return;
  }

  // Recursively find all media files under src/assets
  const allFiles = await collectMediaFiles(ASSETS_DIR);
  if (allFiles.length === 0) {
    console.log(`\nNo media files found in src/assets — skipping source conversion.`);
    return;
  }

  console.log(`\nFound ${allFiles.length} media files in src/assets`);

  // Group files by collection
  const collections = new Map();
  for (const filePath of allFiles) {
    const collectionRaw = deriveCollectionName(filePath);
    if (!collections.has(collectionRaw)) collections.set(collectionRaw, []);
    collections.get(collectionRaw).push(filePath);
  }

  for (const [collectionRaw, files] of collections) {
    const slug = slugify(collectionRaw);
    const collectionLabel = titleFromSlug(slug);
    const outFolder = join(OUT_DIR, slug);
    await mkdir(outFolder, { recursive: true });

    console.log(`\nProcessing: ${collectionRaw} -> ${slug} (${files.length} files)`);

    files.sort();

    for (const inputPath of files) {
      const { name, ext } = parse(inputPath);
      const safeName = slugify(name);
      const extLower = ext.toLowerCase();

      if (IMAGE_EXTS.has(extLower)) {
        const webpName = `${safeName}.webp`;
        const outputPath = join(outFolder, webpName);
        await convertImage(inputPath, outputPath);
        items.push({
          type: 'image',
          src: `/gallery/${slug}/${webpName}`,
          collection: collectionLabel,
          title: collectionLabel,
        });
      } else if (VIDEO_EXTS.has(extLower)) {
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
          title: collectionLabel,
        });
      }
    }
  }
}

async function scanExistingGallery(items) {
  if (!(await dirExists(OUT_DIR))) {
    console.log(`\nNo public/gallery directory found.`);
    return;
  }

  const knownSrcs = new Set(items.map((i) => i.src));
  const subDirs = await readdir(OUT_DIR, { withFileTypes: true });

  for (const dir of subDirs) {
    if (!dir.isDirectory()) continue;

    const slug = dir.name;
    const collectionLabel = titleFromSlug(slug);
    const folderPath = join(OUT_DIR, slug);
    const files = (await readdir(folderPath)).sort();

    let added = 0;
    for (const file of files) {
      const ext = extname(file).toLowerCase();
      const srcPath = `/gallery/${slug}/${file}`;

      if (knownSrcs.has(srcPath)) continue;

      // Skip poster images (they belong to a video, not standalone)
      if (file.endsWith('-poster.webp')) continue;

      if (ext === '.webp' || ext === '.jpg' || ext === '.jpeg' || ext === '.png') {
        items.push({
          type: 'image',
          src: srcPath,
          collection: collectionLabel,
          title: collectionLabel,
        });
        knownSrcs.add(srcPath);
        added++;
      } else if (ext === '.mp4' || ext === '.webm') {
        const baseName = parse(file).name;
        const posterFile = `${baseName}-poster.webp`;
        const posterExists = files.includes(posterFile);
        items.push({
          type: 'video',
          src: srcPath,
          poster: posterExists ? `/gallery/${slug}/${posterFile}` : undefined,
          collection: collectionLabel,
          title: collectionLabel,
        });
        knownSrcs.add(srcPath);
        added++;
      }
    }

    if (added > 0) {
      console.log(`  Scanned existing: ${slug} — found ${added} items`);
    }
  }
}

async function main() {
  const items = [];

  // Phase 1: Convert any new source assets from src/assets/
  await processSourceAssets(items);

  // Phase 2: Scan public/gallery/ for already-converted files not yet in the manifest
  await scanExistingGallery(items);

  if (items.length === 0) {
    console.log('\nNo gallery items found. Add source files to src/assets/ or converted files to public/gallery/.');
    console.log('Supported image formats: HEIC, JPG, JPEG, PNG, WebP, TIFF, AVIF');
    console.log('Supported video formats: MOV, MP4, AVI, MKV, WebM');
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
