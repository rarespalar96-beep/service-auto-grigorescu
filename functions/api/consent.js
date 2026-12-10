/**
 * Cloudflare Pages Function — POST /api/consent
 *
 * Înregistrează în D1 (binding `CONSENT_DB`) fiecare alegere din bannerul de cookie,
 * ca dovadă a consimțământului (GDPR art. 7(1)). Schema: `db/consent-schema.sql`.
 *
 * Se salvează DOAR: ID-ul aleator generat în browser, alegerea, versiunea politicii
 * și ora serverului. Nu se salvează IP, user-agent sau alte date de identificare.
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

  const { id, valoare, versiune } = body ?? {};
  if (
    typeof id !== "string" ||
    !UUID_RE.test(id) ||
    (valoare !== "accepted" && valoare !== "rejected") ||
    typeof versiune !== "string" ||
    !VERSIUNE_RE.test(versiune)
  ) {
    return new Response(null, { status: 400 });
  }

  try {
    await env.CONSENT_DB.prepare(
      "INSERT INTO consent_log (consent_id, valoare, versiune, creat_la) VALUES (?1, ?2, ?3, ?4)",
    )
      .bind(id.toLowerCase(), valoare, versiune, new Date().toISOString())
      .run();
  } catch (err) {
    // Ex.: tabelul nu există încă (schema neaplicată) sau D1 indisponibil. Apare în
    // jurnalul funcției din Cloudflare; bannerul nu e afectat (cererea e „fire and forget").
    console.error("consent_log insert failed:", err instanceof Error ? err.message : err);
    return new Response(null, { status: 503 });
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

export function onRequest() {
  return new Response(null, { status: 405, headers: { Allow: "POST" } });
}
