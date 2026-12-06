// npm run seed — загружает демо-контент в Supabase (нужны SUPABASE_URL и SUPABASE_SERVICE_ROLE_KEY в .env)
import { createClient } from '@supabase/supabase-js';
import { buildAll, loadContents } from './build-content.mjs';

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) { console.error('Задайте SUPABASE_URL и SUPABASE_SERVICE_ROLE_KEY в .env'); process.exit(1); }
const sb = createClient(url, key, { auth: { persistSession: false } });

const { levels, topics, exercises, words, ieltsTasks } = buildAll(await loadContents());

async function up(table, rows, size = 200) {
  for (let i = 0; i < rows.length; i += size) {
    const { error } = await sb.from(table).upsert(rows.slice(i, i + size), { onConflict: 'id' });
    if (error) { console.error(`✗ ${table}:`, error.message); process.exit(1); }
  }
  console.log(`✓ ${table}: ${rows.length}`);
}

await up('levels', levels.map(({ id, slug, title, cefr, description, color, position }) => ({ id, slug, title, cefr, description, color, position })));
await up('topics', topics);
await up('words', words);
await up('ielts_tasks', ieltsTasks);
await up('exercises', exercises, 100);
console.log('\nГотово. Демо-данные загружены.');
