// Аксель — учитель-аксолотль (оригинальный персонаж ENG.CORE). Моргает, машет жабрами, «говорит» и показывает указкой.
export default function Mascot({ talking = false, size = 170, mood = 'happy' }) {
  return (
    <svg className={`mascot ${talking ? 'talking' : ''}`} width={size} height={size} viewBox="0 0 200 200" role="img" aria-label="Аксель, учитель">
      <defs>
        <radialGradient id="mx-skin" cx=".4" cy=".3" r=".9"><stop offset="0" stopColor="#ffd1de" /><stop offset="1" stopColor="#ff9db8" /></radialGradient>
        <linearGradient id="mx-gill" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ff5f8f" /><stop offset="1" stopColor="#ff9aa8" /></linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="52" ry="7" fill="#000" opacity=".2" />
      <g className="mx-body">
        {/* хвост */}
        <path d="M150 150 C185 150 192 120 178 108 C176 130 165 138 148 138 Z" fill="url(#mx-skin)" />
        {/* жабры */}
        <g className="mx-gills-l" style={{ transformOrigin: '52px 84px' }}>
          <ellipse cx="30" cy="62" rx="20" ry="6" fill="url(#mx-gill)" transform="rotate(-35 30 62)" />
          <ellipse cx="24" cy="82" rx="21" ry="6" fill="url(#mx-gill)" />
          <ellipse cx="30" cy="102" rx="20" ry="6" fill="url(#mx-gill)" transform="rotate(35 30 102)" />
        </g>
        <g className="mx-gills-r" style={{ transformOrigin: '148px 84px' }}>
          <ellipse cx="170" cy="62" rx="20" ry="6" fill="url(#mx-gill)" transform="rotate(35 170 62)" />
          <ellipse cx="176" cy="82" rx="21" ry="6" fill="url(#mx-gill)" />
          <ellipse cx="170" cy="102" rx="20" ry="6" fill="url(#mx-gill)" transform="rotate(-35 170 102)" />
        </g>
        {/* тело и лапки */}
        <ellipse cx="100" cy="140" rx="48" ry="40" fill="url(#mx-skin)" />
        <ellipse cx="100" cy="148" rx="30" ry="26" fill="#ffe9ef" />
        <ellipse cx="68" cy="176" rx="14" ry="7" fill="#ff9db8" />
        <ellipse cx="132" cy="176" rx="14" ry="7" fill="#ff9db8" />
        {/* голова */}
        <ellipse cx="100" cy="86" rx="62" ry="50" fill="url(#mx-skin)" />
        <circle cx="64" cy="102" r="9" fill="#ff7fa3" opacity=".45" />
        <circle cx="136" cy="102" r="9" fill="#ff7fa3" opacity=".45" />
        {/* очки */}
        <g fill="none" stroke="#0e5246" strokeWidth="3.5">
          <circle cx="76" cy="86" r="16" /><circle cx="124" cy="86" r="16" /><path d="M92 86 Q100 80 108 86" />
        </g>
        <g fill="#ffffff" opacity=".35"><circle cx="76" cy="86" r="15" /><circle cx="124" cy="86" r="15" /></g>
        {/* глаза */}
        <g className="mx-eyes">
          <circle cx="76" cy="87" r="6.5" fill="#1b2320" /><circle cx="124" cy="87" r="6.5" fill="#1b2320" />
          <circle cx="78.5" cy="84.5" r="2.2" fill="#fff" /><circle cx="126.5" cy="84.5" r="2.2" fill="#fff" />
        </g>
        {/* рот */}
        {mood === 'happy' && <path className="mx-mouth-s" d="M86 112 Q100 124 114 112" fill="none" stroke="#b83b62" strokeWidth="3.5" strokeLinecap="round" />}
        <ellipse className="mx-mouth" cx="100" cy="115" rx="9" ry="6" fill="#b83b62" />
        {/* шапка Деда Мороза */}
        <g transform="rotate(-12 100 40)">
          <path d="M66 52 C66 20 96 8 122 26 C132 34 134 44 134 52 Z" fill="#e11d48" />
          <rect x="60" y="46" width="80" height="14" rx="7" fill="#fafdfc" />
          <circle cx="128" cy="24" r="9" fill="#fafdfc" />
        </g>
      </g>
      {/* указка */}
      <g className="mx-pointer" style={{ transformOrigin: '150px 150px' }}>
        <ellipse cx="148" cy="148" rx="11" ry="9" fill="#ff9db8" />
        <line x1="150" y1="146" x2="190" y2="92" stroke="#c98a4b" strokeWidth="5" strokeLinecap="round" />
        <circle cx="191" cy="90" r="5" fill="#e11d48" />
      </g>
    </svg>
  );
}
