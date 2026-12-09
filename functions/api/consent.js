/**
 * Cloudflare Pages Function — POST /api/consent
 *
 * Înregistrează în D1 (binding `CONSENT_DB`) fiecare alegere din bannerul de cookie,
 * ca dovadă a consimțământului (GDPR art. 7(1)). Schema: `db/consent-schema.sql`.
 *
 * Se salvează DOAR: ID-ul aleator generat în browser, categoriile alese (analiză,
 * marketing), versiunea politicii și ora serverului. Nu se salvează IP, user-agent
 * sau alte date de identificare. `valoare` = „accepted" dacă e acceptată cel puțin o
 * categorie opțională, altfel „rejected" (doar cele strict necesare).
 *
 * Coloanele `analiza` / `marketing` se adaugă cu `db/consent-migrare-categorii.sql`.
 * Până rulezi migrarea, insertul cade pe varianta veche (fără categorii), ca să nu
 * se piardă nicio înregistrare.
 *
 * Fără binding configurat → 204, fără erori: bannerul funcționează oricum.
 */
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const VERSIUNE_RE = /^[0-9A-Za-z._-]{1,32}$/;
const MAX_BODY = 512;

export async function onRequestPost({ request, env }) {
  if (!env.CONSENT_DB) return new Response(null, { status: 204 });

  // Doar cereri de pe propriul site (blochează scrierile trimise din alte domenii).
  // `Origin: null` (iframe izolat, unele moduri de confidențialitate) sau un antet
  // invalid nu trebuie să arunce: le tratăm ca origine străină.
  const origin = request.headers.get("Origin");
  if (origin && hostDin(origin) !== new URL(request.url).host) {
    return new Response(null, { status: 403 });
  }

  const text = await request.text();
  if (text.length > MAX_BODY) return new Response(null, { status: 413 });

  let body;
  try {
    body = JSON.parse(text);
  } catch {
    return new Response(null, { status: 400 });
  }

  const { id, versiune } = body ?? {};
  let { analiza, marketing } = body ?? {};
  // Pagini încărcate înainte de categorii trimit doar „valoare" (accepted/rejected).
  if (analiza === undefined && marketing === undefined) {
    if (body?.valoare === "accepted") analiza = marketing = true;
    else if (body?.valoare === "rejected") analiza = marketing = false;
  }
  if (
    typeof id !== "string" ||
    !UUID_RE.test(id) ||
    typeof analiza !== "boolean" ||
    typeof marketing !== "boolean" ||
    typeof versiune !== "string" ||
    !VERSIUNE_RE.test(versiune)
  ) {
    return new Response(null, { status: 400 });
  }

  const consentId = id.toLowerCase();
  const valoare = analiza || marketing ? "accepted" : "rejected";
  const creatLa = new Date().toISOString();

  try {
    await env.CONSENT_DB.prepare(
      "INSERT INTO consent_log (consent_id, valoare, analiza, marketing, versiune, creat_la) " +
        "VALUES (?1, ?2, ?3, ?4, ?5, ?6)",
    )
      .bind(consentId, valoare, analiza ? 1 : 0, marketing ? 1 : 0, versiune, creatLa)
      .run();
  } catch (errCategorii) {
    // Migrarea pe categorii nu a fost încă rulată → salvăm măcar alegerea generală.
    try {
      await env.CONSENT_DB.prepare(
        "INSERT INTO consent_log (consent_id, valoare, versiune, creat_la) VALUES (?1, ?2, ?3, ?4)",
      )
        .bind(consentId, valoare, versiune, creatLa)
        .run();
      console.warn("consent_log fără coloanele analiza/marketing:", mesaj(errCategorii));
    } catch (err) {
      // Ex.: tabelul nu există încă (schema neaplicată) sau D1 indisponibil. Apare în
      // jurnalul funcției din Cloudflare; fereastra nu e afectată („fire and forget").
      console.error("consent_log insert failed:", mesaj(err));
      return new Response(null, { status: 503 });
    }
  }

  return new Response(null, { status: 204 });
}

function hostDin(origin) {
  try {
    return new URL(origin).host;
  } catch {
    return null;
  }
}

function mesaj(err) {
  return err instanceof Error ? err.message : String(err);
}

export function onRequest() {
  return new Response(null, { status: 405, headers: { Allow: "POST" } });
}
