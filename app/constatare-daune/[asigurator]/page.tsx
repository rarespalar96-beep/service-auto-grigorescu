import type { Metadata } from "next";
import Link from "next/link";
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
import JsonLd from "@/components/seo/JsonLd";
import { faqLd, breadcrumbLd } from "@/lib/jsonld";

/**
 * Pagini de destinație „Daună [asigurător]" — una per asigurător cu convenție de
 * decontare directă (vezi `content/asiguratori.ts`). Folosite pentru Google Ads și
 * căutări organice („daună Omniasig").
 *
 * Tracking: butoanele trimit `click_telefon` / `click_programare` cu
 * `buton = daune-{slug}-hero` (sus) sau `daune-{slug}-jos` (secțiunea de contact);
 * programarea are `utm_campaign = daune-{slug}`.
 */

type Params = { asigurator: string };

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

/** „Bulevardul Nicolae Grigorescu 46-48, Sector 3" → „Bd. Nicolae Grigorescu 46-48". */
function adresaScurta(): string {
  return site.contact.adresa.split(",")[0].replace(/^Bulevardul\s+/, "Bd. ");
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

      {/* HERO — compact pe mobil: H1 + subtitlu + ambele butoane încap deasupra
          bannerului de cookie și a barei fixe, fără scroll. */}
      <section className="bg-blueprint text-ink-invert">
        <div className="mx-auto max-w-6xl px-4 pb-8 pt-5 sm:px-6 sm:pb-16 sm:pt-12">
          <nav aria-label="Breadcrumb" className="hidden text-sm text-muted-invert sm:block">
            <Link href="/" className="hover:text-accent">Acasă</Link>
            <span className="mx-2" aria-hidden>/</span>
            <Link href="/constatare-daune" className="hover:text-accent">Constatare daune</Link>
            <span className="mx-2" aria-hidden>/</span>
            <span className="text-ink-invert">Daună {a.nume}</span>
          </nav>

          <div className="max-w-3xl sm:mt-6">
            <InsurerBadge a={a} />
            <h1 className="text-[1.7rem] sm:mt-3 font-bold uppercase leading-[1.1] sm:text-5xl sm:leading-[1.05]">
              Daună {a.nume}? Reparăm mașina pe dosar, în Sector 3
            </h1>
            <p className="mt-3 text-sm text-muted-invert sm:mt-4 sm:text-lg">
              Service partener {a.nume} pentru decontare directă · Autorizat RAR ·{" "}
              {adresaScurta()}
            </p>

            <div className="mt-5 flex flex-col gap-3 sm:mt-8 sm:flex-row">
              <CallButton
                sursa={butonHero}
                tone="dark"
                size="lg"
                eticheta="Sună acum"
                className="w-full sm:w-auto"
              />
              <BookingButton
                campaign={campaign}
                buton={butonHero}
                target={tinta}
                tone="dark"
                size="lg"
                className="w-full sm:w-auto"
              >
                Programează constatarea
              </BookingButton>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-bg">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
          <p className="text-lg leading-relaxed text-ink">{a.intro}</p>

          {/* Ce facem noi */}
          <h2 className="mt-12 text-2xl font-bold uppercase text-ink">
            Ce facem noi pentru tine
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            <Card icon="dosar" titlu="Deschidem dosarul de daună">
              Facem avizarea la {a.nume}, completăm actele și urmărim dosarul până la
              aprobarea devizului.
            </Card>
            <Card icon="cheie" titlu="Reparăm mașina">
              Tinichigerie, vopsitorie și mecanică în service-ul nostru, pe devizul
              aprobat de {a.nume}.
            </Card>
            <Card icon="masina" titlu="Îți dăm mașină la schimb">
              Cât timp mașina ta e la noi în reparație, primești una la schimb și nu
              rămâi pe jos.
            </Card>
          </ul>

          {/* Pași */}
          <h2 className="mt-12 text-2xl font-bold uppercase text-ink">
            De la accident la mașina reparată
          </h2>
          <ol className="mt-6 overflow-hidden rounded-xl border border-line bg-surface shadow-card">
            {[
              {
                titlu: "Ne suni după accident",
                text: `Ne spui ce s-a întâmplat și îți confirmăm ce acte să ai la tine. Nu e nevoie să cauți tu pe cine să suni la ${a.nume}.`,
              },
              {
                titlu: `Deschidem dosarul la ${a.nume}`,
                text: "Facem avizarea, programăm constatarea și pregătim devizul de reparație.",
              },
              {
                titlu: "Reparăm mașina",
                text: `După ce ${a.nume} aprobă devizul, începem reparația. Între timp conduci mașina la schimb.`,
              },
              {
                titlu: "Ridici mașina reparată",
                text: `Decontăm direct cu ${a.nume}, deci nu plătești reparația din buzunar.`,
              },
            ].map((pas, i) => (
              <li key={pas.titlu} className="flex gap-4 border-b border-line p-5 last:border-b-0">
                <span
                  aria-hidden
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-antracit font-display text-base font-bold text-accent-light"
                >
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-ink">
                    {pas.titlu}
                  </h3>
                  <p className="mt-1 text-muted">{pas.text}</p>
                </div>
              </li>
            ))}
          </ol>

          {/* Acte */}
          <h2 className="mt-12 text-2xl font-bold uppercase text-ink">
            Actele necesare la un dosar RCA
          </h2>
          <ul className="mt-6 space-y-3">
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

          {/* Cum avizezi */}
          <h2 className="mt-12 text-2xl font-bold uppercase text-ink">
            Cum avizezi dauna la {a.nume}
          </h2>
          <div className="mt-6 rounded-xl border border-line bg-surface p-6 shadow-card">
            <p className="text-ink">
              <strong>Cel mai simplu:</strong> ne suni la{" "}
              <span className="whitespace-nowrap font-semibold">{site.contact.telefonAfisat}</span>{" "}
              și facem noi avizarea la {a.nume}, ca parte din dosarul de daună.
            </p>

            {a.avizare.canale.length > 0 ? (
              <>
                <p className="mt-5 text-ink">Dacă preferi să avizezi singur, {a.nume} oferă:</p>
                <ul className="mt-3 space-y-2">
                  {a.avizare.canale.map((c) => (
                    <li key={c} className="flex items-start gap-3">
                      <CheckIcon />
                      <span className="text-ink">{c}</span>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="mt-5 text-ink">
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

          {/* FAQ */}
          <h2 className="mt-12 text-2xl font-bold uppercase text-ink">Întrebări frecvente</h2>
          <div className="mt-6 divide-y divide-line border-y border-line">
            {faq.map((f) => (
              <details key={f.intrebare} className="group py-2">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-lg font-semibold uppercase tracking-wide text-ink">
                  {f.intrebare}
                  <span
                    aria-hidden
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-line text-muted transition-all group-open:rotate-45 group-open:border-accent group-open:text-accent"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-4 text-muted">{f.raspuns}</p>
              </details>
            ))}
          </div>

          {/* Ceilalți asigurători — legături interne */}
          <h2 className="mt-12 text-xl font-bold uppercase text-ink">
            Lucrăm și cu alți asigurători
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
          {a.nume} și celelalte mărci aparțin proprietarilor lor. {site.nume} are convenție
          de decontare directă cu {a.nume}.
        </p>
      </section>
    </>
  );
}

/** Numele asigurătorului ca badge text; logo-ul doar când `showLogo` devine true. */
function InsurerBadge({ a }: { a: Asigurator }) {
  return (
    // Ascuns pe mobil: acolo spațiul de deasupra bannerului de cookie e prețios,
    // iar numele asigurătorului apare oricum în H1 și în subtitlu.
    <span className="hidden items-center gap-2 rounded-md sm:inline-flex border border-accent/30 bg-accent/10 px-2.5 py-1 font-display text-xs font-semibold uppercase tracking-widest text-accent-light">
      {a.showLogo && a.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={a.logo} alt="" className="h-4 w-auto" />
      ) : null}
      Decontare directă · {a.nume}
    </span>
  );
}

type CardIcon = "dosar" | "cheie" | "masina";

function Card({
  icon,
  titlu,
  children,
}: {
  icon: CardIcon;
  titlu: string;
  children: React.ReactNode;
}) {
  const paths: Record<CardIcon, React.ReactNode> = {
    dosar: (
      <>
        <rect x="6" y="4" width="12" height="17" rx="2" />
        <path d="M9 4V3h6v1M9 10h6M9 14h6" />
      </>
    ),
    cheie: <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z" />,
    masina: (
      <>
        <path d="M4 13l1.8-5A2 2 0 0 1 7.7 6.5h8.6a2 2 0 0 1 1.9 1.5L20 13" />
        <path d="M2.5 13h19v3.5a1 1 0 0 1-1 1H3.5a1 1 0 0 1-1-1V13z" />
        <circle cx="7.5" cy="17.5" r="1.6" />
        <circle cx="16.5" cy="17.5" r="1.6" />
      </>
    ),
  };
  return (
    <li className="rounded-xl border border-line bg-surface p-5 shadow-card">
      <span className="grid h-12 w-12 place-items-center rounded-lg bg-accent/[0.08] text-accent ring-1 ring-accent/15">
        <svg
          width={26}
          height={26}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          {paths[icon]}
        </svg>
      </span>
      <h3 className="mt-4 font-display text-lg font-semibold uppercase tracking-wide text-ink">
        {titlu}
      </h3>
      <p className="mt-1 text-muted">{children}</p>
    </li>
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
