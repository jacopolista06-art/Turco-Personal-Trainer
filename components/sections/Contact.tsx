import { Reveal } from '@/components/Reveal';
import { Mail, MessageCircle, Instagram, MapPin } from 'lucide-react';
import { TikTokIcon } from '@/components/icons/TikTokIcon';
import { site, whatsappUrl } from '@/lib/site';

export function Contact() {
  return (
    <section id="contatti" className="section bg-[var(--bg-soft)]">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow">Contatti</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading mt-6">
              Richiedi il tuo{' '}
              <span className="text-gradient">preventivo gratuito</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-lg subtle">
              Scrivici su WhatsApp con qualche foto del danno: ti rispondiamo in
              tempi rapidi con una valutazione chiara e senza impegno.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* Colonna contatti */}
          <Reveal>
            <div className="card flex h-full flex-col gap-6">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp w-full !py-5 text-base"
              >
                <MessageCircle className="h-5 w-5" />
                Scrivici su WhatsApp
              </a>

              <div className="grid gap-3">
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-4 rounded-2xl border border-[var(--border)] p-4 transition-colors hover:border-electric-500/40"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-electric-500/10 text-electric-500">
                    <Mail className="h-5 w-5" />
                  </span>
                  <span>
                    <p className="text-xs uppercase tracking-widest subtle">Email</p>
                    <p className="font-medium">{site.email}</p>
                  </span>
                </a>

                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-[var(--border)] p-4 transition-colors hover:border-electric-500/40"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-electric-500/10 text-electric-500">
                    <Instagram className="h-5 w-5" />
                  </span>
                  <span>
                    <p className="text-xs uppercase tracking-widest subtle">Instagram</p>
                    <p className="font-medium">@am_technique_</p>
                  </span>
                </a>

                <a
                  href={site.social.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-[var(--border)] p-4 transition-colors hover:border-electric-500/40"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-electric-500/10 text-electric-500">
                    <TikTokIcon className="h-5 w-5" />
                  </span>
                  <span>
                    <p className="text-xs uppercase tracking-widest subtle">TikTok</p>
                    <p className="font-medium">@am_technique_</p>
                  </span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Mappa */}
          <Reveal delay={0.1}>
            <div className="card flex h-full flex-col overflow-hidden !p-0">
              <div className="flex items-center gap-3 border-b border-[var(--border)] p-5">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-electric-500/10 text-electric-500">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display font-bold">Dove siamo</p>
                  <p className="text-sm subtle">
                    Segnaposto — sostituisci con la tua sede
                  </p>
                </div>
              </div>
              {/*
                MAPPA GOOGLE:
                Sostituisci l'URL "src" con l'embed reale della tua sede.
                Vai su Google Maps → Condividi → Incorpora una mappa → copia l'URL src.
              */}
              <iframe
                title="Mappa AM Technique"
                src={site.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="min-h-[320px] w-full flex-1 border-0 grayscale-[0.2]"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
