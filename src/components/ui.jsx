import { createContext, useCallback, useContext, useState } from 'react';

const P = {
  home: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',
  book: 'M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2V5zM4 19a2 2 0 012-2h13',
  layers: 'M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5',
  user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z',
  lock: 'M6 11h12v9H6zM8 11V8a4 4 0 018 0v3',
  unlock: 'M6 11h12v9H6zM8 11V8a4 4 0 017.5-2',
  check: 'M5 12l5 5 9-10',
  x: 'M6 6l12 12M18 6L6 18',
  star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z',
  volume: 'M4 9v6h4l5 4V5L8 9H4zM17 8a5 5 0 010 8',
  mic: 'M12 3a3 3 0 00-3 3v6a3 3 0 006 0V6a3 3 0 00-3-3zM6 11a6 6 0 0012 0M12 17v4',
  send: 'M4 12l16-8-6 16-3-7-7-1z',
  sparkles: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  trophy: 'M7 4h10v5a5 5 0 01-10 0V4zM7 6H4v1a3 3 0 003 3M17 6h3v1a3 3 0 01-3 3M12 14v4M8 21h8',
  settings: 'M12 15a3 3 0 100-6 3 3 0 000 6zM19 12a7 7 0 00-.1-1.2l2-1.5-2-3.4-2.4 1a7 7 0 00-2-1.2L14 3h-4l-.4 2.7a7 7 0 00-2 1.2l-2.4-1-2 3.4 2 1.5A7 7 0 005 12c0 .4 0 .8.1 1.2l-2 1.5 2 3.4 2.4-1a7 7 0 002 1.2L10 21h4l.4-2.7a7 7 0 002-1.2l2.4 1 2-3.4-2-1.5c.1-.4.2-.8.2-1.2z',
  search: 'M11 4a7 7 0 100 14 7 7 0 000-14zM21 21l-5-5',
  file: 'M7 3h7l5 5v13H7V3zM14 3v5h5M10 13h6M10 17h6',
  puzzle: 'M10 4a2 2 0 114 0v2h4v4h-2a2 2 0 100 4h2v4h-4v-2a2 2 0 10-4 0v2H6v-4h2a2 2 0 100-4H6V6h4V4z',
  target: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 8a4 4 0 100 8 4 4 0 000-8zM12 12h.01',
  plus: 'M12 5v14M5 12h14',
  edit: 'M4 20h4L19 9l-4-4L4 16v4zM13 7l4 4',
  trash: 'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13',
  telegram: 'M21 4L3 11l6 2 2 6 3-4 5 4 2-15zM9 13l8-6',
  logout: 'M10 4H5v16h5M15 8l4 4-4 4M19 12H9',
  refresh: 'M20 12a8 8 0 10-3 6.2M20 5v7h-7',
  flip: 'M4 8h13l-3-3M20 16H7l3 3',
  chart: 'M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3',
  clock: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2',
  pen: 'M4 20l1-4L17 4l3 3L8 19l-4 1z',
  users: 'M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM2.5 20a6.5 6.5 0 0113 0M16.5 11a3 3 0 100-6M18 14.2a5.5 5.5 0 013.5 5.8',
  bag: 'M5 8h14l-1 12H6L5 8zM9 8V6.5a3 3 0 016 0V8',
  gift: 'M4 11h16v9H4zM3 8h18v3H3zM12 8v12M12 8c-1-4-4-4-4-2s2 2 4 2zM12 8c1-4 4-4 4-2s-2 2-4 2z',
  copy: 'M9 9h10v11H9zM5 15V4h10',
};

export function Icon({ name, size = 20, className = '', ...rest }) {
  return (
    <svg className={`icon ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
      <path d={P[name] || P.file} />
    </svg>
  );
}

export const Spinner = ({ label = 'Загрузка…' }) => (
  <div className="center-box" role="status"><div className="spinner" /><span className="muted">{label}</span></div>
);

export const Empty = ({ icon = 'file', title, text, action }) => (
  <div className="empty">
    <div className="empty-ico"><Icon name={icon} size={28} /></div>
    <h3>{title}</h3>
    {text && <p className="muted">{text}</p>}
    {action}
  </div>
);

export const ErrorBox = ({ error, onRetry }) => (
  <div className="alert alert-error" role="alert">
    <div><strong>Что-то пошло не так.</strong> {error}</div>
    {onRetry && <button className="btn btn-sm btn-ghost" onClick={onRetry}>Повторить</button>}
  </div>
);

export const Progress = ({ value, color, height }) => (
  <div className="progress" style={height ? { height } : null}>
    <div className="progress-bar" style={{ width: `${Math.max(0, Math.min(100, value))}%`, ...(color ? { background: color } : {}) }} />
  </div>
);

export function Async({ state, children, empty }) {
  if (state.loading && !state.data) return <Spinner />;
  if (state.error) return <ErrorBox error={state.error} onRetry={state.reload} />;
  if (empty && (!state.data || (Array.isArray(state.data) && !state.data.length))) return empty;
  return children(state.data);
}

export function Modal({ title, onClose, children, wide }) {
  return (
    <div className="modal-back" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`modal ${wide ? 'modal-wide' : ''}`} role="dialog" aria-modal="true">
        <div className="modal-head"><h3>{title}</h3><button className="icon-btn" onClick={onClose} aria-label="Закрыть"><Icon name="x" /></button></div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

// ---- Toasts ----
const ToastCtx = createContext(() => {});
export const useToast = () => useContext(ToastCtx);
export function ToastProvider({ children }) {
  const [items, setItems] = useState([]);
  const push = useCallback((text, type = 'ok') => {
    const id = Math.random();
    setItems((x) => [...x, { id, text, type }]);
    setTimeout(() => setItems((x) => x.filter((i) => i.id !== id)), 4200);
  }, []);
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="toasts" aria-live="polite">
        {items.map((t) => <div key={t.id} className={`toast toast-${t.type}`}>{t.text}</div>)}
      </div>
    </ToastCtx.Provider>
  );
}
