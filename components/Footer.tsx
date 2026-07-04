import { Instagram, MessageCircle, Mail } from 'lucide-react';
import { Logo } from './Logo';
import { TikTokIcon } from './icons/TikTokIcon';
import { site, whatsappUrl } from '@/lib/site';

const year = 2025;

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)]">
      <div className="container-x py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm leading-relaxed subtle">
              Specialisti nella riparazione di ammaccature senza verniciatura
              (PDR). Danni da grandine e piccole collisioni su auto, moto e
              veicoli commerciali.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="grid h-11 w-11 place-items-center rounded-full border border-[var(--border)] transition-colors hover:border-electric-500/50 hover:text-electric-500"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="grid h-11 w-11 place-items-center rounded-full border border-[var(--border)] transition-colors hover:border-electric-500/50 hover:text-electric-500"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={site.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="grid h-11 w-11 place-items-center rounded-full border border-[var(--border)] transition-colors hover:border-electric-500/50 hover:text-electric-500"
              >
                <TikTokIcon className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${site.email}`}
                aria-label="Email"
                className="grid h-11 w-11 place-items-center rounded-full border border-[var(--border)] transition-colors hover:border-electric-500/50 hover:text-electric-500"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          <nav>
            <p className="font-display text-sm font-bold uppercase tracking-widest">
              Sito
            </p>
            <ul className="mt-4 space-y-3 text-sm subtle">
              <li><a href="#chi-siamo" className="transition-colors hover:text-electric-500">Chi siamo</a></li>
              <li><a href="#servizi" className="transition-colors hover:text-electric-500">Servizi</a></li>
              <li><a href="#come-funziona" className="transition-colors hover:text-electric-500">Come funziona</a></li>
              <li><a href="#prima-dopo" className="transition-colors hover:text-electric-500">Prima / Dopo</a></li>
              <li><a href="#faq" className="transition-colors hover:text-electric-500">FAQ</a></li>
              <li><a href="#contatti" className="transition-colors hover:text-electric-500">Contatti</a></li>
            </ul>
          </nav>

          <nav>
            <p className="font-display text-sm font-bold uppercase tracking-widest">
              Legale
            </p>
            <ul className="mt-4 space-y-3 text-sm subtle">
              <li><a href="/privacy-policy" className="transition-colors hover:text-electric-500">Privacy Policy</a></li>
              <li><a href="/cookie-policy" className="transition-colors hover:text-electric-500">Cookie Policy</a></li>
              <li><a href={`mailto:${site.email}`} className="transition-colors hover:text-electric-500">{site.email}</a></li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--border)] pt-8 text-sm subtle sm:flex-row">
          <p>© {year} {site.name}. Tutti i diritti riservati.</p>
          <p>Riparazione ammaccature senza verniciatura · PDR</p>
        </div>
      </div>
    </footer>
  );
}
