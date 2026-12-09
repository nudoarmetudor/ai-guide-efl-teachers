# AI la ora de engleză: ghid pentru profesorii de limba engleză

Ghidul formării din 9 decembrie 2026 (Sîngerei): cum lucrează AI, dovada învățării, ICAP, SAMR, TPACK, AIAS, cadrul UNESCO, activități rezistente la AI și resurse digitale construite cu Busola Curriculară.

- Site: https://nudoarmetudor.github.io/ai-guide-efl-teachers/
- Prezentarea: https://talks.lappsus.com/ai-efl-profesori/

## Cum se editează

Textele stau în `sursa/content/` (Markdown, Quartz 4.5.2, preluat din ghidul Labdisc, cu piesele interactive `quiz`, `cartonase`, `lori`; un tabel primește singur butonul „Copiază tabelul”). Construire locală: `cd sursa && npm ci && npx quartz build -o /tmp/site`.

Publicarea: site-ul construit e copiat și în rădăcina depozitului (pentru Pages servit din ramura `main`), iar `.github/workflows/publica.yml` îl publică prin GitHub Actions dacă Pages e setat pe „GitHub Actions”.

Conținut CC BY-SA 4.0 © 2026 Tudor Lapp; cod MIT (vezi LICENSE).
