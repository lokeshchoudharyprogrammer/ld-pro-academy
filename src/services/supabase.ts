/**
 * Optional cloud sync via Supabase. The app is offline-first: everything works
 * without an account. When EXPO_PUBLIC_SUPABASE_URL and
 * EXPO_PUBLIC_SUPABASE_ANON_KEY are set, learners can sign in and back up /
 * restore their progress (table `learner_progress`, see supabase/schema.sql).
 */
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { appStorage } from './storage';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const anonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

export const isCloudConfigured = Boolean(url && anonKey);

let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient | null {
  if (!isCloudConfigured) return null;
  if (!client) {
    client = createClient(url!, anonKey!, {
      auth: {
        storage: {
          getItem: async (k) => (await appStorage.getItem(k)) ?? null,
          setItem: async (k, v) => {
            await appStorage.setItem(k, v);
          },
          removeItem: async (k) => {
            await appStorage.removeItem(k);
          },
        },
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
      },
    });
  }
  return client;
}

export async function signIn(email: string, password: string) {
  const sb = getSupabase();
  if (!sb) throw new Error('Cloud sync is not configured.');
  const { error } = await sb.auth.signInWithPassword({ email, password });
  if (error) throw error;
}

export async function signUp(email: string, password: string) {
  const sb = getSupabase();
  if (!sb) throw new Error('Cloud sync is not configured.');
  const { error } = await sb.auth.signUp({ email, password });
  if (error) throw error;
}

export async function signOut() {
  await getSupabase()?.auth.signOut();
}

export async function currentUserEmail(): Promise<string | null> {
  const sb = getSupabase();
  if (!sb) return null;
  const { data } = await sb.auth.getUser();
  return data.user?.email ?? null;
}

/** Push the local progress snapshot (last-write-wins). */
export async function pushProgress(snapshot: unknown) {
  const sb = getSupabase();
  if (!sb) throw new Error('Cloud sync is not configured.');
  const { data } = await sb.auth.getUser();
  if (!data.user) throw new Error('Sign in first.');
  const { error } = await sb
    .from('learner_progress')
    .upsert({ user_id: data.user.id, snapshot, updated_at: new Date().toISOString() });
  if (error) throw error;
}

export async function pullProgress(): Promise<unknown | null> {
  const sb = getSupabase();
  if (!sb) throw new Error('Cloud sync is not configured.');
  const { data } = await sb.auth.getUser();
  if (!data.user) throw new Error('Sign in first.');
  const { data: row, error } = await sb.from('learner_progress').select('snapshot').eq('user_id', data.user.id).maybeSingle();
  if (error) throw error;
  return row?.snapshot ?? null;
}
