import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

/**
 * Whether the Supabase environment variables are present. When false, the site
 * gracefully falls back to the bundled static gallery data so it keeps working
 * before Supabase is configured.
 */
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

/**
 * Shared Supabase browser client. Only uses the public anon key, so it is safe
 * to ship to the client. All write access is gated by Row Level Security in the
 * database. Returns null when env vars are missing so callers can fall back.
 */
export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl as string, supabaseAnonKey as string)
  : null;

/** Storage bucket that holds uploaded gallery images and video files. */
export const GALLERY_BUCKET = 'gallery';
