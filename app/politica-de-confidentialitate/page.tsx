import type { Metadata } from "next";
import Link from "next/link";
import { site, adresaCompleta } from "@/content/site";
import LegalPage from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Politica de confidențialitate",
  description: `Cum prelucrează ${site.firma.denumire} datele personale și cookie-urile.`,
  alternates: { canonical: "/politica-de-confidentialitate" },
};

/*
 * TODO: text recomandat a fi revizuit de un consultant juridic înainte de lansare —
 * în special perioadele de stocare și temeiurile juridice.
 */
export default function PoliticaPage() {
  const { firma, contact } = site;

  return (
    <LegalPage titlu="Politica de confidențialitate" actualizat="decembrie 2026">
      <p>
        Această politică explică modul în care {firma.denumire} („noi”), care operează
        service-ul {site.nume} și site-ul {site.url.replace("https://", "")}, prelucrează
        datele cu caracter personal, în conformitate cu Regulamentul (UE) 2016/679
        (GDPR) și cu legislația română aplicabilă (Legea nr. 190/2018, Legea nr.
        506/2004).
      </p>

      <h2>Cine suntem (operatorul datelor)</h2>
      <ul>
        <li>Denumire: {firma.denumire}</li>
        <li>CUI: {firma.cui}</li>
        <li>Nr. de înregistrare la Registrul Comerțului: {firma.regCom}</li>
        <li>EUID: {firma.euid}</li>
        <li>Sediul social: {firma.sediuSocial}</li>
        <li>
          Punct de lucru (service): {adresaCompleta()}, cod poștal {contact.codPostal}
        </li>
        <li>
          Contact pentru protecția datelor:{" "}
          <a href={`mailto:${contact.email}`}>{contact.email}</a>, telefon{" "}
          {contact.telefonAfisat}
        </li>
      </ul>

      <h2>Ce date prelucrăm, de ce și pe ce temei</h2>
      <p>
        Site-ul este informativ și nu conține formulare de contact sau conturi de
        utilizator. Prelucrăm următoarele categorii de date:
      </p>
      <ul>
        <li>
          <strong>Statistici de vizitare (Google Analytics 4)</strong> — pagini vizitate,
          durata vizitei, tipul de dispozitiv, oraș aproximativ, clicuri pe butoanele de
          apel și programare. Scop: să înțelegem cum este folosit site-ul și să îl
          îmbunătățim. Temei: consimțământul tău (art. 6 alin. (1) lit. a GDPR), dat
          prin categoria „Analiză” din fereastra de cookie-uri.
        </li>
        <li>
          <strong>Măsurarea reclamelor (Google Ads)</strong> — dacă ai ajuns pe site
          dintr-o reclamă Google și dacă ai apăsat apoi pe apel sau programare. Scop:
          măsurarea eficienței reclamelor. Temei: consimțământul tău (art. 6 alin. (1)
          lit. a GDPR), dat prin categoria „Marketing” din fereastra de cookie-uri.
        </li>
        <li>
          <strong>Jurnalul consimțământului</strong> — un cod aleator (ID de
          consimțământ), categoriile pe care le-ai acceptat sau refuzat, versiunea
          politicii și data. Nu
          conține adresa IP sau alte date care să te identifice direct. Scop: să putem
          dovedi că am respectat alegerea ta. Temei: obligația legală de a demonstra
          consimțământul (art. 6 alin. (1) lit. c și art. 7 alin. (1) GDPR).
        </li>
        <li>
          <strong>Date tehnice de acces</strong> — adresa IP, tipul browserului și ora
          cererii, prelucrate automat de furnizorul nostru de găzduire (Cloudflare)
          pentru a livra paginile și a proteja site-ul împotriva atacurilor. Temei:
          interesul nostru legitim de a asigura funcționarea și securitatea site-ului
          (art. 6 alin. (1) lit. f GDPR).
        </li>
        <li>
          <strong>Date pe care ni le dai când ne suni sau ne scrii</strong> — nume,
          telefon, email, date despre mașină. Scop: să îți răspundem, să îți facem o
          ofertă sau o programare. Temei: demersurile premergătoare unui contract,
          făcute la cererea ta (art. 6 alin. (1) lit. b GDPR).
        </li>
      </ul>
      <p>
        Nu luăm decizii automate cu efecte juridice asupra ta și nu facem profilare pe
        baza datelor de pe acest site.
      </p>

      <h2>Programările online</h2>
      <p>
        Programările se fac pe platforma externă gatadedrum.com. Când apeși
        „Programează-te”, ești redirecționat către această platformă, care are propria
        politică de confidențialitate. Datele introduse acolo sunt prelucrate de
        operatorul platformei, în calitate de operator independent; noi primim de la
        aceasta doar datele necesare pentru programarea ta.
      </p>

      <h2>Cookie-uri</h2>
      <p>
        Folosim stocare strict necesară pentru a ține minte alegerea ta și, doar cu
        acordul tău, cookie-uri de analiză și publicitate (Google Analytics, Google
        Ads). Alegi separat fiecare categorie în fereastra afișată la prima vizită și
        îți poți schimba alegerea oricând din „Setări cookie”, în subsolul paginii. Lista
        completă e în <Link href="/politica-cookies">politica de cookies</Link>. Harta
        Google Maps se încarcă doar după ce apeși pe ea.
      </p>

      <h2>Cât timp păstrăm datele</h2>
      <ul>
        <li>
          Statisticile Google Analytics: 14 luni de la colectare, apoi sunt șterse
          automat de Google.
        </li>
        <li>
          Cookie-urile Google Ads: maximum 90 de zile în browserul tău (cele de pe
          domeniul Google, maximum 13 luni).
        </li>
        <li>
          Jurnalul consimțământului: 3 ani de la ultima alegere, termenul general de
          prescripție în care ni s-ar putea cere dovada acordului.
        </li>
        <li>
          Datele tehnice de acces (Cloudflare): pe durata scurtă necesară securității,
          conform politicilor Cloudflare.
        </li>
        <li>
          Datele din apeluri și emailuri: cât este necesar pentru a-ți răspunde și a
          finaliza solicitarea; dacă devii client, documentele contabile (de ex.
          facturile) se păstrează conform termenelor legale.
        </li>
      </ul>

      <h2>Către cine transmitem date</h2>
      <p>Nu vindem datele tale. Le transmitem doar acestor furnizori, în limita necesară:</p>
      <ul>
        <li>
          Google Ireland Limited — Google Analytics și Google Ads, doar dacă ai acceptat
          cookie-urile; Google Maps, la încărcarea hărții;
        </li>
        <li>
          Cloudflare, Inc. — găzduirea site-ului și stocarea jurnalului de
          consimțământ, în calitate de împuternicit;
        </li>
        <li>Platforma de programări gatadedrum.com, dacă alegi să te programezi;</li>
        <li>Autorități publice, doar când legea ne obligă.</li>
      </ul>

      <h2>Transferuri în afara UE</h2>
      <p>
        Google și Cloudflare pot prelucra date și în SUA. Transferurile se fac în baza
        deciziei de adecvare EU-US Data Privacy Framework, la care ambele companii sunt
        certificate, și a clauzelor contractuale standard aprobate de Comisia
        Europeană.
      </p>

      <h2>Drepturile tale</h2>
      <p>Conform GDPR, ai dreptul:</p>
      <ul>
        <li>să afli ce date prelucrăm despre tine și să primești o copie (acces);</li>
        <li>să ceri corectarea datelor inexacte (rectificare);</li>
        <li>să ceri ștergerea datelor;</li>
        <li>să ceri restricționarea prelucrării;</li>
        <li>să te opui prelucrării bazate pe interesul legitim;</li>
        <li>să primești datele într-un format structurat (portabilitate);</li>
        <li>
          să îți retragi oricând consimțământul, din „Setări cookie”, fără a afecta
          legalitatea prelucrării dinainte de retragere;
        </li>
        <li>
          să depui o plângere la Autoritatea Națională de Supraveghere a Prelucrării
          Datelor cu Caracter Personal (ANSPDCP), B-dul G-ral. Gheorghe Magheru nr.
          28-30, Sector 1, București,{" "}
          <a href="https://www.dataprotection.ro" target="_blank" rel="noopener noreferrer">
            www.dataprotection.ro
          </a>
          .
        </li>
      </ul>
      <p>
        Pentru exercitarea drepturilor, scrie-ne la{" "}
        <a href={`mailto:${contact.email}`}>{contact.email}</a>. Îți răspundem în cel
        mult o lună. Pentru cereri legate de cookie-uri, include ID-ul de
        consimțământ, pe care îl vezi apăsând „Setări cookie” în subsolul paginii.
      </p>

      <h2>Modificări ale politicii</h2>
      <p>
        Putem actualiza această politică atunci când se schimbă serviciile folosite pe
        site sau legislația. Data ultimei actualizări este afișată la începutul
        paginii.
      </p>
    </LegalPage>
  );
}
