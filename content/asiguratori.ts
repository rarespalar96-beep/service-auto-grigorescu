/**
 * Asigurătorii cu care service-ul are CONVENȚIE DE DECONTARE DIRECTĂ — câte o
 * pagină de destinație pe `/constatare-daune/[slug]` (Google Ads + căutări
 * organice de tipul „daună Omniasig").
 *
 * REGULI pentru acest fișier:
 *  - Telefonul afișat pe pagini e DOAR al service-ului (`site.contact`), nu al
 *    asigurătorului (decizia proprietarului): clientul ne sună pe noi, iar
 *    avizarea o facem noi.
 *  - Informațiile despre asigurător (canale de avizare, formular online, fapte din
 *    FAQ) vin DOAR de pe site-ul oficial al acestuia, cu URL-ul sursei în
 *    `avizare.sursaUrl`. Ce nu e confirmat rămâne `null` + comentariu TODO.
 *  - Verificat direct pe site-urile oficiale la 2026-12-09.
 *  - Fără logo-uri descărcate: numele apare ca text/badge. `showLogo` rămâne
 *    `false` până avem logo-uri cu drept de folosire (vezi `logo`).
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
  /** Pregătit pentru mai târziu: afișăm logo-ul doar când `showLogo` e true. */
  showLogo: boolean;
  /** Calea logo-ului în /public, când îl vom avea (nu e folosit încă). */
  logo: string | null;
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
}

export const asiguratori: Asigurator[] = [
  {
    slug: "allianz-tiriac",
    nume: "Allianz-Țiriac",
    // TODO: denumirea juridică exactă nu apare în paginile de daune verificate.
    denumireOficiala: null,
    showLogo: false,
    logo: null,
    metaDescriere:
      "Daună RCA la Allianz-Țiriac? Deschidem dosarul, facem constatarea și reparăm " +
      "mașina în Sector 3, cu decontare directă și mașină la schimb.",
    intro:
      "Te-a lovit cineva care are RCA la Allianz-Țiriac? Nu trebuie să alergi după " +
      "acte și inspectori: avem convenție de decontare directă cu Allianz-Țiriac, " +
      "deci ne ocupăm noi de dosar, reparăm mașina și trimitem factura direct " +
      "asigurătorului. Tu primești mașina reparată și, până atunci, una la schimb.",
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
          "decât cele recomandate de ei. Cu noi ai în plus decontarea directă: factura " +
          "merge la asigurător, nu la tine.",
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
      "Ai daună pe RCA Groupama? Service partener Groupama cu decontare directă în " +
      "Sector 3: dosar, constatare, reparație și mașină la schimb.",
    intro:
      "Accident cu un șofer asigurat RCA la Groupama, sau ai chiar tu RCA cu " +
      "decontare directă la Groupama? În ambele cazuri poți repara mașina la noi. " +
      "Lucrăm cu Groupama în regim de decontare directă: ne ocupăm de dosar și de " +
      "discuția cu asigurătorul, iar tu nu plătești reparația din buzunar.",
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
    showLogo: false,
    logo: null,
    metaDescriere:
      "Daună Omniasig RCA în București? Facem avizarea, dosarul și reparația cu " +
      "decontare directă, în Sector 3. Mașină la schimb cât stă a ta în service.",
    intro:
      "Vinovatul are RCA la Omniasig? Atunci nu ai de ce să te încurci cu procedura. " +
      "Suntem service cu convenție de decontare directă Omniasig: preluăm avizarea, " +
      "pregătim dosarul cu actele cerute și reparăm mașina pe devizul aprobat, fără " +
      "să avansezi bani pentru reparație.",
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
      "Daună RCA Asirom? Reparăm mașina pe dosar în Sector 3, cu decontare directă " +
      "Asirom. Ne ocupăm de avizare, constatare și piese. Sună-ne.",
    intro:
      "Ai fost lovit de un șofer asigurat la Asirom? La noi repari mașina direct pe " +
      "dosarul de daună: avem convenție de decontare directă cu Asirom, deci factura " +
      "merge la asigurător, nu la tine. Ne suni, îți spunem ce acte să aduci și " +
      "programăm constatarea.",
    avizare: {
      canale: [
        "Formularul online Asirom (sub 10 minute: date, schiță, acte și poze)",
        "Direct într-un service partener",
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
      "Daună RCA Grawe România? Service partener cu decontare directă în Sector 3: " +
      "avizare, dosar complet, reparație și mașină la schimb.",
    intro:
      "Celălalt șofer are RCA la Grawe? Procedura e aceeași ca la orice asigurător " +
      "RCA, iar noi o știm pe de rost. Avem convenție de decontare directă cu Grawe " +
      "România: trimitem documentele, ne ocupăm de constatare și reparăm mașina, " +
      "iar Grawe plătește direct service-ului.",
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
          "Pe scurt: tu nu plătești reparația, iar dosarul îl completăm noi.",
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
      "Vinovatul are RCA Axeria? Facem dosarul de daună și reparăm mașina în " +
      "Sector 3, cu decontare directă Axeria. Te ghidăm pas cu pas.",
    intro:
      "Mulți șoferi nu au auzit de Axeria până nu au o daună cu ei. Axeria IARD este " +
      "un asigurător francez care are, din 2021, o sucursală în România și vinde " +
      "aici asigurări RCA. Avem convenție de decontare directă cu Axeria, așa că " +
      "preluăm noi dosarul și reparația, fără să cauți singur pe cine să anunți.",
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
          "tu canalele potrivite, ne suni pe noi: avem convenție de decontare directă cu " +
          "Axeria și facem avizarea ca parte din dosar.",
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
      "Daună RCA Hellas Direct? Te ajutăm cu formularul online, dosarul și reparația " +
      "în Sector 3, cu decontare directă și mașină la schimb.",
    intro:
      "Hellas Direct e un asigurător online, deci aproape tot dosarul se face de pe " +
      "telefon: formular, poze cu actele, poze de la locul accidentului. Dacă preferi " +
      "să nu le faci singur, vino la noi. Avem convenție de decontare directă cu " +
      "Hellas Direct: completăm noi dosarul și reparăm mașina.",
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
          "dosarul e complet. Cu decontare directă, reparăm mașina și facturăm la " +
          "Hellas Direct.",
      },
    ],
  },
];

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
        `Nu avansezi bani pentru reparație: avem convenție de decontare directă cu ${nume}, ` +
        "deci factura merge direct la asigurător, conform devizului aprobat.",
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
