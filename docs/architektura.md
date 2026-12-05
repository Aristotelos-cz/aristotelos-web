# Architektura

Web je Next.js 16 (App Router) s Reactem 19 na Vercelu. Všech 19 stránek se vygeneruje staticky při sestavení.
Na serveru běží jen dvě API pro formuláře kalkulaček a na zkušební adrese přepis dvou adres podle zvolené verze webu
(`src/proxy.ts`, Next.js 16 tak nazývá dřívější middleware). Obsah je zatím v kódu a v JSON souborech, napojení na Sanity
je v plánu (proměnné jsou připravené v `.env.example`, kód je zatím nepoužívá). Co je na které stránce:
[stránky webu](stranky.md).

## Mapa souborů

| Kde | Co tam je |
| --- | --- |
| `src/app/layout.tsx` | Kostra každé stránky: hlavička, `<main id="obsah">`, patička, výchozí metadata, strukturovaná data Organization a SoftwareApplication |
| `src/app/[[...slug]]/page.tsx` | Jediná trasa pro všechny stránky: mapa `COMPONENTS` (adresa → komponenta), metadata z `PAGES`, strukturovaná data FAQPage z `faq.json`. Neznámá adresa vrátí 404 (`dynamicParams = false`) |
| `src/lib/site.ts` | Adresa webu `SITE_URL`, přepínač indexování `INDEXABLE`, verze nasazení `VERZE_WEBU`, seznam stránek `PAGES` (adresa, titulek, popis, `noindex`) |
| `src/components/pages/` | Obsah stránek, jedna komponenta na stránku |
| `src/components/SiteHeader.tsx`, `SiteFooter.tsx` | Hlavička s menu a patička, viz [hlavička a menu](#hlavička-a-menu) |
| `src/components/FaqSekce.tsx` | Časté otázky vykreslené přímo z `faq.json` (stránky kalkulaček) |
| `src/components/JsonLd.tsx` | Vložení strukturovaných dat (schema.org) do stránky |
| `src/components/KalkulackaInteraktivni.tsx`, `PrepinacOboru.tsx` | Kalkulačky úspor, viz [kalkulacky.md](kalkulacky.md) |
| `src/components/PrehledFunkciSeznam.tsx` | Hledání a katalog na stránce Přehled funkcí, viz [prehled-funkci.md](prehled-funkci.md) |
| `src/components/ZivyUvod.tsx`, `src/components/pages/MainVarianta.tsx` | Zkušební varianta úvodní stránky s živým řídicím panelem, viz [varianta-uvodu.md](varianta-uvodu.md) |
| `src/components/PrepinacVerzi.tsx`, `src/proxy.ts` | Přepínač původní a animované verze webu v hlavičce a přepis adres podle zvolené verze, jen na zkušební adrese, viz [varianta-uvodu.md](varianta-uvodu.md) |
| `src/components/IntegraceZivyUvod.tsx`, `src/components/pages/IntegraceApiVarianta.tsx` | Zkušební varianta stránky Integrace a API se stromem napojení, viz [varianta-uvodu.md](varianta-uvodu.md) |
| `src/components/ZalohyDat.tsx` | Část Zabezpečený cloud a zálohy se schématem po krocích (stránka Bezpečnost a varianta úvodní stránky) |
| `src/content/faq.json` | Časté otázky podle adresy stránky |
| `src/content/prehled-funkci.json` | Katalog funkcí: fáze, oblasti, funkce, role |
| `src/lib/odhadUspor.ts` | Výpočet a nastavení kalkulaček, sdílí ho stránka i server |
| `src/lib/shrnutiPdf.ts`, `businessCaseExcel.ts` | PDF se shrnutím a předvyplněný Excel s business casem |
| `src/lib/posta.ts`, `emailOdhad.ts`, `formular.ts` | Odesílání e-mailů přes Microsoft 365, texty e-mailů, společné kontroly formulářů |
| `src/app/api/business-case/`, `src/app/api/shrnuti/` | Formuláře kalkulaček, viz [formulare-a-emaily.md](formulare-a-emaily.md) |
| `src/app/robots.ts`, `sitemap.ts`, `llms.txt/route.ts` | robots.txt, mapa webu, přehled pro AI asistenty |
| `src/components/HlidacVerze.tsx`, `src/app/verze.json/route.ts` | Otevřená stránka se po nasazení nové verze sama obnoví, viz [nasazení a kontroly](nasazeni-a-kontroly.md#nová-verze-u-otevřených-stránek) |
| `src/app/not-found.tsx` | Stránka 404 s odkazy na hlavní stránky |
| `src/app/icon.svg` | Ikona webu v záložce prohlížeče |
| `src/app/globals.css` | Globální styly a pravidla rozvržení podle výšky okna, viz [vzhled-a-rozvrzeni.md](vzhled-a-rozvrzeni.md) |
| `src/assets/fonts/` | Písmo Schibsted Grotesk pro PDF (licence OFL v `OFL.txt`) |
| `public/brand/`, `public/logos/`, `public/screens/` | Logo AristoTela, loga zákazníků, snímky aplikace |
| `next.config.ts` | Bezpečnostní hlavičky, soubory přibalené k API, přesměrování starých adres (zatím prázdné) |
| `tests/odhadUspor.test.mjs` | Testy výpočtu kalkulaček |
| `tests/soulad.test.mjs` | Křížová kontrola: stránky, časté otázky, počty funkcí, kontakty, odkazy a dokumentace souhlasí mezi sebou |
| `scripts/kontrola-obrazovek.mjs`, `kontrola-dokumentace.mjs` | Kontrola rozvržení v prohlížeči a kontrola dokumentace proti kódu |
| `docs/` | Tato dokumentace |
| `AGENTS.md` | Upozornění pro AI asistenty od Next.js; zapisuje ho `next dev`, ručně se neupravuje |

## Stránky a adresy

Seznam stránek je na dvou místech a obě musí souhlasit:

- `PAGES` v `src/lib/site.ts`: titulek a popis pro vyhledávače, statické generování, mapa webu a `llms.txt`,
- `COMPONENTS` v `src/app/[[...slug]]/page.tsx`: která komponenta se na adrese vykreslí.

Postup pro novou stránku:

1. Komponenta v `src/components/pages/`. Každá část stránky je `<section>` přímo v `<main>`, kvůli pravidlu
   [jedna část = jedna obrazovka](vzhled-a-rozvrzeni.md).
2. Záznam v `PAGES`. Titulek se v prohlížeči doplní o „| AristoTelos“ (šablona v `layout.tsx`),
   úvodní stránka má titulek „AristoTelos – …“.
3. Záznam v `COMPONENTS`.
4. Odkaz v menu (`SiteHeader.tsx`: nabídky `PRODUKT` a `RESENI`, samostatné odkazy `PRED` a `ZA`), v patičce
   (`SiteFooter.tsx`) a případně v `not-found.tsx`.
5. Časté otázky: záznam v `faq.json` pod adresou stránky, viz [obsah-a-texty.md](obsah-a-texty.md#časté-otázky).
6. Řádek v [přehledu stránek](stranky.md) (test `npm test` to hlídá).
7. Kontroly z [nasazeni-a-kontroly.md](nasazeni-a-kontroly.md#kontroly-před-nahráním).

Stránka, která nemá být ve vyhledávačích (dnes Ochrana osobních údajů a zkušební `/varianta-uvodu` a `/varianta-integrace`),
dostane v `PAGES` `noindex: true`: vypadne z mapy webu i z `llms.txt` a má značku noindex.

## Hlavička a menu

`SiteHeader.tsx` (v `layout.tsx` na každé stránce): logo, menu a tlačítko „Domluvit ukázku“ (vede na formulář `/#demo`).

- Menu: nabídka Produkt (`PRODUKT`: Od předpovědi po mzdy, Přehled funkcí), odkazy `PRED` (Mobilní aplikace,
  Integrace a API), nabídka Řešení (`RESENI`: pět typů provozu) a odkazy `ZA` (Reference, Bezpečnost, O nás,
  Kalkulačka úspor). Aktuální stránka má `aria-current` a oranžové podtržení.
- Nabídky se zavřou klávesou Escape, kliknutím mimo ně a po přechodu na jinou stránku.
- Od šířky 1200 px je hlavička přichycená nahoře a vysoká 73 px (`--hlavicka`). Pod 1200 px je menu i tlačítko
  pod tlačítkem „Menu“, viz [vzhled a rozvržení](vzhled-a-rozvrzeni.md#pravidlo-jedna-část--jedna-obrazovka).
- Na zkušební adrese je navíc přepínač verzí webu (`zkusebni`, `PrepinacVerzi.tsx`), viz
  [animovaná verze webu](varianta-uvodu.md#přepínač-verzí-pro-kolegy).

## Vyhledávače a AI asistenti

- Metadata: titulek, popis, canonical a Open Graph z `PAGES` (`generateMetadata` v `page.tsx`).
- Strukturovaná data: Organization a SoftwareApplication v `layout.tsx`, FAQPage na stránkách s častými otázkami,
  ItemList oblastí na Přehledu funkcí.
- `robots.txt` povoluje celý web všem robotům včetně AI (GPTBot, ClaudeBot, PerplexityBot a další) kromě `/studio`
  (místo pro budoucí Sanity Studio).
- `llms.txt` je stručný popis firmy a seznam stránek pro AI asistenty. Klíčová fakta jsou v něm napsaná ručně,
  při změně čísel na webu je potřeba je upravit i tam.
- Indexování je zapnuté jen na produkční doméně, viz [nasazeni-a-kontroly.md](nasazeni-a-kontroly.md#indexování).

## Styly

Většina stylů je přímo v komponentách (atribut `style`), protože stránky vznikly převodem z návrhu na plátně.
V `globals.css` je to, co v atributu `style` nejde: pravidla podle šířky a výšky okna, stavy (hover, vybraná záložka),
pravidlo jedna část = jedna obrazovka a třídy jednotlivých stránek. Písma Schibsted Grotesk a IBM Plex Mono se
načítají z balíčků `@fontsource` v `layout.tsx`.

Barvy: tmavá #0E1A24 (text, tmavé části), modrá #006E99 a #0072A3 (odkazy, tlačítka), oranžová #FF6633 (akcent,
podtržení aktivní položky menu), šedé texty #33424F a #4A5866, světlé pozadí #F5F8FA.

## Bezpečnost

`next.config.ts` posílá hlavičky `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options` a `Permissions-Policy`
a nastavením `poweredByHeader: false` skrývá hlavičku X-Powered-By. Content Security Policy zatím není (je v seznamu před spuštěním v README).
Ochrana formulářů je popsaná v [formulare-a-emaily.md](formulare-a-emaily.md#ochrana-proti-zneužití).
