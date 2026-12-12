// Логотип ENG.CORE: буква E в шапке Деда Мороза (чистый SVG, без картинок)
export default function LogoMark({ size = 36 }) {
  return (
    <svg className="logo-svg" width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="ENG.CORE">
      <defs>
        <linearGradient id="lg-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3b414f" /><stop offset="1" stopColor="#12151a" /></linearGradient>
        <linearGradient id="lg-e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#d9dde4" /></linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#lg-bg)" />
      <circle cx="52" cy="10" r="14" fill="#fff" opacity=".06" />
      <g fill="url(#lg-e)">
        <rect x="19" y="17" width="7" height="30" rx="2" />
        <rect x="19" y="17" width="26" height="6.5" rx="2" />
        <rect x="19" y="29" width="20" height="6.5" rx="2" />
        <rect x="19" y="40.5" width="26" height="6.5" rx="2" />
      </g>
      <g fill="#fff" opacity=".85"><circle cx="9" cy="42" r="1.1" /><circle cx="54" cy="50" r="1.3" /><circle cx="48" cy="30" r="1" /><circle cx="12" cy="54" r="1" /></g>
      <g transform="rotate(-14 24 18)">
        <path d="M20 21 C19.2 11.2 26.2 7 34 9.2 C37.6 10.4 39.6 13.2 41 18 L41 21 Z" fill="#e63946" />
        <path d="M20 21 C19.2 11.2 26.2 7 34 9.2 C30 10 25 13 23.2 21 Z" fill="#fff" opacity=".22" />
        <rect x="17" y="17.6" width="25" height="5.2" rx="2.6" fill="#0b0d11" opacity=".28" />
        <rect x="17" y="16.6" width="25" height="5.2" rx="2.6" fill="#fafbfc" />
        <circle cx="40.6" cy="12.6" r="3.1" fill="#fafbfc" />
      </g>
    </svg>
  );
}
