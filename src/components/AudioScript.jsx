import { useEffect, useState } from 'react';
import { Icon } from './ui.jsx';

// Listening: озвучивание текста через Web Speech API (в браузере, без внешних ключей)
export default function AudioScript({ script }) {
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState(0.9);
  const [show, setShow] = useState(false);
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  useEffect(() => () => { if (supported) window.speechSynthesis.cancel(); }, [supported]);

  const play = () => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(script.replace(/\n+/g, '. '));
    u.lang = 'en-GB'; u.rate = rate;
    u.onend = () => setPlaying(false); u.onerror = () => setPlaying(false);
    setPlaying(true); window.speechSynthesis.speak(u);
  };
  const stop = () => { window.speechSynthesis.cancel(); setPlaying(false); };

  return (
    <div className="card-soft" style={{ marginBottom: 16 }}>
      <div className="audio-card" style={{ margin: 0 }}>
        <button className="btn btn-primary" onClick={playing ? stop : play} disabled={!supported}><Icon name={playing ? 'x' : 'volume'} size={18} />{playing ? 'Остановить' : 'Слушать'}</button>
        <label className="small row gap" style={{ gap: 8 }}>Скорость
          <select className="select" style={{ width: 'auto', padding: '6px 10px' }} value={rate} onChange={(e) => setRate(Number(e.target.value))}>
            <option value={0.7}>Медленно</option><option value={0.9}>Обычно</option><option value={1.1}>Быстро</option>
          </select>
        </label>
        <button className="btn btn-ghost btn-sm" onClick={() => setShow(!show)}>{show ? 'Скрыть текст' : 'Показать текст (после ответа)'}</button>
      </div>
      {!supported && <p className="small bad-text" style={{ marginTop: 10 }}>Ваш браузер не поддерживает озвучивание — откройте текст кнопкой выше.</p>}
      {show && <p style={{ whiteSpace: 'pre-line', marginTop: 14, marginBottom: 0 }} className="muted">{script}</p>}
    </div>
  );
}
