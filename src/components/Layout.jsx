import { useInvites } from '../lib/blitz.js';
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
    { to: '/review', label: 'Повторение', icon: 'refresh' },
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
        {nav.map((n) => (
          <NavLink key={n.to} to={n.to} className={({ isActive }) => `nav-m ${isActive ? 'active' : ''}`}>
            <Icon name={n.icon} size={22} />{n.to === '/friends' && hasInvite && <i className="nav-dot" />}<span>{n.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
