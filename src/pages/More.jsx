import { Link } from 'react-router-dom';
import { useAuth } from '../context/Auth.jsx';
import { useTitle } from '../lib/hooks.js';
import { Icon } from '../components/ui.jsx';
import LsCoin from '../components/LsCoin.jsx';

export default function More() {
  useTitle('Ещё');
  const { profile, isAdmin } = useAuth();
  const items = [
    { to: '/review', icon: 'refresh', title: 'Повторение', text: 'Ошибки и слова, которые стоит повторить' },
    { to: '/dashboard', icon: 'chart', title: 'Кабинет', text: 'Статистика, прогресс и результаты' },
    { to: '/plan', icon: 'clock', title: 'План обучения', text: 'Слова каждый день, грамматика через день' },
    { to: '/levels', icon: 'layers', title: 'Уровни', text: 'Все уровни и вступительные тесты' },
    { to: '/vocabulary', icon: 'book', title: 'Словарь', text: 'Слова, карточки, избранное' },
    { to: '/ielts', icon: 'trophy', title: 'IELTS', text: 'Reading, Listening, Writing, Speaking' },
    { to: '/shop', coin: true, title: 'Магазин', text: `Ваш баланс: ${profile.ls_balance ?? 0} LS` },
    { to: '/settings', icon: 'settings', title: 'Профиль и настройки', text: 'Имя, ник, Telegram, уведомления' },
    ...(isAdmin ? [{ to: '/admin', icon: 'shield', title: 'Админ-панель', text: 'Рассылки, задания, магазин' }] : []),
  ];
  return (
    <>
      <div className="page-head"><div><h1>Ещё</h1><p className="muted">Все остальные разделы.</p></div></div>
      <div className="grid grid-2 stagger">
        {items.map((it) => (
          <Link key={it.to} to={it.to} className="card card-hover row gap">
            <div className="level-num">{it.coin ? <LsCoin size={28} /> : <Icon name={it.icon} />}</div>
            <div className="grow"><h3 style={{ margin: 0 }}>{it.title}</h3><span className="small muted">{it.text}</span></div>
            <Icon name="arrow" />
          </Link>
        ))}
      </div>
    </>
  );
}
