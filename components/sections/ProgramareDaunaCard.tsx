"use client";

import { useState } from "react";
import { bookingUrl, externalLinkAttrs, type BookingTarget } from "@/lib/links";
import { trackProgramare } from "@/lib/analytics";
import { btn } from "@/components/cta/buttonStyles";

type TipDauna = "rca" | "casco";

const optiuni: { tip: TipDauna; eticheta: string; detaliu: string }[] = [
  { tip: "rca", eticheta: "RCA", detaliu: "Vinovatul are RCA" },
  { tip: "casco", eticheta: "CASCO", detaliu: "Ai CASCO pe mașina ta" },
];

/**
 * Card „Programează online constatarea": clientul alege tipul daunei (RCA / CASCO),
 * apoi „Următorul pas" deschide programarea pe gatadedrum (secțiunea daune).
 * Tracking: `click_programare` cu `buton = {buton}-{rca|casco}`.
 */
export default function ProgramareDaunaCard({
  campaign,
  buton,
  target,
}: {
  campaign: string;
  buton: string;
  target: BookingTarget;
}) {
  const [tip, setTip] = useState<TipDauna>("rca");

  return (
    <div className="rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-8">
      <h2 className="text-center text-2xl font-bold uppercase text-ink">
        Programează online constatarea
      </h2>
      <p className="mx-auto mt-3 max-w-md text-center text-muted">
        Alege tipul daunei, apoi îți alegi ziua și ora pe pagina de programare.
      </p>

      <fieldset className="mt-6">
        <legend className="sr-only">Tipul daunei</legend>
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {optiuni.map((o) => {
            const activ = o.tip === tip;
            return (
              <label
                key={o.tip}
                className={
                  "flex cursor-pointer flex-col items-center gap-3 rounded-xl border-2 bg-surface px-3 py-6 text-center transition " +
                  (activ
                    ? "border-accent shadow-card"
                    : "border-line hover:border-accent/50")
                }
              >
                <input
                  type="radio"
                  name="tip-dauna"
                  value={o.tip}
                  checked={activ}
                  onChange={() => setTip(o.tip)}
                  className="sr-only"
                />
                <span
                  aria-hidden
                  className={
                    "grid h-12 w-12 place-items-center rounded-full transition " +
                    (activ ? "bg-accent text-accent-ink" : "bg-accent/[0.08] text-accent")
                  }
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z" />
                    {activ && <path d="M8.5 12l2.5 2.5 4.5-5" />}
                  </svg>
                </span>
                <span className="font-display text-xl font-bold uppercase tracking-wide text-ink">
                  {o.eticheta}
                </span>
                <span className="text-sm text-muted">{o.detaliu}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-6 flex justify-center">
        <a
          href={bookingUrl(campaign, target)}
          {...externalLinkAttrs}
          onClick={() => trackProgramare(`${buton}-${tip}`)}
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
