import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Upload, Trash2, LogOut, Loader2 } from 'lucide-react';
import { isSupabaseConfigured } from '../lib/supabase';
import { useAuth } from '../hooks/useAuth';
import { useGalleryItems } from '../hooks/useGalleryItems';
import {
  uploadMedia,
  createGalleryItem,
  deleteGalleryItem,
  deleteStaticGalleryItem,
} from '../services/galleryService';

const MAX_IMAGE_MB = 10;
const MAX_VIDEO_MB = 100;
const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const VIDEO_TYPES = ['video/mp4', 'video/webm', 'video/quicktime'];

const inputClass =
  'w-full bg-[#0f0b06] border border-[#c47f18]/25 text-[#f5ead8] px-3 py-2 font-raleway text-sm focus:outline-none focus:border-[#c47f18]';
const labelClass =
  'block font-raleway text-[11px] tracking-widest uppercase text-[#c47f18] mb-1';

function validateFile(file: File): string | null {
  const isImage = IMAGE_TYPES.includes(file.type);
  const isVideo = VIDEO_TYPES.includes(file.type);
  if (!isImage && !isVideo) return 'Unsupported file type.';
  const maxMb = isVideo ? MAX_VIDEO_MB : MAX_IMAGE_MB;
  if (file.size > maxMb * 1024 * 1024) {
    return `File too large. Max ${maxMb}MB for ${isVideo ? 'videos' : 'images'}.`;
  }
  return null;
}

function LoginForm({
  onSubmit,
}: {
  onSubmit: (email: string, password: string) => Promise<void>;
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await onSubmit(email.trim(), password);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign in failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-sm mx-auto space-y-4">
      <div>
        <label className={labelClass} htmlFor="admin-email">
          Email
        </label>
        <input
          id="admin-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputClass}
          autoComplete="email"
        />
      </div>
      <div>
        <label className={labelClass} htmlFor="admin-password">
          Password
        </label>
        <input
          id="admin-password"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={inputClass}
          autoComplete="current-password"
        />
      </div>
      {error && <p className="font-raleway text-sm text-red-400">{error}</p>}
      <button
        type="submit"
        disabled={busy}
        className="w-full py-3 font-raleway text-xs tracking-[0.2em] uppercase text-[#080604] disabled:opacity-60"
        style={{ background: 'linear-gradient(135deg, #e09c28, #c47f18)' }}
      >
        {busy ? 'Signing in…' : 'Sign In'}
      </button>
    </form>
  );
}

function UploadForm({ onUploaded }: { onUploaded: () => void }) {
  const [file, setFile] = useState<File | null>(null);
  const [posterFile, setPosterFile] = useState<File | null>(null);
  const [collection, setCollection] = useState('');
  const [title, setTitle] = useState('');
  const [featured, setFeatured] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const isVideo = file ? VIDEO_TYPES.includes(file.type) : false;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!file) {
      setError('Please choose a file to upload.');
      return;
    }
    const fileError = validateFile(file);
    if (fileError) {
      setError(fileError);
      return;
    }
    if (posterFile) {
      const posterError = validateFile(posterFile);
      if (posterError) {
        setError(`Poster: ${posterError}`);
        return;
      }
    }

    setBusy(true);
    try {
      const src = await uploadMedia(file, collection || 'uploads');
      let poster: string | undefined;
      if (isVideo && posterFile) {
        poster = await uploadMedia(posterFile, collection || 'uploads');
      }
      await createGalleryItem({
        type: isVideo ? 'video' : 'image',
        src,
        poster,
        collection: collection.trim(),
        title: title.trim(),
        featured,
      });
      setSuccess('Uploaded successfully.');
      setFile(null);
      setPosterFile(null);
      setTitle('');
      setFeatured(false);
      onUploaded();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 border border-[#c47f18]/20 p-5 bg-[#0c0906]"
    >
      <h2 className="font-cinzel text-lg text-[#f5ead8]">Upload new artwork</h2>
      <div>
        <label className={labelClass} htmlFor="admin-file">
          Image or Video file
        </label>
        <input
          id="admin-file"
          type="file"
          accept={[...IMAGE_TYPES, ...VIDEO_TYPES].join(',')}
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          className={inputClass}
        />
      </div>

      {isVideo && (
        <div>
          <label className={labelClass} htmlFor="admin-poster">
            Poster image (optional, recommended for videos)
          </label>
          <input
            id="admin-poster"
            type="file"
            accept={IMAGE_TYPES.join(',')}
            onChange={(e) => setPosterFile(e.target.files?.[0] ?? null)}
            className={inputClass}
          />
        </div>
      )}

      <div>
        <label className={labelClass} htmlFor="admin-collection">
          Collection
        </label>
        <input
          id="admin-collection"
          type="text"
          required
          value={collection}
          onChange={(e) => setCollection(e.target.value)}
          className={inputClass}
          placeholder="e.g. Sri Ram Sabha"
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="admin-title">
          Title
        </label>
        <input
          id="admin-title"
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={inputClass}
          placeholder="e.g. Sri Ram Sabha"
        />
      </div>

      <label className="flex items-center gap-2 font-raleway text-sm text-[#f5ead8]">
        <input
          type="checkbox"
          checked={featured}
          onChange={(e) => setFeatured(e.target.checked)}
          className="accent-[#c47f18]"
        />
        Show on home screen (featured)
      </label>

      {error && <p className="font-raleway text-sm text-red-400">{error}</p>}
      {success && <p className="font-raleway text-sm text-green-400">{success}</p>}

      <button
        type="submit"
        disabled={busy}
        className="inline-flex items-center gap-2 px-6 py-3 font-raleway text-xs tracking-[0.2em] uppercase text-[#080604] disabled:opacity-60"
        style={{ background: 'linear-gradient(135deg, #e09c28, #c47f18)' }}
      >
        {busy ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
        {busy ? 'Uploading…' : 'Upload'}
      </button>
    </form>
  );
}

export default function AdminPage() {
  const { session, loading: authLoading, signIn, signOut } = useAuth();
  const { items, refetch } = useGalleryItems();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleDelete = async (item: {
    id?: string;
    src: string;
  }) => {
    if (deletingId !== null) return;
  
    if (!window.confirm(
      'Delete this artwork from the gallery?'
    )) return;
  
    setDeletingId(item.id ?? item.src);
  
    try {
      if (item.id) {
        // Delete Supabase artwork.
        await deleteGalleryItem(item.id);
      } else {
        // Hide static artwork.
        await deleteStaticGalleryItem(item.src);
      }
  
      refetch();
    } catch (err) {
      window.alert(
        err instanceof Error ? err.message : 'Delete failed'
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <main className="min-h-screen pt-20 sm:pt-24 pb-16" style={{ background: '#0a0806' }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-raleway text-xs tracking-widest uppercase text-[#c47f18] hover:text-[#e09c28]"
          >
            <ArrowLeft size={14} />
            Back to Home
          </Link>
          {session && (
            <button
              onClick={signOut}
              className="inline-flex items-center gap-2 font-raleway text-xs tracking-widest uppercase text-[#8b7050] hover:text-[#c47f18]"
            >
              <LogOut size={14} />
              Sign Out
            </button>
          )}
        </div>

        <h1 className="font-cinzel text-3xl text-[#f5ead8] mb-8 text-center">
          Gallery Admin
        </h1>

        {!isSupabaseConfigured ? (
          <p className="font-raleway text-sm text-[#8b7050] text-center max-w-lg mx-auto">
            Supabase is not configured. Add <code>VITE_SUPABASE_URL</code> and{' '}
            <code>VITE_SUPABASE_ANON_KEY</code> to your <code>.env</code> file, then
            restart the dev server.
          </p>
        ) : authLoading ? (
          <p className="font-raleway text-sm text-[#8b7050] text-center">Loading…</p>
        ) : !session ? (
          <LoginForm onSubmit={signIn} />
        ) : (
          <div className="space-y-10">
            <UploadForm onUploaded={refetch} />

            <div>
              <h2 className="font-cinzel text-lg text-[#f5ead8] mb-4">
                Existing items ({items.length})
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {items.map((item) => (
                  <div
                    key={item.id ?? item.src}
                    className="relative group border border-[#c47f18]/15"
                  >
                    <div className="aspect-square overflow-hidden bg-[#0f0b06]">
                      <img
                        src={item.type === 'image' ? item.src : item.poster ?? item.src}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-2">
                      <p className="font-raleway text-[10px] text-[#c47f18] uppercase tracking-wider truncate">
                        {item.collection}
                      </p>
                      <p className="font-cinzel text-xs text-[#f5ead8] truncate">
                        {item.title}
                      </p>
                      <p className="font-raleway text-[10px] text-[#8b7050] uppercase">
                        {item.type}
                        {item.featured ? ' · featured' : ''}
                      </p>
                    </div>
                    {isSupabaseConfigured && (
                      <button
                        onClick={() => handleDelete(item)}
                        disabled={deletingId === item.id}
                        className="absolute top-1 right-1 p-1.5 bg-[#080604]/80 text-red-400 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500/20 disabled:opacity-60"
                        aria-label="Delete item"
                      >
                        {deletingId === item.id ? (
                          <Loader2 size={14} className="animate-spin" />
                        ) : (
                          <Trash2 size={14} />
                        )}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
