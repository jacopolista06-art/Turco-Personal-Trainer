import type { Metadata } from 'next';
import { LegalLayout } from '@/components/LegalLayout';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `Informativa sulla privacy di ${site.name} — trattamento dei dati personali ai sensi del GDPR.`,
  robots: { index: false, follow: true },
};

export default function PrivacyPolicy() {
  return (
    <LegalLayout title="Privacy Policy" updated="Luglio 2025">
      <p>
        La presente informativa descrive le modalità di trattamento dei dati
        personali degli utenti che consultano il sito di {site.name} e che ci
        contattano tramite i canali resi disponibili. Il documento è redatto ai
        sensi del Regolamento (UE) 2016/679 (“GDPR”).
      </p>

      <h2 className="font-display text-2xl font-bold text-[var(--fg)]">
        1. Titolare del trattamento
      </h2>
      <p>
        Il titolare del trattamento è {site.name}. Per qualsiasi richiesta è
        possibile scrivere a{' '}
        <a className="text-electric-500 hover:underline" href={`mailto:${site.email}`}>
          {site.email}
        </a>
        .
      </p>

      <h2 className="font-display text-2xl font-bold text-[var(--fg)]">
        2. Tipologie di dati raccolti
      </h2>
      <p>
        Raccogliamo esclusivamente i dati che l’utente ci fornisce
        volontariamente contattandoci (ad esempio nome, numero di telefono,
        email, foto del veicolo) per rispondere alle richieste di preventivo e
        di assistenza.
      </p>

      <h2 className="font-display text-2xl font-bold text-[var(--fg)]">
        3. Finalità e base giuridica
      </h2>
      <p>
        I dati sono trattati per rispondere alle richieste, fornire preventivi
        ed erogare i servizi di riparazione. La base giuridica è l’esecuzione di
        misure precontrattuali e contrattuali richieste dall’interessato.
      </p>

      <h2 className="font-display text-2xl font-bold text-[var(--fg)]">
        4. Conservazione
      </h2>
      <p>
        I dati sono conservati per il tempo strettamente necessario alle finalità
        indicate e nel rispetto degli obblighi di legge.
      </p>

      <h2 className="font-display text-2xl font-bold text-[var(--fg)]">
        5. Diritti dell’interessato
      </h2>
      <p>
        L’utente può in qualsiasi momento esercitare i diritti previsti dagli
        artt. 15-22 del GDPR (accesso, rettifica, cancellazione, limitazione,
        portabilità e opposizione) scrivendo a {site.email}.
      </p>

      <p className="text-sm">
        Questo documento è un modello di base e va integrato/verificato con un
        consulente prima della pubblicazione definitiva.
      </p>
    </LegalLayout>
  );
}
