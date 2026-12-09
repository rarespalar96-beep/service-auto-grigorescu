/**
 * Asigurătorii pentru care facem constatări și reparații pe dosar de daună — câte
 * o pagină de destinație pe `/constatare-daune/[slug]` (Google Ads + căutări
 * organice de tipul „daună Omniasig").
 *
 * NU scriem despre parteneriat / convenție / „service partener" cu asigurătorul
 * (decizia proprietarului): doar că la noi se fac constatarea și reparația pe dosar.
 *
 * REGULI pentru acest fișier:
 *  - Telefonul afișat pe pagini e DOAR al service-ului (`site.contact`), nu al
 *    asigurătorului (decizia proprietarului): clientul ne sună pe noi, iar
 *    avizarea o facem noi.
 *  - Informațiile despre asigurător (canale de avizare, formular online, fapte din
 *    FAQ) vin DOAR de pe site-ul oficial al acestuia, cu URL-ul sursei în
 *    `avizare.sursaUrl`. Ce nu e confirmat rămâne `null` + comentariu TODO.
 *  - Verificat direct pe site-urile oficiale la 2026-12-09.
 *  - Nu toate intrările sunt asigurători RCA: BAAR (vinovat fără RCA, neidentificat
 *    sau cu numere străine) și corespondenții Carte Verde (Carom, Garanta) au
 *    `tipDauna` și `acte` proprii. Coris și Diodea: date neconfirmate (TODO).
 *  - Fără logo-uri descărcate de noi: logo-ul apare doar când proprietarul
 *    site-ului ni-l trimite (`showLogo: true`); altfel numele apare ca text.
 */

export interface IntrebareFaq {
  intrebare: string;
  raspuns: string;
}

export interface Asigurator {
  /** Segmentul din URL: /constatare-daune/{slug}. */
  slug: string;
  /** Numele afișat (în H1, butoane, texte). */
  nume: string;
  /** Denumirea juridică, exact cum apare pe site-ul oficial; `null` = negăsită. */
  denumireOficiala: string | null;
  /** Afișăm logo-ul doar când `showLogo` e true și `logo` e completat. */
  showLogo: boolean;
  /** Logo-ul din /public, cu dimensiunile fișierului (pentru raportul de aspect). */
  logo: { src: string; latime: number; inaltime: number } | null;
  /** Meta description proprie (≈150–160 caractere). */
  metaDescriere: string;
  /** Paragraful de sub hero — text propriu fiecărui asigurător. */
  intro: string;
  /** Cum se avizează dauna la acest asigurător (fără telefoanele asigurătorului). */
  avizare: {
    /** Ce canale oferă asigurătorul, în cuvinte simple. */
    canale: string[];
    /** Link direct la formularul oficial de avizare online; `null` = neconfirmat. */
    formularOnline: string | null;
    /** Pagina oficială de unde provine informația; `null` = negăsită. */
    sursaUrl: string | null;
  };
  /** 1–2 întrebări specifice acestui asigurător (se adaugă la cele generale). */
  faq: IntrebareFaq[];
  /**
   * Doar pentru entitățile care nu sunt asigurătorul RCA al vinovatului (BAAR,
   * corespondenți Carte Verde): tipul daunei din cardul de programare și lista de
   * acte. Lipsă = daună RCA obișnuită (`acteDosarRca`).
   */
  tipDauna?: { eticheta: string; detaliu: string };
  acte?: { titlu: string; lista: string[] };
}

/**
 * Actele la o daună cu o mașină asigurată Carte Verde (înmatriculată în
 * străinătate) — după lista publicată de Garanta (garanta.ro, daune auto).
 */
const acteCarteVerde: Asigurator["acte"] = {
  titlu: "Actele necesare la o daună Carte Verde",
  lista: [
    "Declarația de accident sau declarațiile date la Poliție",
    "Actul de culpă: procesul-verbal de la Poliție sau constatarea amiabilă",
    "Copia asigurării Carte Verde a vinovatului și orice alte acte ale lui",
    "Talonul mașinii tale, actele de identitate ale proprietarului și ale șoferului, copie după permisul șoferului",
    "Autorizația de reparație, dacă accidentul a fost declarat la Poliție",
  ],
};

const tipCarteVerde: Asigurator["tipDauna"] = {
  eticheta: "Daună Carte Verde",
  detaliu: "Vinovatul are mașină înmatriculată în străinătate",
};

const asiguratoriNeordonati: Asigurator[] = [
  {
    slug: "allianz-tiriac",
    nume: "Allianz-Țiriac",
    // TODO: denumirea juridică exactă nu apare în paginile de daune verificate.
    denumireOficiala: null,
    showLogo: false,
    logo: null,
    metaDescriere:
      "Daună RCA la Allianz-Țiriac? Constatare, dosar de daună și reparație în " +
      "Sector 3, București. Mașină la schimb cât stă a ta în service.",
    intro:
      "Te-a lovit cineva care are RCA la Allianz-Țiriac? Nu trebuie să alergi după " +
      "acte și inspectori: la noi se face constatarea, ne ocupăm de dosarul de daună " +
      "și reparăm mașina pe devizul aprobat de Allianz-Țiriac. Tu primești mașina " +
      "reparată și, până atunci, una la schimb.",
    avizare: {
      canale: [
        "Formularul de notificare online de pe site-ul Allianz-Țiriac",
        "Telefonic, la centrul de daune Allianz-Țiriac (cu timp de așteptare)",
        "Aplicația Amiabila, pentru constatarea amiabilă în format electronic",
      ],
      formularOnline: "https://notificare.allianztiriac.ro/fnolm/?pfe-lang=ro-ro",
      sursaUrl:
        "https://www.allianztiriac.ro/ro_RO/persoane-fizice/proces-de-dauna/notificare-auto.html",
    },
    faq: [
      {
        intrebare: "Cum urmăresc dosarul de daună la Allianz-Țiriac?",
        raspuns:
          "După notificare primești numărul dosarului pe email sau SMS. Prin serviciul " +
          "Claims Tracker, Allianz-Țiriac îți trimite și un link cu care urmărești în " +
          "timp real stadiul dosarului. Dacă repari la noi, te ținem oricum la curent.",
      },
      {
        intrebare: "Sunt obligat să repar la un service din lista Allianz-Țiriac?",
        raspuns:
          "Nu. Chiar Allianz-Țiriac precizează că poți repara mașina și la alt service " +
          "decât cele recomandate de ei. La noi faci constatarea și reparația în același loc.",
      },
    ],
  },
  {
    slug: "groupama",
    nume: "Groupama",
    denumireOficiala: "Groupama Asigurări SA",
    showLogo: false,
    logo: null,
    metaDescriere:
      "Ai daună pe RCA Groupama? Facem constatarea, dosarul și reparația mașinii în " +
      "Sector 3, București, cu mașină la schimb pe durata reparației.",
    intro:
      "Accident cu un șofer asigurat RCA la Groupama, sau ai chiar tu RCA cu " +
      "decontare directă la Groupama? În ambele cazuri poți repara mașina la noi. " +
      "Facem constatarea în service, ne ocupăm de dosar și de discuția cu " +
      "asigurătorul, iar reparația se face pe devizul aprobat de Groupama.",
    avizare: {
      canale: [
        "Formularul online Groupama (aproximativ 5 minute; alegi data și locul constatării)",
        "Telefonic, la Centrul de Servicii Clienți AloGroupama",
        "Aplicația Amiabila, dacă ați completat constatarea amiabilă electronic",
      ],
      formularOnline: "https://asigurarionline.groupama.ro/inregistrareDauna",
      sursaUrl: "https://www.groupama.ro/daune/daune-auto",
    },
    faq: [
      {
        intrebare: "În cât timp trebuie să anunț dauna la Groupama?",
        raspuns:
          "Groupama cere notificarea daunei în 2 zile lucrătoare de la avarie (24 de " +
          "ore în caz de furt), ca să înregistreze dosarul și să te programeze la " +
          "constatare. Dacă ne suni imediat după accident, ne încadrăm ușor în termen.",
      },
      {
        intrebare: "Am RCA cu decontare directă la Groupama. Ce înseamnă pentru mine?",
        raspuns:
          "Poți cere despăgubirea de la Groupama, propriul asigurător, nu de la cel al " +
          "vinovatului, dacă accidentul s-a produs în România, ambele mașini au RCA " +
          "valabil și au rezultat doar pagube materiale. Noi facem dosarul și reparația, " +
          "oricare dintre variante ți se aplică.",
      },
    ],
  },
  {
    slug: "omniasig",
    nume: "Omniasig",
    // Cum apare pe site (fără forma juridică); TODO: confirmă sufixul „S.A.".
    denumireOficiala: "OMNIASIG Vienna Insurance Group",
    // Logo primit de la proprietarul site-ului (decupat din fișierul trimis).
    showLogo: true,
    logo: { src: "/images/asiguratori/omniasig.png", latime: 241, inaltime: 77 },
    metaDescriere:
      "Daună Omniasig RCA în București? Facem constatarea, dosarul și reparația " +
      "mașinii în Sector 3. Mașină la schimb cât stă a ta în service.",
    intro:
      "Vinovatul are RCA la Omniasig? Atunci nu ai de ce să te încurci cu procedura. " +
      "Constatarea se face la noi în service: preluăm avizarea, pregătim dosarul cu " +
      "actele cerute și reparăm mașina pe devizul aprobat de Omniasig.",
    avizare: {
      canale: [
        "Secțiunea „Notifică daună” de pe pagina oficială de daune RCA",
        "Codul QR de pe polița RCA a vinovatului",
        "Telefonic, la Call Center-ul de avizare daune, sau pe email",
        "Prin service-urile care au dreptul să notifice dauna în numele clientului",
      ],
      // TODO: formularul „Notifică daună" se deschide în pagina-sursă, fără link separat.
      formularOnline: null,
      sursaUrl: "https://omniasig.ro/ro/daune/auto/rca",
    },
    faq: [
      {
        intrebare: "Pot face constatarea Omniasig de pe telefon?",
        raspuns:
          "Pentru dosarele eligibile, da: Omniasig face video-constatare, cu telefonul " +
          "mobil, fără drum la un centru de constatare. Dacă mașina trebuie reparată, " +
          "o aduci la noi și ne ocupăm de restul.",
      },
      {
        intrebare: "Ce acte îmi trebuie pentru avizarea la Omniasig?",
        raspuns:
          "Omniasig cere la avizare: polița de asigurare, cartea ta de identitate, " +
          "cartea de identitate sau certificatul de înmatriculare al mașinii avariate, " +
          "permisul celui care o conducea și constatul amiabil sau actele de la " +
          "autorități. După constatare pot fi cerute și alte documente.",
      },
    ],
  },
  {
    slug: "asirom",
    nume: "Asirom",
    // TODO: denumirea juridică exactă nu apare în paginile de daune verificate.
    denumireOficiala: null,
    showLogo: false,
    logo: null,
    metaDescriere:
      "Daună RCA Asirom? Reparații pe dosar de daună în Sector 3: constatare în " +
      "service, avizare, piese și manoperă. Sună-ne.",
    intro:
      "Ai fost lovit de un șofer asigurat la Asirom? La noi repari mașina direct pe " +
      "dosarul de daună: constatarea se face în service, iar reparația pe devizul " +
      "aprobat de Asirom. Ne suni, îți spunem ce acte să aduci și programăm " +
      "constatarea.",
    avizare: {
      canale: [
        "Formularul online Asirom (sub 10 minute: date, schiță, acte și poze)",
        "Cu un consultant Asirom: call center, chat pe asirom.ro sau WhatsApp",
      ],
      formularOnline: "https://daune.asirom.ro/workflow/guest/claim_notification/asr",
      sursaUrl: "https://asirom.ro/daune-auto",
    },
    faq: [
      {
        intrebare: "Pot aviza dauna la Asirom pe WhatsApp?",
        raspuns:
          "Da. Asirom preia notificarea daunei și printr-un consultant, pe chat-ul de pe " +
          "site sau pe WhatsApp, pe lângă formularul online și call center. Sau ne suni " +
          "pe noi și ne ocupăm noi de avizare.",
      },
      {
        intrebare: "Ce pregătesc pentru avizarea online la Asirom?",
        raspuns:
          "Asirom cere constatul amiabil sau procesul-verbal, polița, talonul, permisul, " +
          "cartea de identitate și poze cu avariile. Online desenezi și schița " +
          "accidentului. Dacă vii la noi, facem pozele și completăm dosarul împreună.",
      },
    ],
  },
  {
    slug: "grawe",
    nume: "Grawe",
    denumireOficiala: "GRAWE România Asigurare S.A.",
    showLogo: false,
    logo: null,
    metaDescriere:
      "Daună RCA Grawe România? Constatare și reparație pe dosar de daună în " +
      "Sector 3: avizare, dosar complet și mașină la schimb.",
    intro:
      "Celălalt șofer are RCA la Grawe? Procedura e aceeași ca la orice asigurător " +
      "RCA, iar noi o știm pe de rost: trimitem documentele, facem constatarea în " +
      "service și reparăm mașina pe devizul aprobat de Grawe.",
    avizare: {
      canale: [
        "Formularul de anunț daună de pe site-ul Grawe",
        "Email sau poștă, la adresa asigurătorului",
        "Depunere la sediul Grawe sau la agențiile teritoriale",
      ],
      formularOnline: "https://www.grawe.ro/formular-anunt-dauna/",
      sursaUrl: "https://www.grawe.ro/dauna-rca/",
    },
    faq: [
      {
        intrebare: "Grawe plătește direct service-ului sau mie?",
        raspuns:
          "Grawe precizează că eliberează acceptul de plată către unitatea reparatoare " +
          "și achită despăgubirea către aceasta, după ce primește toate documentele. " +
          "Dosarul îl completăm noi.",
      },
      {
        intrebare: "Ce documente cere Grawe la o daună RCA?",
        raspuns:
          "Minimul cerut de Grawe: formularul de avizare, polița RCA a vinovatului, " +
          "actul tău de identitate, permisele șoferilor, certificatul de înmatriculare " +
          "al mașinii vinovate, actele mașinii tale și constatarea amiabilă sau actul " +
          "de la Poliție, în original. După constatare pot fi cerute și altele.",
      },
    ],
  },
  {
    slug: "axeria",
    nume: "Axeria",
    // Sursa: axeria.fr (mentiuni legale + raportul SFCR 2024). TODO: denumirea
    // sucursalei din România și canalele de avizare pentru RCA nu au fost găsite.
    denumireOficiala: "Axeria IARD",
    showLogo: false,
    logo: null,
    metaDescriere:
      "Vinovatul are RCA Axeria? Facem constatarea, dosarul de daună și reparația " +
      "mașinii în Sector 3. Te ghidăm pas cu pas.",
    intro:
      "Mulți șoferi nu au auzit de Axeria până nu au o daună cu ei. Axeria IARD este " +
      "un asigurător francez care are, din 2021, o sucursală în România și vinde " +
      "aici asigurări RCA. Constatarea și reparația le faci la noi: preluăm dosarul, " +
      "fără să cauți singur pe cine să anunți.",
    avizare: {
      // TODO: canalele de avizare pentru România (formular, email, pagină de daune)
      // nu apar pe axeria.fr; axeria.ro nu răspunde. Confirmă cu Axeria.
      canale: [],
      formularOnline: null,
      // TODO: pagina oficială de daune RCA pentru România — negăsită.
      sursaUrl: null,
    },
    faq: [
      {
        intrebare: "Axeria e un asigurător serios? N-am mai auzit de el.",
        raspuns:
          "Axeria IARD e o societate de asigurări franceză, cu sediul în Lyon, care are " +
          "din 2021 o sucursală în România, unde vinde în principal RCA. Polița e la " +
          "fel de valabilă ca la orice asigurător, iar dosarul de daună urmează aceiași pași.",
      },
      {
        intrebare: "Cui anunț dauna dacă vinovatul are RCA la Axeria?",
        raspuns:
          "Avizarea se face la Axeria, asigurătorul RCA al vinovatului. Ca să nu cauți " +
          "tu canalele potrivite, ne suni pe noi și facem avizarea ca parte din dosar.",
      },
    ],
  },
  {
    slug: "hellas-direct",
    nume: "Hellas Direct",
    // Entitatea juridică afișată în subsolul site-ului hellasdirect.ro.
    denumireOficiala: "HD Insurance PLC",
    showLogo: false,
    logo: null,
    metaDescriere:
      "Daună RCA Hellas Direct? Te ajutăm cu formularul online, constatarea și " +
      "reparația pe dosar în Sector 3, cu mașină la schimb.",
    intro:
      "Hellas Direct e un asigurător online, deci aproape tot dosarul se face de pe " +
      "telefon: formular, poze cu actele, poze de la locul accidentului. Dacă preferi " +
      "să nu le faci singur, vino la noi: completăm dosarul, facem constatarea în " +
      "service și reparăm mașina.",
    avizare: {
      canale: [
        "Formularul online de declarare a daunei (în jur de 8 minute)",
        "Telefonic, la Hellas Direct",
        "Email, pentru dosarele deja deschise",
      ],
      // Link oficial de pe hellasdirect.ro (formularul e găzduit pe Jotform).
      formularOnline: "https://form.jotform.com/hellasdirect/claims-ro",
      sursaUrl: "https://www.hellasdirect.ro/daune-asigurari-auto",
    },
    faq: [
      {
        intrebare: "Ce poze cere Hellas Direct pentru dosarul de daună?",
        raspuns:
          "La o constatare amiabilă, Hellas Direct cere poze cu actele mașinilor " +
          "(certificat de înmatriculare, RCA, permis, carte de identitate), poze de la " +
          "locul accidentului și cu avariile, plus formularul de constatare amiabilă " +
          "semnat de ambele părți. Le putem face împreună, în service.",
      },
      {
        intrebare: "Ce se întâmplă după ce trimit actele la Hellas Direct?",
        raspuns:
          "Pe baza pozelor și a documentelor, Hellas Direct emite autorizația de " +
          "reparație. Asigurătorul își poate face și propria anchetă, chiar dacă " +
          "dosarul e complet. Cu autorizația primită, reparăm mașina pe dosarul de daună.",
      },
    ],
  },
  {
    slug: "generali",
    nume: "Generali",
    denumireOficiala: "Generali România Asigurare Reasigurare S.A.",
    showLogo: false,
    logo: null,
    metaDescriere:
      "Daună RCA Generali? Constatare, dosar de daună și reparație în Sector 3, " +
      "București, cu mașină la schimb cât stă a ta în service.",
    intro:
      "Te-a lovit un șofer cu RCA la Generali? Generali are un formular online de " +
      "avizare, dar nu trebuie să-l completezi singur: ne suni, facem noi avizarea, " +
      "constatarea se face la noi în service, iar mașina o reparăm pe devizul aprobat " +
      "de Generali.",
    avizare: {
      canale: [
        "Formularul online de pe pagina de daune RCA Generali (alegi „Terț păgubit RCA”)",
        "Telefonic, pentru suport, de luni până vineri",
        "Aplicația Amiabila, pentru constatarea amiabilă în format electronic",
      ],
      // TODO: formularul e integrat în pagina-sursă, fără link separat.
      formularOnline: null,
      sursaUrl: "https://www.generali.ro/daune/auto/rca/",
    },
    faq: [
      {
        intrebare: "Ce trebuie să am la îndemână ca să avizez dauna la Generali?",
        raspuns:
          "Generali cere numărul poliței, cartea de identitate, permisul și talonul " +
          "șoferului implicat, procesul-verbal de la Poliție sau constatul amiabil și " +
          "fotografii cu avariile (jpeg, png sau gif, maximum 7 MB fiecare).",
      },
      {
        intrebare: "Formularul online Generali merge pentru orice accident?",
        raspuns:
          "Nu. Generali precizează că formularul online e valabil doar pentru avariile " +
          "dintre două autoturisme, fără vătămări corporale și fără avarii la alte " +
          "bunuri. Pentru vătămări corporale, Generali cere notificarea pe email, cu " +
          "documentele din lista lor.",
      },
    ],
  },
  {
    slug: "baar-fpvs",
    nume: "BAAR / FPVS",
    denumireOficiala: "Biroul Asigurătorilor de Autovehicule din România (BAAR)",
    showLogo: false,
    logo: null,
    metaDescriere:
      "Te-a lovit o mașină fără RCA sau cu numere străine? Te ajutăm cu dosarul la " +
      "BAAR / FPVS, constatarea și reparația, în Sector 3.",
    intro:
      "Vinovatul nu avea RCA, a fugit de la locul accidentului sau are mașina " +
      "înmatriculată în străinătate? În aceste cazuri, despăgubirea nu vine de la un " +
      "asigurător obișnuit, ci prin BAAR, care intervine și ca Organism de plată a " +
      "despăgubirilor (secțiunea FPVS de pe baar.ro). Te ajutăm să pregătești dosarul, " +
      "facem constatarea în service și reparăm mașina.",
    avizare: {
      canale: [
        "Formularul de avizare daune online BAAR",
        "Formularul de avizare în PDF, trimis prin poștă sau pe email",
        "Setul complet de documente, trimis pe email după avizare",
      ],
      formularOnline: "https://avizare-daune.baar.ro/",
      sursaUrl: "https://www.baar.ro/fpvs/organism-de-plata-a-despagubirilor/",
    },
    faq: [
      {
        intrebare: "Când mă adresez la BAAR și nu la un asigurător?",
        raspuns:
          "Când vinovatul are mașina înmatriculată în România dar nu are RCA, când a " +
          "rămas neidentificat, sau când are mașina înmatriculată în străinătate și nu " +
          "găsești corespondentul asigurătorului lui ori are asigurare de frontieră. " +
          "Dacă vinovatul a rămas neidentificat, BAAR plătește daunele materiale doar în " +
          "anumite condiții (vătămări grave), cu o franșiză de 500 de euro.",
      },
      {
        intrebare: "În cât timp se rezolvă dosarul la BAAR?",
        raspuns:
          "Potrivit BAAR, mașinile nereparate se constată în 3 zile lucrătoare de la " +
          "avizare sau la o dată convenită. În 30 de zile de la cererea completă, BAAR " +
          "îți trimite o ofertă de despăgubire sau motivele pentru care o refuză.",
      },
    ],
    tipDauna: {
      eticheta: "Daună BAAR / FPVS",
      detaliu: "Vinovatul nu are RCA sau are mașină înmatriculată în străinătate",
    },
    acte: {
      titlu: "Actele cerute de BAAR",
      lista: [
        "Formularul de avizare daune, completat și semnat de proprietarul mașinii de la data accidentului",
        "Actul din care reiese vinovăția: proces-verbal, Anexa 2, constatare amiabilă sau hotărâre judecătorească",
        "Autorizația de reparație eliberată de Poliție, copie",
        "Actul de identitate al celui care face cererea, copie",
        "Certificatul de înmatriculare sau cartea de identitate a mașinii avariate, copie",
        "Împuternicire, dacă cererea nu o face proprietarul",
      ],
    },
  },
  {
    slug: "carom",
    nume: "Carom",
    denumireOficiala: "CAROM – Claims Services S.A.",
    showLogo: false,
    logo: null,
    metaDescriere:
      "Daună cu o mașină cu numere străine, gestionată de Carom? Facem constatarea, " +
      "dosarul și reparația în Sector 3, București.",
    intro:
      "Te-a lovit o mașină înmatriculată în străinătate, iar dosarul e la Carom? " +
      "Carom nu vinde asigurări: gestionează daunele în România în numele unor " +
      "asigurători străini, ca corespondent Carte Verde. Constatarea și reparația le " +
      "faci la noi, iar actele le pregătim împreună.",
    avizare: {
      canale: [
        "Formularele de deschidere a dosarului, de pe site-ul Carom, trimise pe email",
        "Email sau telefon, în zilele lucrătoare",
        "Formularul „Vreau să fiu contactat” de pe site-ul Carom",
      ],
      formularOnline: null,
      sursaUrl: "https://carom-sa.ro/servicii",
    },
    faq: [
      {
        intrebare: "De ce se ocupă Carom de dauna mea?",
        raspuns:
          "Pentru accidentele din România, Carom gestionează daunele ca corespondent " +
          "nominalizat al unor asigurători din Germania, Italia, Marea Britanie, Olanda, " +
          "Turcia, Ucraina, Ungaria și alte țări. Dacă vinovatul e asigurat la unul " +
          "dintre ei, dosarul ajunge la Carom.",
      },
      {
        intrebare: "Carom vinde asigurări RCA?",
        raspuns:
          "Nu. Carom precizează că nu emite polițe RCA, CASCO sau de alt tip și nu e " +
          "broker sau agent: se ocupă exclusiv de daune.",
      },
    ],
    tipDauna: tipCarteVerde,
    acte: acteCarteVerde,
  },
  {
    slug: "coris",
    nume: "Coris",
    // TODO: site-ul oficial și rolul Coris în dosarele de daună nu au fost găsite.
    denumireOficiala: null,
    showLogo: false,
    logo: null,
    metaDescriere:
      "Dosar de daună la Coris? Facem constatarea și reparația mașinii în Sector 3, " +
      "București, cu mașină la schimb pe durata reparației.",
    intro:
      "Dosarul tău de daună e gestionat de Coris? Nu trebuie să te descurci singur cu " +
      "procedura: ne suni, îți spunem ce acte să aduci, facem constatarea în service " +
      "și reparăm mașina pe dosarul de daună.",
    avizare: {
      // TODO: canalele de avizare nu au fost confirmate pe un site oficial.
      canale: [],
      formularOnline: null,
      sursaUrl: null,
    },
    faq: [
      {
        intrebare: "Cum anunț dauna dacă dosarul e la Coris?",
        raspuns:
          "Ne suni pe noi și te ajutăm cu avizarea, ca parte din dosarul de daună. Îți " +
          "spunem de la început ce acte să pregătești.",
      },
    ],
  },
  {
    slug: "diodea",
    nume: "Diodea",
    // TODO: diodea.eu nu răspunde (eroare 526 la 2026-12-09); date neconfirmate.
    denumireOficiala: null,
    showLogo: false,
    logo: null,
    metaDescriere:
      "Dosar de daună gestionat de Diodea? Facem constatarea și reparația mașinii în " +
      "Sector 3, București, cu mașină la schimb.",
    intro:
      "Dosarul tău de daună e gestionat de Diodea? Nu trebuie să te descurci singur cu " +
      "procedura: ne suni, îți spunem ce acte să aduci, facem constatarea în service " +
      "și reparăm mașina pe dosarul de daună.",
    avizare: {
      // TODO: canalele de avizare nu au putut fi verificate pe site-ul oficial.
      canale: [],
      formularOnline: null,
      sursaUrl: null,
    },
    faq: [
      {
        intrebare: "Cum anunț dauna dacă dosarul e la Diodea?",
        raspuns:
          "Ne suni pe noi și te ajutăm cu avizarea, ca parte din dosarul de daună. Îți " +
          "spunem de la început ce acte să pregătești.",
      },
    ],
  },
  {
    slug: "eazy",
    nume: "Eazy Asigurări",
    denumireOficiala: "Eazy Asigurări S.A.",
    showLogo: false,
    logo: null,
    metaDescriere:
      "Vinovatul are RCA la Eazy Asigurări? Constatare, dosar de daună și reparație " +
      "în Sector 3, București, cu mașină la schimb.",
    intro:
      "Te-a lovit un șofer cu RCA la Eazy Asigurări? La Eazy, dosarul se deschide în " +
      "mare parte online, cu fotografii făcute după un ghid. Dacă nu vrei să le faci " +
      "singur, vino la noi: facem pozele, completăm dosarul, constatarea se face în " +
      "service și reparăm mașina.",
    avizare: {
      canale: [
        "Formularul online de notificare daună Eazy",
        "Telefonic, la Eazy Asigurări",
        "Orice alt canal de contact Eazy Asigurări",
      ],
      formularOnline: "http://self.eazyinsure.ro/notificare-dauna",
      sursaUrl: "https://www.eazyinsure.ro/daune-auto",
    },
    faq: [
      {
        intrebare: "Ce informații îmi trebuie ca să anunț dauna la Eazy?",
        raspuns:
          "Eazy cere numărul poliței RCA Eazy a vinovatului, data și locul accidentului " +
          "și seria de șasiu a mașinii avariate. Restul documentelor le trimiți pentru " +
          "deschiderea dosarului.",
      },
      {
        intrebare: "Ce poze cere Eazy pentru constatarea daunei RCA?",
        raspuns:
          "Mașina din cele 4 unghiuri, fiecare avarie de la distanță și de aproape, seria " +
          "de șasiu, bordul cu kilometrii și erorile afișate, plus actele: cartea de " +
          "identitate, permisul, talonul și constatarea amiabilă sau procesul-verbal. Le " +
          "putem face împreună, în service.",
      },
    ],
  },
  {
    slug: "garanta",
    nume: "Garanta",
    denumireOficiala: "Garanta Asigurări S.A.",
    showLogo: false,
    logo: null,
    metaDescriere:
      "Daună cu o mașină Carte Verde gestionată de Garanta? Facem constatarea, dosarul " +
      "și reparația în Sector 3, București.",
    intro:
      "Ai fost lovit de o mașină înmatriculată în străinătate, asigurată Carte Verde, " +
      "iar corespondentul sau reprezentantul de despăgubire este Garanta? Te ajutăm cu " +
      "declarația de accident și documentele cerute, facem constatarea în service și " +
      "reparăm mașina pe dosarul de daună.",
    avizare: {
      canale: [
        "Email, cu declarația de accident și documentele cerute (maximum 10 MB)",
        "Telefonic, de luni până vineri",
        "Dacă nu poți completa declarația: email cu numărul mașinii vinovate, copia Cărții Verzi și un telefon de contact",
      ],
      // Declarația de accident e un PDF de descărcat, nu un formular online.
      formularOnline: null,
      sursaUrl: "https://garanta.ro/serviciul-clienti/daune-asigurari-auto/",
    },
    faq: [
      {
        intrebare: "Când se ocupă Garanta de dauna mea?",
        raspuns:
          "Când ai fost implicat într-un accident cu o mașină asigurată Carte Verde " +
          "pentru care Garanta este corespondent sau reprezentant de despăgubire. După " +
          "avizare, te contactează un reprezentant Garanta pentru deschiderea dosarului.",
      },
      {
        intrebare: "Ce fac dacă nu pot completa declarația de accident?",
        raspuns:
          "Garanta acceptă și un email cu numărul de înmatriculare al mașinii vinovate, " +
          "o copie a Cărții Verzi a vinovatului și un număr de telefon la care poți fi " +
          "contactat. Sau ne suni pe noi și pregătim actele împreună.",
      },
    ],
    tipDauna: tipCarteVerde,
    acte: acteCarteVerde,
  },
  {
    slug: "uniqa",
    nume: "Uniqa",
    denumireOficiala: "UNIQA Asigurari S.A.",
    showLogo: false,
    logo: null,
    metaDescriere:
      "Daună RCA Uniqa? Facem avizarea, constatarea și reparația mașinii pe dosar de " +
      "daună în Sector 3, București, cu mașină la schimb.",
    intro:
      "Vinovatul are RCA la Uniqa? Ca păgubit, te adresezi la Uniqa pentru " +
      "despăgubire, iar noi te scutim de drumuri: facem avizarea, constatarea se face " +
      "la noi în service și reparăm mașina pe devizul aprobat de Uniqa.",
    avizare: {
      canale: [
        "Online, prin Consultantul Digital ANA (chat)",
        "Telefonic, 24/7, inclusiv în sărbătorile legale",
        "Pe email, la adresa de daune Uniqa",
      ],
      formularOnline: "https://daunerapide.uniqa.ro/",
      sursaUrl: "https://www.uniqa.ro/daune",
    },
    faq: [
      {
        intrebare: "Ce este Consultantul Digital ANA de la Uniqa?",
        raspuns:
          "Este chat-ul online prin care Uniqa preia notificarea daunelor și îți arată " +
          "stadiul dosarului deja deschis. Încarci documentele și răspunzi la întrebări, " +
          "fără drum la un centru de constatare.",
      },
      {
        intrebare: "Ce acte cere Uniqa la o daună RCA?",
        raspuns:
          "Uniqa cere actul de identitate și permisul păgubitului, certificatul de " +
          "înmatriculare al mașinii avariate, copia poliței RCA a vinovatului și " +
          "constatarea amiabilă sau actul de la Poliție (proces-verbal, Anexa 2). Dacă " +
          "mașina e pe firmă, și împuternicire.",
      },
    ],
  },
];

/** Ordinea din lista proprietarului (Omniasig = „Vienna Insurance Group"). */
const ORDINE = [
  "allianz-tiriac",
  "asirom",
  "generali",
  "groupama",
  "grawe",
  "hellas-direct",
  "axeria",
  "omniasig",
  "baar-fpvs",
  "carom",
  "coris",
  "diodea",
  "eazy",
  "garanta",
  "uniqa",
];

export const asiguratori: Asigurator[] = ORDINE.map((slug) => {
  const a = asiguratoriNeordonati.find((x) => x.slug === slug);
  if (!a) throw new Error(`Asigurător lipsă în listă: ${slug}`);
  return a;
});

export function getAsigurator(slug: string): Asigurator | undefined {
  return asiguratori.find((a) => a.slug === slug);
}

/**
 * Actele uzuale la un dosar RCA în care ești păgubitul — numitorul comun al
 * listelor publicate de Groupama, Grawe și Omniasig (vezi `sursaUrl` de mai sus).
 */
export const acteDosarRca: string[] = [
  "Formularul de constatare amiabilă semnat de ambii șoferi sau actul de la Poliție (proces-verbal / Anexa 2), în original",
  "Actul tău de identitate și permisul de conducere al celui care conducea mașina avariată",
  "Certificatul de înmatriculare și cartea de identitate ale mașinii avariate",
  "Polița RCA a vinovatului (copie sau seria și numărul ei)",
  "Copii după actul de identitate și permisul vinovatului și certificatul de înmatriculare al mașinii lui",
  "Împuternicire sau procură, dacă mașina e pe firmă, în leasing sau nu vine proprietarul",
];

/** Întrebări frecvente comune tuturor paginilor de asigurător. */
export function faqGeneral(nume: string): IntrebareFaq[] {
  return [
    {
      intrebare: `Plătesc ceva pentru reparația pe dosarul ${nume}?`,
      raspuns:
        `Reparația se face pe dosarul de daună, conform devizului aprobat de ${nume}. ` +
        "Înainte să începem, îți spunem clar dacă ai ceva de plătit.",
    },
    {
      intrebare: "Pot să-mi aleg eu service-ul, sau trebuie să merg unde zice asigurătorul?",
      raspuns:
        "Tu alegi unde îți repari mașina. Asigurătorul nu te poate obliga să mergi la un " +
        "anumit service.",
    },
    {
      intrebare: "Primesc mașină la schimb cât timp e a mea în reparație?",
      raspuns:
        "Da, îți punem la dispoziție o mașină la schimb pe durata reparației, ca să nu " +
        "rămâi pe jos.",
    },
  ];
}
