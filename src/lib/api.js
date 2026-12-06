import { supabase } from './supabase.js';

export async function api(path, body, method = 'POST') {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  let res;
  try {
    res = await fetch(`/api${path}`, {
      method,
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: method === 'GET' || method === 'DELETE' ? undefined : JSON.stringify(body || {}),
    });
  } catch {
    throw new Error('Сервер API недоступен. Запустите `npm run dev` (он поднимает и сайт, и API).');
  }
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error || `Ошибка ${res.status}`);
  return json;
}

// Уведомление в Telegram: молча игнорируем ошибки
export const notify = (payload) => api('/telegram/notify', payload).catch(() => null);
