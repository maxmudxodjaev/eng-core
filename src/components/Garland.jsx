import { useEffect, useState } from 'react';

const UNIT = 110;
// Бусины на провисающем проводе: [x, y] точки параболы
const BULBS = [[22, 9.8], [44, 12.6], [66, 12.6], [88, 9.8]];

// Новогодняя гирлянда: мерцающие разноцветные лампочки по верхнему краю экрана
export default function Garland() {
  const [n, setN] = useState(() => Math.ceil((typeof window === 'undefined' ? 1200 : window.innerWidth) / UNIT) + 1);
  useEffect(() => {
    const f = () => setN(Math.ceil(window.innerWidth / UNIT) + 1);
    window.addEventListener('resize', f);
    return () => window.removeEventListener('resize', f);
  }, []);
  return (
    <div className="garland" aria-hidden="true">
      <div className="garland-row">
        {Array.from({ length: n }, (_, u) => (
          <svg key={u} width={UNIT} height="34" viewBox={`0 0 ${UNIT} 34`}>
            <path d="M0 4 Q55 22 110 4" fill="none" stroke="#0b2f2b" strokeWidth="1.6" />
            {BULBS.map(([x, y], i) => (
              <g key={i} className={`gb gb${(u * 4 + i) % 5}`}>
                <rect x={x - 2} y={y - 1} width="4" height="4" rx="1" fill="#0b2f2b" />
                <path d={`M${x - 3.4} ${y + 3} Q${x - 4.2} ${y + 11} ${x} ${y + 12.5} Q${x + 4.2} ${y + 11} ${x + 3.4} ${y + 3} Z`} fill="currentColor" />
                <ellipse cx={x - 1.2} cy={y + 6} rx="0.9" ry="2" fill="#fff" opacity=".55" />
              </g>
            ))}
          </svg>
        ))}
      </div>
    </div>
  );
}
