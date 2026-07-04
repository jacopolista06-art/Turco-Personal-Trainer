import { Reveal } from '@/components/Reveal';
import {
  Ban,
  TrendingUp,
  Timer,
  PiggyBank,
  BadgeCheck,
  Wrench,
} from 'lucide-react';

const reasons = [
  { icon: Ban, title: 'Nessuna verniciatura', text: 'Interveniamo senza toccare la vernice originale.' },
  { icon: TrendingUp, title: 'Mantiene il valore dell’auto', text: 'La carrozzeria resta originale al 100%.' },
  { icon: Timer, title: 'Riparazione rapida', text: 'Tempi ridotti rispetto alla carrozzeria classica.' },
  { icon: PiggyBank, title: 'Costi inferiori', text: 'Risparmi rispetto agli interventi tradizionali.' },
  { icon: BadgeCheck, title: 'Risultati professionali', text: 'Finitura impeccabile, come da nuovo.' },
  { icon: Wrench, title: 'Tecniche PDR', text: 'Metodo Paintless Dent Repair certificato.' },
];

export function WhyChoose() {
  return (
    <section className="section">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow">Perché sceglierci</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading mt-6">
              Perché scegliere{' '}
              <span className="text-gradient">AM Technique</span>
            </h2>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.06}>
              <div className="group flex items-start gap-4 rounded-2xl border border-[var(--border)] bg-[var(--glass)] p-6 backdrop-blur-md transition-all duration-400 hover:border-electric-500/40 hover:-translate-y-1">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-electric-500/10 text-electric-500 transition-transform group-hover:scale-110">
                  <r.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold">{r.title}</h3>
                  <p className="mt-1 text-sm subtle">{r.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
