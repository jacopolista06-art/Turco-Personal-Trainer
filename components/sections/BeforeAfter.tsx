'use client';

import { useRef, useState, useCallback } from 'react';
import { Reveal } from '@/components/Reveal';
import { MoveHorizontal } from 'lucide-react';

/**
 * Slider comparativo Prima / Dopo.
 * Sostituisci gli SVG segnaposto con le tue foto reali:
 * <img src="/before.jpg" .../> e <img src="/after.jpg" .../>.
 */
export function BeforeAfter() {
  return (
    <section id="prima-dopo" className="section bg-[var(--bg-soft)]">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow">Prima e Dopo</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading mt-6">
              Il risultato <span className="text-gradient">parla da solo</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-lg subtle">
              Trascina il cursore per confrontare la carrozzeria prima e dopo il
              nostro intervento PDR.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="mx-auto mt-14 max-w-4xl">
            <CompareSlider />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function CompareSlider() {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const setFromClientX = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, pct)));
  }, []);

  const onDown = (clientX: number) => {
    dragging.current = true;
    setFromClientX(clientX);
  };

  return (
    <div
      ref={ref}
      className="relative aspect-[16/10] w-full cursor-ew-resize select-none overflow-hidden rounded-3xl border border-[var(--border)] shadow-card"
      onMouseDown={(e) => onDown(e.clientX)}
      onMouseMove={(e) => dragging.current && setFromClientX(e.clientX)}
      onMouseUp={() => (dragging.current = false)}
      onMouseLeave={() => (dragging.current = false)}
      onTouchStart={(e) => onDown(e.touches[0].clientX)}
      onTouchMove={(e) => setFromClientX(e.touches[0].clientX)}
      role="slider"
      aria-label="Confronto prima e dopo"
      aria-valuenow={Math.round(pos)}
      aria-valuemin={0}
      aria-valuemax={100}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') setPos((p) => Math.max(0, p - 4));
        if (e.key === 'ArrowRight') setPos((p) => Math.min(100, p + 4));
      }}
    >
      {/* DOPO (sotto) */}
      <PlaceholderPanel label="DOPO" variant="after" />

      {/* PRIMA (sopra, ritagliato) */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <PlaceholderPanel label="PRIMA" variant="before" />
      </div>

      {/* Maniglia */}
      <div
        className="absolute inset-y-0 z-10 w-0.5 bg-white/90 shadow-[0_0_20px_rgba(10,132,255,0.6)]"
        style={{ left: `${pos}%` }}
      >
        <div className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/40 bg-electric-600 text-white shadow-glow">
          <MoveHorizontal className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}

function PlaceholderPanel({
  label,
  variant,
}: {
  label: string;
  variant: 'before' | 'after';
}) {
  const before = variant === 'before';
  return (
    <div className="absolute inset-0">
      <svg viewBox="0 0 800 500" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`bg-${variant}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={before ? '#1a1a1f' : '#0b1b33'} />
            <stop offset="1" stopColor="#050506" />
          </linearGradient>
        </defs>
        <rect width="800" height="500" fill={`url(#bg-${variant})`} />
        {/* superficie carrozzeria */}
        <rect x="80" y="150" width="640" height="220" rx="24" fill="#101014" stroke="#0a84ff" strokeOpacity="0.2" />
        <path d="M110 250 H690" stroke="#0a84ff" strokeOpacity="0.15" strokeWidth="2" />
        {/* ammaccature solo nel "prima" */}
        {before &&
          [
            [220, 220],
            [340, 300],
            [460, 210],
            [560, 290],
            [400, 250],
            [300, 250],
          ].map(([cx, cy], i) => (
            <ellipse
              key={i}
              cx={cx}
              cy={cy}
              rx="18"
              ry="12"
              fill="#000"
              opacity="0.5"
            />
          ))}
        {!before && (
          <path
            d="M360 250 l25 25 l55 -60"
            stroke="#0a84ff"
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
      <span
        className={`absolute top-4 ${
          before ? 'left-4' : 'right-4'
        } rounded-full px-3 py-1 text-xs font-bold tracking-widest ${
          before
            ? 'bg-black/60 text-white'
            : 'bg-electric-600 text-white'
        }`}
      >
        {label}
      </span>
    </div>
  );
}
