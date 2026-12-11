/**
 * Asigurătorii pentru care facem constatări și reparații pe dosar de daună — câte
 * o pagină de destinație pe `/constatare-daune/[slug]` (Google Ads + căutări
 * organice de tipul „daună Vienna Insurance").
 *
 * NU scriem despre parteneriat / convenție / „service partener" cu asigurătorul
 * (decizia proprietarului): doar că la noi se fac constatarea și reparația pe dosar.
 * „Lucrăm cu [Nume]” e permis; „decontare directă cu [Nume]” / „convenție” nu.
 *
 * REGULI pentru acest fișier:
 *  - Telefonul afișat pe pagini e DOAR al service-ului (`site.contact`), nu al
 *    asigurătorului (decizia proprietarului): clientul ne sună pe noi, iar
 *    avizarea o facem noi.
 *  - Numele afișate sunt cele din lista proprietarului, cu ortografia din logo
 *    (BAAR, Vienna), nu denumirile juridice. Nu afișăm canalele de avizare ale asigurătorului: service-ul
 *    se ocupă de tot, iar singurul formular afișat e `site.formularDaune`.
 *  - Faptele din FAQ / acte vin de pe site-ul oficial al fiecăruia (verificat la
 *    2026-12-09).
 *  - Nu toate intrările sunt asigurători RCA: BAAR (vinovat fără RCA, neidentificat
 *    sau cu numere străine) și corespondenții Carte Verde (Carom, Garanta) au
 *    `tipDauna` și `acte` proprii. Coris și Diodea: doar texte generale.
 *  - Fără logo-uri descărcate de noi: toate logo-urile sunt cele trimise de
 *    proprietarul site-ului (decupate și salvate ca WebP în
 *    public/images/asiguratori/). Cu `showLogo: false` apare numele ca text.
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
  /** Afișăm logo-ul doar când `showLogo` e true și `logo` e completat. */
  showLogo: boolean;
  /** Logo-ul din /public, cu dimensiunile fișierului (pentru raportul de aspect). */
  logo: { src: string; latime: number; inaltime: number } | null;
  /** Meta description proprie (≈150–160 caractere). */
  metaDescriere: string;
  /** Paragraful de sub hero — text propriu fiecărui asigurător. */
  intro: string;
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
    nume: "Allianz Tiriac",
    showLogo: true,
    logo: { src: "/images/asiguratori/allianz-tiriac.webp", latime: 306, inaltime: 97 },
    metaDescriere:
      "Daună RCA la Allianz Tiriac? Constatare, dosar de daună și reparație în " +
      "Sector 3, București. Mașină la schimb cât stă a ta în service.",
    intro:
      "Te-a lovit cineva care are RCA la Allianz Tiriac? Nu trebuie să alergi după " +
      "acte și inspectori: la noi se face constatarea, ne ocupăm de dosarul de daună " +
      "și reparăm mașina pe devizul aprobat de Allianz Tiriac. Tu primești mașina " +
      "reparată și, până atunci, una la schimb.",
    faq: [
      {
        intrebare: "Cum urmăresc dosarul de daună la Allianz Tiriac?",
        raspuns:
          "După notificare primești numărul dosarului pe email sau SMS. Prin serviciul " +
          "Claims Tracker, Allianz Tiriac îți trimite și un link cu care urmărești în " +
          "timp real stadiul dosarului. Dacă repari la noi, te ținem oricum la curent.",
      },
      {
        intrebare: "Sunt obligat să repar la un service din lista Allianz Tiriac?",
        raspuns:
          "Nu. Chiar Allianz Tiriac precizează că poți repara mașina și la alt service " +
          "decât cele recomandate de ei. La noi faci constatarea și reparația în același loc.",
      },
    ],
  },
  {
    slug: "groupama",
    nume: "Groupama",
    showLogo: true,
    logo: { src: "/images/asiguratori/groupama.webp", latime: 568, inaltime: 176 },
    metaDescriere:
      "Ai daună pe RCA Groupama? Facem constatarea, dosarul și reparația mașinii în " +
      "Sector 3, București, cu mașină la schimb pe durata reparației.",
    intro:
      "Accident cu un șofer asigurat RCA la Groupama, sau ai chiar tu RCA cu " +
      "decontare directă la Groupama? În ambele cazuri poți repara mașina la noi. " +
      "Facem constatarea în service, ne ocupăm de dosar și de discuția cu " +
      "asigurătorul, iar reparația se face pe devizul aprobat de Groupama.",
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
    slug: "vienna-insurance",
    nume: "Vienna Insurance",
    showLogo: true,
    logo: { src: "/images/asiguratori/vienna-insurance.webp", latime: 752, inaltime: 366 },
    metaDescriere:
      "Daună Vienna Insurance RCA în București? Facem constatarea, dosarul și reparația " +
      "mașinii în Sector 3. Mașină la schimb cât stă a ta în service.",
    intro:
      "Vinovatul are RCA la Vienna Insurance? Atunci nu ai de ce să te încurci cu procedura. " +
      "Constatarea se face la noi în service: preluăm avizarea, pregătim dosarul cu " +
      "actele cerute și reparăm mașina pe devizul aprobat de Vienna Insurance.",
    faq: [
      {
        intrebare: "Ce acte îmi trebuie pentru avizarea la Vienna Insurance?",
        raspuns:
          "Vienna Insurance cere la avizare: polița de asigurare, cartea ta de identitate, " +
          "cartea de identitate sau certificatul de înmatriculare al mașinii avariate, " +
          "permisul celui care o conducea și constatul amiabil sau actele de la " +
          "autorități. După constatare pot fi cerute și alte documente.",
      },
    ],
  },
  {
    slug: "asirom",
    nume: "Asirom",
    showLogo: true,
    logo: { src: "/images/asiguratori/asirom.webp", latime: 754, inaltime: 272 },
    metaDescriere:
      "Daună RCA Asirom? Reparații pe dosar de daună în Sector 3: constatare în " +
      "service, avizare, piese și manoperă. Sună-ne.",
    intro:
      "Ai fost lovit de un șofer asigurat la Asirom? La noi repari mașina direct pe " +
      "dosarul de daună: constatarea se face în service, iar reparația pe devizul " +
      "aprobat de Asirom. Ne suni, îți spunem ce acte să aduci și programăm " +
      "constatarea.",
    faq: [
      {
        intrebare: "Ce acte îmi trebuie la o daună Asirom?",
        raspuns:
          "Asirom cere constatul amiabil sau procesul-verbal, polița, talonul, permisul, " +
          "cartea de identitate și poze cu avariile. Pozele le facem noi, în service, " +
          "și completăm dosarul împreună.",
      },
    ],
  },
  {
    slug: "grawe",
    nume: "Grawe",
    showLogo: true,
    logo: { src: "/images/asiguratori/grawe.webp", latime: 452, inaltime: 142 },
    metaDescriere:
      "Daună RCA Grawe România? Constatare și reparație pe dosar de daună în " +
      "Sector 3: avizare, dosar complet și mașină la schimb.",
    intro:
      "Celălalt șofer are RCA la Grawe? Procedura e aceeași ca la orice asigurător " +
      "RCA, iar noi o știm pe de rost: trimitem documentele, facem constatarea în " +
      "service și reparăm mașina pe devizul aprobat de Grawe.",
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
    showLogo: true,
    logo: { src: "/images/asiguratori/axeria.webp", latime: 800, inaltime: 355 },
    metaDescriere:
      "Vinovatul are RCA Axeria? Facem constatarea, dosarul de daună și reparația " +
      "mașinii în Sector 3. Te ghidăm pas cu pas.",
    intro:
      "Mulți șoferi nu au auzit de Axeria până nu au o daună cu ei. Axeria IARD este " +
      "un asigurător francez care are, din 2021, o sucursală în România și vinde " +
      "aici asigurări RCA. Constatarea și reparația le faci la noi: preluăm dosarul, " +
      "fără să cauți singur pe cine să anunți.",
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
    showLogo: true,
    logo: { src: "/images/asiguratori/hellas-direct.webp", latime: 473, inaltime: 201 },
    metaDescriere:
      "Daună RCA Hellas Direct? Ne ocupăm de dosar, constatare și reparație în " +
      "Sector 3, București, cu mașină la schimb cât stă a ta în service.",
    intro:
      "Vinovatul are RCA la Hellas Direct? Nu trebuie să faci singur pozele și " +
      "formularele: vino la noi, completăm dosarul cu actele și pozele cerute, " +
      "facem constatarea în service și reparăm mașina pe dosarul de daună.",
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
    showLogo: true,
    logo: { src: "/images/asiguratori/generali.webp", latime: 677, inaltime: 124 },
    metaDescriere:
      "Daună RCA Generali? Constatare, dosar de daună și reparație în Sector 3, " +
      "București, cu mașină la schimb cât stă a ta în service.",
    intro:
      "Te-a lovit un șofer cu RCA la Generali? Nu trebuie să te ocupi singur de " +
      "avizare: ne suni, facem noi avizarea, constatarea se face la noi în service, " +
      "iar mașina o reparăm pe devizul aprobat de Generali.",
    faq: [
      {
        intrebare: "Ce acte îmi trebuie la o daună Generali?",
        raspuns:
          "Generali cere numărul poliței, cartea de identitate, permisul și talonul " +
          "șoferului implicat, procesul-verbal de la Poliție sau constatul amiabil și " +
          "fotografii cu avariile. Fotografiile le facem noi, în service.",
      },
    ],
  },
  {
    slug: "baar-fpvs",
    nume: "BAAR / FPVS",
    showLogo: true,
    logo: { src: "/images/asiguratori/baar-fpvs.webp", latime: 424, inaltime: 225 },
    metaDescriere:
      "Te-a lovit o mașină fără RCA sau cu numere străine? Te ajutăm cu dosarul la " +
      "BAAR / FPVS, constatarea și reparația, în Sector 3.",
    intro:
      "Vinovatul nu avea RCA, a fugit de la locul accidentului sau are mașina " +
      "înmatriculată în străinătate? În aceste cazuri, despăgubirea nu vine de la un " +
      "asigurător obișnuit, ci prin BAAR / FPVS. Ne ocupăm de dosar, facem constatarea " +
      "în service și reparăm mașina.",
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
    showLogo: true,
    logo: { src: "/images/asiguratori/carom.webp", latime: 854, inaltime: 381 },
    metaDescriere:
      "Daună cu o mașină cu numere străine, gestionată de Carom? Facem constatarea, " +
      "dosarul și reparația în Sector 3, București.",
    intro:
      "Te-a lovit o mașină înmatriculată în străinătate, iar dosarul e la Carom? " +
      "Carom nu vinde asigurări: gestionează daunele în România în numele unor " +
      "asigurători străini, ca corespondent Carte Verde. Constatarea și reparația le " +
      "faci la noi, iar actele le pregătim împreună.",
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
    showLogo: true,
    logo: { src: "/images/asiguratori/coris.webp", latime: 738, inaltime: 321 },
    metaDescriere:
      "Dosar de daună la Coris? Facem constatarea și reparația mașinii în Sector 3, " +
      "București, cu mașină la schimb pe durata reparației.",
    intro:
      "Dosarul tău de daună e gestionat de Coris? Nu trebuie să te descurci singur cu " +
      "procedura: ne suni, îți spunem ce acte să aduci, facem constatarea în service " +
      "și reparăm mașina pe dosarul de daună.",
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
    showLogo: true,
    logo: { src: "/images/asiguratori/diodea.webp", latime: 174, inaltime: 96 },
    metaDescriere:
      "Dosar de daună gestionat de Diodea? Facem constatarea și reparația mașinii în " +
      "Sector 3, București, cu mașină la schimb.",
    intro:
      "Dosarul tău de daună e gestionat de Diodea? Nu trebuie să te descurci singur cu " +
      "procedura: ne suni, îți spunem ce acte să aduci, facem constatarea în service " +
      "și reparăm mașina pe dosarul de daună.",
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
    slug: "eazy-insure",
    nume: "Eazy Insure",
    showLogo: true,
    logo: { src: "/images/asiguratori/eazy-insure.webp", latime: 447, inaltime: 447 },
    metaDescriere:
      "Vinovatul are RCA la Eazy Insure? Constatare, dosar de daună și reparație " +
      "în Sector 3, București, cu mașină la schimb.",
    intro:
      "Te-a lovit un șofer cu RCA la Eazy Insure? Nu trebuie să faci singur pozele " +
      "și actele pentru dosar: vino la noi, facem pozele, completăm dosarul, " +
      "constatarea se face în service și reparăm mașina.",
    faq: [
      {
        intrebare: "Ce informații îmi trebuie la o daună Eazy Insure?",
        raspuns:
          "Eazy Insure cere numărul poliței RCA a vinovatului, data și locul accidentului " +
          "și seria de șasiu a mașinii avariate. Restul documentelor le trimiți pentru " +
          "deschiderea dosarului.",
      },
      {
        intrebare: "Ce poze cere Eazy Insure pentru constatarea daunei RCA?",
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
    showLogo: true,
    logo: { src: "/images/asiguratori/garanta.webp", latime: 250, inaltime: 264 },
    metaDescriere:
      "Daună cu o mașină Carte Verde gestionată de Garanta? Facem constatarea, dosarul " +
      "și reparația în Sector 3, București.",
    intro:
      "Ai fost lovit de o mașină înmatriculată în străinătate, asigurată Carte Verde, " +
      "iar corespondentul sau reprezentantul de despăgubire este Garanta? Ne ocupăm de " +
      "declarația de accident și documentele cerute, facem constatarea în service și " +
      "reparăm mașina pe dosarul de daună.",
    faq: [
      {
        intrebare: "Când se ocupă Garanta de dauna mea?",
        raspuns:
          "Când ai fost implicat într-un accident cu o mașină asigurată Carte Verde " +
          "pentru care Garanta este corespondent sau reprezentant de despăgubire. După " +
          "avizare, te contactează un reprezentant Garanta pentru deschiderea dosarului.",
      },
    ],
    tipDauna: tipCarteVerde,
    acte: acteCarteVerde,
  },
  {
    slug: "uniqa",
    nume: "Uniqa",
    showLogo: true,
    logo: { src: "/images/asiguratori/uniqa.webp", latime: 200, inaltime: 200 },
    metaDescriere:
      "Daună RCA Uniqa? Facem avizarea, constatarea și reparația mașinii pe dosar de " +
      "daună în Sector 3, București, cu mașină la schimb.",
    intro:
      "Vinovatul are RCA la Uniqa? Ca păgubit, te adresezi la Uniqa pentru " +
      "despăgubire, iar noi te scutim de drumuri: facem avizarea, constatarea se face " +
      "la noi în service și reparăm mașina pe devizul aprobat de Uniqa.",
    faq: [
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

/** Ordinea din lista proprietarului (Vienna Insurance = „Vienna Insurance Group"). */
const ORDINE = [
  "allianz-tiriac",
  "asirom",
  "generali",
  "groupama",
  "grawe",
  "hellas-direct",
  "axeria",
  "vienna-insurance",
  "baar-fpvs",
  "carom",
  "coris",
  "diodea",
  "eazy-insure",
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
 * listelor publicate de Groupama, Grawe și Omniasig pe site-urile lor oficiale.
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
