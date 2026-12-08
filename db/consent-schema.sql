-- Jurnalul consimțământului cookie (GDPR art. 7(1) — dovada acordului).
-- Baza Cloudflare D1 legată la proiectul Pages cu numele de binding CONSENT_DB.
-- Fără IP și fără alte date de identificare: doar un ID aleator generat în browser.
--
-- Aplicare (o singură dată):
--   npx wrangler d1 execute <nume-baza> --remote --file=db/consent-schema.sql

CREATE TABLE IF NOT EXISTS consent_log (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  consent_id TEXT    NOT NULL,              -- UUID aleator, păstrat în browserul vizitatorului
  valoare    TEXT    NOT NULL CHECK (valoare IN ('accepted', 'rejected')),
  versiune   TEXT    NOT NULL,              -- versiunea politicii de cookies afișate
  creat_la   TEXT    NOT NULL               -- ISO 8601, ora serverului (UTC)
);

CREATE INDEX IF NOT EXISTS idx_consent_log_consent_id ON consent_log (consent_id);
CREATE INDEX IF NOT EXISTS idx_consent_log_creat_la   ON consent_log (creat_la);
