// npm run seed:sql — генерирует SQL-файлы в supabase/seed/ для вставки в Supabase SQL Editor
// (запасной вариант, если не хочется использовать service_role ключ и npm run seed)
import fs from 'node:fs';
import { buildAll, loadContents } from './build-content.mjs';

const { topics, exercises, words, ieltsTasks } = buildAll(await loadContents());
const dir = new URL('../supabase/seed/', import.meta.url);
fs.rmSync(dir, { recursive: true, force: true });
fs.mkdirSync(dir, { recursive: true });

const ins = (table, rows) => `insert into public.${table}\nselect * from jsonb_populate_recordset(null::public.${table}, $j$${JSON.stringify(rows)}$j$::jsonb)\non conflict (id) do update set ${Object.keys(rows[0]).filter((k) => k !== 'id').map((k) => `${k} = excluded.${k}`).join(', ')};\n`;
const write = (name, sql) => { fs.writeFileSync(new URL(name, dir), sql); console.log(name, (sql.length / 1024).toFixed(0) + ' KB'); };

write('1-topics-words-tasks.sql', [ins('topics', topics), ins('words', words), ins('ielts_tasks', ieltsTasks)].join('\n'));
const CH = 250;
for (let i = 0; i * CH < exercises.length; i++) write(`2-exercises-${String(i + 1).padStart(2, '0')}.sql`, ins('exercises', exercises.slice(i * CH, (i + 1) * CH)));
