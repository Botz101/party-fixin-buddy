/// <reference types="bun" />
import { describe, expect, test } from 'bun:test';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import { uploadGalleryPhoto } from './gallery-upload';

function fixture(admin = true, failInsert = false) {
  const state = { bucket: '', uploaded: '', removed: [] as string[], row: null as Record<string, unknown> | null };
  const publicUrl = 'https://photos.example/storage/v1/object/public/gallery-images/photo.jpg';
  const client = {
    auth: { getUser: async () => ({ data: { user: { id: 'admin-user' } }, error: null }) },
    rpc: async () => ({ data: admin, error: null }),
    storage: { from: (name: string) => {
      state.bucket = name;
      return {
        upload: async (path: string) => { state.uploaded = path; return { error: null }; },
        getPublicUrl: () => ({ data: { publicUrl } }),
        remove: async (paths: string[]) => { state.removed = paths; return { error: null }; },
      };
    } },
    from: (table: string) => ({ insert: async (row: Record<string, unknown>) => {
      expect(table).toBe('gallery'); state.row = row;
      return { error: failInsert ? new Error('insert failed') : null };
    } }),
  } as unknown as SupabaseClient<Database>;
  return { state, client, publicUrl };
}

describe('gallery photo uploads', () => {
  test('uploads to gallery-images and saves the public URL to gallery', async () => {
    const { client, state, publicUrl } = fixture();
    const result = await uploadGalleryPhoto(client, new File(['photo'], 'photo.jpg', { type: 'image/jpeg' }), 'Chairs', ' Gold chair ');
    expect(state.bucket).toBe('gallery-images');
    expect(state.uploaded).toMatch(/^admin-user\/.+\.jpg$/);
    expect(state.row).toEqual({ image_url: publicUrl, storage_path: state.uploaded, category: 'Chairs', caption: 'Gold chair' });
    expect(result).toBe(publicUrl);
  });
  test('denies uploads for non-admin accounts', async () => {
    const { client, state } = fixture(false);
    await expect(uploadGalleryPhoto(client, new File(['photo'], 'photo.jpg', { type: 'image/jpeg' }), 'Tents', '')).rejects.toThrow('Only administrators');
    expect(state.uploaded).toBe('');
    expect(state.row).toBeNull();
  });
  test('removes the stored photo when gallery save fails', async () => {
    const { client, state } = fixture(true, true);
    await expect(uploadGalleryPhoto(client, new File(['photo'], 'photo.jpg', { type: 'image/jpeg' }), 'Tables', '')).rejects.toThrow('could not be saved');
    expect(state.removed).toEqual([state.uploaded]);
  });
});