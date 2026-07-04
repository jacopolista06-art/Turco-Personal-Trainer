import { Reveal } from '@/components/Reveal';
import { Target, Gauge, Wrench, Award } from 'lucide-react';

const pillars = [
  {
    icon: Award,
    title: 'Esperienza',
    text: 'Anni di interventi PDR su ogni tipologia di veicolo e di danno.',
  },
  {
    icon: Target,
    title: 'Precisione',
    text: 'Ogni ammaccatura lavorata a regola d’arte, millimetro dopo millimetro.',
  },
  {
    icon: Wrench,
    title: 'Tecniche PDR',
    text: 'Attrezzatura professionale e metodo Paintless Dent Repair.',
  },
  {
    icon: Gauge,
    title: 'Zero stucco e vernice',
    text: 'Risultati impeccabili mantenendo la finitura originale di fabbrica.',
  },
];

export function About() {
  return (
    <section id="chi-siamo" className="section">
      <div className="container-x grid gap-14 lg:grid-cols-2 lg:items-center">
        <div>
          <Reveal>
            <span className="eyebrow">Chi siamo</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading mt-6">
              L’arte di riparare{' '}
              <span className="text-gradient">senza verniciare</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed subtle">
              <strong className="text-[var(--fg)]">AM Technique</strong> è
              specializzata nella riparazione di ammaccature con tecnica PDR
              (Paintless Dent Repair). Interveniamo dall’interno della
              carrozzeria per riportare la lamiera alla forma originale, senza
              mai alterare la vernice di fabbrica.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-4 text-lg leading-relaxed subtle">
              Il risultato è un veicolo come nuovo, in tempi ridotti e con costi
              inferiori rispetto alla carrozzeria tradizionale — senza stucco,
              senza vernice, senza perdita di valore.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div className="card group h-full hover:-translate-y-1 hover:border-electric-500/40 hover:shadow-card">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-electric-500/10 text-electric-500 transition-transform group-hover:scale-110">
                  <p.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed subtle">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
