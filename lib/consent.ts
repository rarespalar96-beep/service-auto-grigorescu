/**
 * Consimțământ cookie (GDPR) + Google Consent Mode v2, pe categorii.
 *
 * Categorii: „Strict necesare" (mereu active — doar alegerea de consimțământ),
 * „Analiză" (Google Analytics → analytics_storage) și „Marketing" (Google Ads →
 * ad_storage, ad_user_data, ad_personalization). Analiza și marketingul sunt oprite
 * din start.
 *
 * Alegerea se salvează în localStorage ca `{ analiza, marketing, data, id, versiune }`
 * și e valabilă doar pe versiunea curentă a politicii (`esteActuala`).
 * Implicit (setat în scriptul inline din Analytics, înainte de gtag.js) toate cele 4
 * semnale sunt „denied"; aici trimitem `consent update` la alegerea utilizatorului.
 *
 * Dovada acordului (GDPR art. 7(1)): fiecare alegere e trimisă și la `/api/consent`
 * (Cloudflare Pages Function → D1), cu un ID aleator, categoriile alese și versiunea
 * politicii — fără IP sau alte date de identificare. Vezi `functions/api/consent.js`.
 */
import { CONSENT_KEY, VERSIUNE_POLITICA } from "@/lib/google";

export { VERSIUNE_POLITICA };

/** Categoriile opționale. „Strict necesare" nu apar aici: sunt mereu active. */
export interface Categorii {
  analiza: boolean;
  marketing: boolean;
}

export const TOATE: Categorii = { analiza: true, marketing: true };
export const DOAR_NECESARE: Categorii = { analiza: false, marketing: false };

export interface ConsentRecord extends Categorii {
  /** ISO 8601 — momentul alegerii. */
  data: string;
  /** ID aleator (UUID) al consimțământului — același și în jurnalul de pe server. */
  id: string;
  /** Versiunea politicii acceptate/refuzate. */
  versiune: string;
}

const EVENT_CHANGE = "consentchange";
const EVENT_OPEN = "cookiesettingsopen";

/** Formatul vechi (înainte de categorii): un singur „accepted"/„rejected" pentru tot. */
function dinValoareVeche(v: unknown): Categorii | null {
  if (v === "accepted") return TOATE;
  if (v === "rejected") return DOAR_NECESARE;
  return null;
}

export function getConsentRecord(): ConsentRecord | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    // Formatul cel mai vechi: doar șirul „accepted"/„rejected", fără dată.
    const simplu = dinValoareVeche(raw);
    if (simplu) return { ...simplu, data: "", id: "", versiune: "" };
    const parsed = JSON.parse(raw) as Partial<ConsentRecord> & { valoare?: unknown };
    const categorii =
      typeof parsed.analiza === "boolean" && typeof parsed.marketing === "boolean"
        ? { analiza: parsed.analiza, marketing: parsed.marketing }
        : dinValoareVeche(parsed.valoare);
    if (!categorii) return null;
    return {
      ...categorii,
      data: String(parsed.data ?? ""),
      id: String(parsed.id ?? ""),
      versiune: String(parsed.versiune ?? ""),
    };
  } catch {
    return null;
  }
}

/**
 * Alegerea a fost făcută pe versiunea curentă a politicii? Alegerile vechi (fără
 * versiune sau pe altă versiune, inclusiv cele dinainte de categorii) cer o nouă
 * alegere: politica s-a schimbat, iar Google rămâne pe „denied" până atunci.
 */
export function esteActuala(r: ConsentRecord | null): r is ConsentRecord {
  return r !== null && r.versiune === VERSIUNE_POLITICA;
}

export function setConsent(c: Categorii): void {
  if (typeof window === "undefined") return;
  const record: ConsentRecord = {
    analiza: c.analiza,
    marketing: c.marketing,
    data: new Date().toISOString(),
    // Același ID la schimbările ulterioare → jurnalul arată tot istoricul unui vizitator.
    id: getConsentRecord()?.id || genereazaId(),
    versiune: VERSIUNE_POLITICA,
  };
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(record));
  } catch {
    // Storage blocat (mod privat etc.) — alegerea se aplică doar pe sesiunea curentă.
  }
  trimiteInJurnal(record);
  aplicaInGtag(record);
  stergeCookieGoogle(record);
  window.dispatchEvent(new Event(EVENT_CHANGE));
}

function genereazaId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  // Browsere vechi fără randomUUID: UUID v4 din getRandomValues.
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

/**
 * Trimite alegerea în jurnalul de pe server. „Fire and forget": un eșec (offline,
 * `next dev` fără funcția Cloudflare) nu blochează și nu afectează alegerea.
 */
function trimiteInJurnal(r: ConsentRecord): void {
  try {
    void fetch("/api/consent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: r.id,
        analiza: r.analiza,
        marketing: r.marketing,
        versiune: r.versiune,
      }),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // ignorat intenționat
  }
}

/** Consent Mode v2: analiza → analytics_storage; marketingul → cele 3 semnale de reclame. */
function aplicaInGtag(c: Categorii): void {
  if (typeof window.gtag !== "function") return;
  const stare = (da: boolean) => (da ? "granted" : "denied");
  window.gtag("consent", "update", {
    analytics_storage: stare(c.analiza),
    ad_storage: stare(c.marketing),
    ad_user_data: stare(c.marketing),
    ad_personalization: stare(c.marketing),
  });
}

/**
 * Pentru fiecare categorie refuzată (sau retrasă), șterge cookie-urile first-party
 * create de Google: analiza → _ga, _ga_*, _gid, _gat; marketingul → _gcl_*. Pe
 * domeniul curent și pe domeniul părinte.
 */
function stergeCookieGoogle(c: Categorii): void {
  const tipare: RegExp[] = [];
  if (!c.analiza) tipare.push(/^(_ga|_gid|_gat)/);
  if (!c.marketing) tipare.push(/^_gcl_/);
  if (tipare.length === 0) return;
  const nume = document.cookie
    .split(";")
    .map((x) => x.split("=")[0].trim())
    .filter((n) => tipare.some((t) => t.test(n)));
  if (nume.length === 0) return;
  const host = window.location.hostname;
  const domenii = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  for (const n of nume) {
    for (const d of domenii) {
      document.cookie = `${n}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
    }
  }
}

/** Abonare la schimbarea consimțământului. Returnează funcția de dezabonare. */
export function onConsentChange(cb: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(EVENT_CHANGE, cb);
  return () => window.removeEventListener(EVENT_CHANGE, cb);
}

/** Redeschide fereastra de consimțământ (link-ul „Setări cookie" din footer). */
export function openCookieSettings(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(EVENT_OPEN));
}

export function onCookieSettingsOpen(cb: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(EVENT_OPEN, cb);
  return () => window.removeEventListener(EVENT_OPEN, cb);
}
