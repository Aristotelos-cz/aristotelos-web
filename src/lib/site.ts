// Základní údaje o webu a stránkách (metadata, sitemap, llms.txt)
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://aristotelos.com').replace(/\/$/, '')

// Smí web indexovat vyhledávače? Na Vercelu jen produkční nasazení na doméně ze SITE_URL.
// Adresa *.vercel.app a náhledová nasazení zůstávají skrytá, aby nekonkurovala starému webu.
// Ručně lze přepnout proměnnou prostředí SITE_INDEXING=on nebo off.
export const INDEXABLE =
  process.env.SITE_INDEXING === 'on' ||
  (process.env.SITE_INDEXING !== 'off' &&
    (!process.env.VERCEL_ENV ||
      (process.env.VERCEL_ENV === 'production' && process.env.VERCEL_PROJECT_PRODUCTION_URL === new URL(SITE_URL).host)))

// Verze webu = nasazení na Vercelu. Vepíše se při sestavení do každé stránky i do /verze.json; otevřená stránka
// podle ní pozná, že mezitím přišla nová verze, a sama se obnoví (HlidacVerze.tsx). Lokálně je prázdná a hlídač nic nedělá.
export const VERZE_WEBU = process.env.VERCEL_DEPLOYMENT_ID || process.env.VERCEL_GIT_COMMIT_SHA || ''

export type PageInfo ={ path: string; title: string; description: string; noindex?: boolean }

export const PAGES: PageInfo[] = [
  { path: '/', title: 'Plánování směn a docházka', description: 'AristoTelos naplánuje směny za hodiny místo dnů, vždy podle zákoníku práce. Docházka, mobilní aplikace pro iOS a Android a otevřené API.' },
  { path: '/funkce', title: 'Funkce plánování směn a docházky', description: 'Předpověď objemu práce, automatické plánování směn, přání zaměstnanců, řízení provozu, docházka, mobilní aplikace, reporty a podklady pro mzdy.' },
  { path: '/prehled-funkci', title: 'Přehled funkcí AristoTela', description: 'Úplný přehled funkcí AristoTela: předpověď, plánování směn, docházka, požadavky, reporty, podklady pro mzdy, integrace, API a správa. Více než 200 funkcí ve 21 oblastech.' },
  { path: '/mobilni-aplikace', title: 'Mobilní aplikace pro plánování směn', description: 'Zaměstnanci v aplikaci pro iOS a Android vidí své směny, zadávají přání, vyměňují si směny a potvrzují plán i docházku.' },
  { path: '/integrace-a-api', title: 'Integrace a API', description: 'AristoTelos se napojí na personální, mzdové a docházkové systémy, na Genesys, Cisco, Daktelu, Sprinkl, SAP i OKbase. Přes API, databázi nebo soubory.' },
  { path: '/reseni/kontaktni-centra', title: 'Plánování směn pro kontaktní centra', description: 'Předpověď hovorů po 15 minutách, počet operátorů na úroveň obsluhy a napojení na Genesys, Cisco, Daktelu a Sprinkl. Používají ČSOB, Kooperativa a Conectart.' },
  { path: '/reseni/obchodni-retezce-a-lekarny', title: 'Plánování směn pro obchody a lékárny', description: 'Směny podle návštěvnosti a prodejů, výpomoc mezi prodejnami a docházka v jednom systému. Používají Albert, Benu a Sconto.' },
  { path: '/reseni/distribucni-centra', title: 'Plánování směn pro sklady a distribuční centra', description: 'Rotace směn, konto pracovní doby, spravedlivé noci a víkendy i agenturní pracovníci. Plán směn za 2–3 hodiny místo 2–3 dnů.' },
  { path: '/reseni/banky-a-pojistovny', title: 'Plánování směn pro banky a pojišťovny', description: 'ISO/IEC 27001, každoroční penetrační testy, jednotné přihlášení a provoz i ve vaší infrastruktuře. Používají ČSOB, Kooperativa a Generali Česká pojišťovna.' },
  { path: '/reseni/energetika-a-telekomunikace', title: 'Plánování směn pro energetiku a telekomunikace', description: 'Kontaktní centra, zákaznické kanceláře i značkové prodejny v jednom plánu. Používají innogy, E.ON, T-Mobile a Pražská energetika.' },
  { path: '/reference', title: 'Reference a případové studie', description: 'Plánujeme směny pro více než 20 000 pracovníků. Albert, Benu, ČSOB, T-Mobile, innogy, Kooperativa a další: počty pracovníků, napojení a zkušenosti.' },
  { path: '/bezpecnost', title: 'Bezpečnost a ISO/IEC 27001', description: 'Certifikace ISO/IEC 27001:2022, každoroční penetrační testy, jednotné přihlášení, audit změn a provoz v datovém centru ČRa s úrovní Tier III.' },
  { path: '/o-nas', title: 'O nás', description: 'AristoTelos vyvíjíme sami v Praze od roku 2009. Tým matematiků a fyziků, vlastní optimalizační model a plánování směn do hloubky.' },
  { path: '/kalkulacka-uspor', title: 'Kalkulačka úspor z plánování směn', description: 'Spočítejte si, kolik ušetří automatické plánování směn: kalkulačky pro kontaktní centra a pro obchodní řetězce a lékárny, s předpoklady a zdroji.' },
  { path: '/kalkulacka-uspor/kontaktni-centrum', title: 'Kalkulačka úspor pro kontaktní centra', description: 'Spočítejte si, kolik kontaktní centrum ušetří automatickým plánováním směn: přesnější obsazení intervalů, nižší fluktuace operátorů a čas plánovačů. Předpoklady se zdroji.' },
  { path: '/kalkulacka-uspor/retail', title: 'Kalkulačka úspor pro obchody a lékárny', description: 'Spočítejte si, kolik obchodní řetězec nebo síť lékáren ušetří automatickým plánováním směn: čas vedoucích prodejen a pracovní doba podle návštěvnosti.' },
  { path: '/ochrana-osobnich-udaju', title: 'Ochrana osobních údajů', description: 'Jak AristoTelos zachází s osobními údaji z webu, formuláře pro ukázku a obchodní komunikace.', noindex: true },
  // Zkušební varianta úvodní stránky s živým řídicím panelem, skrytá před vyhledávači (docs/varianta-uvodu.md)
  { path: '/varianta-uvodu', title: 'Plánování směn a docházka (varianta úvodní stránky)', description: 'AristoTelos naplánuje směny za hodiny místo dnů, vždy podle zákoníku práce. Ukázka toho, jak plánovač pracuje uvnitř.', noindex: true },
  // Zkušební varianta stránky Integrace a API s animovaným úvodem, patří k /varianta-uvodu
  { path: '/varianta-integrace', title: 'Integrace a API (varianta)', description: 'AristoTelos se napojí na personální, mzdové a docházkové systémy, telefonní platformy i datový sklad. Ukázka toho, jak napojení běží.', noindex: true },
]

export function pageInfo(path: string): PageInfo {
  const p = PAGES.find((x) => x.path === path)
  if (!p) throw new Error('Neznámá stránka ' + path)
  return p
}
