# AM Technique — Sito Web

Sito web premium, responsive e ottimizzato SEO per **AM Technique**, specialista
nella **riparazione di ammaccature senza verniciatura (PDR — Paintless Dent Repair)**.

Stile ispirato ai siti automotive di fascia alta (Apple / Tesla / Porsche):
minimal, elegante, animazioni fluide, palette nero · bianco · blu elettrico,
glassmorphism e microanimazioni allo scroll.

## Stack tecnologico

- **Next.js 15** (App Router) + **React 19**
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (animazioni + reveal allo scroll)
- **Lucide React** (icone)
- **next-themes** (Dark / Light mode)

## Caratteristiche

- 100% responsive (mobile-first)
- Ottimizzato per Lighthouse (build statica, JS ridotto, font ottimizzati)
- SEO completa: metadata, Open Graph, Twitter Card, `robots.txt`, `sitemap.xml`
- Dati strutturati **Schema.org** (`AutoRepair` / LocalBusiness)
- **Dark Mode** con toggle
- **Navbar sticky** con menu mobile
- **Pulsante WhatsApp flottante** sempre visibile
- **Effetto reveal allo scroll** + hover eleganti + glassmorphism
- Slider comparativo **Prima / Dopo** interattivo
- Sezione **“Danni da grandine?”** con CTA per controllo gratuito
- Mappa Google incorporata (segnaposto da sostituire)

## Struttura sezioni

Hero · Chi siamo · Servizi · Come funziona · Prima/Dopo · Perché sceglierci ·
Danni da grandine (CTA) · Testimonianze · FAQ · Contatti · Footer.

## Avvio

```bash
npm install
npm run dev      # sviluppo su http://localhost:3000
npm run build    # build di produzione
npm run start    # avvio della build di produzione
```

## Personalizzazione

Quasi tutti i dati modificabili sono centralizzati in **`lib/site.ts`**:
nome, contatti, email, numero WhatsApp, link social e embed mappa.

### Cosa sostituire prima di andare online

- **`lib/site.ts`** → `url` (dominio definitivo), indirizzo/città, embed mappa Google reale.
- **Immagini hero** → in `components/sections/Hero.tsx` è presente un’illustrazione
  vettoriale (`<CarArt />`): sostituiscila con una foto/video reale (es. `next/image` o `<video>`).
- **Prima / Dopo** → in `components/sections/BeforeAfter.tsx` sostituisci gli SVG
  segnaposto con le tue foto reali.
- **Open Graph** → sostituisci `public/og-image.svg` con un’immagine 1200×630 definitiva.
- **Testimonianze** → aggiorna i testi in `components/sections/Testimonials.tsx`.

## Contatti configurati

- WhatsApp: `https://wa.me/393332991744`
- Instagram: `https://www.instagram.com/am_technique_`
- TikTok: `https://www.tiktok.com/@am_technique_` (da confermare)
- Email: `amtq.info@gmail.com`

## Espansione futura

L’architettura è modulare e pronta per essere estesa con:

- Blog (`app/blog/…`)
- Portfolio lavori
- Prenotazione online
- Vendita di attrezzature PDR
- Area dedicata a produzione e brevettazione di utensili professionali

Ogni sezione è un componente indipendente in `components/sections/`, aggiungibile
alla home in `app/page.tsx` o come nuova rotta in `app/`.

---

> Il sito statico precedente (Evidence Lift) è conservato nella cartella `legacy/`.
