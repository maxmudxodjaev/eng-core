import { useEffect, useState } from 'react';
import { supabase } from './supabase.js';

// Темы CORE BLITZ (ключи совпадают с базой)
export const THEMES = [
  { id: 'mix', icon: '🎲', title: 'Всё подряд' },
  { id: 'grammar', icon: '📘', title: 'Грамматика' },
  { id: 'words', icon: '🔤', title: 'Слова' },
  { id: 'food', icon: '🍎', title: 'Еда' },
  { id: 'travel', icon: '✈️', title: 'Путешествия' },
  { id: 'work', icon: '💼', title: 'Работа и учёба' },
  { id: 'ny', icon: '🎄', title: 'Новый год' },
  { id: 'ielts', icon: '🎓', title: 'IELTS' },
];
export const themeOf = (id) => THEMES.find((t) => t.id === id) || THEMES[0];

// Входящие приглашения друзей в матч (опрос раз в ms миллисекунд)
export function useInvites(enabled, ms = 5000) {
  const [list, setList] = useState([]);
  useEffect(() => {
    if (!enabled) return undefined;
    let stop = false;
    const tick = async () => {
      const { data } = await supabase.rpc('blitz_my_invites');
      if (!stop && Array.isArray(data)) setList(data);
    };
    tick();
    const t = setInterval(tick, ms);
    return () => { stop = true; clearInterval(t); };
  }, [enabled, ms]);
  return [list, setList];
}
