"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { GOOGLE_ENABLED } from "@/lib/google";
import {
  esteActuala,
  getConsentRecord,
  setConsent,
  onCookieSettingsOpen,
  TOATE,
  DOAR_NECESARE,
  type Categorii,
  type ConsentRecord,
} from "@/lib/consent";

/**
 * Fereastra de consimțământ cookie (GDPR + Consent Mode v2), pe categorii.
 *
 * Apare centrată, peste pagina întunecată 50%, la prima vizită sau când alegerea e pe
 * o versiune veche a politicii (dacă e configurat un ID Google), și din „Setări
 * cookie" (footer), cu alegerile curente bifate. Nu are
 * buton X și nu se închide cu Escape sau cu clic pe fundal: se închide doar printr-o
 * alegere. „Accept toate" și „Refuz" au intenționat ACELAȘI stil și aceeași mărime.
 */
export default function CookieBanner() {
  const [vizibil, setVizibil] = useState(false);
  const [alegere, setAlegere] = useState<Categorii>(DOAR_NECESARE);
  // Alegerea existentă (la redeschiderea din „Setări cookie") — pentru afișarea ID-ului.
  const [record, setRecord] = useState<ConsentRecord | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!GOOGLE_ENABLED) return;
    // Citirea din localStorage e posibilă doar pe client, după montare. Fereastra
    // apare și când alegerea e pe o versiune veche a politicii.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!esteActuala(getConsentRecord())) setVizibil(true);
    return onCookieSettingsOpen(() => {
      const r = getConsentRecord();
      const actuala = esteActuala(r) ? r : null;
      setRecord(actuala);
      setAlegere(
        actuala ? { analiza: actuala.analiza, marketing: actuala.marketing } : DOAR_NECESARE,
      );
      setVizibil(true);
    });
  }, []);

  // Cât e deschisă: pagina din spate nu se derulează, focusul intră în fereastră și
  // rămâne în ea (Tab / Shift+Tab ciclează prin elementele ei).
  useEffect(() => {
    if (!vizibil) return;
    const dialog = dialogRef.current;
    const anterior = document.activeElement as HTMLElement | null;
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    dialog?.focus();

    const laTasta = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !dialog) return;
      const focusabile = dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusabile.length === 0) return;
      const primul = focusabile[0];
      const ultimul = focusabile[focusabile.length - 1];
      if (e.shiftKey && (document.activeElement === primul || document.activeElement === dialog)) {
        e.preventDefault();
        ultimul.focus();
      } else if (!e.shiftKey && document.activeElement === ultimul) {
        e.preventDefault();
        primul.focus();
      }
    };
    document.addEventListener("keydown", laTasta);
    return () => {
      document.removeEventListener("keydown", laTasta);
      document.documentElement.style.overflow = overflow;
      anterior?.focus?.();
    };
  }, [vizibil]);

  if (!GOOGLE_ENABLED || !vizibil) return null;

  const salveaza = (c: Categorii) => {
    setConsent(c);
    setVizibil(false);
  };

  const butonPrincipal =
    "h-12 w-full rounded-md bg-antracit px-5 font-display text-base font-semibold uppercase tracking-wide text-ink-invert transition-colors hover:bg-antracit-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 p-3 sm:p-6">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-titlu"
        aria-describedby="cookie-text"
        tabIndex={-1}
        className="max-h-full w-full max-w-[520px] overflow-y-auto rounded-2xl bg-surface p-5 text-ink shadow-2xl outline-none sm:p-7"
      >
        <h2
          id="cookie-titlu"
          className="font-display text-2xl font-extrabold uppercase leading-tight sm:text-3xl"
        >
          Folosim cookie-uri
        </h2>
        <p id="cookie-text" className="mt-3 text-base leading-relaxed text-ink">
          Cu acordul tău, folosim Google Analytics ca să vedem cum e folosit site-ul și
          Google Ads ca să măsurăm cât de bine merg reclamele noastre. Alegi tu ce
          activezi; poți schimba oricând din „Setări cookie”, în subsolul paginii.
          Detalii în{" "}
          <Link href="/politica-cookies" className="font-semibold text-accent underline">
            politica de cookies
          </Link>
          .
        </p>

        <ul className="mt-5 divide-y divide-line rounded-xl border border-line">
          <Categorie
            titlu="Strict necesare"
            descriere="Salvează doar alegerea ta de consimțământ, ca să nu te întrebăm la fiecare vizită."
            pornit
            blocat
          />
          <Categorie
            titlu="Analiză (Google Analytics)"
            descriere="Ne arată, agregat, câte persoane vizitează site-ul și ce pagini citesc."
            pornit={alegere.analiza}
            onSchimba={(v) => setAlegere((a) => ({ ...a, analiza: v }))}
          />
          <Categorie
            titlu="Marketing (Google Ads)"
            descriere="Ne arată dacă reclamele Google aduc apeluri și programări."
            pornit={alegere.marketing}
            onSchimba={(v) => setAlegere((a) => ({ ...a, marketing: v }))}
          />
        </ul>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <button type="button" onClick={() => salveaza(TOATE)} className={butonPrincipal}>
            Accept toate
          </button>
          <button type="button" onClick={() => salveaza(DOAR_NECESARE)} className={butonPrincipal}>
            Refuz
          </button>
          <button
            type="button"
            onClick={() => salveaza(alegere)}
            className="h-12 w-full rounded-md border-2 border-antracit bg-surface px-5 font-display text-base font-semibold uppercase tracking-wide text-antracit transition-colors hover:bg-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:col-span-2"
          >
            Salvează preferințele
          </button>
        </div>

        {record?.id && (
          <p className="mt-4 text-xs text-muted">
            Alegere salvată
            {record.data && ` pe ${new Date(record.data).toLocaleDateString("ro-RO")}`}. ID
            consimțământ: <span className="break-all font-mono">{record.id}</span>
          </p>
        )}
      </div>
    </div>
  );
}

function Categorie({
  titlu,
  descriere,
  pornit,
  blocat = false,
  onSchimba,
}: {
  titlu: string;
  descriere: string;
  pornit: boolean;
  blocat?: boolean;
  onSchimba?: (v: boolean) => void;
}) {
  const id = `cookie-cat-${titlu.split(" ")[0].toLowerCase()}`;
  return (
    <li className="flex items-start justify-between gap-4 p-4">
      <div>
        <p id={id} className="font-semibold text-ink">
          {titlu}
        </p>
        <p className="mt-1 text-sm leading-relaxed text-muted">{descriere}</p>
        {blocat && (
          <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-accent">
            Mereu active
          </p>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={pornit}
        aria-labelledby={id}
        disabled={blocat}
        onClick={() => onSchimba?.(!pornit)}
        className={`relative mt-0.5 inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60 ${
          pornit ? "bg-accent" : "bg-muted"
        }`}
      >
        <span
          aria-hidden
          className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${
            pornit ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </button>
    </li>
  );
}
