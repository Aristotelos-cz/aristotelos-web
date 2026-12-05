# Varianta úvodní stránky

Na adrese `/varianta-uvodu` je zkušební podoba úvodní stránky s živým řídicím panelem. Současná úvodní stránka `/`
zůstává beze změny, aby šly obě verze porovnat. Varianta je skrytá: má značku noindex a není v menu, v mapě webu
ani v `llms.txt`. Návrh vznikl na plátně [Web AT – živý řídicí panel](https://claude.ai/artifact/3aYTEX8hepjPFG7HykE3YG)
(varianta A2) podle videí s „řídicími panely“ AI agentů. Plátno teď ukazuje vedle sebe obě verze k porovnání,
„1 · Dnešní web“ (snímek dnešní stránky) a „2 · Živý úvod a zálohy (A2)“; starší návrhy A, B a C jsou níž v archivu.

## Co na stránce je

1. Úvod: nadpis, text, tlačítka „Domluvit ukázku“ a „Pozastavit ukázku“, tři čísla (20 000+ pracovníků, 2–3 h místo 2–3 dnů,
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

## Přepínač verzí pro kolegy

Na zkušební adrese (když `INDEXABLE` je false, tedy na `*.vercel.app` a v náhledových nasazeních) plave na `/`
i na `/varianta-uvodu` dole uprostřed lišta „Verze: 1 Dnešní web | 2 Živý úvod a zálohy“ (`PrepinacVerzi.tsx`).
Kolegům stačí poslat jeden odkaz a přepínají jedním kliknutím. Na aristotelos.com se lišta nikdy neukáže,
na ostatních stránkách také ne. Je pevně umístěná, takže nemění výšku částí. Lokálně ji uvidíte,
když web sestavíte a spustíte s proměnnou prostředí `SITE_INDEXING` nastavenou na off.

Čísla v animacích jsou ilustrační a panel to říká („Ukázka výpočtu · ilustrační data“). Jména pracovníků v časové ose
a v záznamu jsou smyšlená (Jana N., Petr K., Lucie M., Tomáš H., Eva S., Ondřej D.). AristoTelos se nepopisuje jako AI agenti: plán počítá matematický model.

## Soubory

| Soubor | Co dělá |
| --- | --- |
| `src/components/ZivyUvod.tsx` | Úvod se sítí a řídicí panel, animace a jejich stav |
| `src/components/ZalohyDat.tsx` | Zabezpečený cloud a zálohy, schéma po krocích; použitý i na stránce Bezpečnost |
| `src/components/PrepinacVerzi.tsx` | Lišta „Verze 1 / 2“ na zkušební adrese, vkládá ji `src/app/[[...slug]]/page.tsx` |
| `src/components/pages/MainVarianta.tsx` | Stránka: `ZivyUvod`, `ZalohyDat` a pod nimi úvodní stránka bez vlastního úvodu |
| `src/components/pages/Main.tsx` | Úvodní stránka; s `bezUvodu` vynechá svůj úvod |
| `src/app/globals.css` | Třídy `zv-*` (úvod a řídicí panel), `zl-*` (zálohy) a `pv*` (přepínač verzí) |

## Pohyb a přístupnost

- Tlačítko „Pozastavit ukázku“ zastaví animace úvodu a řídicího panelu (třída `zv-pauza`). Schéma záloh má vlastní
  tlačítko „Pozastavit“ (třída `zl-pauza`), kliknutí na krok schéma zastaví na tomto kroku.
- Kdo má v systému zapnuté omezení pohybu, tomu se ukázka sama nespustí; může ji spustit tlačítkem.
- Síť a předpověď mají textový popis pro čtečky obrazovky, pohyblivé záznamy čtečky nehlásí.
- Schéma záloh čtečky nečtou, fakta jsou v textu vedle něj a popis kroku pod schématem.

## Rozvržení

Platí pravidla z [vzhledu a rozvržení](vzhled-a-rozvrzeni.md). Krátký záznam pod sítí je vidět jen na oknech vysokých
aspoň 900 px, tři čísla v úvodu od 800 px. Pod 760 px výšky se schovají vysvětlivky u nápisů vstupy a výstupy a popisy
karet a popis v rámečku se zkrátí na jeden řádek. Na šířce 1001–1199 px se schová počítadlo kombinací. Na telefonu jsou
vstupy, AristoTelos a výstupy pod sebou. Ve schématu záloh se pod 760 px výšky schová poznámka o instalaci u zákazníka,
na telefonu jsou rámečky pod sebou bez spojnic.

## Když se varianta schválí

1. V `src/components/pages/Main.tsx` nahradit úvod komponentou `ZivyUvod` (nebo na adresu `/` dát `MainVarianta`).
   Část `ZalohyDat` na stránce Bezpečnost zůstává, na úvodní stránku ji přidat podle toho, zda ji tam chcete.
2. Zrušit adresu `/varianta-uvodu` v `PAGES` (`src/lib/site.ts`) a v `COMPONENTS` (`src/app/[[...slug]]/page.tsx`),
   smazat `MainVarianta.tsx`, přepínač verzí (`PrepinacVerzi.tsx`, jeho řádek v `page.tsx` a třídy `pv*`)
   a tuto stránku dokumentace a upravit odkazy na ni.
3. Kontroly z [nasazení a kontrol](nasazeni-a-kontroly.md#kontroly-před-nahráním).
