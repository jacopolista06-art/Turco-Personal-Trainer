import type { Metadata } from 'next';
import { LegalLayout } from '@/components/LegalLayout';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: `Cookie Policy di ${site.name} — informazioni sull'uso dei cookie e delle tecnologie di tracciamento.`,
  robots: { index: false, follow: true },
};

export default function CookiePolicy() {
  return (
    <LegalLayout title="Cookie Policy" updated="Luglio 2025">
      <p>
        La presente Cookie Policy illustra l’utilizzo dei cookie e delle
        tecnologie similari sul sito di {site.name}.
      </p>

      <h2 className="font-display text-2xl font-bold text-[var(--fg)]">
        1. Cosa sono i cookie
      </h2>
      <p>
        I cookie sono piccoli file di testo che i siti visitati inviano al
        dispositivo dell’utente, dove vengono memorizzati per essere ritrasmessi
        agli stessi siti alla visita successiva.
      </p>

      <h2 className="font-display text-2xl font-bold text-[var(--fg)]">
        2. Cookie tecnici
      </h2>
      <p>
        Il sito utilizza cookie tecnici necessari al corretto funzionamento
        (ad esempio la preferenza del tema chiaro/scuro). Per questi cookie non è
        richiesto il consenso.
      </p>

      <h2 className="font-display text-2xl font-bold text-[var(--fg)]">
        3. Cookie di terze parti
      </h2>
      <p>
        Alcune sezioni possono includere contenuti di terze parti (ad esempio la
        mappa Google Maps) che potrebbero impostare propri cookie. Ti invitiamo a
        consultare le rispettive informative per maggiori dettagli.
      </p>

      <h2 className="font-display text-2xl font-bold text-[var(--fg)]">
        4. Gestione dei cookie
      </h2>
      <p>
        L’utente può gestire o disabilitare i cookie tramite le impostazioni del
        proprio browser. La disabilitazione di alcuni cookie potrebbe
        compromettere alcune funzionalità del sito.
      </p>

      <p className="text-sm">
        Questo documento è un modello di base e va integrato/verificato con un
        consulente prima della pubblicazione definitiva.
      </p>
    </LegalLayout>
  );
}
