import { useInvites } from '../lib/blitz.js';
import { useEffect, useState } from 'react';
import { NavLink, Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { inTelegram, tg } from '../lib/tg.js';
import { useAuth } from '../context/Auth.jsx';
import { Icon } from './ui.jsx';
import LogoMark from './LogoMark.jsx';
import LsCoin from './LsCoin.jsx';

export const Logo = ({ to = '/' }) => (
  <Link to={to} className="logo" aria-label="ENG.CORE">
    <LogoMark size={38} />
    <span className="logo-text">ENG<span>.CORE</span></span>
  </Link>
);

const NY = Date.parse('2027-01-01T00:00:00+05:00');
export function NyCountdown() {
  const [, tick] = useState(0);
  useEffect(() => { const t = setInterval(() => tick((x) => x + 1), 30000); return () => clearInterval(t); }, []);
  const left = NY - Date.now();
  if (left <= 0) return Date.now() < NY + 4 * 864e5 ? <Link to="/path" className="ny-nav"><span className="ny-ico">🎉</span><span className="ny-txt"><small>С Новым</small><b>годом!</b></span></Link> : null;
  const d = Math.floor(left / 864e5); const h = Math.floor((left % 864e5) / 36e5); const m = Math.floor((left % 36e5) / 6e4);
  return (
    <Link to="/path" className="ny-nav" title="До Нового года">
      <span className="ny-ico">🎄</span>
      <span className="ny-txt"><small>До Нового года</small><b>{d > 0 ? `${d} д ${h} ч` : `${h} ч ${m} мин`}</b></span>
    </Link>
  );
}

export default function Layout() {
  const { profile, isAdmin } = useAuth();
  const loc = useLocation();
  const navigate = useNavigate();
  const ROOTS = ['/path', '/review', '/blitz', '/friends', '/more', '/dashboard', '/levels', '/plan', '/vocabulary', '/ielts', '/shop', '/settings', '/admin'];
  useEffect(() => {
    if (!inTelegram || !tg.BackButton) return undefined;
    const back = () => navigate(-1);
    if (ROOTS.includes(loc.pathname)) tg.BackButton.hide(); else { tg.BackButton.show(); tg.BackButton.onClick(back); }
    return () => tg.BackButton.offClick(back);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loc.pathname]);
  const [invites] = useInvites(true, 10000);
  const hasInvite = invites.length > 0;
  const nav = [
    { to: '/path', label: 'Путь', icon: 'target' },
    { to: '/blitz', label: 'CORE BLITZ', icon: 'sparkles' },
    { to: '/friends', label: 'Друзья', icon: 'users' },
    { to: '/more', label: 'Ещё', icon: 'layers' },
  ];
  return (
    <div className="app">
      <header className="topbar">
        <div className="container topbar-in">
          <Logo to="/path" />
          <nav className="nav-desktop">
            {nav.map((n) => <NavLink key={n.to} to={n.to} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>{n.label}{n.to === '/friends' && hasInvite && <i className="nav-dot" />}</NavLink>)}
          </nav>
          <div className="row top-right">
            <NyCountdown />
            <Link to="/shop" className="ls-chip" title="Ваши LS — обменяйте на подарки"><LsCoin size={20} /><b>{profile?.ls_balance ?? 0}</b></Link>
            <Link to="/settings" className="user-chip" title="Настройки">
              <span className="avatar">{(profile?.name || '?').slice(0, 1).toUpperCase()}</span>
              <span className="user-name">{profile?.name}</span>
            </Link>
          </div>
        </div>
      </header>
      <main className="container page" key={loc.pathname}>
        <Outlet />
      </main>
      <nav className="nav-mobile" aria-label="Навигация">
        {nav.map((n) => (
          <NavLink key={n.to} to={n.to} className={({ isActive }) => `nav-m ${isActive ? 'active' : ''}`}>
            <Icon name={n.icon} size={22} />{n.to === '/friends' && hasInvite && <i className="nav-dot" />}<span>{n.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
