// Логотип ENG.CORE: буква E со светящейся гирляндой и шапкой Деда Мороза (чистый SVG)
export default function LogoMark({ size = 36 }) {
  return (
    <svg className="logo-svg" width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="ENG.CORE">
      <defs>
        <linearGradient id="lm-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#14917a" /><stop offset="1" stopColor="#062f2c" /></linearGradient>
        <linearGradient id="lm-e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#cfeee6" /></linearGradient>
        <linearGradient id="lm-gold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffd566" /><stop offset="1" stopColor="#f2a622" /></linearGradient>
        <radialGradient id="lm-glow" cx=".3" cy=".2" r=".9"><stop offset="0" stopColor="#fff" stopOpacity=".28" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="64" height="64" rx="17" fill="url(#lm-bg)" />
      <rect width="64" height="64" rx="17" fill="url(#lm-glow)" />
      <g fill="url(#lm-e)">
        <rect x="19" y="19" width="7" height="29" rx="2.2" />
        <rect x="19" y="19" width="26" height="6.4" rx="2.2" />
        <rect x="19" y="41.6" width="26" height="6.4" rx="2.2" />
      </g>
      <rect x="19" y="30.3" width="20" height="6.4" rx="2.2" fill="url(#lm-gold)" />
      <path d="M3 52 Q32 64 61 52" fill="none" stroke="#04211f" strokeWidth="1.4" opacity=".9" />
      {[[13, 56.2, '#ff4d6d'], [25, 59.6, '#ffd566'], [39, 59.6, '#7ee0ff'], [51, 56.2, '#5ff0b0']].map(([x, y, c]) => (
        <g key={x}><circle cx={x} cy={y} r="5" fill={c} opacity=".28" /><circle cx={x} cy={y} r="2.5" fill={c} /></g>
      ))}
      <g fill="#fff" opacity=".9"><circle cx="9" cy="14" r="1" /><circle cx="55" cy="26" r="1.2" /><circle cx="50" cy="40" r=".9" /><path d="M52 10l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1z" /></g>
      <g transform="rotate(-14 24 20)">
        <path d="M20 23 C19.2 13.2 26.2 9 34 11.2 C37.6 12.4 39.6 15.2 41 20 L41 23 Z" fill="#e11d48" />
        <path d="M20 23 C19.2 13.2 26.2 9 34 11.2 C30 12 25 15 23.2 23 Z" fill="#fff" opacity=".25" />
        <rect x="17" y="19.4" width="25" height="5.2" rx="2.6" fill="#04211f" opacity=".25" />
        <rect x="17" y="18.4" width="25" height="5.2" rx="2.6" fill="#fafdfc" />
        <circle cx="40.6" cy="14.4" r="3.1" fill="#fafdfc" />
      </g>
    </svg>
  );
}
