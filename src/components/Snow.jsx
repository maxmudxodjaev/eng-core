import { useEffect, useRef } from 'react';
import { inTelegram } from '../lib/tg.js';

// Мягкий снегопад поверх сайта (canvas). Не мешает кликам, экономит батарею, отключается при reduce-motion.
export default function Snow() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = canvas.getContext('2d');
    let w = 0; let h = 0; let raf = 0; let flakes = [];
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const count = () => Math.round(Math.min(70, Math.max(28, (window.innerWidth * window.innerHeight) / 22000)) * (inTelegram ? 0.8 : 1));
    const make = (top) => ({ x: Math.random() * w, y: top ? -10 : Math.random() * h, r: 1.2 + Math.random() * 3, v: 0.35 + Math.random() * 0.9, d: Math.random() * Math.PI * 2, s: 0.4 + Math.random() * 0.8 });
    const resize = () => {
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr; canvas.style.width = `${w}px`; canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      flakes = Array.from({ length: count() }, () => make(false));
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.d += 0.012 * f.s; f.y += f.v; f.x += Math.sin(f.d) * 0.5;
        if (f.y > h + 10) Object.assign(f, make(true));
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.shadowColor = 'rgba(90,100,120,.55)'; ctx.shadowBlur = 3; ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    const vis = () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(draw); };
    resize(); raf = requestAnimationFrame(draw);
    window.addEventListener('resize', resize); document.addEventListener('visibilitychange', vis);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); document.removeEventListener('visibilitychange', vis); };
  }, []);
  return <canvas ref={ref} className="snow" aria-hidden="true" />;
}
