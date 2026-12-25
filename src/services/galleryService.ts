import { supabase, GALLERY_BUCKET, isSupabaseConfigured } from '../lib/supabase';
import type { GalleryItem } from '../data/galleryItems';

const TABLE = 'gallery_items';

/** Shape of a row as stored in the `gallery_items` table. */
interface GalleryRow {
  id: string;
  type: 'image' | 'video';
  src: string;
  poster: string | null;
  collection: string;
  title: string;
  featured: boolean;
  sort_order: number;
}

function rowToItem(row: GalleryRow): GalleryItem {
  return {
    id: row.id,
    type: row.type,
    src: row.src,
    poster: row.poster ?? undefined,
    collection: row.collection,
    title: row.title,
    featured: row.featured,
  };
}

/**
 * Fetch gallery items ordered by sort order (then newest first). Pass
 * `featuredOnly` to return only the items flagged for the home screen.
 */
export async function fetchGalleryItems(
  featuredOnly = false,
): Promise<GalleryItem[]> {
  if (!supabase) throw new Error('Supabase is not configured');

  let query = supabase
    .from(TABLE)
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });

  if (featuredOnly) query = query.eq('featured', true);

  const { data, error } = await query;
  if (error) throw error;
  return (data as GalleryRow[]).map(rowToItem);
}

/** A safe, storage-friendly file name with a timestamp to avoid collisions. */
function buildStoragePath(collection: string, file: File): string {
  const safeCollection = collection
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'uploads';
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-');
  return `${safeCollection}/${Date.now()}-${safeName}`;
}

/**
 * Upload a single file to the gallery storage bucket and return its public URL.
 */
export async function uploadMedia(
  file: File,
  collection: string,
): Promise<string> {
  if (!supabase) throw new Error('Supabase is not configured');

  const path = buildStoragePath(collection, file);
  const { error } = await supabase.storage
    .from(GALLERY_BUCKET)
    .upload(path, file, { cacheControl: '3600', upsert: false });
  if (error) throw error;

  const { data } = supabase.storage.from(GALLERY_BUCKET).getPublicUrl(path);
  return data.publicUrl;
}

export interface NewGalleryItem {
  type: 'image' | 'video';
  src: string;
  poster?: string;
  collection: string;
  title: string;
  featured?: boolean;
  sortOrder?: number;
}

/** Insert a new gallery item row. */
export async function createGalleryItem(
  item: NewGalleryItem,
): Promise<GalleryItem> {
  if (!supabase) throw new Error('Supabase is not configured');

  const { data, error } = await supabase
    .from(TABLE)
    .insert({
      type: item.type,
      src: item.src,
      poster: item.poster ?? null,
      collection: item.collection,
      title: item.title,
      featured: item.featured ?? false,
      sort_order: item.sortOrder ?? 0,
    })
    .select()
    .single();
  if (error) throw error;
  return rowToItem(data as GalleryRow);
}

/** Delete a gallery item row by id. */
export async function deleteGalleryItem(id: string): Promise<void> {
  if (!supabase) throw new Error('Supabase is not configured');
  const { error } = await supabase.from(TABLE).delete().eq('id', id);
  if (error) throw error;
}

export { isSupabaseConfigured };
