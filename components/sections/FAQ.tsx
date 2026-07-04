'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Reveal } from '@/components/Reveal';

const faqs = [
  {
    q: 'Quanto dura la riparazione?',
    a: 'Dipende dall’entità del danno: una singola ammaccatura può essere risolta in poche ore, mentre i danni da grandine più estesi possono richiedere 1-2 giorni. Ti indichiamo sempre una tempistica precisa in fase di preventivo.',
  },
  {
    q: 'Serve verniciare?',
    a: 'No. Il metodo PDR (Paintless Dent Repair) lavora la lamiera dall’interno riportandola alla forma originale, senza stucco e senza vernice. La finitura di fabbrica resta perfettamente intatta.',
  },
  {
    q: 'È coperto dall’assicurazione?',
    a: 'In molti casi sì, soprattutto per i danni da grandine con polizza kasko o eventi atmosferici. Possiamo fornirti la documentazione necessaria per la pratica assicurativa.',
  },
  {
    q: 'Quanto costa?',
    a: 'Il costo varia in base al numero, alla dimensione e alla posizione delle ammaccature. In genere è nettamente inferiore rispetto alla carrozzeria tradizionale. Inviaci qualche foto su WhatsApp per un preventivo rapido e gratuito.',
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section">
      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Reveal>
            <span className="eyebrow">FAQ</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading mt-6">
              Domande <span className="text-gradient">frequenti</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-lg subtle">
              Hai altri dubbi? Scrivici su WhatsApp: rispondiamo a ogni domanda
              e ti prepariamo un preventivo su misura.
            </p>
          </Reveal>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.06}>
                <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--glass)] backdrop-blur-md">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-display text-lg font-semibold">
                      {f.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-electric-500/10 text-electric-500"
                    >
                      <Plus className="h-5 w-5" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <p className="px-6 pb-6 leading-relaxed subtle">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
