/*
  Jurnalul consimțământului cookie (GDPR art. 7(1) — dovada acordului).
  Baza Cloudflare D1 legată la proiectul Pages cu numele de binding CONSENT_DB.
  Fără IP și fără alte date de identificare: doar un ID aleator generat în browser.

  Aplicare (o singură dată): lipește tot fișierul în D1 → Console → Execute,
  sau: npx wrangler d1 execute consent-log --remote --file=db/consent-schema.sql

  Comentariile sunt intenționat de tip bloc: consola D1 lipește totul pe un rând,
  iar un comentariu „--” ar transforma restul în comentariu.

  Coloane: consent_id = UUID aleator din browser; valoare = accepted (cel puțin o
  categorie opțională acceptată) / rejected (doar cele strict necesare);
  analiza / marketing = 1 acceptat, 0 refuzat, NULL la înregistrările dinainte de
  categorii; versiune = versiunea politicii de cookies; creat_la = ISO 8601, ora
  serverului (UTC).

  Baza există deja (creată cu varianta fără categorii)? Rulează doar
  db/consent-migrare-categorii.sql.
*/
CREATE TABLE IF NOT EXISTS consent_log (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  consent_id TEXT    NOT NULL,
  valoare    TEXT    NOT NULL CHECK (valoare IN ('accepted', 'rejected')),
  analiza    INTEGER CHECK (analiza IN (0, 1)),
  marketing  INTEGER CHECK (marketing IN (0, 1)),
  versiune   TEXT    NOT NULL,
  creat_la   TEXT    NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_consent_log_consent_id ON consent_log (consent_id);
CREATE INDEX IF NOT EXISTS idx_consent_log_creat_la   ON consent_log (creat_la);
