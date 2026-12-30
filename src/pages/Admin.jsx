import { useEffect, useState } from 'react';
import { useAuth } from '../context/Auth.jsx';
import { supabase } from '../lib/supabase.js';
import { api } from '../lib/api.js';
import { useAsync, useTitle } from '../lib/hooks.js';
import { Async, Empty, Icon, Modal, Spinner, useToast } from '../components/ui.jsx';
import AdminAdd from './AdminAdd.jsx';
import { Stats, Feed, BlitzGames, UserDetail } from './AdminInsight.jsx';

const PAGE = 20;
const SECTIONS = ['grammar', 'vocabulary', 'reading', 'logic', 'practice', 'final', 'ielts_reading', 'ielts_listening'];
const TYPES = ['mc', 'fill', 'build', 'match', 'reading', 'mistake', 'logic', 'tf'];
const levelOpts = [1, 2, 3, 4, 5, 6, 7].map((n) => ({ value: n, label: `Level ${n}` }));
const opts = (arr) => arr.map((v) => ({ value: v, label: v }));

const short = (v) => {
  if (v === null || v === undefined) return '—';
  if (typeof v === 'object') return JSON.stringify(v).slice(0, 60);
  if (typeof v === 'boolean') return v ? '✓' : '✗';
  return String(v).length > 70 ? `${String(v).slice(0, 70)}…` : String(v);
};

function Crud({ table, cols, fields, filters = [], search, defaults = {}, order = 'position' }) {
  const toast = useToast();
  const [page, setPage] = useState(0);
  const [flt, setFlt] = useState({});
  const [s, setS] = useState('');
  const [edit, setEdit] = useState(null);
  const state = useAsync(async () => {
    let qy = supabase.from(table).select('*', { count: 'exact' });
    Object.entries(flt).forEach(([k, v]) => { if (v !== '' && v != null) qy = qy.eq(k, v); });
    if (search && s.trim()) qy = qy.ilike(search, `%${s.trim()}%`);
    const { data, error, count } = await qy.order(order, { ascending: true }).range(page * PAGE, page * PAGE + PAGE - 1);
    if (error) throw new Error(error.message);
    return { rows: data, count };
  }, [table, page, JSON.stringify(flt), s]);

  const save = async (form) => {
    const row = {};
    for (const f of fields) {
      let v = form[f.key];
      if (f.type === 'json') { try { v = typeof v === 'string' ? JSON.parse(v || 'null') : v; } catch { throw new Error(`Поле «${f.label}»: некорректный JSON`); } }
      else if (f.type === 'number') v = v === '' || v == null ? null : Number(v);
      else if (f.type === 'datetime') v = v ? new Date(v).toISOString() : null;
      else if (v === '') v = f.nullable ? null : v;
      row[f.key] = v;
    }
    const q0 = edit.isNew ? supabase.from(table).insert(row) : supabase.from(table).update(row).eq('id', edit.row.id);
    const { error } = await q0;
    if (error) throw new Error(error.message);
    toast('Сохранено'); setEdit(null); state.reload();
  };
  const del = async (r) => {
    if (!confirm('Удалить запись? Связанные данные тоже будут удалены.')) return;
    const { error } = await supabase.from(table).delete().eq('id', r.id);
    if (error) toast(error.message, 'err'); else { toast('Удалено'); state.reload(); }
  };
  const total = state.data?.count || 0;

  return (
    <>
      <div className="row gap wrap mb">
        {filters.map((f) => (
          <select key={f.key} className="select" style={{ width: 'auto' }} value={flt[f.key] ?? ''} onChange={(e) => { setPage(0); setFlt({ ...flt, [f.key]: e.target.value }); }}>
            <option value="">{f.label}: все</option>{f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        ))}
        {search && <input className="input" style={{ flex: '1 1 200px', width: 'auto' }} placeholder="Поиск…" value={s} onChange={(e) => { setPage(0); setS(e.target.value); }} />}
        <button className="btn btn-primary" onClick={() => setEdit({ isNew: true, row: { ...defaults, ...Object.fromEntries(Object.entries(flt).filter(([, v]) => v !== '')) } })}><Icon name="plus" size={18} />Добавить</button>
      </div>
      <Async state={state} empty={<Empty icon="file" title="Записей нет" text="Измените фильтры или добавьте запись." />}>
        {({ rows }) => (
          <>
            <div className="table-wrap">
              <table className="tbl">
                <thead><tr>{cols.map((c) => <th key={c}>{c}</th>)}<th /></tr></thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.id}>
                      {cols.map((c) => <td key={c}>{short(r[c])}</td>)}
                      <td style={{ whiteSpace: 'nowrap' }}>
                        <button className="icon-btn" aria-label="Изменить" onClick={() => setEdit({ row: r })}><Icon name="edit" size={18} /></button>
                        <button className="icon-btn" aria-label="Удалить" onClick={() => del(r)}><Icon name="trash" size={18} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="row between mt"><span className="small muted">Всего: {total}</span>
              <div className="row gap"><button className="btn btn-ghost btn-sm" disabled={page === 0} onClick={() => setPage(page - 1)}>←</button><span className="small">{page + 1} / {Math.max(1, Math.ceil(total / PAGE))}</span><button className="btn btn-ghost btn-sm" disabled={(page + 1) * PAGE >= total} onClick={() => setPage(page + 1)}>→</button></div></div>
          </>
        )}
      </Async>
      {edit && <EditForm title={edit.isNew ? 'Новая запись' : 'Редактирование'} fields={fields} initial={edit.row} onClose={() => setEdit(null)} onSave={save} />}
    </>
  );
}

function EditForm({ title, fields, initial, onClose, onSave }) {
  const toast = useToast();
  const [form, setForm] = useState(() => Object.fromEntries(fields.map((f) => [f.key, f.type === 'json' ? JSON.stringify(initial[f.key] ?? (f.key === 'examples' ? [] : {}), null, 2) : f.type === 'datetime' ? (initial[f.key] ? new Date(new Date(initial[f.key]) - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 16) : '') : initial[f.key] ?? (f.type === 'checkbox' ? false : '')])));
  const [busy, setBusy] = useState(false);
  const set = (k, v) => setForm((x) => ({ ...x, [k]: v }));
  const submit = async (e) => {
    e.preventDefault(); setBusy(true);
    try { await onSave(form); } catch (x) { toast(x.message, 'err'); setBusy(false); }
  };
  return (
    <Modal title={title} onClose={onClose} wide>
      <form onSubmit={submit}>
        {fields.map((f) => (
          <div className="field" key={f.key}>
            <label className="label" htmlFor={`f-${f.key}`}>{f.label}</label>
            {f.type === 'select' ? <select id={`f-${f.key}`} className="select" value={form[f.key]} onChange={(e) => set(f.key, e.target.value)}>{f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select>
              : f.type === 'checkbox' ? <input id={`f-${f.key}`} type="checkbox" checked={!!form[f.key]} onChange={(e) => set(f.key, e.target.checked)} />
              : f.type === 'textarea' || f.type === 'json' ? <textarea id={`f-${f.key}`} className="textarea" style={f.type === 'json' ? { fontFamily: 'ui-monospace, monospace', fontSize: '.85rem', minHeight: 110 } : null} value={form[f.key]} onChange={(e) => set(f.key, e.target.value)} />
              : <input id={`f-${f.key}`} className="input" type={f.type === 'number' ? 'number' : f.type === 'datetime' ? 'datetime-local' : 'text'} value={form[f.key]} onChange={(e) => set(f.key, e.target.value)} required={f.required} />}
            {f.help && <div className="small muted" style={{ marginTop: 4 }}>{f.help}</div>}
          </div>
        ))}
        <div className="row gap" style={{ justifyContent: 'flex-end' }}><button type="button" className="btn btn-ghost" onClick={onClose}>Отмена</button><button className="btn btn-primary" disabled={busy}>{busy ? 'Сохраняем…' : 'Сохранить'}</button></div>
      </form>
    </Modal>
  );
}

function Users({ onUser }) {
  const toast = useToast();
  const { user } = useAuth();
  const state = useAsync(async () => {
    const { data: ps, error } = await supabase.from('profiles').select('*').order('created_at', { ascending: false }).limit(200);
    if (error) throw new Error(error.message);
    const { data: tp } = await supabase.from('topic_progress').select('user_id,completed').eq('completed', true);
    const cnt = {}; (tp || []).forEach((x) => { cnt[x.user_id] = (cnt[x.user_id] || 0) + 1; });
    return ps.map((p) => ({ ...p, done: cnt[p.id] || 0 }));
  }, []);
  const role = async (p) => {
    const { error } = await supabase.from('profiles').update({ role: p.role === 'admin' ? 'user' : 'admin' }).eq('id', p.id);
    if (error) toast(error.message, 'err'); else state.reload();
  };
  const grant = async (p) => {
    const a = prompt(`Сколько LS начислить пользователю ${p.name}? (отрицательное число — списать)`, '10');
    if (a === null || a.trim() === '' || Number.isNaN(Number(a))) return;
    const reason = prompt('Причина (увидит пользователь в истории):', 'Бонус от администратора') || 'admin';
    const { error } = await supabase.rpc('admin_grant_ls', { p_user: p.id, p_amount: Math.trunc(Number(a)), p_reason: reason });
    if (error) toast(error.message, 'err'); else { toast('LS начислены'); state.reload(); }
  };
  const msg = async (p) => {
    const text = prompt(`Сообщение для ${p.name} (придёт в Telegram):`);
    if (!text) return;
    try { await api('/admin/message', { userId: p.id, text }); toast('Отправлено'); } catch (e) { toast(e.message, 'err'); }
  };
  const del = async (p) => {
    if (!confirm(`Удалить пользователя ${p.name} со всем прогрессом?`)) return;
    try { await api(`/admin/users/${p.id}`, null, 'DELETE'); toast('Удалён'); state.reload(); } catch (e) { toast(e.message, 'err'); }
  };
  return (
    <Async state={state} empty={<Empty icon="user" title="Пользователей нет" />}>
      {(rows) => (
        <div className="table-wrap"><table className="tbl">
          <thead><tr><th>Имя</th><th>Ник</th><th>LS</th><th>Роль</th><th>Уровень</th><th>Тем пройдено</th><th>Telegram</th><th>Создан</th><th /></tr></thead>
          <tbody>{rows.map((p) => (
            <tr key={p.id}>
              <td><b>{p.name}</b></td>
              <td>@{p.nickname}</td><td>{p.ls_balance}</td>
              <td><span className={`badge ${p.role === 'admin' ? 'badge-amber' : 'badge-gray'}`}>{p.role}</span></td>
              <td>{p.current_level_id}</td><td>{p.done}</td>
              <td>{p.telegram_chat_id ? `✓ ${p.telegram_username ? '@' + p.telegram_username : ''}` : '—'}</td>
              <td>{new Date(p.created_at).toLocaleDateString('ru-RU')}</td>
              <td style={{ whiteSpace: 'nowrap' }}>
                <button className="btn btn-sm btn-primary" onClick={() => onUser(p.id)}>Подробно</button>{' '}
                <button className="btn btn-sm btn-soft" onClick={() => grant(p)}>LS</button>{' '}
                <button className="btn btn-sm btn-soft" disabled={!p.telegram_chat_id} onClick={() => msg(p)}>Написать</button>{' '}
                <button className="btn btn-sm btn-ghost" disabled={p.id === user.id} onClick={() => role(p)}>{p.role === 'admin' ? 'Снять админа' : 'Сделать админом'}</button>{' '}
                <button className="icon-btn" disabled={p.id === user.id} aria-label="Удалить" onClick={() => del(p)}><Icon name="trash" size={18} /></button>
              </td>
            </tr>))}</tbody>
        </table></div>
      )}
    </Async>
  );
}

const TG_DEFAULT = '@maxmudxodjaev';
// Готовые шаблоны: {поле} подставляется из формы ниже
const TEMPLATES = [
  { id: 'error', icon: '⚠️', title: 'Ошибка / сбой', fields: [['reason', 'Причина', 'сервер временно недоступен'], ['when', 'Когда исправим', 'в течение часа']],
    text: '⚠️ Технические неполадки\n\nСейчас {reason}. Мы уже работаем над исправлением.\nОжидаемое время восстановления: {when}.\n\nПриносим извинения за неудобства и благодарим за терпение! 🙏' },
  { id: 'fixed', icon: '✅', title: 'Всё исправлено', fields: [['what', 'Что было исправлено', 'ошибка с заданиями']],
    text: '✅ Всё исправлено!\n\nМы устранили проблему: {what}. Бот и приложение снова работают в штатном режиме.\n\nСпасибо, что вы с нами! 🚀' },
  { id: 'help', icon: '🆘', title: 'Столкнулись с проблемой — пишите', fields: [['tg', 'Telegram администратора', TG_DEFAULT]],
    text: '🆘 Столкнулись с проблемой?\n\nЕсли что-то не работает, не открывается задание или вы нашли ошибку, напишите администратору: {tg}\n\nМы быстро поможем! 🙌' },
  { id: 'maint', icon: '🛠', title: 'Технические работы', fields: [['when', 'Когда', 'сегодня в 23:00'], ['dur', 'Сколько займёт', '30 минут']],
    text: '🛠 Технические работы\n\n{when} приложение будет недоступно примерно {dur}. Мы улучшаем платформу.\n\nСпасибо за понимание! 💙' },
  { id: 'update', icon: '🚀', title: 'Обновление / новая функция', fields: [['what', 'Что нового', 'мини-игра CORE BLITZ'], ['how', 'Где найти', 'раздел «CORE BLITZ» в меню']],
    text: '🚀 Новое в ENG.CORE!\n\nМы добавили: {what}.\nГде найти: {how}.\n\nЗаходите и пробуйте! ✨' },
  { id: 'promo', icon: '🎁', title: 'Акция / конкурс LS', fields: [['what', 'Условия', 'двойные LS за каждое задание'], ['until', 'До какого числа', '31 декабря']],
    text: '🎁 Акция в ENG.CORE!\n\n{what}.\nДействует до: {until}.\n\nУспейте заработать LS и обменять их на подарки в магазине! 🪙' },
  { id: 'remind', icon: '📚', title: 'Мотивация заниматься', fields: [['tg', 'Telegram для вопросов', TG_DEFAULT]],
    text: '📚 Время заниматься!\n\nСегодня достаточно 10 минут: пройдите тему на карте пути или сыграйте в CORE BLITZ.\nМаленькие шаги каждый день дают большой результат 💪\n\nВопросы — {tg}' },
  { id: 'holiday', icon: '🎄', title: 'Поздравление с праздником', fields: [['holiday', 'Праздник', 'Новым годом'], ['wish', 'Пожелание', 'новых знаний и больших побед в английском']],
    text: '🎄 Поздравляем с {holiday}!\n\nЖелаем вам {wish}. Команда ENG.CORE всегда рядом! ❄️' },
  { id: 'warn', icon: '🔔', title: 'Предупреждение об обновлении (с именем)', fields: [['when', 'Когда', 'в течение дня']],
    text: 'Уважаемый(ая) {name}! 👋\n\nХотим предупредить: {when} в ENG.CORE появится большое обновление.\n\n🗺 Путь обучения: темы в виде карты, звёзды и сундуки с наградой в LS 🪙\n🔁 Повторение: работа над ошибками и слова\n⚡ CORE BLITZ: новая мини-игра на 2 минуты против соперников. Призы: 🥇 15 LS · 🥈 8 LS · 🥉 4 LS, плюс таблица лидеров\n📱 Новое меню: Путь, Повторение, CORE BLITZ, Друзья и «Ещё»\n\nЕсли приложение на минуту обновится или попросит перезайти, это нормально.\nВопросы: @maxmudxodjaev 💙' },
  { id: 'custom', icon: '✏️', title: 'Свой текст', fields: [], text: '' },
];
const fillTpl = (tpl, vals) => tpl.text.replace(/\{(\w+)\}/g, (_, k) => (vals[k] || '').trim() || `{${k}}`);

function Broadcast() {
  const toast = useToast();
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [tpl, setTpl] = useState(null);
  const [vals, setVals] = useState({});
  const pick = (t) => {
    let saved = {}; try { saved = JSON.parse(localStorage.getItem(`tpl:${t.id}`) || '{}'); } catch { /* ignore */ }
    const v = Object.fromEntries(t.fields.map(([k, , d]) => [k, saved[k] ?? d]));
    setTpl(t); setVals(v); setText(fillTpl(t, v));
  };
  const change = (k, v) => {
    const nv = { ...vals, [k]: v };
    setVals(nv); setText(fillTpl(tpl, nv));
    try { localStorage.setItem(`tpl:${tpl.id}`, JSON.stringify(nv)); } catch { /* ignore */ }
  };
  const send = async () => {
    if (/\{(?!name\}|имя\})\w+\}/.test(text) && !confirm('В тексте остались незаполненные {поля}. Всё равно отправить?')) return;
    setBusy(true);
    try { const r = await api('/admin/broadcast', { text }); toast(`Отправлено: ${r.sent} из ${r.total}`); setText(''); setTpl(null); } catch (e) { toast(e.message, 'err'); }
    setBusy(false);
  };
  return (
    <div className="card" style={{ maxWidth: 680 }}>
      <h3>Рассылка в Telegram</h3>
      <p className="muted small">Выберите шаблон, заполните поля, и текст соберётся сам. Его можно поправить вручную. Получат все с подключённым Telegram и включёнными уведомлениями. {name} заменится именем каждого получателя.</p>
      <div className="row wrap mb" style={{ gap: 8 }}>
        {TEMPLATES.map((t) => <button key={t.id} type="button" className={`chip ${tpl?.id === t.id ? 'chip-on' : ''}`} onClick={() => pick(t)}>{t.icon} {t.title}</button>)}
      </div>
      {tpl && tpl.fields.length > 0 && (
        <div className="stack mb">
          {tpl.fields.map(([k, label]) => (
            <label key={k} className="field"><span className="small muted">{label}</span>
              <input className="input" value={vals[k] ?? ''} onChange={(e) => change(k, e.target.value)} /></label>
          ))}
        </div>
      )}
      <textarea className="textarea" rows={8} value={text} maxLength={1500} onChange={(e) => setText(e.target.value)} placeholder="Текст сообщения…" />
      <button className="btn btn-primary mt" disabled={busy || !text.trim()} onClick={send}><Icon name="send" size={18} />{busy ? 'Отправка…' : 'Отправить'}</button>
    </div>
  );
}


const PRESETS = [
  { title: '☀️ Доброе утро', text: 'Доброе утро, {name}! ☀️\n\nНачните день с одной темы: 10 минут английского сегодня — это уже прогресс. Заходите в ENG.CORE 🚀', send_time: '08:30' },
  { title: '🌤 Дневная разминка', text: '{name}, время короткой паузы 🌤\n\nСыграйте раунд CORE BLITZ ⚡ — 2 минуты, и вы ещё и заработаете LS 🪙', send_time: '13:30' },
  { title: '🌆 Вечерний урок', text: 'Добрый вечер, {name}! 🌆\n\nНе забудьте про ежедневную цель: пройдите тему и заберите награду за день 🔥 Серия дней ждёт!', send_time: '19:00' },
  { title: '🌙 Спокойной ночи', text: '{name}, перед сном повторите 5 новых слов 🌙\n\nРаздел «Повторение» поможет закрепить ошибки. Спокойной ночи и до завтра! ✨', send_time: '21:45' },
];

function AutoSettings() {
  const toast = useToast();
  const st = useAsync(async () => {
    const { data } = await supabase.from('app_settings').select('*');
    return Object.fromEntries((data || []).map((r) => [r.key, r.value]));
  }, []);
  const [f, setF] = useState(null);
  useEffect(() => { if (st.data && !f) setF(st.data); }, [st.data]); // eslint-disable-line
  if (!f) return st.loading ? <Spinner /> : <p className="muted small">Сначала выполните update-9.sql в Supabase.</p>;
  const inact = f.inactive || {}; const rel = f.lesson_release || {};
  const set = (k, patch) => setF({ ...f, [k]: { ...(f[k] || {}), ...patch } });
  const save = async (k) => {
    const { error } = await supabase.from('app_settings').upsert({ key: k, value: f[k], updated_at: new Date().toISOString() });
    if (error) toast(error.message, 'error'); else toast('Сохранено', 'success');
  };
  const addPresets = async () => {
    const rows = PRESETS.map((p) => ({ ...p, tz_offset: 300, repeat: 'daily', active: true }));
    const { error } = await supabase.from('scheduled_messages').insert(rows);
    if (error) toast(error.message, 'error'); else toast('Добавлено 4 сообщения: утро, день, вечер, ночь', 'success');
  };
  return (
    <div className="card mb">
      <h3>Автоматические сообщения</h3>
      <p className="muted small">Всё работает само: заходить и проверять не нужно. Можно использовать {'{name}'} — подставится имя.</p>
      <div className="mb"><button className="btn btn-primary" onClick={addPresets}>+ Добавить утро / день / вечер / ночь</button> <span className="muted small">Появятся в списке ниже, время можно поменять.</span></div>
      <h4>Давно не заходил</h4>
      <label className="check-row"><input type="checkbox" checked={!!inact.enabled} onChange={(e) => set('inactive', { enabled: e.target.checked })} /> Включено</label>
      <div className="grid grid-3 mb">
        <div><label className="label">Не заходил (дней)</label><input className="input" type="number" min="1" value={inact.days ?? 3} onChange={(e) => set('inactive', { days: Number(e.target.value) })} /></div>
        <div><label className="label">Не чаще раза в (дней)</label><input className="input" type="number" min="1" value={inact.repeat_days ?? 7} onChange={(e) => set('inactive', { repeat_days: Number(e.target.value) })} /></div>
        <div><label className="label">Время (Ташкент)</label><input className="input" value={inact.send_time || '18:00'} onChange={(e) => set('inactive', { send_time: e.target.value })} /></div>
      </div>
      <textarea className="textarea mb" value={inact.text || ''} onChange={(e) => set('inactive', { text: e.target.value })} />
      <button className="btn btn-sm" onClick={() => save('inactive')}>Сохранить</button>
      <h4 className="mt-lg">Новый урок по времени</h4>
      <p className="muted small">Укажите дату и время в теме (Темы → изменить → «Выпустить автоматически», «Опубликовано» выключить). В это время урок откроется, и всем придёт сообщение:</p>
      <label className="check-row"><input type="checkbox" checked={!!rel.enabled} onChange={(e) => set('lesson_release', { enabled: e.target.checked })} /> Отправлять сообщение</label>
      <textarea className="textarea mb" value={rel.text || ''} onChange={(e) => set('lesson_release', { text: e.target.value })} />
      <p className="muted small">Подстановки: {'{name}'}, {'{title}'}, {'{level}'}</p>
      <button className="btn btn-sm" onClick={() => save('lesson_release')}>Сохранить</button>
    </div>
  );
}

function SchedCheck() {
  const toast = useToast();
  const [rep, setRep] = useState(null);
  const [busy, setBusy] = useState(false);
  const run = async () => {
    setBusy(true);
    try { const r = await api('/admin/tick', {}); setRep(r.report); } catch (e) { toast(e.message, 'err'); }
    setBusy(false);
  };
  return (
    <div className="card mt" style={{ maxWidth: 640 }}>
      <h3>Проверить расписание сейчас</h3>
      <p className="muted small">Запускает отправку вручную и показывает, что отправлено, а что и почему пропущено.</p>
      <button className="btn btn-soft" onClick={run} disabled={busy}><Icon name="refresh" size={18} />{busy ? 'Проверяем…' : 'Проверить и отправить'}</button>
      {rep && (
        <div className="col" style={{ gap: 8, marginTop: 14 }}>
          {rep.length === 0 && <span className="muted small">Нет активных сообщений в расписании.</span>}
          {rep.map((r, i) => (
            <div key={i} className={`alert ${r.error ? 'alert-error' : r.sent !== undefined ? 'alert-ok' : 'alert-info'}`}>
              <div>{r.error ? r.error : r.sent !== undefined ? <>✅ <b>{r.name}</b>: отправлено {r.sent} из {r.total}</> : <><b>{r.name}</b>: {r.skipped}</>}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Orders() {
  const toast = useToast();
  const state = useAsync(async () => {
    const { data, error } = await supabase.from('shop_orders').select('*, profiles(name, nickname)').order('created_at', { ascending: false }).limit(100);
    if (error) throw new Error(`${error.message}. Выполните supabase/update-3.sql`);
    return data;
  }, []);
  const setStatus = async (o, status) => {
    if (status === 'cancelled' && !confirm('Отменить заказ и вернуть LS пользователю?')) return;
    const { error } = await supabase.rpc('admin_order_status', { p_order: o.id, p_status: status });
    if (error) { toast(error.message, 'err'); return; }
    api('/admin/order-notify', { orderId: o.id }).catch(() => {});
    toast(status === 'done' ? 'Отмечено как выдано' : 'Заказ отменён, LS возвращены'); state.reload();
  };
  const label = { new: 'Новый', done: 'Выдан', cancelled: 'Отменён' };
  return (
    <Async state={state} empty={<Empty icon="bag" title="Заказов пока нет" text="Когда пользователи купят подарки, заказы появятся здесь." />}>
      {(rows) => (
        <div className="table-wrap"><table className="tbl">
          <thead><tr><th>Дата</th><th>Покупатель</th><th>Подарок</th><th>LS</th><th>Статус</th><th /></tr></thead>
          <tbody>{rows.map((o) => (
            <tr key={o.id}>
              <td>{new Date(o.created_at).toLocaleString('ru-RU', { dateStyle: 'short', timeStyle: 'short' })}</td>
              <td><b>{o.profiles?.name}</b> <span className="muted">@{o.profiles?.nickname}</span></td>
              <td>{o.item_title}</td><td>{o.price}</td>
              <td><span className={`badge ${o.status === 'done' ? 'badge-green' : o.status === 'new' ? 'badge-amber' : 'badge-gray'}`}>{label[o.status]}</span></td>
              <td style={{ whiteSpace: 'nowrap' }}>{o.status === 'new' && <><button className="btn btn-sm btn-primary" onClick={() => setStatus(o, 'done')}>Выдано</button>{' '}<button className="btn btn-sm btn-ghost" onClick={() => setStatus(o, 'cancelled')}>Отменить</button></>}</td>
            </tr>))}</tbody>
        </table></div>
      )}
    </Async>
  );
}

function ShopAdmin() {
  const [sub, setSub] = useState('orders');
  return (
    <>
      <div className="tabs mb"><button className={`tab ${sub === 'orders' ? 'active' : ''}`} onClick={() => setSub('orders')}>Заказы</button><button className={`tab ${sub === 'items' ? 'active' : ''}`} onClick={() => setSub('items')}>Подарки в магазине</button></div>
      {sub === 'orders' ? <Orders /> : <Crud key="shop" table="shop_items" {...F.shop_items} />}
    </>
  );
}

function Overview() {
  const tables = ['profiles', 'levels', 'topics', 'exercises', 'words', 'attempts', 'entry_attempts'];
  const labels = { profiles: 'Пользователи', levels: 'Уровни', topics: 'Темы', exercises: 'Задания', words: 'Слова', attempts: 'Попытки практики', entry_attempts: 'Вступительные тесты' };
  const state = useAsync(async () => Object.fromEntries(await Promise.all(tables.map(async (t) => [t, (await supabase.from(t).select('*', { count: 'exact', head: true })).count || 0]))), []);
  return <Async state={state}>{(d) => <div className="grid grid-4">{tables.map((t) => <div className="card stat" key={t}><b>{d[t]}</b><span>{labels[t]}</span></div>)}</div>}</Async>;
}

const F = {
  levels: { cols: ['id', 'slug', 'title', 'cefr', 'position'], fields: [
    { key: 'id', label: 'ID (число)', type: 'number', required: true }, { key: 'slug', label: 'Slug', required: true }, { key: 'title', label: 'Название', required: true },
    { key: 'cefr', label: 'CEFR' }, { key: 'description', label: 'Описание', type: 'textarea' }, { key: 'color', label: 'Цвет (#hex)' }, { key: 'position', label: 'Порядок', type: 'number' }] },
  topics: { search: 'title', cols: ['level_id', 'section', 'title', 'position', 'published', 'publish_at'], filters: [{ key: 'level_id', label: 'Уровень', options: levelOpts }, { key: 'section', label: 'Раздел', options: opts(SECTIONS) }], defaults: { level_id: 1, section: 'grammar', published: true, position: 0 }, fields: [
    { key: 'level_id', label: 'Уровень', type: 'select', options: levelOpts }, { key: 'section', label: 'Раздел', type: 'select', options: opts(SECTIONS) },
    { key: 'slug', label: 'Slug (уникален в уровне)', required: true }, { key: 'title', label: 'Название', required: true }, { key: 'summary', label: 'Кратко' },
    { key: 'theory', label: 'Теория (markdown: ## заголовок, - список, **жирный**)', type: 'textarea' }, { key: 'examples', label: 'Примеры JSON: [["English","Русский"]]', type: 'json' },
    { key: 'script', label: 'Скрипт для Listening', type: 'textarea', nullable: true }, { key: 'position', label: 'Порядок', type: 'number' }, { key: 'published', label: 'Опубликовано (снимите галочку, если урок выйдет по времени)', type: 'checkbox' },
    { key: 'publish_at', label: 'Выпустить автоматически: дата и время (урок сам откроется и всем придёт сообщение)', type: 'datetime', nullable: true }] },
  exercises: { search: 'prompt', cols: ['level_id', 'kind', 'type', 'prompt', 'position'], filters: [{ key: 'level_id', label: 'Уровень', options: levelOpts }, { key: 'kind', label: 'Вид', options: opts(['practice', 'final', 'entry']) }, { key: 'type', label: 'Тип', options: opts(TYPES) }], defaults: { level_id: 1, kind: 'practice', type: 'mc', position: 0 }, fields: [
    { key: 'topic_id', label: 'ID темы (uuid; пусто для entry-теста)', nullable: true }, { key: 'level_id', label: 'Уровень', type: 'select', options: levelOpts },
    { key: 'kind', label: 'Вид', type: 'select', options: opts(['practice', 'final', 'entry']) }, { key: 'type', label: 'Тип', type: 'select', options: opts(TYPES) },
    { key: 'prompt', label: 'Вопрос', type: 'textarea', required: true }, { key: 'passage', label: 'Текст (для Reading)', type: 'textarea', nullable: true },
    { key: 'data', label: 'Data JSON: mc → {"options":[..]}, fill → {"hint":".."}, build → {"words":[..]}, match → {"pairs":[[a,b],..]}', type: 'json' },
    { key: 'answer', label: 'Answer JSON: mc → индекс (0), fill/build → ["ответ"]', type: 'json' }, { key: 'explanation', label: 'Объяснение', type: 'textarea' }, { key: 'position', label: 'Порядок', type: 'number' }] },
  words: { search: 'en', cols: ['level_id', 'en', 'ru', 'transcription', 'pos'], filters: [{ key: 'level_id', label: 'Уровень', options: levelOpts }], defaults: { level_id: 1, position: 0 }, fields: [
    { key: 'level_id', label: 'Уровень', type: 'select', options: levelOpts }, { key: 'en', label: 'Слово (EN)', required: true }, { key: 'ru', label: 'Перевод', required: true },
    { key: 'transcription', label: 'Транскрипция' }, { key: 'pos', label: 'Часть речи' }, { key: 'example', label: 'Пример', type: 'textarea' }, { key: 'position', label: 'Порядок', type: 'number' }] },
  shop_items: { cols: ['emoji', 'title', 'price', 'stock', 'active'], defaults: { emoji: '🎁', price: 50, active: true, position: 0 }, fields: [
    { key: 'emoji', label: 'Значок (эмодзи)' }, { key: 'title', label: 'Название подарка', required: true }, { key: 'description', label: 'Описание', type: 'textarea' },
    { key: 'price', label: 'Цена в LS', type: 'number', required: true }, { key: 'stock', label: 'Количество в наличии (пусто = без ограничений)', type: 'number', nullable: true },
    { key: 'position', label: 'Порядок', type: 'number' }, { key: 'active', label: 'Показывать в магазине', type: 'checkbox' }] },
  scheduled_messages: { cols: ['title', 'send_time', 'repeat', 'send_date', 'active', 'last_sent_on'], defaults: { repeat: 'daily', send_time: '12:00', tz_offset: 300, active: true }, fields: [
    { key: 'title', label: 'Заголовок (необязательно)' }, { key: 'text', label: 'Текст сообщения', type: 'textarea', required: true },
    { key: 'send_time', label: 'Время отправки (ЧЧ:ММ)', required: true }, { key: 'tz_offset', label: 'Часовой пояс, минуты от UTC (Ташкент = 300)', type: 'number' },
    { key: 'repeat', label: 'Повтор', type: 'select', options: opts(['daily', 'once']) }, { key: 'send_date', label: 'Дата (только для once, ГГГГ-ММ-ДД)', nullable: true },
    { key: 'active', label: 'Включено', type: 'checkbox' }] },
  ielts_tasks: { cols: ['section', 'part', 'title', 'min_words'], filters: [{ key: 'section', label: 'Раздел', options: opts(['writing', 'speaking']) }], defaults: { section: 'writing', min_words: 150, position: 0 }, fields: [
    { key: 'section', label: 'Раздел', type: 'select', options: opts(['writing', 'speaking']) }, { key: 'part', label: 'Часть (Task 1 / Part 2)' }, { key: 'title', label: 'Название', required: true },
    { key: 'prompt', label: 'Задание', type: 'textarea', required: true }, { key: 'min_words', label: 'Мин. слов', type: 'number' }, { key: 'tips', label: 'Советы (markdown)', type: 'textarea' }, { key: 'position', label: 'Порядок', type: 'number' }] },
};
const TABS = [['add', '➕ Добавить'], ['broadcast', '📣 Рассылки'], ['users', 'Пользователи'], ['stats', '📊 Статистика'], ['feed', '🕒 Лента'], ['blitz', '⚡ BLITZ'], ['shop', 'Магазин'], ['overview', 'Обзор'], ['levels', 'Уровни'], ['topics', 'Все темы'], ['exercises', 'Все задания'], ['words', 'Все слова'], ['ielts_tasks', 'IELTS']];

function Claim() {
  const { refresh } = useAuth();
  const toast = useToast();
  const [secret, setSecret] = useState('');
  const [busy, setBusy] = useState(false);
  const go = async (e) => {
    e.preventDefault(); setBusy(true);
    try { await api('/admin/claim', { secret }); await refresh(); toast('Вы — администратор'); } catch (x) { toast(x.message, 'err'); }
    setBusy(false);
  };
  return (
    <form className="card" style={{ maxWidth: 460, margin: '40px auto' }} onSubmit={go}>
      <div className="level-num" style={{ marginBottom: 12 }}><Icon name="shield" /></div>
      <h2>Админ-панель защищена</h2>
      <p className="muted">Доступ только для администраторов. Введите секретный ключ <code>ADMIN_SECRET</code> из серверного .env, чтобы получить права.</p>
      <div className="field"><input className="input" type="password" placeholder="ADMIN_SECRET" value={secret} onChange={(e) => setSecret(e.target.value)} autoComplete="off" /></div>
      <button className="btn btn-primary btn-block" disabled={busy || !secret}>{busy ? 'Проверяем…' : 'Получить доступ'}</button>
    </form>
  );
}

export default function Admin() {
  useTitle('Админ-панель');
  const { isAdmin, loading } = useAuth();
  const [tab, setTab] = useState('add');
  const [detail, setDetail] = useState(null);
  useEffect(() => { window.scrollTo(0, 0); }, [tab]);
  if (loading) return <Spinner />;
  if (!isAdmin) return <Claim />;
  return (
    <>
      <div className="page-head"><div><h1>Админ-панель</h1><p className="muted">Управление пользователями, уровнями, темами, заданиями и словарями.</p></div></div>
      <div className="tabs mb">{TABS.map(([k, l]) => <button key={k} className={`tab ${tab === k ? 'active' : ''}`} onClick={() => setTab(k)}>{l}</button>)}</div>
      {tab === 'add' && <AdminAdd />}
      {tab === 'overview' && <Overview />}
      {tab === 'users' && <Users onUser={setDetail} />}
      {tab === 'stats' && <Stats />}
      {tab === 'feed' && <Feed onUser={setDetail} />}
      {tab === 'blitz' && <BlitzGames />}
      {detail && <UserDetail id={detail} onClose={() => setDetail(null)} />}
      {tab === 'shop' && <ShopAdmin />}
      {tab === 'broadcast' && <><Broadcast /><AutoSettings /><SchedCheck /><h3 className="mt-lg">Расписание: автоматические сообщения</h3><p className="muted small">Сообщение уйдёт всем с подключённым Telegram в указанное время. «daily» — каждый день, «once» — один раз в указанную дату. Часовой пояс: минуты от UTC (Ташкент = 300).</p><Crud key="sched" table="scheduled_messages" order="created_at" {...F.scheduled_messages} /></>}
      {F[tab] && <Crud key={tab} table={tab} {...F[tab]} />}
    </>
  );
}
