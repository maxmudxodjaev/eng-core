// Монета LS — внутренняя валюта ENG.CORE
export default function LsCoin({ size = 20 }) {
  return (
    <svg className="ls-coin" width={size} height={size} viewBox="0 0 32 32" role="img" aria-label="LS">
      <defs>
        <linearGradient id="ls-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fde68a" /><stop offset=".55" stopColor="#f2b84b" /><stop offset="1" stopColor="#c98a1c" /></linearGradient>
      </defs>
      <circle cx="16" cy="16" r="15" fill="url(#ls-g)" />
      <circle cx="16" cy="16" r="11.5" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1.2" />
      <text x="16" y="20.4" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight="800" fontSize="11.5" fill="#7a4e08">LS</text>
    </svg>
  );
}
