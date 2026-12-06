import { useState } from 'react';
import { checkPassword } from '../lib/password.js';

const Eye = ({ off }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" />{off && <path d="M4 4l16 16" />}
  </svg>
);

// Поле пароля с показом/скрытием и индикатором надёжности
export default function PasswordField({ id, label = 'Пароль', value, onChange, meter = false, autoComplete = 'current-password' }) {
  const [show, setShow] = useState(false);
  const r = checkPassword(value);
  return (
    <div className="field">
      <label className="label" htmlFor={id}>{label}</label>
      <div className="pw-wrap">
        <input id={id} className="input input-lg" type={show ? 'text' : 'password'} value={value} onChange={(e) => onChange(e.target.value)} placeholder="••••••••" autoComplete={autoComplete} maxLength={72} />
        <button type="button" className="pw-eye" onClick={() => setShow(!show)} aria-label={show ? 'Скрыть пароль' : 'Показать пароль'}><Eye off={show} /></button>
      </div>
      {meter && (
        <div className="pw-meter" aria-live="polite">
          <div className="pw-bars">{[1, 2, 3, 4].map((i) => <span key={i} style={{ background: value && r.score >= i ? r.color : undefined }} />)}</div>
          <div className="row between small"><span style={{ color: value ? r.color : 'var(--muted)', fontWeight: 600 }}>{value ? r.label : 'Введите пароль'}</span><span className="muted">{value.length}/72</span></div>
          <ul className="pw-rules">{r.rules.map((x) => <li key={x.text} className={x.ok ? 'ok' : ''}><i>{x.ok ? '✓' : '○'}</i>{x.text}</li>)}</ul>
        </div>
      )}
    </div>
  );
}
