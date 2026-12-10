import type { Metadata } from "next";
import Link from "next/link";
import { site, adresaCompleta } from "@/content/site";
import LegalPage from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Politica de confidențialitate",
  description: `Cum prelucrează ${site.firma.denumire} datele personale ale clienților și ale vizitatorilor site-ului.`,
  alternates: { canonical: "/politica-de-confidentialitate" },
};

/*
 * Structura urmează politicile service-urilor auto din piață (ex. Autoerebus,
 * Automatico), adaptată la activitatea noastră: service, ITP, dosare de daună RCA,
 * mașină la schimb.
 *
 * DE CONFIRMAT cu proprietarul / un consultant juridic:
 *  - perioadele de păstrare din tabel (alese pe termenul general de prescripție de 3 ani
 *    și pe Legea contabilității);
 *  - supravegherea video: dacă service-ul are camere, se adaugă o secțiune (zone,
 *    scop, temei art. 6(1)(f), păstrare max. 30 de zile, semnalizare), ca la Automatico;
 *  - mesaje de reamintire (ITP, revizie): se trimit doar cu acord, cum scrie mai jos.
 */

const pastrare: { ce: string; cat: string }[] = [
  {
    ce: "Facturi și alte documente contabile",
    cat: "Termenele din Legea contabilității nr. 82/1991 (de regulă 10 ani de la încheierea anului financiar).",
  },
  {
    ce: "Comenzi de lucru, devize, istoricul intervențiilor pe mașină",
    cat: "3 ani de la ultima intervenție (garanție, reclamații, termenul general de prescripție).",
  },
  {
    ce: "Dosare de daună RCA (acte, fotografii, corespondența cu asigurătorul)",
    cat: "3 ani de la închiderea dosarului; documentele contabile asociate, conform rândului de mai sus.",
  },
  {
    ce: "Mașina la schimb (contract de folosință, date din permis, proces-verbal de predare)",
    cat: "3 ani de la returnarea mașinii (amenzi, daune sau alte pretenții care pot apărea ulterior).",
  },
  {
    ce: "Inspecția tehnică periodică (ITP)",
    cat: "Conform reglementărilor Registrului Auto Român; datele inspecției sunt păstrate și în sistemul RAR.",
  },
  {
    ce: "Apeluri, emailuri și mesaje care nu au devenit comandă",
    cat: "Cel mult 12 luni de la ultimul contact.",
  },
  {
    ce: "Statistici Google Analytics",
    cat: "14 luni de la colectare, apoi șterse automat de Google.",
  },
  {
    ce: "Cookie-uri Google Ads",
    cat: "Cel mult 90 de zile în browserul tău (cele de pe domeniul Google, cel mult 13 luni).",
  },
  {
    ce: "Jurnalul consimțământului pentru cookie-uri",
    cat: "3 ani de la ultima alegere.",
  },
  {
    ce: "Date tehnice de acces (Cloudflare)",
    cat: "Pe durata scurtă necesară securității, conform politicilor Cloudflare.",
  },
];

export default function PoliticaPage() {
  const { firma, contact } = site;
  const domeniu = site.url.replace("https://", "");

  return (
    <LegalPage titlu="Politica de confidențialitate" actualizat="decembrie 2026">
      <p>
        Această politică explică modul în care {firma.denumire} („noi”), care operează
        service-ul {site.nume} și site-ul {domeniu}, prelucrează datele cu caracter
        personal ale clienților și ale vizitatorilor site-ului, în conformitate cu
        Regulamentul (UE) 2016/679 (GDPR) și cu legislația română aplicabilă (Legea nr.
        190/2018, Legea nr. 506/2004).
      </p>

      <h2>1. Cine suntem (operatorul datelor)</h2>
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
      <p>
        Nu avem obligația de a numi un responsabil cu protecția datelor (DPO), conform
        art. 37 GDPR, deoarece nu prelucrăm date la scară largă și nici categorii
        speciale de date. Pentru orice întrebare despre datele tale ne poți contacta
        direct, la datele de mai sus.
      </p>

      <h2>2. Principiile după care lucrăm</h2>
      <p>
        Colectăm doar datele de care avem nevoie pentru un scop clar, le folosim numai
        pentru acel scop, le păstrăm cât e necesar și le protejăm. Nu vindem date
        personale și nu le folosim pentru profilare.
      </p>

      <h2>3. Ce date prelucrăm, de ce și pe ce temei</h2>

      <p>
        <strong>a) Clienții service-ului (reparații, revizii, diagnoză)</strong>
      </p>
      <ul>
        <li>
          Date de identificare și contact: nume, telefon, email; pentru facturare,
          adresa sau, pentru firme, denumirea și CUI-ul.
        </li>
        <li>
          Datele mașinii: număr de înmatriculare, serie de șasiu (VIN), marcă, model,
          kilometraj, lucrările cerute și efectuate, piesele montate, constatările
          tehnice și datele de diagnoză citite din calculatorul mașinii.
        </li>
        <li>
          Scop: să facem devizul, reparația, factura și să acordăm garanția. Temei:
          executarea contractului cu tine (art. 6 alin. (1) lit. b GDPR) și obligațiile
          legale fiscale și contabile (art. 6 alin. (1) lit. c GDPR).
        </li>
      </ul>

      <p>
        <strong>b) Inspecția tehnică periodică (ITP)</strong>
      </p>
      <ul>
        <li>
          Datele din certificatul de înmatriculare (număr, VIN, deținător), kilometrajul
          și rezultatele inspecției.
        </li>
        <li>
          Scop: efectuarea inspecției și înregistrarea ei în sistemul Registrului Auto
          Român (RAR). Temei: obligația legală a stației ITP (art. 6 alin. (1) lit. c
          GDPR) și contractul cu tine (lit. b).
        </li>
      </ul>

      <p>
        <strong>c) Dosarele de daună RCA</strong>
      </p>
      <ul>
        <li>
          Datele tale de contact, datele poliței RCA (a ta și a celui vinovat),
          constatarea amiabilă sau documentul emis de poliție, fotografiile daunelor,
          devizul și copii ale actelor pe care le cere asigurătorul (de exemplu carte
          de identitate, permis de conducere, certificat de înmatriculare).
        </li>
        <li>
          Scop: deschiderea, instrumentarea și avizarea dosarului de daună, reparația
          și facturarea către asigurător. Temei: contractul cu tine, inclusiv
          demersurile făcute la cererea ta (art. 6 alin. (1) lit. b GDPR), și interesul
          nostru legitim de a obține plata reparației de la asigurător (lit. f).
        </li>
      </ul>

      <p>
        <strong>d) Mașina la schimb</strong>
      </p>
      <ul>
        <li>
          Nume, date din cartea de identitate și din permisul de conducere, telefon,
          perioada folosirii, kilometrajul și starea mașinii la predare și la
          returnare.
        </li>
        <li>
          Scop: punerea la dispoziție a mașinii și rezolvarea eventualelor amenzi sau
          daune din perioada folosirii. Temei: contractul de folosință (art. 6 alin. (1)
          lit. b GDPR) și interesul nostru legitim de a ne apăra drepturile (lit. f).
        </li>
      </ul>

      <p>
        <strong>e) Când ne suni sau ne scrii</strong>
      </p>
      <ul>
        <li>
          Numele, numărul de telefon sau adresa de email și ce ne comunici despre mașină.
        </li>
        <li>
          Scop: să îți răspundem, să îți facem o ofertă sau o programare. Temei:
          demersurile premergătoare unui contract, făcute la cererea ta (art. 6 alin. (1)
          lit. b GDPR).
        </li>
      </ul>

      <p>
        <strong>f) Vizitatorii site-ului</strong>
      </p>
      <p>
        Site-ul este informativ și nu conține formulare de contact sau conturi de
        utilizator.
      </p>
      <ul>
        <li>
          <strong>Statistici de vizitare (Google Analytics 4):</strong> pagini vizitate,
          durata vizitei, tipul de dispozitiv, oraș aproximativ, clicuri pe butoanele de
          apel și programare. Scop: să înțelegem cum este folosit site-ul și să îl
          îmbunătățim. Temei: consimțământul tău (art. 6 alin. (1) lit. a GDPR), dat
          prin butonul „Accept” din bannerul de cookie-uri.
        </li>
        <li>
          <strong>Măsurarea reclamelor (Google Ads):</strong> dacă ai ajuns pe site
          dintr-o reclamă Google și dacă ai apăsat apoi pe apel sau programare. Scop:
          măsurarea eficienței reclamelor. Temei: consimțământul tău (art. 6 alin. (1)
          lit. a GDPR).
        </li>
        <li>
          <strong>Jurnalul consimțământului:</strong> un cod aleator (ID de
          consimțământ), alegerea ta (accept sau refuz), versiunea politicii și data. Nu
          conține adresa IP sau alte date care să te identifice direct. Scop: să putem
          dovedi că am respectat alegerea ta. Temei: obligația legală de a demonstra
          consimțământul (art. 6 alin. (1) lit. c și art. 7 alin. (1) GDPR).
        </li>
        <li>
          <strong>Date tehnice de acces:</strong> adresa IP, tipul browserului și ora
          cererii, prelucrate automat de furnizorul nostru de găzduire (Cloudflare)
          pentru a livra paginile și a proteja site-ul împotriva atacurilor. Temei:
          interesul nostru legitim de a asigura funcționarea și securitatea site-ului
          (art. 6 alin. (1) lit. f GDPR).
        </li>
      </ul>

      <h2>4. De unde avem datele</h2>
      <ul>
        <li>De la tine, când ne suni, ne scrii sau vii la service;</li>
        <li>Din mașina adusă la service: datele de diagnoză din calculatorul de bord;</li>
        <li>
          De la asigurători, în dosarele de daună (de exemplu numărul dosarului și
          rezultatul constatării);
        </li>
        <li>De la platforma de programări gatadedrum.com, când te programezi acolo;</li>
        <li>Automat, din folosirea site-ului, în condițiile de la punctul 3 f).</li>
      </ul>

      <h2>5. Programările online</h2>
      <p>
        Programările se fac pe platforma externă gatadedrum.com. Când apeși
        „Programează-te”, ești redirecționat către această platformă, care are propria
        politică de confidențialitate. Datele introduse acolo sunt prelucrate de
        operatorul platformei, în calitate de operator independent; noi primim de la
        aceasta doar datele necesare pentru programarea ta.
      </p>

      <h2>6. Cookie-uri</h2>
      <p>
        Folosim stocare strict necesară pentru a ține minte alegerea ta și, doar cu
        acordul tău, cookie-uri de analiză și publicitate (Google Analytics, Google
        Ads). Poți accepta sau refuza din bannerul afișat la prima vizită și îți poți
        schimba alegerea oricând din „Setări cookie”, în subsolul paginii. Lista
        completă e în <Link href="/politica-cookies">politica de cookies</Link>. Harta
        Google Maps se încarcă doar după ce apeși pe ea.
      </p>

      <h2>7. Către cine transmitem date</h2>
      <p>
        Nu vindem datele tale. Le transmitem doar destinatarilor de mai jos, în limita
        necesară scopului:
      </p>
      <ul>
        <li>
          Societățile de asigurare implicate în dosarul tău de daună, exclusiv pentru
          soluționarea dosarului;
        </li>
        <li>Registrul Auto Român (RAR), pentru inspecțiile ITP, conform legii;</li>
        <li>Contabilul sau firma de contabilitate cu care lucrăm, pentru evidența fiscală;</li>
        <li>
          Furnizori de servicii IT, în calitate de împuterniciți (art. 28 GDPR): Google
          (emailul și, doar dacă ai acceptat cookie-urile, Google Analytics și Google
          Ads; Google Maps la încărcarea hărții) și Cloudflare (găzduirea site-ului și
          jurnalul consimțământului);
        </li>
        <li>Platforma de programări gatadedrum.com, dacă alegi să te programezi;</li>
        <li>
          Autorități publice (de exemplu ANAF, poliție, instanțe) și consultanți juridici,
          doar când legea ne obligă sau pentru apărarea unui drept.
        </li>
      </ul>

      <h2>8. Transferuri în afara UE</h2>
      <p>
        Google și Cloudflare pot prelucra date și în SUA. Transferurile se fac în baza
        deciziei de adecvare EU-US Data Privacy Framework, la care ambele companii sunt
        certificate, și a clauzelor contractuale standard aprobate de Comisia
        Europeană.
      </p>

      <h2>9. Cât timp păstrăm datele</h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-line">
              <th className="py-2 pr-4 font-bold">Date</th>
              <th className="py-2 font-bold">Cât le păstrăm</th>
            </tr>
          </thead>
          <tbody>
            {pastrare.map((r) => (
              <tr key={r.ce} className="border-b border-line align-top">
                <td className="py-2 pr-4">{r.ce}</td>
                <td className="py-2 text-muted">{r.cat}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Datele pot fi păstrate mai mult doar dacă legea o cere sau dacă sunt necesare
        într-o reclamație sau un litigiu în curs. La final sunt șterse sau
        anonimizate.
      </p>

      <h2>10. Cum protejăm datele</h2>
      <p>
        Accesul la datele clienților îl au doar angajații care au nevoie de ele pentru
        lucrarea respectivă. Luăm măsuri tehnice și organizatorice potrivite
        (acces restricționat la documente și la conturile electronice, parole) și
        lucrăm doar cu furnizori care oferă garanții de securitate conforme cu GDPR.
      </p>

      <h2>11. Mesaje de marketing</h2>
      <p>
        Te contactăm pentru lucrarea ta (de exemplu ca să îți spunem că mașina e
        gata). Mesaje promoționale sau reamintiri (de exemplu pentru ITP sau revizie) îți
        trimitem doar dacă ne-ai dat acordul, pe care îl poți retrage oricând, cu un
        simplu mesaj sau telefon.
      </p>

      <h2>12. Decizii automate și minori</h2>
      <p>
        Nu luăm decizii automate cu efecte juridice asupra ta și nu facem profilare.
        Site-ul nu se adresează copiilor sub 16 ani și nu colectăm cu bună știință date
        despre aceștia.
      </p>

      <h2>13. Drepturile tale</h2>
      <p>Conform GDPR (art. 15–22), ai dreptul:</p>
      <ul>
        <li>să afli ce date prelucrăm despre tine și să primești o copie (acces);</li>
        <li>să ceri corectarea datelor inexacte (rectificare);</li>
        <li>să ceri ștergerea datelor, când nu mai avem un motiv legal să le păstrăm;</li>
        <li>să ceri restricționarea prelucrării;</li>
        <li>să te opui prelucrării bazate pe interesul legitim;</li>
        <li>să primești datele într-un format structurat (portabilitate);</li>
        <li>
          să îți retragi oricând consimțământul (pentru cookie-uri, din „Setări
          cookie”), fără a afecta legalitatea prelucrării dinainte de retragere;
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

      <h2>14. Cum îți exerciți drepturile</h2>
      <p>
        Scrie-ne la <a href={`mailto:${contact.email}`}>{contact.email}</a> sau prin
        poștă, la punctul de lucru de mai sus. Ca să nu dăm datele altcuiva, îți putem
        cere informații care să confirme că cererea vine de la tine (de exemplu numărul
        de înmatriculare al mașinii și numărul de telefon folosit la service).
      </p>
      <p>
        Îți răspundem gratuit, în cel mult o lună. Pentru cereri complexe, termenul se
        poate prelungi cu încă două luni, iar în acest caz te anunțăm în prima lună.
        Pentru cereri legate de cookie-uri, include ID-ul de consimțământ, pe care îl
        vezi apăsând „Setări cookie” în subsolul paginii.
      </p>

      <h2>15. Incidente de securitate</h2>
      <p>
        Dacă datele tale sunt afectate de un incident de securitate, anunțăm ANSPDCP în
        cel mult 72 de ore de la constatare, iar dacă incidentul prezintă un risc ridicat
        pentru tine, te anunțăm și pe tine, fără întârzieri nejustificate.
      </p>

      <h2>16. Modificări ale politicii</h2>
      <p>
        Putem actualiza această politică atunci când se schimbă serviciile noastre,
        furnizorii folosiți sau legislația. Data ultimei actualizări este afișată la
        începutul paginii. Dacă schimbarea privește cookie-urile, îți cerem din nou
        acordul prin banner.
      </p>
    </LegalPage>
  );
}
