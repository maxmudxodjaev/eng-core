import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const configured = Boolean(url && key && !url.includes('YOUR-PROJECT') && !key.startsWith('your-'));
export const supabase = configured
  ? createClient(url, key, { auth: { persistSession: true, autoRefreshToken: true, storageKey: 'engcore-auth' } })
  : null;

// Бросает ошибку, если Supabase вернул error; иначе возвращает data
export async function q(promise) {
  const { data, error } = await promise;
  if (error) throw new Error(error.message || 'Ошибка базы данных');
  return data;
}
