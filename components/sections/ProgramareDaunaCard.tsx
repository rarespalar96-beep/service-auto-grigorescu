"use client";

import { bookingUrl, externalLinkAttrs, type BookingTarget } from "@/lib/links";
import { trackProgramare } from "@/lib/analytics";
import { btn } from "@/components/cta/buttonStyles";

/**
 * Card „Programează online constatarea" (daune RCA / Carte Verde / BAAR — fără
 * CASCO): „Următorul pas" deschide
 * programarea pe gatadedrum (secțiunea daune).
 * Tracking: `click_programare` cu `buton = {buton}`.
 */
export default function ProgramareDaunaCard({
  campaign,
  buton,
  target,
  tipDauna = {
    eticheta: "Daună RCA",
    detaliu: "Vinovatul are RCA, tu repari mașina la noi",
  },
}: {
  campaign: string;
  buton: string;
  target: BookingTarget;
  /** Ce scrie în chenarul roșu; implicit daună RCA obișnuită. */
  tipDauna?: { eticheta: string; detaliu: string };
}) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-8">
      <h2 className="text-center text-2xl font-bold uppercase text-ink">
        Programează online constatarea
      </h2>
      <p className="mx-auto mt-3 max-w-md text-center text-muted">
        Îți alegi ziua și ora pe pagina de programare. Durează un minut.
      </p>

      <div className="mx-auto mt-6 flex max-w-xs flex-col items-center gap-3 rounded-xl border-2 border-accent px-4 py-6 text-center">
        <span
          aria-hidden
          className="grid h-12 w-12 place-items-center rounded-full bg-accent text-accent-ink"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z" />
            <path d="M8.5 12l2.5 2.5 4.5-5" />
          </svg>
        </span>
        <span className="font-display text-xl font-bold uppercase tracking-wide text-ink">
          {tipDauna.eticheta}
        </span>
        <span className="text-sm text-muted">{tipDauna.detaliu}</span>
      </div>

      <div className="mt-6 flex justify-center">
        <a
          href={bookingUrl(campaign, target)}
          {...externalLinkAttrs}
          onClick={() => trackProgramare(buton)}
          className={btn("book-light", "lg", "w-full sm:w-auto")}
        >
          Următorul pas
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M9 6l6 6-6 6" />
          </svg>
        </a>
      </div>
    </div>
  );
}
