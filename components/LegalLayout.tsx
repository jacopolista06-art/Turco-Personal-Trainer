import type { ReactNode } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';

export function LegalLayout({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main className="pt-28 sm:pt-36">
        <article className="container-x max-w-3xl pb-24">
          <a
            href="/"
            className="text-sm font-medium text-electric-500 hover:underline"
          >
            ← Torna alla home
          </a>
          <h1 className="mt-6 font-display text-4xl font-black sm:text-5xl">
            {title}
          </h1>
          <p className="mt-3 text-sm subtle">Ultimo aggiornamento: {updated}</p>
          <div className="legal mt-10 space-y-6 leading-relaxed subtle">
            {children}
          </div>
        </article>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
