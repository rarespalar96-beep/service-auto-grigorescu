import type { Metadata } from "next";
import Link from "next/link";
import { site, adresaCompleta } from "@/content/site";
import LegalPage from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Politica de cookies",
  description: `Ce cookie-uri folosește site-ul ${site.nume}, de ce și cum îți retragi consimțământul.`,
  alternates: { canonical: "/politica-cookies" },
};

/*
 * TODO: text recomandat a fi revizuit juridic. După orice schimbare a listei de
 * cookie-uri, actualizează și `VERSIUNE_POLITICA` din `lib/consent.ts` (verifică în
 * DevTools → Application → Cookies ce se creează realmente).
 */

interface RandCookie {
  nume: string;
  furnizor: string;
  scop: string;
  durata: string;
}

const necesare: RandCookie[] = [
  {
    nume: "cookie-consent (localStorage)",
    furnizor: site.nume,
    scop:
      "Reține categoriile pe care le-ai ales (analiză, marketing), data, versiunea politicii și ID-ul aleator al consimțământului.",
    durata: "Până o ștergi din browser",
  },
  {
    nume: "Jurnal consimțământ (server)",
    furnizor: `${site.nume} (găzduit la Cloudflare)`,
    scop:
      "Copie a alegerii tale (ID aleator, categoriile acceptate sau refuzate, versiunea politicii, data), fără IP, ca dovadă a consimțământului.",
    durata: "3 ani",
  },
];

const analiza: RandCookie[] = [
  {
    nume: "_ga",
    furnizor: "Google Analytics",
    scop: "Distinge vizitatorii unici, pentru statistici agregate de trafic.",
    durata: "2 ani",
  },
  {
    nume: "_ga_*",
    furnizor: "Google Analytics",
    scop: "Păstrează starea sesiunii (pagini vizitate, durată).",
    durata: "2 ani",
  },
];

const marketing: RandCookie[] = [
  {
    nume: "_gcl_au",
    furnizor: "Google Ads",
    scop: "Măsoară conversiile (apeluri, programări) venite din reclame Google.",
    durata: "90 de zile",
  },
  {
    nume: "_gcl_aw, _gcl_gs",
    furnizor: "Google Ads",
    scop: "Reține clicul pe reclama Google care te-a adus pe site.",
    durata: "90 de zile",
  },
  {
    nume: "IDE, test_cookie (doubleclick.net)",
    furnizor: "Google",
    scop: "Măsurarea și personalizarea reclamelor Google, pe domeniul Google.",
    durata: "Până la 13 luni",
  },
];

function TabelCookie({ randuri }: { randuri: RandCookie[] }) {
  return (
    <div className="overflow-x-auto rounded-md border border-line bg-surface">
      <table className="w-full min-w-[34rem] text-left text-sm">
        <thead className="bg-bg font-display uppercase tracking-wide text-ink">
          <tr>
            <th className="px-3 py-2">Cookie</th>
            <th className="px-3 py-2">Furnizor</th>
            <th className="px-3 py-2">Scop</th>
            <th className="px-3 py-2">Durată</th>
          </tr>
        </thead>
        <tbody>
          {randuri.map((r) => (
            <tr key={r.nume} className="border-t border-line align-top">
              <td className="px-3 py-2 font-mono text-xs">{r.nume}</td>
              <td className="px-3 py-2">{r.furnizor}</td>
              <td className="px-3 py-2">{r.scop}</td>
              <td className="px-3 py-2 whitespace-nowrap">{r.durata}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function PoliticaCookiesPage() {
  return (
    <LegalPage titlu="Politica de cookies" actualizat="decembrie 2026">
      <p>
        Această pagină explică ce cookie-uri și tehnologii similare folosește site-ul{" "}
        {site.url.replace("https://", "")}, de ce le folosim și cum îți poți schimba
        alegerea. Se completează cu{" "}
        <Link href="/politica-de-confidentialitate">politica de confidențialitate</Link>.
      </p>

      <h2>Ce sunt cookie-urile</h2>
      <p>
        Cookie-urile sunt fișiere mici salvate de browser când vizitezi un site. Unele
        sunt necesare ca site-ul să funcționeze, altele ne ajută să înțelegem cum e
        folosit site-ul și cât de eficiente sunt reclamele noastre.
      </p>

      <h2>Cele trei categorii</h2>
      <p>
        La prima vizită îți arătăm o fereastră în care alegi separat fiecare categorie de
        mai jos. Poți apăsa „Accept toate”, „Refuz” (doar cele strict necesare) sau
        poți porni doar ce vrei și apăsa „Salvează preferințele”. Analiza și marketingul
        sunt oprite până le pornești tu.
      </p>

      <h3>1. Strict necesare — mereu active</h3>
      <p>
        Nu necesită consimțământ și nu pot fi oprite. Salvează doar alegerea ta de
        consimțământ, ca să nu te întrebăm la fiecare vizită și să putem dovedi, la
        nevoie, că am respectat-o.
      </p>
      <TabelCookie randuri={necesare} />

      <h3>2. Analiză (Google Analytics 4) — oprită din start</h3>
      <p>
        Se activează doar dacă pornești categoria „Analiză” sau apeși „Accept toate”. Ne
        arată, agregat, câte persoane vizitează site-ul, ce pagini citesc și câte apasă
        pe butoanele de apel sau programare. Datele statistice sunt păstrate de Google
        14 luni, apoi șterse automat.
      </p>
      <TabelCookie randuri={analiza} />

      <h3>3. Marketing (Google Ads) — oprit din start</h3>
      <p>
        Se activează doar dacă pornești categoria „Marketing” sau apeși „Accept toate”.
        Ne arată dacă reclamele Google aduc apeluri și programări, ca să nu plătim
        pentru reclame care nu funcționează.
      </p>
      <TabelCookie randuri={marketing} />

      <h2>Ce se întâmplă dacă refuzi</h2>
      <p>
        Folosim Google Consent Mode v2. Pentru fiecare categorie pe care nu o pornești,
        nu se salvează cookie-urile Google ale categoriei respective: fără „Analiză”, nu
        apar cookie-urile _ga; fără „Marketing”, nu apar cookie-urile _gcl. Google poate primi semnale anonime, fără cookie-uri și
        fără identificatori (de ex. că a avut loc o vizită), pe care le folosește doar
        pentru estimări statistice agregate. Site-ul funcționează la fel, indiferent de
        alegere.
      </p>

      <h2>Cum îți retragi sau schimbi consimțământul</h2>
      <p>
        Retragerea e la fel de simplă ca acordul. Fiecare alegere primește un ID de
        consimțământ aleator, pe care îl vezi în fereastra „Setări cookie”; îl poți
        menționa dacă ne contactezi în legătură cu cookie-urile.
      </p>
      <ul>
        <li>
          Apasă „Setări cookie” în subsolul oricărei pagini: fereastra se deschide cu
          alegerile tale actuale. Oprește categoria dorită și apasă „Salvează
          preferințele”, sau apasă „Refuz”. Cookie-urile Google ale categoriilor oprite,
          deja create pe acest site, se șterg imediat.
        </li>
        <li>
          Poți șterge oricând cookie-urile și datele site-ului din setările browserului.
        </li>
        <li>
          Pentru reclamele Google în general, vezi{" "}
          <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
            setările de reclame Google
          </a>
          .
        </li>
      </ul>

      <h2>Transferuri în afara UE</h2>
      <p>
        Google poate prelucra date în SUA, în baza EU-US Data Privacy Framework și a
        clauzelor contractuale standard. Detalii în{" "}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
          politica de confidențialitate Google
        </a>
        .
      </p>

      <h2>Contact</h2>
      <p>
        {site.firma.denumire}, CUI {site.firma.cui}, sediul social: {site.firma.sediuSocial}.
        Punct de lucru: {adresaCompleta()}, cod poștal {site.contact.codPostal}.
        Telefon: {site.contact.telefonAfisat}. Email:{" "}
        <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
      </p>
    </LegalPage>
  );
}
