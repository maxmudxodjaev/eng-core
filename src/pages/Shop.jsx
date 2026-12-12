import { useAuth } from '../context/Auth.jsx';
import { useAsync, useTitle } from '../lib/hooks.js';
import { supabase } from '../lib/supabase.js';
import { api } from '../lib/api.js';
import { Async, Empty, useToast } from '../components/ui.jsx';
import LsCoin from '../components/LsCoin.jsx';
import { useState } from 'react';

const STATUS = { new: ['В обработке', 'badge-amber'], done: ['Выдан', 'badge-green'], cancelled: ['Отменён', 'badge-gray'] };
const REASON = { exercise: 'Правильный ответ', purchase: 'Покупка', refund: 'Возврат', admin: 'От администратора' };

export default function Shop() {
  useTitle('Магазин');
  const { profile, refresh } = useAuth();
  const toast = useToast();
  const [busy, setBusy] = useState('');
  const state = useAsync(async () => {
    const [items, orders, ledger] = await Promise.all([
      supabase.from('shop_items').select('*').eq('active', true).order('position').order('price'),
      supabase.from('shop_orders').select('*').eq('user_id', profile.id).order('created_at', { ascending: false }).limit(20),
      supabase.from('ls_ledger').select('*').eq('user_id', profile.id).order('created_at', { ascending: false }).limit(8),
    ]);
    const err = items.error || orders.error || ledger.error;
    if (err) throw new Error(`${err.message}. Выполните supabase/update-3.sql в Supabase`);
    return { items: items.data, orders: orders.data, ledger: ledger.data };
  }, [profile.id]);

  const buy = async (it) => {
    if (!confirm(`Купить «${it.title}» за ${it.price} LS?`)) return;
    setBusy(it.id);
    try {
      const { data, error } = await supabase.rpc('buy_item', { p_item: it.id });
      if (error) throw new Error(error.message);
      api('/shop/notify', { orderId: data.order_id }).catch(() => {});
      toast('Заказ оформлен! Администратор свяжется с вами 🎁');
      await refresh(); state.reload();
    } catch (e) { toast(e.message, 'err'); }
    setBusy('');
  };

  return (
    <>
      <div className="page-head">
        <div><h1>Магазин</h1><p className="muted">Получайте LS за правильные ответы и обменивайте на подарки.</p></div>
        <div className="ls-balance"><LsCoin size={34} /><div><span>Ваш баланс</span><b>{profile.ls_balance ?? 0} LS</b></div></div>
      </div>

      <div className="alert alert-info mb"><div><b>Как заработать LS:</b> за каждое правильно решённое задание вы получаете <b>1–2 LS</b> (за простые вопросы 1 LS, за сложные — ввод и составление ответа — 2 LS). Каждое задание засчитывается один раз.</div></div>

      <Async state={state}>
        {({ items, orders, ledger }) => (
          <>
            {items.length === 0
              ? <Empty icon="gift" title="Магазин скоро откроется" text="Администратор ещё не добавил подарки. Копите LS!" />
              : (
                <div className="grid grid-3">
                  {items.map((it) => {
                    const out = it.stock !== null && it.stock <= 0;
                    const can = (profile.ls_balance ?? 0) >= it.price && !out;
                    return (
                      <div className="card shop-card" key={it.id}>
                        <div className="shop-emoji">{it.emoji || '🎁'}</div>
                        <h3>{it.title}</h3>
                        <p className="muted small grow">{it.description}</p>
                        <div className="row between gap">
                          <span className="ls-pill big"><LsCoin size={20} />{it.price}</span>
                          {it.stock !== null && <span className="small muted">{out ? 'Нет в наличии' : `Осталось ${it.stock}`}</span>}
                        </div>
                        <button className="btn btn-primary btn-block mt" disabled={!can || busy === it.id} onClick={() => buy(it)}>
                          {out ? 'Закончилось' : can ? 'Обменять' : `Не хватает ${it.price - (profile.ls_balance ?? 0)} LS`}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}

            <div className="grid grid-2 mt">
              <div className="card">
                <h3>Мои заказы</h3>
                {orders.length === 0 ? <p className="muted small">Заказов пока нет.</p> : orders.map((o) => (
                  <div className="row between gap" key={o.id} style={{ padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                    <div className="grow"><b>{o.item_title}</b><div className="small muted">{new Date(o.created_at).toLocaleDateString('ru-RU')} · {o.price} LS</div></div>
                    <span className={`badge ${STATUS[o.status][1]}`}>{STATUS[o.status][0]}</span>
                  </div>
                ))}
              </div>
              <div className="card">
                <h3>Последние начисления</h3>
                {ledger.length === 0 ? <p className="muted small">Решайте задания — LS появятся здесь.</p> : ledger.map((l) => (
                  <div className="row between gap" key={l.id} style={{ padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                    <span>{REASON[l.reason] || l.reason}</span>
                    <b style={{ color: l.amount > 0 ? 'var(--green)' : 'var(--red)' }}>{l.amount > 0 ? '+' : ''}{l.amount} LS</b>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </Async>
    </>
  );
}
