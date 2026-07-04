import { Reveal } from '@/components/Reveal';
import { PhoneCall, SearchCheck, Hammer, KeyRound } from 'lucide-react';

const steps = [
  {
    icon: PhoneCall,
    title: 'Contatto',
    text: 'Scrivici su WhatsApp con qualche foto del danno per un primo riscontro.',
  },
  {
    icon: SearchCheck,
    title: 'Valutazione danno',
    text: 'Analizziamo l’ammaccatura e ti forniamo un preventivo chiaro e rapido.',
  },
  {
    icon: Hammer,
    title: 'Riparazione',
    text: 'Interveniamo con la tecnica PDR, senza vernice né stucco.',
  },
  {
    icon: KeyRound,
    title: 'Consegna',
    text: 'Ritiri la tua auto come nuova, nel minor tempo possibile.',
  },
];

export function HowItWorks() {
  return (
    <section id="come-funziona" className="section">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow">Come funziona</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading mt-6">
              Dalla foto alla consegna in{' '}
              <span className="text-gradient">4 step</span>
            </h2>
          </Reveal>
        </div>

        <div className="relative mt-16">
          {/* Linea di connessione (desktop) */}
          <div className="absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-transparent via-electric-500/40 to-transparent lg:block" />

          <ol className="grid gap-8 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.1}>
                <div className="relative flex flex-col items-center text-center lg:items-start lg:text-left">
                  <div className="relative z-10 grid h-[72px] w-[72px] place-items-center rounded-full border border-electric-500/30 bg-[var(--bg)] text-electric-500 shadow-glow">
                    <s.icon className="h-8 w-8" />
                    <span className="absolute -right-1 -top-1 grid h-7 w-7 place-items-center rounded-full bg-electric-600 font-display text-sm font-bold text-white">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 leading-relaxed subtle">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
