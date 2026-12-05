# Animovaná verze webu (zkušební)

Zkušební web má dvě verze k porovnání: původní (1) a animovanou (2), přepínají se v hlavičce (viz níže). Animovaná
verze má dvě vlastní stránky: `/varianta-uvodu` (úvodní stránka s živým řídicím panelem) a `/varianta-integrace`
(Integrace a API se stromem napojení). Dnešní stránky `/` a `/integrace-a-api` zůstávají beze změny. Varianty jsou skryté: mají značku noindex
a nejsou v menu, v mapě webu ani v `llms.txt`. Návrh vznikl na plátně [Web AT – živý řídicí panel](https://claude.ai/artifact/3aYTEX8hepjPFG7HykE3YG)
(varianta A2) podle videí s „řídicími panely“ AI agentů. Plátno teď ukazuje vedle sebe obě verze k porovnání,
„1 · Dnešní web“ (snímek dnešní stránky) a „2 · Živý úvod a zálohy (A2)“; starší návrhy A, B a C jsou níž v archivu.

## Co na stránce je

1. Úvod: nadpis, text, tlačítko „Domluvit ukázku“, tři čísla (20 000+ pracovníků, 2–3 h místo 2–3 dnů,
   100 % zákoník práce) a nahoře běžící lišta s integracemi. Vpravo síť s rámečky, nad ní počítadlo prověřených kombinací:

   | Vstupy (vlevo) | Výstupy (vpravo) |
   | --- | --- |
   | Hovory, prodeje, návštěvnost: po 15 min z ústředny a pokladen | Plán směn: kdo, kdy a kde pracuje (s průběhem výpočtu) |
   | Zaměstnanci: úvazky, znalosti, týmy | Potřeba pracovníků: počet a znalosti po intervalech |
   | Přání z mobilu: dovolené, volna, směny, výměny | Směny v mobilu: plán, změny a volné směny |
   | Docházka: příchody, odchody, nemoci online | Podklady pro mzdy: hodiny a příplatky, např. do SAP |
   | Zákoník práce a pravidla: odpočinek, přestávky, vaše pravidla | Reporty a KPI: dodržování plánu a přesčasy |
   | Výkonnostní data: KPI a variabilní složka mzdy | |

   Texty jsou v `VSTUPY` a `VYSTUPY` v `src/components/ZivyUvod.tsx` a vycházejí ze stránky Integrace a API.
   Na vysokých oknech je pod sítí ještě krátký záznam plánovače.
2. Řídicí panel plánovače: předpověď s pásmem nejistoty, plán směn týmu (časová osa týdne, do které přibývají směny,
   splněná přání, výměny a nemoc), živý záznam, zákoník práce a pravidla, přání zaměstnanců, provoz a docházka.
3. Zabezpečený cloud a zálohy (`ZalohyDat`, karta 08): text s fakty o zálohách a schéma po čtyřech krocích podle videa
   o rozkládání zátěže: ukládání v cloudu ČRa → šifrované zálohy do lokalit 2 a 3 → výpadek hlavní lokality → obnova ze
   zálohy. Stejná část je i na stránce Bezpečnost (bez čísla karty). Fakta jsou v [obsahu a textech](obsah-a-texty.md#tvrzení-na-webu).
4. Dál beze změny všechny ostatní části úvodní stránky (od loga zákazníků po formulář pro ukázku).

## Varianta stránky Integrace a API

Na `/varianta-integrace` je místo dnešního úvodu „strom napojení“ (`IntegraceZivyUvod`, varianta A z plátna, stránka
Integrace a API, podle videa s týmem AI agentů). Nadpis, text a tlačítka jsou stejné jako na dnešní stránce. Pod nimi:

- kroužek „x z 7 importů hotovo“ a panel „Síť napojení“: vlevo systém, který se právě napojuje, uprostřed AristoTelos API,
  vpravo oblast API a způsob napojení,
- větve stromu k sedmi kartám: personální systém, jednotné přihlášení (Microsoft, Google, Active Directory, LDAP; SAML
  nebo OpenID Connect), telefonní platforma, pokladny a sklady, docházka, mzdy, datový sklad a BI; v kartě terminál
  s průběhem importu,
- dole průběh importu (načtení, kontrola dat, zápis, log, hotovo) a zvýrazněný způsob napojení.

Systémy, oblasti API, způsoby napojení a přihlášení jsou ze stránky Integrace a API, čísla v terminálech jsou ilustrační
(„Ukázka · ilustrační data“). Pod úvodem jsou beze změny ostatní části stránky (`IntegraceApi` s `bezUvodu`).

## Přepínač verzí pro kolegy

Na zkušební adrese (když `INDEXABLE` je false, tedy na `*.vercel.app` a v náhledových nasazeních) je v hlavičce vedle
„Domluvit ukázku“ přepínač **Původní | Animovaná** (`PrepinacVerzi.tsx`, na oknech 1200–1365 px jen „1 | 2“,
pod 1200 px v rozbaleném menu). Volba se uloží do cookie `verze-webu` na půl roku a `src/proxy.ts` podle ní na stejných
adresách vrací animované varianty: `/` → `/varianta-uvodu`, `/integrace-a-api` → `/varianta-integrace`. Adresa
v prohlížeči se nemění, takže menu, logo i odkazy vedou dál do zvolené verze. Ostatní stránky jsou v obou verzích stejné.
Kolegům stačí poslat jeden odkaz. Na aristotelos.com se přepínač nikdy neukáže a proxy tam nic nepřepisuje.
Aby se přepínač vešel a hlavička zůstala na jednom řádku (73 px), je hlavička zkušebního webu o něco širší a menu
těsnější (třída `site-header-zkusebni`). Lokálně přepínač uvidíte, když web sestavíte i spustíte s proměnnou prostředí
`SITE_INDEXING` nastavenou na off (při sestavení se ukáže přepínač, při spuštění podle ní přepisuje `src/proxy.ts`).

Čísla v animacích jsou ilustrační a panel to říká („Ukázka výpočtu · ilustrační data“). Jména pracovníků v časové ose
a v záznamu jsou smyšlená (Jana N., Petr K., Lucie M., Tomáš H., Eva S., Ondřej D.). AristoTelos se nepopisuje jako AI agenti: plán počítá matematický model.

## Soubory

| Soubor | Co dělá |
| --- | --- |
| `src/components/ZivyUvod.tsx` | Úvod se sítí a řídicí panel, animace a jejich stav |
| `src/components/ZalohyDat.tsx` | Zabezpečený cloud a zálohy, schéma po krocích; použitý i na stránce Bezpečnost |
| `src/components/PrepinacVerzi.tsx` | Přepínač „Původní / Animovaná“ v hlavičce zkušebního webu, ukládá cookie `verze-webu` |
| `src/proxy.ts` | Podle cookie vrací na `/` a `/integrace-a-api` animované varianty (jen na zkušební adrese) |
| `src/components/SiteHeader.tsx`, `src/app/layout.tsx` | Hlavička dostane `zkusebni` (podle `INDEXABLE`) a ukáže přepínač |
| `src/components/IntegraceZivyUvod.tsx` | Úvod Integrace a API se stromem napojení, animace a jejich stav |
| `src/components/pages/IntegraceApiVarianta.tsx` | Stránka: `IntegraceZivyUvod` a pod ním stránka Integrace a API bez vlastního úvodu |
| `src/components/pages/IntegraceApi.tsx` | Stránka Integrace a API; s `bezUvodu` vynechá svůj úvod |
| `src/components/pages/MainVarianta.tsx` | Stránka: `ZivyUvod`, `ZalohyDat` a pod nimi úvodní stránka bez vlastního úvodu |
| `src/components/pages/Main.tsx` | Úvodní stránka; s `bezUvodu` vynechá svůj úvod |
| `src/app/globals.css` | Třídy `zv-*` (úvod a řídicí panel), `zl-*` (zálohy), `iz-*` (strom napojení), `pv*` a `site-header-zkusebni` (přepínač verzí) |

## Pohyb a přístupnost

- Žádná animace (úvod, řídicí panel, schéma záloh, strom napojení) nemá tlačítko pro zastavení, obchod je
  v prosinci 2026 nechtěl. Kdo má v systému zapnuté omezení pohybu, tomu se nespustí vůbec (třídy `zv-pauza`,
  `zl-pauza`, `iz-pauza`) a vidí klidný obrázek. Pozor: přístupnostní pravidlo WCAG 2.2.2 chce u pohybu delšího
  než 5 sekund možnost ho zastavit, bez tlačítka ho animace nesplňují.
- Ve schématu záloh jde kliknutím na krok přeskočit na tento krok, animace pak pokračuje dál. S omezením pohybu
  jde schéma takto proklikat ručně.
- Síť a předpověď mají textový popis pro čtečky obrazovky, pohyblivé záznamy čtečky nehlásí.
- Schéma záloh čtečky nečtou, fakta jsou v textu vedle něj a popis kroku pod schématem.
- Ve stromu napojení jsou karty systémů seznam, který čtečky přečtou; terminály, větve a průběh importu jsou jen
  obrázek a čtečky je nečtou.

## Rozvržení

Platí pravidla z [vzhledu a rozvržení](vzhled-a-rozvrzeni.md). Krátký záznam pod sítí je vidět jen na oknech vysokých
aspoň 900 px, tři čísla v úvodu od 800 px. Pod 760 px výšky se schovají vysvětlivky u nápisů vstupy a výstupy a popisy
karet a popis v rámečku se zkrátí na jeden řádek. Na šířce 1001–1199 px se schová počítadlo kombinací. Ve schématu záloh se
pod 760 px výšky schová poznámka o instalaci u zákazníka.

Strom napojení na počítači: spodní řádek s průběhem importu a způsobem napojení je vidět vždy. Pod 800 px výšky zmizí
terminály v kartách, pod 680 px i větve stromu a kroužek importů. Na šířce 1001–1365 px zmizí kroužek importů, pod
1200 px jsou karty ve dvou řadách bez stromu a terminálů. Na tabletu jsou karty ve čtyřech sloupcích.

### Telefon (do 700 px)

Na telefonu mají všechny tři ukázky vlastní, větší podobu, aby byl pohyb vidět a příběh se vešel pod tlačítko. Návrh je
na plátně s návrhy, stránka Telefon. Bloky jen pro telefon se na počítači nezobrazují, takže počítač zůstává beze
změny. Texty, které se liší, mají dvě verze vedle sebe: `jen-pc` (od 701 px) a `jen-mobil` (do 700 px).

- **Úvod** (`ZivyUvod`): místo panelu se sítí je pod tlačítkem „dopravník“ (`zv-dop`). Barevné štítky vstupů jedou zleva
  do kruhu AristoTelos (otáčející se prstence a vlna), zprava odjíždějí oranžové výstupy (Plán směn, Potřeba pracovníků,
  Směny v mobilu, Podklady pro mzdy, Reporty a KPI). Pod ním běží počítadlo kombinací a pruh „Plán směn“ do 100 %.
  Úvodní odstavec je kratší a končí „vybere nejlepší plán“.
- **Napojení** (`IntegraceZivyUvod`): pod uzlem API je jedna velká karta právě napojovaného systému v jeho barvě
  (`iz-m`) s terminálem, mezi API a kartou jedou balíčky dat (u vstupu nahoru, u výstupu dolů). Pod kartou je krokovač
  se sedmi kolečky, „x z 7 importů hotovo“ a pět dílků průběhu. Karty systémů, spodní řádek a kroužek importů jsou
  schované. Úvodní odstavec je kratší a druhé tlačítko je odkaz „Z praxe →“.
- **Zálohy** (`ZalohyDat`): kroky jsou v jedné řadě (číslo nad názvem). Rámečky jsou pod sebou, mezi nimi tlusté
  tečkované toky (`zl-m`) podle kroku: ukládání modře, zálohy oranžově do obou lokalit se zámky, obnova zeleně zpět,
  při výpadku červený křížek. Rámečky záloh mají jen „Lokalita 2“ a „Lokalita 3“. Místo dlouhého odstavce a seznamu
  faktů je jedna věta, schované jsou i poznámka, stavy a pás dnů.

## Když se varianta schválí

1. V `src/components/pages/Main.tsx` nahradit úvod komponentou `ZivyUvod` (nebo na adresu `/` dát `MainVarianta`).
   Část `ZalohyDat` na stránce Bezpečnost zůstává, na úvodní stránku ji přidat podle toho, zda ji tam chcete.
   V `src/components/pages/IntegraceApi.tsx` nahradit úvod komponentou `IntegraceZivyUvod` a třídy `flow*` smazat.
2. Zrušit adresy `/varianta-uvodu` a `/varianta-integrace` v `PAGES` (`src/lib/site.ts`) a v `COMPONENTS`
   (`src/app/[[...slug]]/page.tsx`), smazat `MainVarianta.tsx`, `IntegraceApiVarianta.tsx`, `src/proxy.ts`, přepínač
   verzí (`PrepinacVerzi.tsx`, volbu `zkusebni` v `SiteHeader.tsx` a `layout.tsx`, třídy `pv*` a `site-header-zkusebni`)
   a tuto stránku dokumentace a upravit odkazy na ni.
3. Kontroly z [nasazení a kontrol](nasazeni-a-kontroly.md#kontroly-před-nahráním).
