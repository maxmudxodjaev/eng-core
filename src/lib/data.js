import { supabase, q } from './supabase.js';
import { SECTION_ORDER } from './grade.js';

// Темы (доступные RLS) + прогресс пользователя
export async function loadTopicsWithProgress(userId) {
  const [topics, progress] = await Promise.all([
    q(supabase.from('topics').select('id,level_id,section,slug,title,summary,position').eq('published', true).order('level_id').order('position')),
    q(supabase.from('topic_progress').select('*').eq('user_id', userId)),
  ]);
  const pm = Object.fromEntries(progress.map((p) => [p.topic_id, p]));
  return { topics, progress: pm };
}

// Основные темы уровня (без IELTS-extra) по порядку разделов
export const coreTopics = (topics, levelId) =>
  topics.filter((t) => t.level_id === levelId && SECTION_ORDER.includes(t.section))
    .sort((a, b) => SECTION_ORDER.indexOf(a.section) - SECTION_ORDER.indexOf(b.section) || a.position - b.position);

export const levelProgress = (topics, progress, levelId) => {
  const list = coreTopics(topics, levelId);
  const done = list.filter((t) => progress[t.id]?.completed).length;
  return { total: list.length, done, percent: list.length ? Math.round((done * 100) / list.length) : 0 };
};

export async function saveResult({ userId, topic, kind, result }) {
  const { log, score, total, percent } = result;
  const prev = (await supabase.from('topic_progress').select('*').eq('user_id', userId).eq('topic_id', topic.id).maybeSingle()).data;
  const passed = percent >= 70;
  const wasDone = !!prev?.completed;
  await q(supabase.from('attempts').insert({ user_id: userId, topic_id: topic.id, level_id: topic.level_id, kind, score, total, percent }));
  const best = !prev || percent >= prev.best_percent;
  await q(supabase.from('topic_progress').upsert({
    user_id: userId, topic_id: topic.id,
    theory_viewed: true,
    best_score: best ? score : prev.best_score, best_total: best ? total : prev.best_total, best_percent: best ? percent : prev.best_percent,
    attempts: (prev?.attempts || 0) + 1,
    completed: wasDone || passed,
    completed_at: prev?.completed_at || (passed ? new Date().toISOString() : null),
    updated_at: new Date().toISOString(),
  }));
  const rows = log.map((l) => ({ user_id: userId, exercise_id: l.ex.id, correct: l.correct, updated_at: new Date().toISOString() }));
  if (rows.length) await q(supabase.from('exercise_results').upsert(rows));
  await supabase.from('profiles').update({ last_active_at: new Date().toISOString(), current_level_id: topic.level_id }).eq('id', userId);
  return { newlyCompleted: passed && !wasDone };
}
