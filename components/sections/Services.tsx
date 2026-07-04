import { Reveal } from '@/components/Reveal';
import {
  CloudHail,
  ParkingCircle,
  CarFront,
  Paintbrush,
  FileClock,
  Bike,
} from 'lucide-react';

const services = [
  {
    icon: CloudHail,
    title: 'Danni da grandine',
    text: 'Rimozione di ammaccature multiple su cofano, tetto e portiere causate dalla grandine.',
  },
  {
    icon: ParkingCircle,
    title: 'Ammaccature da parcheggio',
    text: 'Piccoli bozzi e ammaccature quotidiane eliminati senza toccare la vernice.',
  },
  {
    icon: CarFront,
    title: 'Collisioni leggere',
    text: 'Ripristino di danni da urti minori su auto, moto e veicoli commerciali.',
  },
  {
    icon: Paintbrush,
    title: 'Ripristino senza verniciatura',
    text: 'Tecnica PDR che mantiene intatta la finitura originale di fabbrica.',
  },
  {
    icon: Bike,
    title: 'Auto, moto e commerciali',
    text: 'Interventi su ogni tipologia di veicolo, dalle utilitarie ai furgoni.',
  },
  {
    icon: FileClock,
    title: 'Preventivi rapidi',
    text: 'Valutazione veloce e trasparente del danno, direttamente su WhatsApp.',
  },
];

export function Services() {
  return (
    <section id="servizi" className="section bg-[var(--bg-soft)]">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow">I nostri servizi</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading mt-6">
              Soluzioni complete per la tua{' '}
              <span className="text-gradient">carrozzeria</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-lg subtle">
              Interventi rapidi e professionali per ogni tipo di ammaccatura,
              con la garanzia del metodo PDR.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <div className="card group relative h-full overflow-hidden hover:-translate-y-1.5 hover:border-electric-500/40 hover:shadow-card">
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-electric-500/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-electric-500/10 text-electric-500 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                  <s.icon className="h-7 w-7" />
                </span>
                <h3 className="mt-6 font-display text-xl font-bold">{s.title}</h3>
                <p className="mt-3 leading-relaxed subtle">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
