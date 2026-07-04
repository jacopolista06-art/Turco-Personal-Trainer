/**
 * Configurazione centrale del sito AM Technique.
 * Modifica qui i dati di contatto, i link social e le informazioni aziendali:
 * verranno aggiornati automaticamente in tutto il sito.
 */

export const site = {
  name: 'AM Technique',
  legalName: 'AM Technique',
  tagline: 'Riparazione Ammaccature Senza Verniciatura',
  description:
    'Specialisti PDR (Paintless Dent Repair) nella riparazione di danni da grandine e piccole collisioni su auto, moto e veicoli commerciali. Nessuna verniciatura, nessuno stucco, valore del veicolo intatto.',
  // Sostituisci con il dominio definitivo in produzione.
  url: 'https://www.amtechnique.it',
  locale: 'it_IT',
  email: 'amtq.info@gmail.com',
  phoneDisplay: '+39 333 299 1744',
  phoneRaw: '393332991744',
  // Zona operativa (aggiorna con la città/provincia reale).
  address: {
    locality: 'Italia',
    region: '',
    country: 'IT',
  },
  social: {
    whatsapp: 'https://wa.me/393332991744',
    instagram: 'https://www.instagram.com/am_technique_',
    tiktok: 'https://www.tiktok.com/@am_technique_',
  },
  // Segnaposto mappa Google — sostituisci con l'embed reale della tua sede.
  mapsEmbed:
    'https://www.google.com/maps?q=Italia&output=embed',
} as const;

/** Messaggio precompilato per l'apertura di WhatsApp. */
export const whatsappMessage = encodeURIComponent(
  'Ciao AM Technique! Vorrei richiedere un preventivo per la riparazione di un’ammaccatura.'
);

/** URL WhatsApp con messaggio precompilato. */
export const whatsappUrl = `${site.social.whatsapp}?text=${whatsappMessage}`;

/** URL WhatsApp per il controllo grandine gratuito. */
export const whatsappHailUrl = `${site.social.whatsapp}?text=${encodeURIComponent(
  'Ciao AM Technique! La mia auto ha subito danni da grandine. Vorrei prenotare un controllo gratuito.'
)}`;
