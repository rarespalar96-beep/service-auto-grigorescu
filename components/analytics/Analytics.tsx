import Script from "next/script";
import { GA_ID, GADS_ID, GOOGLE_ENABLED, CONSENT_KEY, VERSIUNE_POLITICA } from "@/lib/google";

/**
 * Încarcă providerii de analytics după variabilele de mediu (vezi `.env.example`):
 *   - NEXT_PUBLIC_GA_ID   (G-XXXXXXX)  → GA4
 *   - NEXT_PUBLIC_GADS_ID (AW-XXXXXXX) → Google Ads
 *   - NEXT_PUBLIC_PLAUSIBLE_DOMAIN     → Plausible (cookieless, fără consimțământ)
 * Fără env → nu se randează nimic.
 *
 * Google: Consent Mode v2, modul avansat. Scriptul inline rulează ÎNAINTE de
 * gtag.js și setează implicit toate semnalele pe „denied"; dacă vizitatorul a
 * acceptat o categorie într-o vizită anterioară, pe versiunea curentă a politicii de
 * cookies, trimite imediat `consent update`
 * „granted" pentru ea (analiza → analytics_storage, marketingul → semnalele de reclame).
 * Fără consimțământ, gtag nu scrie cookie-uri (doar ping-uri anonime).
 *
 * Linker cross-domain spre gatadedrum.com (platforma de programări): la clic pe un
 * link spre ea, gtag adaugă parametrul `_gl` (pe lângă UTM-uri), ca vizita să rămână
 * aceeași sesiune GA. Fără consimțământ nu există cookie-uri de transmis.
 */
export default function Analytics() {
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;

  return (
    <>
      {plausibleDomain && (
        <Script
          defer
          data-domain={plausibleDomain}
          src="https://plausible.io/js/script.js"
          strategy="afterInteractive"
        />
      )}

      {GOOGLE_ENABLED && (
        <>
          {/* <script> simplu, în HTML-ul static: rulează la parsare, deci garantat
              înainte de gtag.js (injectat abia după hidratare). */}
          <script id="gtag-consent-init" dangerouslySetInnerHTML={{ __html: gtagInit() }} />
          {/* Un singur gtag.js, oricare ID ar exista; ambele sunt configurate în init. */}
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID || GADS_ID)}`}
            strategy="afterInteractive"
          />
        </>
      )}
    </>
  );
}

function gtagInit(): string {
  const configs = [GA_ID, GADS_ID]
    .filter(Boolean)
    .map((id) => `gtag('config',${JSON.stringify(id)});`)
    .join("\n");

  // Alegerea salvată { analiza, marketing, versiune }, valabilă doar pe versiunea
  // curentă a politicii (vezi `esteActuala` din lib/consent.ts).
  return `window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',analytics_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});
gtag('set','ads_data_redaction',true);
try{var r=localStorage.getItem(${JSON.stringify(CONSENT_KEY)});var o=r&&r.charAt(0)==='{'?JSON.parse(r):null;if(o&&o.versiune===${JSON.stringify(VERSIUNE_POLITICA)}){var an=o.analiza===true;var mk=o.marketing===true;if(an||mk){var g=function(b){return b?'granted':'denied';};gtag('consent','update',{analytics_storage:g(an),ad_storage:g(mk),ad_user_data:g(mk),ad_personalization:g(mk)});}}}catch(e){}
gtag('js',new Date());
gtag('set','linker',{domains:['gatadedrum.com']});
${configs}`;
}
