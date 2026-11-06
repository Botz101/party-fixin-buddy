import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import type { GalleryCategory } from './gallery-content';

export async function uploadGalleryPhoto(client: SupabaseClient<Database>, file: File, category: GalleryCategory, caption: string) {
  const extensions: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif' };
  const extension = extensions[file.type];
  if (!extension) throw new Error('Choose a JPG, PNG, WebP, or GIF photo.');
  const { data: { user }, error: userError } = await client.auth.getUser();
  if (userError || !user) throw new Error('Please sign in before uploading.');
  const { data: admin, error: roleError } = await client.rpc('has_role', { _user_id: user.id, _role: 'admin' });
  if (roleError || !admin) throw new Error('Only administrators can upload gallery photos.');
  const path = `${user.id}/${crypto.randomUUID()}.${extension}`;
  const bucket = client.storage.from('gallery-images');
  const { error: uploadError } = await bucket.upload(path, file, { contentType: file.type, upsert: false });
  if (uploadError) throw new Error('The photo could not be uploaded. Please try again.');
  const { data: { publicUrl } } = bucket.getPublicUrl(path);
  const { error: saveError } = await client.from('gallery').insert({ image_url: publicUrl, storage_path: path, category, caption: caption.trim() });
  if (saveError) {
    const { error: cleanupError } = await bucket.remove([path]);
    throw new Error(cleanupError ? 'The photo uploaded but could not be saved to the gallery. Please contact the administrator before retrying.' : 'The photo could not be saved to the gallery. Please try again.');
  }
  return publicUrl;
}