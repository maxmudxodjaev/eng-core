import { useEffect } from 'react';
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

export default function Layout() {
  const { profile, isAdmin } = useAuth();
  const loc = useLocation();
  const navigate = useNavigate();
  const ROOTS = ['/dashboard', '/levels', '/plan', '/vocabulary', '/ielts', '/friends', '/shop', '/settings', '/admin'];
  useEffect(() => {
    if (!inTelegram || !tg.BackButton) return undefined;
    const back = () => navigate(-1);
    if (ROOTS.includes(loc.pathname)) tg.BackButton.hide(); else { tg.BackButton.show(); tg.BackButton.onClick(back); }
    return () => tg.BackButton.offClick(back);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loc.pathname]);
  const nav = [
    { to: '/dashboard', label: 'Кабинет', icon: 'home', m: true },
    { to: '/plan', label: 'План', icon: 'clock', m: true },
    { to: '/levels', label: 'Уровни', icon: 'layers', m: true },
    { to: '/friends', label: 'Друзья', icon: 'users', m: true },
    { to: '/shop', label: 'Магазин', icon: 'bag', m: true },
    { to: '/vocabulary', label: 'Словарь', icon: 'book' },
    { to: '/ielts', label: 'IELTS', icon: 'trophy' },
    ...(isAdmin ? [{ to: '/admin', label: 'Админ', icon: 'shield' }] : []),
  ];
  return (
    <div className="app">
      <header className="topbar">
        <div className="container topbar-in">
          <Logo to="/dashboard" />
          <nav className="nav-desktop">
            {nav.map((n) => <NavLink key={n.to} to={n.to} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>{n.label}</NavLink>)}
          </nav>
          <div className="row" style={{ gap: 8 }}>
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
        {nav.filter((n) => n.m).map((n) => (
          <NavLink key={n.to} to={n.to} className={({ isActive }) => `nav-m ${isActive ? 'active' : ''}`}>
            <Icon name={n.icon} size={22} /><span>{n.label}</span>
          </NavLink>
        ))}
        <NavLink to="/settings" className={({ isActive }) => `nav-m ${isActive ? 'active' : ''}`}><Icon name="settings" size={22} /><span>Профиль</span></NavLink>
      </nav>
    </div>
  );
}
