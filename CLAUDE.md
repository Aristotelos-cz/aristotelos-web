# CLAUDE.md

@AGENTS.md

Web aristotelos.com: Next.js 16 (App Router), React 19, Vercel. Uživatel je obchodník AristoTelos, ne programátor:
piš mu česky, krátce a bez žargonu. Komentáře v kódu i dokumentace jsou česky. Rozcestník dokumentace je v README,
než něco měníš, přečti příslušný dokument v `docs/`.

## Příkazy

```bash
npm test && npm run typecheck && npm run lint && npm run build   # vše musí projít před nahráním
node scripts/kontrola-dokumentace.mjs                             # dokumentace proti kódu
node scripts/kontrola-obrazovek.mjs http://localhost:3000        # rozvržení, 19 stránek × 11 oken (potřebuje Playwright)
export SITE_INDEXING=off; npm run build && npm start              # lokálně jako zkušební web (proměnná i pro start)
```

`npm test` obsahuje i křížovou kontrolu obsahu (`tests/soulad.test.mjs`).

## Kde co je

- Stránky: `PAGES` v `src/lib/site.ts` + `COMPONENTS` v `src/app/[[...slug]]/page.tsx`, obsah v `src/components/pages/`,
  přehled v `docs/stranky.md`.
- Hlavička a menu `SiteHeader.tsx`, patička `SiteFooter.tsx`, styly a rozvržení `src/app/globals.css`.
- Časté otázky `src/content/faq.json`, katalog funkcí `src/content/prehled-funkci.json`.
- Kalkulačky: `src/lib/odhadUspor.ts` (jediný zdroj čísel), formuláře `src/app/api/`, e-maily `src/lib/posta.ts`.
- Zkušební web má verze Původní a Animovaná (`PrepinacVerzi.tsx`, `src/proxy.ts`): `docs/varianta-uvodu.md`.

## Když měníš…, uprav i…

| Změna | Uprav také |
| --- | --- |
| číslo nebo fakt | všechna místa z tabulky v `docs/obsah-a-texty.md` (Kde se fakta opakují) |
| častou otázku | komponentu stránky i `faq.json` (kromě kalkulaček, ty čtou jen `faq.json`) |
| stránku nebo adresu | `PAGES`, `COMPONENTS`, menu, patičku, `not-found.tsx`, `docs/stranky.md` |
| kalkulačku | testy a ve stejný den živý dokument „Kalkulačky úspor – jak fungují“ (https://claude.ai/artifact/JcKC8bD72qHweAQEBNdWNL) včetně Historie změn |
| vzhled nebo text | kontrolu rozvržení v 11 oknech; nenahrávej, dokud hlásí chyby nebo upozornění |
| chování, soubor nebo pravidlo | příslušný dokument v `docs/` ve stejném nahrání |

## Závazná pravidla

- **Jedna část = jedna obrazovka.** Každá `main > section` vyplní obrazovku a na počítači se do ní vejde, úvod je celý
  vidět bez posouvání. Výjimka: katalog na `/prehled-funkci`. Výška hlavičky je natvrdo v `--hlavicka: 73px`.
- **Slovník:** pracovníci (ne lidé), operátoři (ne agenti, linka), distribuční centra (ne DC), Veřejný plán (Main schedule).
  Výjimky a další pravidla v `docs/obsah-a-texty.md`.
- **Fakta nevymýšlej.** Nové tvrzení jen potvrzené uživatelem, jinak zástupný text v hranatých závorkách.
  Technické názvy API se nezveřejňují, ceny se neuvádějí.
- **Snímky z ostrého provozu** před použitím anonymizuj (klient, fronty, jména). Na `/funkce` jen široké pásy.
- **Repozitář je veřejný.** Nikdy do něj nedávej `src/assets/business-case-sablona.xlsx` ani nic tajného.
- **Tajné hodnoty, hesla a ověřovací kódy** (Vercel, Microsoft 365, GitHub) zadává uživatel sám, ty ne.
- **Měření návštěvnosti** jen po souhlasu s cookies.
- Závislosti neaktualizuj bez souhlasu. `AGENTS.md` neupravuj (zapisuje ho `next dev`). Nemaž nic, co uživatel nechtěl smazat.

## Nahrávání

`git push` z cloudu nejde, nahrává se přes webové rozhraní GitHubu v Chrome uživatele. Každý commit do `main` se hned
nasazuje, proto musí každý sám projít sestavením. Postup a ověření: `docs/nasazeni-a-kontroly.md` (Nahrání z cloudové relace).
