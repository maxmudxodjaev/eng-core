import { useEffect, useRef, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/Auth.jsx';
import { Logo } from '../components/Layout.jsx';
import PasswordField from '../components/PasswordField.jsx';
import { Icon, Spinner } from '../components/ui.jsx';
import { checkPassword } from '../lib/password.js';
import { useTitle } from '../lib/hooks.js';
import { inTelegram } from '../lib/tg.js';

const LEVELS = ['Beginner', 'Elementary', 'Pre-Intermediate', 'Intermediate', 'Upper-Intermediate', 'Advanced', 'IELTS'];

function Setup() {
  return (
    <div className="container page">
      <div className="card" style={{ maxWidth: 680, margin: '40px auto' }}>
        <h2>Осталось подключить Supabase</h2>
        <p className="muted">Не найдены переменные окружения. Сделайте три шага:</p>
        <ol className="md" style={{ paddingLeft: '1.2em' }}>
          <li>Скопируйте <code>.env.example</code> в <code>.env</code> и впишите <code>VITE_SUPABASE_URL</code> и <code>VITE_SUPABASE_ANON_KEY</code>.</li>
          <li>В Supabase выполните <code>supabase/schema.sql</code> и отключите Confirm email (Authentication → Sign In / Providers → Email).</li>
          <li>Выполните <code>npm run seed</code> и перезапустите <code>npm run dev</code>.</li>
        </ol>
        <p className="small muted">Подробнее — в README.md.</p>
      </div>
    </div>
  );
}

export default function Landing() {
  useTitle('');
  const { configured, user, loading, signUp, signIn, tgLogin } = useAuth();
  const nav = useNavigate();
  const [mode, setMode] = useState('signup');
  const [login, setLogin] = useState('');
  const [pass, setPass] = useState('');
  const [pass2, setPass2] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [tgErr, setTgErr] = useState('');
  const [skipTg, setSkipTg] = useState(false);
  const tried = useRef(false);
  const runTg = () => { setTgErr(''); tgLogin().catch((e) => setTgErr(e.message)); };
  useEffect(() => { if (inTelegram && configured && !user && !tried.current) { tried.current = true; runTg(); } /* eslint-disable-next-line */ }, [configured, user]);

  if (!configured) return <Setup />;
  if (loading && !user) return <Spinner />;
  if (user) return <Navigate to="/dashboard" replace />;

  if (inTelegram && !skipTg) {
    return (
      <div className="center-box" style={{ minHeight: '100vh' }}>
        <Logo />
        {!tgErr ? <><div className="spinner" /><p className="muted">Входим через Telegram…</p></> : (
          <div style={{ maxWidth: 360, textAlign: 'center' }}>
            <div className="alert alert-error" style={{ marginBottom: 14 }}>{tgErr}</div>
            <button className="btn btn-primary" onClick={() => { tried.current = true; runTg(); }}>Повторить</button>{' '}
            <button className="btn btn-ghost" onClick={() => setSkipTg(true)}>Войти по паролю</button>
          </div>
        )}
      </div>
    );
  }

  const up = mode === 'signup';
  const pw = checkPassword(pass);
  const loginOk = /^[a-zA-Z0-9_.-]{3,24}$/.test(login.trim());
  const canSubmit = loginOk && (up ? pw.valid && pass === pass2 : pass.length > 0);

  const submit = async (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    setBusy(true); setErr('');
    try { await (up ? signUp(login, pass) : signIn(login, pass)); nav('/dashboard'); } catch (x) { setErr(x.message); setBusy(false); }
  };

  return (
    <div className="landing">
      <div className="container">
        <div className="landing-nav"><Logo /><span className="badge">Beginner → IELTS</span></div>
        <section className="hero">
          <div className="fade-up">
            <span className="badge"><Icon name="sparkles" size={14} />AI-репетитор в каждой теме</span>
            <h1 style={{ marginTop: 16 }}>Английский от нуля до <span>IELTS</span> — в одном месте</h1>
            <p className="lead">7 уровней, грамматика, словарь, чтение, логика и практика. Выбирайте любой уровень — без прохождения предыдущих. Создайте аккаунт, и прогресс сохранится на любом устройстве.</p>
            <div className="levels-strip">{LEVELS.map((l) => <span key={l} className="badge badge-gray">{l}</span>)}</div>
            <div className="stats-row">
              <div><b>1500+</b><span>заданий</span></div>
              <div><b>400+</b><span>слов с транскрипцией</span></div>
              <div><b>7</b><span>уровней</span></div>
            </div>
          </div>
          <form className="card signup fade-up" onSubmit={submit} noValidate>
            <div className="tabs auth-tabs" role="tablist">
              <button type="button" role="tab" aria-selected={up} className={`tab ${up ? 'active' : ''}`} onClick={() => { setMode('signup'); setErr(''); }}>Регистрация</button>
              <button type="button" role="tab" aria-selected={!up} className={`tab ${!up ? 'active' : ''}`} onClick={() => { setMode('signin'); setErr(''); }}>Вход</button>
            </div>
            <h2 style={{ marginTop: 18 }}>{up ? 'Создать аккаунт' : 'С возвращением!'}</h2>
            <p className="muted">{up ? 'Придумайте логин и пароль — почта не нужна.' : 'Войдите, чтобы продолжить обучение.'}</p>
            <div className="field">
              <label className="label" htmlFor="login">Логин</label>
              <input id="login" className="input input-lg" value={login} onChange={(e) => setLogin(e.target.value)} placeholder="например, alice_2025" maxLength={24} autoFocus autoCapitalize="off" autoComplete="username" spellCheck="false" />
              {up && login && !loginOk && <div className="small bad-text" style={{ marginTop: 6 }}>3–24 символа: латиница, цифры, _ . -</div>}
            </div>
            <PasswordField id="pass" value={pass} onChange={setPass} meter={up} autoComplete={up ? 'new-password' : 'current-password'} />
            {up && <PasswordField id="pass2" label="Повторите пароль" value={pass2} onChange={setPass2} autoComplete="new-password" />}
            {up && pass2 && pass !== pass2 && <div className="small bad-text" style={{ margin: '-6px 0 12px' }}>Пароли не совпадают</div>}
            {err && <div className="alert alert-error" style={{ marginBottom: 14 }}>{err}</div>}
            <button className="btn btn-primary btn-lg btn-block" disabled={busy || !canSubmit}>{busy ? 'Подождите…' : up ? 'Создать аккаунт' : 'Войти'}<Icon name="arrow" size={18} /></button>
            <p className="small muted" style={{ marginTop: 14, marginBottom: 0 }}>{up ? 'Уже есть аккаунт? ' : 'Нет аккаунта? '}<button type="button" className="link-btn" onClick={() => { setMode(up ? 'signin' : 'signup'); setErr(''); }}>{up ? 'Войти' : 'Зарегистрироваться'}</button></p>
          </form>
        </section>
        <section className="features stagger">
          {[
            ['sparkles', 'AI объясняет тему', 'Простыми словами, с учётом вашего уровня. Можно задавать вопросы и разбирать ошибки.'],
            ['target', '20–25 заданий в теме', 'Multiple Choice, Fill in the Blanks, Sentence Building, Matching, Reading и другие.'],
            ['lock', 'Любой уровень — по тесту', 'Не нужно проходить всё подряд: сдайте вступительный тест нужного уровня и учитесь там.'],
          ].map(([i, t, d]) => (
            <div className="card feature card-hover" key={t}><div className="ico"><Icon name={i} /></div><h3>{t}</h3><p className="muted" style={{ margin: 0 }}>{d}</p></div>
          ))}
        </section>
      </div>
    </div>
  );
}
