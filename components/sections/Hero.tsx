'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle, ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';
import { whatsappUrl } from '@/lib/site';

export function Hero() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
  };
  const item = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 26 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="top"
      className="hero-vignette relative flex min-h-[100svh] items-center overflow-hidden pt-20"
    >
      {/* Sfondo: griglia + bagliori */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid-dark [background-size:56px_56px] opacity-[0.4]" />
        <div className="absolute inset-0 bg-radial-electric" />
        <div className="absolute left-1/2 top-[-10%] h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-electric-600/20 blur-[140px]" />
        <div className="absolute bottom-[-15%] right-[-5%] h-[420px] w-[420px] rounded-full bg-electric-500/10 blur-[120px]" />
      </div>

      {/*
        IMMAGINE/VIDEO HERO:
        Sostituisci il blocco <CarArt /> con la tua immagine o video, ad es.:
        <video autoPlay muted loop playsInline poster="/hero-poster.jpg" className="...">
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        oppure <Image src="/hero.jpg" fill priority className="object-cover" alt="Auto premium" />
      */}

      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item}>
            <span className="eyebrow">
              <Sparkles className="h-3.5 w-3.5" />
              Paintless Dent Repair · Tecnica PDR
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 font-display text-[2.7rem] font-black leading-[1.02] tracking-tight sm:text-6xl lg:text-[4.4rem]"
          >
            Riparazione Ammaccature{' '}
            <span className="text-gradient">Senza Verniciatura</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-lg leading-relaxed subtle sm:text-xl"
          >
            Specialisti nella riparazione di danni da grandine e piccole
            collisioni. Ripristiniamo la tua carrozzeria mantenendo la vernice
            originale — nessuno stucco, valore del veicolo intatto.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap gap-4">
            <a href="#contatti" className="btn-primary">
              Richiedi un preventivo
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <MessageCircle className="h-4 w-4" />
              Contattaci su WhatsApp
            </a>
          </motion.div>

          <motion.ul
            variants={item}
            className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm subtle"
          >
            {[
              'Nessuna verniciatura',
              'Valore auto intatto',
              'Riparazione rapida',
            ].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-electric-500" />
                {t}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Illustrazione auto */}
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative hidden lg:block"
        >
          <CarArt />
        </motion.div>
      </div>

      {/* Indicatore scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute inset-x-0 bottom-7 mx-auto hidden w-max sm:flex"
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-[var(--border)] p-1.5">
          <motion.span
            animate={reduce ? {} : { y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
            className="h-1.5 w-1 rounded-full bg-electric-500"
          />
        </div>
      </motion.div>
    </section>
  );
}

/** Illustrazione vettoriale premium di un'auto (sostituibile con foto reale). */
function CarArt() {
  return (
    <div className="relative">
      <div className="absolute inset-0 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-electric-600/20 to-transparent blur-2xl" />
      <div className="glass rounded-[2.5rem] p-8">
        <svg viewBox="0 0 520 260" className="h-auto w-full" role="img" aria-label="Auto sportiva">
          <defs>
            <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2b2b33" />
              <stop offset="1" stopColor="#0c0c10" />
            </linearGradient>
            <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#0a84ff" stopOpacity="0.55" />
              <stop offset="1" stopColor="#0a84ff" stopOpacity="0.08" />
            </linearGradient>
            <radialGradient id="light" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#9dc4ff" />
              <stop offset="1" stopColor="#0a84ff" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Riflesso pavimento */}
          <ellipse cx="260" cy="232" rx="215" ry="16" fill="#0a84ff" opacity="0.12" />

          {/* Corpo auto */}
          <path
            d="M40 176 C55 150 92 142 120 140 C150 110 200 96 260 96 C320 96 372 112 402 142 C440 146 476 156 486 176 L486 196 C486 202 482 206 476 206 L44 206 C38 206 34 202 34 196 Z"
            fill="url(#body)"
            stroke="#0a84ff"
            strokeOpacity="0.35"
            strokeWidth="1.5"
          />
          {/* Vetri */}
          <path
            d="M150 118 C185 100 235 96 260 100 L268 138 L146 138 C146 130 148 124 150 118 Z"
            fill="url(#glass)"
          />
          <path
            d="M278 100 C320 104 358 118 384 140 L286 140 Z"
            fill="url(#glass)"
          />
          {/* Linea di cintura */}
          <path d="M60 172 L470 172" stroke="#0a84ff" strokeOpacity="0.3" strokeWidth="1.5" />
          {/* Faro */}
          <circle cx="452" cy="168" r="26" fill="url(#light)" />
          <path d="M436 164 L470 164" stroke="#9dc4ff" strokeWidth="3" strokeLinecap="round" />

          {/* Ruote */}
          <g>
            <circle cx="150" cy="206" r="34" fill="#0c0c10" stroke="#26262d" strokeWidth="3" />
            <circle cx="150" cy="206" r="15" fill="#1a1a1f" stroke="#0a84ff" strokeOpacity="0.5" strokeWidth="2" />
            <circle cx="372" cy="206" r="34" fill="#0c0c10" stroke="#26262d" strokeWidth="3" />
            <circle cx="372" cy="206" r="15" fill="#1a1a1f" stroke="#0a84ff" strokeOpacity="0.5" strokeWidth="2" />
          </g>
        </svg>

        <div className="mt-6 flex items-center justify-between rounded-2xl border border-[var(--border)] px-5 py-4">
          <div>
            <p className="text-xs uppercase tracking-widest subtle">Danni riparati</p>
            <p className="font-display text-2xl font-bold text-electric-500">+1.500</p>
          </div>
          <div className="h-8 w-px bg-[var(--border)]" />
          <div>
            <p className="text-xs uppercase tracking-widest subtle">Vernice originale</p>
            <p className="font-display text-2xl font-bold">100%</p>
          </div>
        </div>
      </div>
    </div>
  );
}
