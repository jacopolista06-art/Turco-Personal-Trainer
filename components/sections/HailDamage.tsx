'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { CloudHail, ArrowRight } from 'lucide-react';
import { whatsappHailUrl } from '@/lib/site';

export function HailDamage() {
  const reduce = useReducedMotion();

  return (
    <section className="section">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-electric-500/25 bg-ink-900 p-8 text-white sm:p-14 lg:p-20">
          {/* Sfondo animato */}
          <div className="pointer-events-none absolute inset-0 -z-0">
            <div className="absolute inset-0 bg-grid-dark [background-size:48px_48px] opacity-30" />
            <div className="absolute -left-16 top-0 h-72 w-72 rounded-full bg-electric-600/30 blur-[110px]" />
            <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-electric-500/20 blur-[110px]" />
            {!reduce &&
              Array.from({ length: 14 }).map((_, i) => (
                <motion.span
                  key={i}
                  className="absolute h-6 w-0.5 rounded-full bg-electric-300/40"
                  style={{ left: `${(i * 7 + 5) % 100}%`, top: '-10%' }}
                  animate={{ y: ['0%', '900%'], opacity: [0, 0.8, 0] }}
                  transition={{
                    duration: 2.6 + (i % 4) * 0.4,
                    repeat: Infinity,
                    delay: (i % 7) * 0.35,
                    ease: 'easeIn',
                  }}
                />
              ))}
          </div>

          <div className="relative z-10 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-electric-400/40 bg-electric-500/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-electric-200">
                <CloudHail className="h-4 w-4" />
                Danni da grandine?
              </span>
              <h2 className="mt-6 font-display text-3xl font-black leading-tight sm:text-5xl">
                Controllo grandine{' '}
                <span className="text-electric-400">gratuito</span>
              </h2>
              <p className="mt-5 max-w-xl text-lg text-white/70">
                Dopo una grandinata ogni ammaccatura conta. Prenota subito un
                controllo gratuito: valutiamo i danni e ti diciamo esattamente
                cosa possiamo ripristinare con la tecnica PDR — senza impegno.
              </p>
            </div>

            <div className="flex flex-col gap-4 lg:items-end">
              <a
                href={whatsappHailUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp w-full justify-center sm:w-auto"
              >
                Richiedi il controllo gratuito
                <ArrowRight className="h-4 w-4" />
              </a>
              <p className="text-sm text-white/50">
                Risposta rapida · Nessun costo · Nessun impegno
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
