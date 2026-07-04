'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { whatsappUrl } from '@/lib/site';

/** Pulsante WhatsApp flottante sempre visibile. */
export function WhatsAppFloat() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contattaci su WhatsApp"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="group fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-black shadow-[0_10px_30px_-6px_rgba(37,211,102,0.6)] sm:bottom-7 sm:right-7"
        >
          <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-60 animate-pulse-ring" />
          <MessageCircle className="relative h-7 w-7" />
          <span className="pointer-events-none absolute right-16 hidden whitespace-nowrap rounded-full bg-[var(--glass)] px-4 py-2 text-sm font-semibold text-[var(--fg)] opacity-0 shadow-card backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100 sm:block">
            Scrivici su WhatsApp
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
