import { Reveal } from '@/components/Reveal';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Marco R.',
    role: 'Audi A4 · Danni da grandine',
    text: 'Auto piena di bozzi dopo la grandinata. L’hanno riportata come nuova, senza verniciare nulla. Lavoro impeccabile e velocissimo.',
  },
  {
    name: 'Giulia F.',
    role: 'Fiat 500 · Ammaccatura parcheggio',
    text: 'Bozzo sulla portiera che mi disperava. In poche ore è sparito completamente. Prezzo onesto e grande professionalità.',
  },
  {
    name: 'Luca M.',
    role: 'BMW Serie 3 · Collisione leggera',
    text: 'Temevo di dover verniciare mezza fiancata. Con la tecnica PDR hanno risolto tutto mantenendo la vernice originale. Consigliatissimi.',
  },
];

export function Testimonials() {
  return (
    <section className="section bg-[var(--bg-soft)]">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow">Testimonianze</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading mt-6">
              La fiducia dei nostri{' '}
              <span className="text-gradient">clienti</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-5 flex items-center justify-center gap-2 subtle">
              <span className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-electric-500 text-electric-500" />
                ))}
              </span>
              <span className="text-sm font-medium">5.0 · Clienti soddisfatti</span>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.08}>
              <figure className="card flex h-full flex-col hover:border-electric-500/40 hover:-translate-y-1">
                <Quote className="h-8 w-8 text-electric-500/50" />
                <blockquote className="mt-4 flex-1 leading-relaxed">
                  “{r.text}”
                </blockquote>
                <div className="mt-6 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-4 w-4 fill-electric-500 text-electric-500" />
                  ))}
                </div>
                <figcaption className="mt-4 border-t border-[var(--border)] pt-4">
                  <p className="font-display font-bold">{r.name}</p>
                  <p className="text-sm subtle">{r.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
