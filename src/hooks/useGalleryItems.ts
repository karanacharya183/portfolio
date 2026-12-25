
import { useCallback, useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import {
  fetchGalleryItems,
  fetchDeletedStaticItems,
} from '../services/galleryService';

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

export function useGalleryItems(
  featuredOnly = false,
): UseGalleryItemsResult {

  const fallback = featuredOnly
    ? staticPreviewItems
    : staticGalleryItems;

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

      // Fetch uploaded artworks and deleted static paths.
      const [uploadedItems, deletedPaths] = await Promise.all([
        fetchGalleryItems(featuredOnly),
        fetchDeletedStaticItems(),
      ]);

      const deletedSet = new Set(deletedPaths);

      // Keep static artworks that have not been deleted.
      const activeStaticItems = fallback.filter(
        (item) => !deletedSet.has(item.src),
      );

      // Avoid displaying duplicate image paths.
      const uploadedPaths = new Set(
        uploadedItems.map((item) => item.src),
      );

      const uniqueStaticItems = activeStaticItems.filter(
        (item) => !uploadedPaths.has(item.src),
      );

      // Combine static and uploaded artworks.
      setItems([
        ...uniqueStaticItems,
        ...uploadedItems,
      ]);

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to load gallery',
      );

      console.error('Gallery loading error:', err);

      // Keep the last successfully loaded items.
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
        {
          event: '*',
          schema: 'public',
          table: 'gallery_items',
        },
        () => load(),
      )
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'deleted_static_items',
        },
        () => load(),
      )
      .subscribe();

    return () => {
      client.removeChannel(channel);
    };
  }, [featuredOnly, load]);

  return { items, loading, error, refetch: load };
}
