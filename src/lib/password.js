// Оценка надёжности пароля: score 0..4
const COMMON = ['password', '12345678', '123456789', 'qwertyui', 'qwerty123', '11111111', 'iloveyou', 'admin123', 'password1', 'abc12345', 'йцукенгш'];

export const LEVELS = [
  { label: 'Слишком слабый', color: '#dc2626' },
  { label: 'Слабый', color: '#ea580c' },
  { label: 'Средний', color: '#d97706' },
  { label: 'Хороший', color: '#2563eb' },
  { label: 'Надёжный', color: '#16a34a' },
];

export function checkPassword(p = '') {
  const rules = [
    { ok: p.length >= 8, text: 'Минимум 8 символов' },
    { ok: /[a-zа-я]/.test(p) && /[A-ZА-Я]/.test(p), text: 'Заглавные и строчные буквы' },
    { ok: /\d/.test(p), text: 'Цифра' },
    { ok: /[^A-Za-zА-Яа-я0-9]/.test(p), text: 'Спецсимвол (!@#$…)' },
  ];
  let score = rules.filter((r) => r.ok).length;
  if (p.length >= 12 && score >= 3) score = 4;
  if (p.length < 8) score = Math.min(score, 1);
  if (COMMON.some((c) => p.toLowerCase().includes(c)) || /^(.)\1+$/.test(p)) score = Math.min(score, 1);
  if (!p) score = 0;
  return { score, rules, ...LEVELS[score], valid: p.length >= 8 && score >= 2 };
}
