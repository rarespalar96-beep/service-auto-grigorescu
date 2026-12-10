import Image from "next/image";
import BookingButton from "@/components/cta/BookingButton";
import CallButton from "@/components/cta/CallButton";
import type { BookingTarget } from "@/lib/links";

/** Fundalul hero-ului (WebP, ~140 KB): constatare amiabilă pe portbagaj. */
const HERO_FUNDAL = "/images/hero-daune.webp";

interface Props {
  /** Chenarul alb de deasupra titlului (logo-ul asigurătorului sau o etichetă). */
  chenar: React.ReactNode;
  titlu: string;
  subtitlu: string;
  /** `utm_campaign` al programării. */
  campaign: string;
  /** Parametrul `buton` din GA4 pentru ambele butoane (ex. „daune-generali-hero"). */
  buton: string;
  target?: BookingTarget;
}

/**
 * Hero-ul paginilor de daune (/constatare-daune și /constatare-daune/[asigurator]):
 * fotografia pe tot fundalul, textul în chenare albe semi-transparente, pe stânga.
 * De la lg, secțiunea are raportul de aspect al pozei (2000×857), ca imaginea să apară
 * întreagă, netăiată. Pe mobil poza e aliniată la dreapta (formularul rămâne în
 * cadru), iar apelul se vede fără scroll.
 */
export default function DauneHero({ chenar, titlu, subtitlu, campaign, buton, target }: Props) {
  return (
    <section className="relative overflow-hidden bg-antracit text-ink-invert lg:aspect-[2000/857] lg:min-h-[560px]">
      <Image
        src={HERO_FUNDAL}
        alt=""
        fill
        loading="eager"
        fetchPriority="high"
        sizes="100vw"
        aria-hidden
        className="pointer-events-none object-cover object-[78%_center]"
      />

      <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-center px-4 pb-8 pt-5 sm:px-6 sm:py-14">
        <div className="max-w-3xl">
          {chenar}

          <h1 className="mt-3 w-fit rounded-xl bg-white/85 px-4 py-2 text-[1.7rem] font-extrabold uppercase leading-[1.05] text-antracit shadow-lg backdrop-blur-sm sm:mt-6 sm:px-6 sm:py-4 sm:text-5xl">
            {titlu}
          </h1>

          <p className="mt-2 w-fit rounded-lg bg-white/85 px-3 py-1 text-sm font-semibold text-ink shadow-md backdrop-blur-sm sm:mt-4 sm:px-4 sm:py-2 sm:text-lg">
            {subtitlu}
          </p>

          {/* Apel (principal), apoi programare (secundar), unul sub altul */}
          <div className="mt-4 flex flex-col items-stretch gap-3 sm:mt-7 sm:items-start">
            <CallButton sursa={buton} tone="dark" size="xl" eticheta="Sună" className="w-full sm:w-auto" />
            <BookingButton
              campaign={campaign}
              buton={buton}
              target={target}
              tone="dark"
              size="md"
              className="w-full sm:w-auto"
            >
              Programează constatarea
            </BookingButton>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Chenarul alb cu text (fără logo), în același stil cu chenarul asigurătorului. */
export function ChenarText({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex min-h-14 items-center rounded-xl bg-white px-5 py-2.5 shadow-lg sm:min-h-[4.5rem] sm:px-7 sm:py-3">
      <span className="font-display text-xl font-extrabold uppercase tracking-wide text-antracit sm:text-3xl">
        {children}
      </span>
    </div>
  );
}
