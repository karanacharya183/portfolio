import { useCallback, useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { fetchGalleryItems } from '../services/galleryService';
import {
  galleryItems as staticGalleryItems,
  previewItems as staticPreviewItems,
  type GalleryItem,
} from '../data/galleryItems';

interface UseGalleryItemsResult {
  items: GalleryItem[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

/**
 * Loads gallery items at runtime from Supabase. When Supabase is not configured
 * (or a request fails) it gracefully falls back to the bundled static data so
 * the site always renders something. Subscribes to realtime changes so uploads
 * reflect without a page reload.
 */
export function useGalleryItems(featuredOnly = false): UseGalleryItemsResult {
  const fallback = featuredOnly ? staticPreviewItems : staticGalleryItems;

  const [items, setItems] = useState<GalleryItem[]>(
    isSupabaseConfigured ? [] : fallback,
  );
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setItems(fallback);
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      setError(null);
      const data = await fetchGalleryItems(featuredOnly);
      setItems(data.length > 0 ? data : fallback);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load gallery');
      setItems(fallback);
    } finally {
      setLoading(false);
    }
  }, [featuredOnly, fallback]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    const client = supabase;
    if (!client) return;
    const channel = client
      .channel(`gallery_items_${featuredOnly ? 'featured' : 'all'}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'gallery_items' },
        () => load(),
      )
      .subscribe();
    return () => {
      client.removeChannel(channel);
    };
  }, [featuredOnly, load]);

  return { items, loading, error, refetch: load };
}
