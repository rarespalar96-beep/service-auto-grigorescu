/*
  Jurnalul consimțământului cookie (GDPR art. 7(1) — dovada acordului).
  Baza Cloudflare D1 legată la proiectul Pages cu numele de binding CONSENT_DB.
  Fără IP și fără alte date de identificare: doar un ID aleator generat în browser.

  Aplicare (o singură dată): lipește tot fișierul în D1 → Console → Execute,
  sau: npx wrangler d1 execute consent-log --remote --file=db/consent-schema.sql

  Comentariile sunt intenționat de tip bloc: consola D1 lipește totul pe un rând,
  iar un comentariu „--” ar transforma restul în comentariu.

  Coloane: consent_id = UUID aleator din browser; valoare = accepted/rejected;
  versiune = versiunea politicii de cookies; creat_la = ISO 8601, ora serverului (UTC).
*/
CREATE TABLE IF NOT EXISTS consent_log (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  consent_id TEXT    NOT NULL,
  valoare    TEXT    NOT NULL CHECK (valoare IN ('accepted', 'rejected')),
  versiune   TEXT    NOT NULL,
  creat_la   TEXT    NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_consent_log_consent_id ON consent_log (consent_id);
CREATE INDEX IF NOT EXISTS idx_consent_log_creat_la   ON consent_log (creat_la);
