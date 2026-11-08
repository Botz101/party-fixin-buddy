import { useState, type FormEvent } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Upload, LogOut, LoaderCircle } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { lovable } from '@/integrations/lovable';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { galleryCategories, type GalleryCategory } from '@/lib/gallery-content';
import { uploadGalleryPhoto } from '@/lib/gallery-upload';
import '@lovable.dev/cloud-auth-js/styles.css';

export function GalleryUpload() {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [category, setCategory] = useState<GalleryCategory>('Tents');
  const [caption, setCaption] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const { data: account, isLoading } = useQuery({
    queryKey: ['gallery-account'],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return null;
      const { data: admin } = await supabase.rpc('has_role', { _user_id: user.id, _role: 'admin' });
      return { user, admin: admin === true };
    },
    retry: false,
  });

  async function signIn(provider: 'google' | 'lovable') {
    setError('');
    setBusy(true);
    try {
      const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: `${window.location.origin}/gallery?admin=1` });
      if (result.error) throw result.error;
      if (!result.redirected) await queryClient.invalidateQueries({ queryKey: ['gallery-account'] });
    } catch { setError('Sign-in did not finish. Please try again.'); }
    finally { setBusy(false); }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!file || busy) return;
    const form = event.currentTarget;
    setBusy(true); setError(''); setMessage('');
    try {
      await uploadGalleryPhoto(supabase, file, category, caption);
      await queryClient.invalidateQueries({ queryKey: ['uploaded-gallery'] });
      form.reset(); setFile(null); setCaption('');
      setMessage('Photo added to the gallery.');
    } catch (error) { setError(error instanceof Error ? error.message : 'Upload failed. Please try again.'); }
    finally { setBusy(false); }
  }

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    setOpen(false);
  }

  return (
    <section className="mt-8 border-b border-border pb-6">
      <div className="flex justify-center gap-3">
        <Button variant="outline" disabled={isLoading} onClick={() => { setOpen(!open); setError(''); }}>
          <Upload />{account?.admin ? 'Add Photo' : account ? 'Account' : 'Admin Sign In'}
        </Button>
        {account && <Button variant="ghost" onClick={signOut}><LogOut />Sign Out</Button>}
      </div>
      {open && <div className="mx-auto mt-6 max-w-lg">
        {!account ? <div className="flex flex-col items-center gap-3">
          <Button variant="outline" disabled={busy} onClick={() => signIn('google')}>Sign in with Google</Button>
          <Button className="lovable-auth-button" disabled={busy} onClick={() => signIn('lovable')}>Sign in with Lovable</Button>
        </div> : !account.admin ? <p className="text-center text-muted-foreground">This account does not have gallery administrator access.</p> :
        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-2"><Label htmlFor="gallery-photo">Photo</Label><Input id="gallery-photo" type="file" accept="image/jpeg,image/png,image/webp,image/gif" required disabled={busy} onChange={event => { setFile(event.target.files?.[0] ?? null); setMessage(''); }} /></div>
          <div className="space-y-2"><Label htmlFor="gallery-category">Category</Label><select id="gallery-category" value={category} disabled={busy} onChange={event => { const value = galleryCategories.find(cat => cat === event.target.value); if (value) setCategory(value); }} className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm">{galleryCategories.map(cat => <option key={cat}>{cat}</option>)}</select></div>
          <div className="space-y-2"><Label htmlFor="gallery-caption">Caption</Label><Input id="gallery-caption" value={caption} disabled={busy} onChange={event => setCaption(event.target.value)} /></div>
          <Button type="submit" disabled={busy || !file}>{busy ? <LoaderCircle className="animate-spin" /> : <Upload />}{busy ? 'Uploading…' : 'Upload Photo'}</Button>
        </form>}
        {error && <p role="alert" className="mt-4 text-sm text-destructive">{error}</p>}
        {message && <p role="status" className="mt-4 text-sm text-primary">{message}</p>}
      </div>}
    </section>
  );
}