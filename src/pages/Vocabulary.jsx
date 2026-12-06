import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/Auth.jsx';
import { useAsync, useTitle } from '../lib/hooks.js';
import { supabase, q } from '../lib/supabase.js';
import { speak } from '../lib/grade.js';
import { Async, Empty, Icon, Progress, useToast } from '../components/ui.jsx';

function Cards({ words, flags, toggle }) {
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  if (!words.length) return null;
  const w = words[Math.min(i, words.length - 1)];
  const f = flags[w.id] || {};
  const go = (d) => { setFlip(false); setI((x) => (x + d + words.length) % words.length); };
  return (
    <div className="flash-wrap fade-up">
      <div className="row between small muted" style={{ marginBottom: 10 }}><span>{Math.min(i, words.length - 1) + 1} / {words.length}</span><span>Нажмите на карточку, чтобы перевернуть</span></div>
      <div className={`flash ${flip ? 'flipped' : ''}`} onClick={() => setFlip(!flip)} role="button" tabIndex={0} onKeyDown={(e) => (e.key === ' ' || e.key === 'Enter') && (e.preventDefault(), setFlip(!flip))}>
        <div className="flash-face">
          <div className="flash-word">{w.en}</div>
          <div className="ipa" style={{ fontSize: '1.05rem', margin: '6px 0 10px' }}>{w.transcription}</div>
          <span className="badge badge-gray">{w.pos}</span>
          <button className="icon-btn" style={{ marginTop: 14 }} aria-label="Произнести" onClick={(e) => { e.stopPropagation(); speak(w.en); }}><Icon name="volume" /></button>
        </div>
        <div className="flash-face flash-back">
          <div className="flash-word" style={{ fontSize: '2rem' }}>{w.ru}</div>
          <p className="muted" style={{ marginTop: 14, fontStyle: 'italic' }}>“{w.example}”</p>
        </div>
      </div>
      <div className="row between gap" style={{ marginTop: 18 }}>
        <button className="btn btn-ghost" onClick={() => go(-1)}>← Назад</button>
        <div className="row gap">
          <button className={`icon-btn ${f.favorite ? 'on' : ''}`} onClick={() => toggle(w, 'favorite')} aria-label="Избранное" title="Избранное"><Icon name="star" /></button>
          <button className={`btn ${f.learned ? 'btn-primary' : 'btn-soft'}`} onClick={() => { toggle(w, 'learned'); if (!f.learned) go(1); }}><Icon name="check" size={18} />{f.learned ? 'Выучено' : 'Знаю'}</button>
        </div>
        <button className="btn btn-ghost" onClick={() => go(1)}>Далее →</button>
      </div>
    </div>
  );
}

export default function Vocabulary() {
  useTitle('Словарь');
  const { user, levels, unlocked } = useAuth();
  const toast = useToast();
  const [sp, setSp] = useSearchParams();
  const levelId = Number(sp.get('level')) || unlocked[unlocked.length - 1] || 1;
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [view, setView] = useState('list');
  const [flags, setFlags] = useState({});

  const state = useAsync(async () => {
    const [words, uw] = await Promise.all([
      q(supabase.from('words').select('*').eq('level_id', levelId).order('position')),
      q(supabase.from('user_words').select('*').eq('user_id', user.id)),
    ]);
    setFlags(Object.fromEntries(uw.map((x) => [x.word_id, x])));
    return words;
  }, [levelId, user.id]);

  const toggle = async (w, key) => {
    const cur = flags[w.id] || { favorite: false, learned: false };
    const next = { ...cur, user_id: user.id, word_id: w.id, [key]: !cur[key], updated_at: new Date().toISOString() };
    setFlags((f) => ({ ...f, [w.id]: next }));
    const { error } = await supabase.from('user_words').upsert(next);
    if (error) { setFlags((f) => ({ ...f, [w.id]: cur })); toast(error.message, 'err'); }
  };

  const list = useMemo(() => {
    const s = search.trim().toLowerCase();
    return (state.data || []).filter((w) => {
      const f = flags[w.id] || {};
      if (filter === 'fav' && !f.favorite) return false;
      if (filter === 'learned' && !f.learned) return false;
      if (filter === 'todo' && f.learned) return false;
      return !s || w.en.toLowerCase().includes(s) || w.ru.toLowerCase().includes(s);
    });
  }, [state.data, flags, search, filter]);

  const learned = (state.data || []).filter((w) => flags[w.id]?.learned).length;
  const total = state.data?.length || 0;

  return (
    <>
      <div className="page-head">
        <div><h1>Словарь</h1><p className="muted">Отдельный словарь для каждого уровня: перевод, транскрипция, часть речи и пример.</p></div>
        <div style={{ minWidth: 220 }}><div className="row between small"><span className="muted">Выучено</span><b>{learned} из {total}</b></div><Progress value={total ? (learned * 100) / total : 0} /></div>
      </div>
      <div className="tabs mb">
        {levels.map((l) => (
          <button key={l.id} className={`tab ${l.id === levelId ? 'active' : ''}`} onClick={() => setSp({ level: l.id })} title={unlocked.includes(l.id) ? '' : 'Уровень закрыт'}>
            {!unlocked.includes(l.id) && '🔒 '}{l.title}
          </button>
        ))}
      </div>
      {!unlocked.includes(levelId) ? (
        <Empty icon="lock" title="Словарь этого уровня закрыт" text="Откройте уровень вступительным тестом." action={<Link className="btn btn-primary mt" to={`/entry/${levelId}`}>Пройти тест</Link>} />
      ) : (
        <Async state={state} empty={<Empty icon="book" title="В словаре пока нет слов" text="Администратор ещё не добавил слова для этого уровня." />}>
          {() => (
            <>
              <div className="row gap wrap mb">
                <div style={{ position: 'relative', flex: '1 1 240px' }}>
                  <input className="input" style={{ paddingLeft: 40 }} placeholder="Поиск по слову или переводу…" value={search} onChange={(e) => setSearch(e.target.value)} />
                  <Icon name="search" size={18} style={{ position: 'absolute', left: 13, top: 13, color: 'var(--muted)' }} />
                </div>
                <select className="select" style={{ width: 'auto' }} value={filter} onChange={(e) => setFilter(e.target.value)}>
                  <option value="all">Все слова</option><option value="todo">Не выучены</option><option value="learned">Выучены</option><option value="fav">Избранное ⭐</option>
                </select>
                <div className="tabs"><button className={`tab ${view === 'list' ? 'active' : ''}`} onClick={() => setView('list')}>Список</button><button className={`tab ${view === 'cards' ? 'active' : ''}`} onClick={() => setView('cards')}>Карточки</button></div>
              </div>
              {list.length === 0 ? <Empty icon="search" title="Ничего не найдено" text="Измените поиск или фильтр." /> : view === 'cards' ? <Cards words={list} flags={flags} toggle={toggle} /> : (
                <div className="card" style={{ padding: 0 }}>
                  {list.map((w) => {
                    const f = flags[w.id] || {};
                    return (
                      <div className="word-row" key={w.id}>
                        <div><div className="word-en">{w.en} <span className="badge badge-gray" style={{ marginLeft: 6 }}>{w.pos}</span></div><div className="ipa">{w.transcription}</div></div>
                        <div className="w-tr"><b>{w.ru}</b></div>
                        <div className="word-ex">{w.example}</div>
                        <div className="row">
                          <button className="icon-btn" aria-label="Произнести" onClick={() => speak(w.en)}><Icon name="volume" size={18} /></button>
                          <button className={`icon-btn ${f.favorite ? 'on' : ''}`} aria-label="Избранное" onClick={() => toggle(w, 'favorite')}><Icon name="star" size={18} /></button>
                          <button className={`icon-btn ${f.learned ? 'on-green' : ''}`} aria-label="Выучено" onClick={() => toggle(w, 'learned')}><Icon name="check" size={18} /></button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </Async>
      )}
    </>
  );
}
