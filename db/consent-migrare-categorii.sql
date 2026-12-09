/*
  Migrare: categoriile de consimțământ (analiză, marketing) în jurnalul D1.

  Rulează O SINGURĂ DATĂ, pe baza creată deja cu db/consent-schema.sql (varianta
  fără categorii): D1 → Console → Execute, sau:
  npx wrangler d1 execute consent-log --remote --file=db/consent-migrare-categorii.sql

  Nu șterge și nu modifică nimic din ce există: doar adaugă două coloane. Rândurile
  vechi rămân cu NULL (alegere „totul sau nimic", vezi coloana valoare).
  A doua rulare dă eroarea „duplicate column name" — e inofensivă.
*/
ALTER TABLE consent_log ADD COLUMN analiza INTEGER CHECK (analiza IN (0, 1));
ALTER TABLE consent_log ADD COLUMN marketing INTEGER CHECK (marketing IN (0, 1));
