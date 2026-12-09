import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { site } from "@/content/site";
import {
  asiguratori,
  getAsigurator,
  faqGeneral,
  acteDosarRca,
  type Asigurator,
} from "@/content/asiguratori";
import BookingButton from "@/components/cta/BookingButton";
import CallButton from "@/components/cta/CallButton";
import ContactMap from "@/components/sections/ContactMap";
import ProgramareDaunaCard from "@/components/sections/ProgramareDaunaCard";
import PhoneLink from "@/components/cta/PhoneLink";
import JsonLd from "@/components/seo/JsonLd";
import { faqLd, breadcrumbLd } from "@/lib/jsonld";

/**
 * Pagini de destinație „Daună [asigurător]" — reparații pe dosar de daună, una per
 * asigurător (vezi `content/asiguratori.ts`). Folosite pentru Google Ads și căutări
 * organice („daună Omniasig"). Fără mențiuni de parteneriat/convenție.
 *
 * Tracking: butoanele trimit `click_telefon` / `click_programare` cu
 * `buton = daune-{slug}-hero` (sus), `daune-{slug}-mijloc` (telefonul din „Centru
 * daune"), `daune-{slug}-card` (cardul de programare) sau
 * `daune-{slug}-jos` (secțiunea de contact);
 * programarea are `utm_campaign = daune-{slug}`.
 */

type Params = { asigurator: string };

/** Fundalul hero-ului (WebP, ~110 KB): constatare amiabilă pe portbagaj. */
const HERO_FUNDAL = "/images/hero-daune.webp";

/**
 * TEST: `true` = fundal neîntunecat, textul din hero pus în chenare albe
 * semi-transparente; `false` = gradientul negru peste stânga, text alb direct pe poză.
 */
const HERO_CU_CHENARE = true;

/**
 * Pozele din corpul paginii (aceleași pentru toți asigurătorii). `null` = încă nu
 * avem poza → se vede un loc gol marcat. TODO: completează când primim pozele.
 */
const IMAGINI: Record<"telefon" | "formular" | "constatare" | "vopsitorie" | "schimb", string | null> = {
  telefon: null, // telefon cu formularul de programare (portret, ~9:18)
  formular: null, // formularul de constatare amiabilă (4:3)
  constatare: null, // constatare / diagnoză (pătrat)
  vopsitorie: null, // tinichigerie & vopsitorie (pătrat)
  schimb: null, // mașina la schimb (pătrat)
};

/** Doar slug-urile din conținut există; orice alt URL → 404 (export static). */
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return asiguratori.map((a) => ({ asigurator: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { asigurator } = await params;
  const a = getAsigurator(asigurator);
  if (!a) return {};
  return {
    title: `Daună ${a.nume}: reparație pe dosar RCA în Sector 3`,
    description: a.metaDescriere,
    alternates: { canonical: `/constatare-daune/${a.slug}` },
  };
}

export default async function DaunaAsiguratorPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { asigurator } = await params;
  const a = getAsigurator(asigurator);
  if (!a) notFound();

  const campaign = `daune-${a.slug}`;
  const butonHero = `${campaign}-hero`;
  const butonJos = `${campaign}-jos`;
  const butonMijloc = `${campaign}-mijloc`;
  const butonCard = `${campaign}-card`;
  const oreDaune =
    site.programDepartamente.find((d) => d.departament === "Constatare daune")?.ore ??
    site.program[0].ore;
  const tinta = { tip: "daune" as const };
  const faq = [...a.faq, ...faqGeneral(a.nume)];
  const altii = asiguratori.filter((x) => x.slug !== a.slug);

  return (
    <>
      <JsonLd data={faqLd(faq)} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Acasă", url: "/" },
          { name: "Constatare daune", url: "/constatare-daune" },
          { name: `Daună ${a.nume}`, url: `/constatare-daune/${a.slug}` },
        ])}
      />

      {/* HERO — fotografia pe tot fundalul, textul suprapus pe stânga.
          De la lg, secțiunea are raportul de aspect al pozei (2000×857), ca
          imaginea să apară întreagă, netăiată. Pe mobil poza e aliniată la
          dreapta (formularul rămâne în cadru), iar apelul se vede fără scroll. */}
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
        {/* Gradient negru 90% → transparent. Pe mobil textul ocupă toată lățimea,
            deci gradientul o acoperă toată; de la md, doar jumătatea stângă. */}
        {!HERO_CU_CHENARE && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 w-full bg-gradient-to-r from-black/90 via-black/75 to-black/30 md:w-[62%] md:via-black/70 md:to-transparent"
          />
        )}

        <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-center px-4 pb-8 pt-5 sm:px-6 sm:py-14">
          <div className={HERO_CU_CHENARE ? "max-w-3xl" : "max-w-xl"}>
            <nav
              aria-label="Breadcrumb"
              className={
                "hidden text-sm sm:block " +
                (HERO_CU_CHENARE
                  ? "w-fit rounded-md bg-white/85 px-3 py-1.5 text-muted shadow-sm backdrop-blur-sm"
                  : "text-white/70")
              }
            >
              <Link href="/" className="hover:text-accent">Acasă</Link>
              <span className="mx-2" aria-hidden>/</span>
              <Link href="/constatare-daune" className="hover:text-accent">Constatare daune</Link>
              <span className="mx-2" aria-hidden>/</span>
              <span className={HERO_CU_CHENARE ? "text-ink" : "text-white"}>Daună {a.nume}</span>
            </nav>

            {/* 1. Chenar alb: logo (doar cu showLogo) sau numele asigurătorului */}
            <div className="sm:mt-7">
              <ChenarAsigurator a={a} mare />
            </div>

            {/* 2. H1 */}
            <h1
              className={
                "mt-3 text-[1.7rem] font-extrabold uppercase leading-[1.05] sm:mt-6 sm:text-5xl " +
                (HERO_CU_CHENARE
                  ? "w-fit rounded-xl bg-white/85 px-4 py-2 text-antracit shadow-lg backdrop-blur-sm sm:px-6 sm:py-4"
                  : "lg:text-[3.5rem] text-white")
              }
            >
              Constatări daune {a.nume}
            </h1>

            {/* 3. Subtitlu */}
            <p
              className={
                "mt-2 text-sm font-semibold sm:mt-4 sm:text-lg " +
                (HERO_CU_CHENARE
                  ? "w-fit rounded-lg bg-white/85 px-3 py-1 text-ink shadow-md backdrop-blur-sm sm:px-4 sm:py-2"
                  : "text-white/85")
              }
            >
              Reparații pe dosar de daună {a.nume} · mașină la schimb
            </p>

            {/* 4–5. Apel (principal), apoi programare (secundar), unul sub altul */}
            <div className="mt-4 flex flex-col items-stretch gap-3 sm:mt-7 sm:items-start">
              <CallButton
                sursa={butonHero}
                tone="dark"
                size="xl"
                eticheta="Sună"
                className="w-full sm:w-auto"
              />
              <BookingButton
                campaign={campaign}
                buton={butonHero}
                target={tinta}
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

      {/* 1. Centru daune + programare online */}
      <section className="bg-bg">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto_1.1fr] lg:gap-12">
            <div>
              <ChenarAsigurator a={a} peDeschis />
              <h2 className="mt-6 text-3xl font-extrabold uppercase leading-tight text-ink sm:text-4xl">
                Centru daune {a.nume}
              </h2>
              <p className="mt-1 font-display text-xl font-semibold uppercase tracking-wide text-accent">
                București · Sector 3
              </p>
              <p className="mt-4 text-ink">{a.intro}</p>
              <ul className="mt-6 space-y-4">
                <li className="flex items-start gap-3">
                  <CheckIcon />
                  <span className="font-semibold text-ink">
                    Luni–Vineri {oreDaune}; Sâmbătă {site.programWeekend.sambata}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckIcon />
                  <span className="text-ink">Online, din formularul de programare alăturat</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckIcon />
                  <span className="text-ink">
                    Telefonic, la{" "}
                    <PhoneLink
                      sursa={butonMijloc}
                      className="whitespace-nowrap font-semibold text-accent hover:underline"
                    />
                  </span>
                </li>
              </ul>
            </div>

            <Imagine
              src={IMAGINI.telefon}
              eticheta="Telefon cu formularul de programare"
              className="mx-auto hidden aspect-[9/18] w-48 rounded-[2rem] sm:block lg:w-52"
            />

            <div id="programare" className="scroll-mt-28">
              <ProgramareDaunaCard campaign={campaign} buton={butonCard} target={tinta} />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Accident */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
          <div>
            <h2 className="text-3xl font-extrabold uppercase leading-tight text-ink sm:text-4xl">
              Mașina ta a fost implicată într-un accident?
            </h2>
            <a
              href="#programare"
              className="mt-3 inline-block font-display text-xl font-semibold uppercase tracking-wide text-accent hover:underline"
            >
              Programează-te la constatare →
            </a>
            <ul className="mt-6 space-y-4">
              {[
                <>
                  Constatare, dosar de daună, reparație și mașină la schimb —{" "}
                  <strong>totul într-un singur loc</strong>, în Sector 3.
                </>,
                <>
                  Facem noi avizarea la {a.nume} și pregătim dosarul, pe baza constatării
                  amiabile sau a actului de la Poliție.
                </>,
                <>
                  După avizare, programăm constatarea la ziua și ora care ți se potrivesc.
                </>,
                <>
                  Ne poți anunța dauna telefonic: Luni–Vineri {oreDaune}, Sâmbătă{" "}
                  {site.programWeekend.sambata}.
                </>,
              ].map((text, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckIcon />
                  <span className="leading-relaxed text-ink">{text}</span>
                </li>
              ))}
            </ul>
          </div>
          <Imagine
            src={IMAGINI.formular}
            eticheta="Formularul de constatare amiabilă"
            className="aspect-[4/3] w-full rounded-xl"
          />
        </div>
      </section>

      {/* 3. Centru constatări și mașini la schimb */}
      <section className="bg-bg">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold uppercase leading-tight text-ink sm:text-4xl">
              Centru constatări și mașini la schimb
            </h2>
            <p className="mt-2 text-muted">
              Reparații pe dosar de daună și mobilitate — totul într-un singur loc
            </p>
          </div>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                img: IMAGINI.constatare,
                eticheta: "Constatare & diagnoză",
                titlu: "Verificăm fiecare detaliu înainte de reparație",
                text: `Constatăm avariile și pregătim devizul pentru dosarul de daună ${a.nume}.`,
              },
              {
                img: IMAGINI.vopsitorie,
                eticheta: "Tinichigerie & vopsitorie",
                titlu: "Caroseria, readusă la forma din fabrică",
                text: "Îndreptare, pregătire și vopsire în cabină cu uscare controlată, cu potrivire computerizată a culorii.",
              },
              {
                img: IMAGINI.schimb,
                eticheta: "Mașină la schimb",
                titlu: "Nu rămâi pe jos",
                text: "Cât timp mașina ta e în reparație, conduci una de la noi.",
              },
            ].map((c) => (
              <li
                key={c.eticheta}
                className="overflow-hidden rounded-xl border border-line bg-surface shadow-card"
              >
                <Imagine src={c.img} eticheta={c.eticheta} className="aspect-[4/3] w-full md:aspect-square" />
                <div className="p-6 text-center">
                  <p className="font-display text-sm font-semibold uppercase tracking-[0.15em] text-muted">
                    {c.eticheta}
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-ink">{c.titlu}</h3>
                  <p className="mt-2 text-muted">{c.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Avizare + acte + FAQ */}
      <section className="border-t border-line bg-surface">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
          <h2 className="text-3xl font-extrabold uppercase leading-tight text-ink sm:text-4xl">
            Avizare daune rapid și simplu
          </h2>
          <ul className="mt-6 space-y-4">
            {[
              "Programarea constatării se face telefonic sau online, din formularul de mai sus.",
              "Te ajutăm să verifici dacă ai completat corect constatarea amiabilă, ca să nu se amâne constatarea.",
              "Repari mașina în același loc în care se deschide dosarul de daună. Economisești timp și drumuri.",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <CheckIcon />
                <span className="leading-relaxed text-ink">{t}</span>
              </li>
            ))}
          </ul>

          {/* Avizare direct la asigurător — date verificate pe site-ul oficial */}
          <div className="mt-10 rounded-xl border border-line bg-bg p-6">
            <h3 className="font-display text-xl font-semibold uppercase tracking-wide text-ink">
              Vrei să avizezi singur la {a.nume}?
            </h3>
            {a.avizare.canale.length > 0 ? (
              <ul className="mt-4 space-y-2">
                {a.avizare.canale.map((c) => (
                  <li key={c} className="flex items-start gap-3">
                    <CheckIcon />
                    <span className="text-ink">{c}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-ink">
                Canalele de avizare {a.nume} pentru România ți le confirmăm la telefon.
              </p>
            )}
            {(a.avizare.formularOnline || a.avizare.sursaUrl) && (
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-4 text-sm">
                {a.avizare.formularOnline && (
                  <a
                    href={a.avizare.formularOnline}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="font-semibold text-accent hover:underline"
                  >
                    Formularul online {a.nume} →
                  </a>
                )}
                {a.avizare.sursaUrl && (
                  <a
                    href={a.avizare.sursaUrl}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="text-muted underline hover:text-ink"
                  >
                    Sursa: pagina oficială de daune {a.nume}
                  </a>
                )}
              </div>
            )}
            {a.denumireOficiala && (
              <p className="mt-3 text-xs text-muted">Asigurător: {a.denumireOficiala}</p>
            )}
          </div>

          {/* Acte */}
          <h3 className="mt-10 font-display text-xl font-semibold uppercase tracking-wide text-ink">
            Actele necesare la un dosar RCA
          </h3>
          <ul className="mt-4 space-y-3">
            {acteDosarRca.map((act) => (
              <li key={act} className="flex items-start gap-3">
                <CheckIcon />
                <span className="text-ink">{act}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">
            Lista poate varia de la caz la caz. La telefon îți confirmăm exact ce să aduci,
            ca să nu faci drumuri în plus.
          </p>

          {/* FAQ */}
          <h2 className="mt-14 text-2xl font-bold uppercase text-ink">Întrebări frecvente</h2>
          <div className="mt-6 space-y-3">
            {faq.map((f, i) => (
              <details
                key={f.intrebare}
                open={i === 0}
                className="group overflow-hidden rounded-xl border border-line bg-surface"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold text-ink group-open:bg-bg">
                  {f.intrebare}
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                    className="shrink-0 text-accent transition-transform group-open:rotate-180"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </summary>
                <p className="border-t border-line px-5 py-4 leading-relaxed text-muted">
                  {f.raspuns}
                </p>
              </details>
            ))}
          </div>

          {/* Ceilalți asigurători — legături interne */}
          <h2 className="mt-14 text-xl font-bold uppercase text-ink">
            Daune la alți asigurători
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {altii.map((x) => (
              <li key={x.slug}>
                <Link
                  href={`/constatare-daune/${x.slug}`}
                  className="inline-flex rounded-md border border-line bg-surface px-3 py-1.5 text-sm font-medium text-ink transition hover:border-accent hover:text-accent"
                >
                  Daună {x.nume}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Adresă, program, hartă + butoanele „jos" */}
      <ContactMap
        campaign={campaign}
        buton={butonJos}
        bookingTarget={tinta}
        bookingLabel="Programează constatarea"
      />

      <section className="bg-bg">
        <p className="mx-auto max-w-6xl px-4 py-6 text-xs text-muted sm:px-6">
          {a.nume} și celelalte mărci aparțin proprietarilor lor.
        </p>
      </section>
    </>
  );
}

/** Chenarul alb cu logo-ul asigurătorului (doar cu `showLogo`) sau cu numele lui. */
function ChenarAsigurator({
  a,
  peDeschis = false,
  mare = false,
}: {
  a: Asigurator;
  peDeschis?: boolean;
  /** Hero: logo de două ori mai mare. */
  mare?: boolean;
}) {
  const areLogo = a.showLogo && a.logo;
  return (
    <div
      className={
        "inline-flex items-center rounded-xl bg-white " +
        (mare && areLogo
          ? "rounded-2xl px-5 py-2 sm:px-8 sm:py-5 "
          : "min-h-14 px-5 py-2.5 sm:min-h-[4.5rem] sm:px-7 sm:py-3 ") +
        (peDeschis ? "border border-line shadow-card" : "shadow-lg")
      }
    >
      {a.showLogo && a.logo ? (
        <Image
          src={a.logo.src}
          alt={a.nume}
          width={a.logo.latime}
          height={a.logo.inaltime}
          className={mare ? "h-16 w-auto sm:h-24" : "h-9 w-auto sm:h-12"}
        />
      ) : (
        <span className="font-display text-xl font-extrabold uppercase tracking-wide text-antracit sm:text-3xl">
          {a.nume}
        </span>
      )}
    </div>
  );
}

/**
 * Imagine de conținut; cât timp `src` e `null`, arată un loc gol marcat (contur
 * punctat), ca să se vadă unde vine poza. Pozele se completează în `IMAGINI`.
 */
function Imagine({
  src,
  eticheta,
  className = "",
}: {
  src: string | null;
  eticheta: string;
  className?: string;
}) {
  if (src) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image src={src} alt={eticheta} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
      </div>
    );
  }
  return (
    <div
      className={`grid place-items-center border-2 border-dashed border-line bg-bg p-4 text-center text-sm text-muted ${className}`}
    >
      <span>
        Imagine:
        <br />
        {eticheta}
      </span>
    </div>
  );
}

function CheckIcon() {
  return (
    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent text-accent-ink">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M5 12l5 5 9-11" />
      </svg>
    </span>
  );
}
