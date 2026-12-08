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
  const origin = request.headers.get("Origin");
  if (origin && new URL(origin).host !== new URL(request.url).host) {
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

  await env.CONSENT_DB.prepare(
    "INSERT INTO consent_log (consent_id, valoare, versiune, creat_la) VALUES (?1, ?2, ?3, ?4)",
  )
    .bind(id.toLowerCase(), valoare, versiune, new Date().toISOString())
    .run();

  return new Response(null, { status: 204 });
}

export function onRequest() {
  return new Response(null, { status: 405, headers: { Allow: "POST" } });
}
