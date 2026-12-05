# Stránky webu

Web má 19 adres: 16 veřejných stránek, Ochranu osobních údajů (bez indexování) a dvě zkušební varianty animované verze.
Seznam je v `PAGES` (`src/lib/site.ts`, titulek a popis pro vyhledávače) a v `COMPONENTS`
(`src/app/[[...slug]]/page.tsx`, komponenta). Obsah každé stránky je v jedné komponentě v `src/components/pages/`.
Jak přidat stránku: [architektura](architektura.md#stránky-a-adresy).

## Přehled

| Adresa | Komponenta | Kde na ni vede menu | Časté otázky |
| --- | --- | --- | --- |
| `/` | `Main.tsx` | logo | 8, v komponentě i `faq.json` |
| `/funkce` | `Funkce.tsx` | Produkt → Od předpovědi po mzdy | – |
| `/prehled-funkci` | `PrehledFunkci.tsx` | Produkt → Přehled funkcí | – |
| `/mobilni-aplikace` | `MobilniAplikace.tsx` | Mobilní aplikace | 3, v komponentě i `faq.json` |
| `/integrace-a-api` | `IntegraceApi.tsx` | Integrace a API | 6, v komponentě i `faq.json` |
| `/reseni/kontaktni-centra` | `KontaktniCentra.tsx` | Řešení | 4, v komponentě i `faq.json` |
| `/reseni/obchodni-retezce-a-lekarny` | `ObchodniRetezce.tsx` | Řešení | 3, v komponentě i `faq.json` |
| `/reseni/distribucni-centra` | `DistribucniCentra.tsx` | Řešení | 4, v komponentě i `faq.json` |
| `/reseni/banky-a-pojistovny` | `BankyPojistovny.tsx` | Řešení | 3 v `faq.json`, na stránce navíc NIS2 a DORA |
| `/reseni/energetika-a-telekomunikace` | `EnergetikaTelco.tsx` | Řešení | 3, v komponentě i `faq.json` |
| `/reference` | `Reference.tsx` | Reference | – |
| `/bezpecnost` | `Bezpecnost.tsx` | Bezpečnost | 3 v `faq.json`, na stránce navíc NIS2 a DORA |
| `/o-nas` | `ONas.tsx` | O nás | – |
| `/kalkulacka-uspor` | `Kalkulacka.tsx` | Kalkulačka úspor | 4, jen v `faq.json` (`FaqSekce`) |
| `/kalkulacka-uspor/kontaktni-centrum` | `KalkulackaKontaktniCentrum.tsx` | – | 5, jen v `faq.json` |
| `/kalkulacka-uspor/retail` | `KalkulackaRetail.tsx` | – | 5, jen v `faq.json` |
| `/ochrana-osobnich-udaju` | `OchranaUdaju.tsx` | jen patička | – |
| `/varianta-uvodu` | `MainVarianta.tsx` | – (zkušební) | jako `/` |
| `/varianta-integrace` | `IntegraceApiVarianta.tsx` | – (zkušební) | jako `/integrace-a-api` |

Patička odkazuje na všechny stránky z menu kromě úvodní a navíc na Ochranu osobních údajů. Stránka 404
(`not-found.tsx`) vede na úvodní stránku, Přehled funkcí a Kalkulačku úspor.

## Společné prvky

- **Úvod** je první část každé stránky a musí být celý vidět bez posouvání, viz [vzhled a rozvržení](vzhled-a-rozvrzeni.md).
- **Závěrečný pás** „Ukážeme vám …“ s tlačítkem Domluvit ukázku je na všech podstránkách kromě kalkulaček a Ochrany
  osobních údajů. Má `id="demo"`, takže na něj vedou odkazy na `#demo` v úvodu stránky. Tlačítko v pásu vede
  na formulář na úvodní stránce (`/#demo`).
- **Formulář pro ukázku** je jen na úvodní stránce (`/#demo`), vede na něj tlačítko v hlavičce. Zatím nic neodesílá,
  viz [formuláře a e-maily](formulare-a-emaily.md).
- **Loga zákazníků** jsou v `public/logos/` (SVG, jinak PNG) a používá je úvodní stránka, Reference a stránky řešení
  kromě Distribučních center.
- **Snímky aplikace** jsou v `public/screens/`, pravidla v [vzhledu a rozvržení](vzhled-a-rozvrzeni.md#snímky-aplikace).

## Úvodní stránka a produkt

**Úvodní stránka** (`/`): úvod se snímkem plánu a telefonu, loga zákazníků, problém (plán v Excelu 2–3 dny proti
2–3 hodinám), Od předpovědi po mzdy v šesti krocích, výsledky ve čtyřech číslech s odkazem na kalkulačku, karty pěti
typů provozu, mobilní aplikace, integrace a API, bezpečnost s certifikací, dvě citace zákazníků, o nás, časté otázky
a formulář Domluvit ukázku. Kotvy částí: `#problem`, `#produkt`, `#odvetvi`, `#aplikace`, `#integrace`, `#bezpecnost`,
`#reference`, `#o-nas`, `#demo`. S vlastností `bezUvodu` vynechá úvod, to používá zkušební `MainVarianta.tsx`.

**Od předpovědi po mzdy** (`/funkce`): devět očíslovaných částí (předpověď, kapacity, plánování, přání, řízení provozu,
docházka, mobilní aplikace, reporty a mzdy, správa a přihlášení). Každá má osm bodů a odkaz na odpovídající oblast
Přehledu funkcí, sedm z nich i snímek z aplikace jako široký pás. Výjimky: mobilní aplikace má šest bodů, odkazy do
obchodů s aplikacemi a odkaz na stránku Mobilní aplikace; správa a přihlášení je bez snímku. Titulek pro vyhledávače je „Funkce plánování směn a docházky“, v menu se
stránka jmenuje jinak, aby se nepletla s Přehledem funkcí ([obsah a texty](obsah-a-texty.md#stránka-od-předpovědi-po-mzdy)).

**Přehled funkcí** (`/prehled-funkci`): hledání, záložky šesti fází a katalog všech funkcí z `prehled-funkci.json`,
pod ním role a výzva k ukázce. Podrobně v [přehledu funkcí](prehled-funkci.md).

**Mobilní aplikace** (`/mobilni-aplikace`): úvod s odkazy do obchodů s aplikacemi, šest věcí, které zaměstnanci
udělají sami, pracovní list potvrzený v mobilu, přínosy pro vedoucí a brigádníky, časté otázky.

**Integrace a API** (`/integrace-a-api`): tři způsoby napojení (API, databáze, soubory), osm oblastí, odkud data
přicházejí a kam odcházejí, tabulka napojení u zákazníků (`#praxe`), kdo napojení udělá, časté otázky.
S vlastností `bezUvodu` vynechá úvod, to používá zkušební `IntegraceApiVarianta.tsx`.

## Řešení podle typu provozu

Všech pět stránek má stejnou kostru: úvod, loga zákazníků z oboru (kromě Distribučních center), starosti provozu, které AristoTelos převezme,
případová studie nebo reference, časté otázky a závěrečný pás. Stránky pro kontaktní centra, obchody, banky
a energetiku odkazují na odpovídající kalkulačku úspor.

| Stránka | Co je na ní navíc |
| --- | --- |
| Kontaktní centra | dvě ocenění Czech Contact Center Award, snímek obsazení proti potřebě po 15 minutách (`#ukazka`), případ Conectart (`#conectart`) |
| Obchodní řetězce a lékárny | případ Albert: 17 000 zaměstnanců, 350 prodejen, 3 distribuční centra (`#albert`), lékárny a sezónní prodej |
| Distribuční centra | případ dvou distribučních center obchodního řetězce (`#pripad`), bez kalkulačky (úsporu spočítá obchod v business casu) |
| Banky a pojišťovny | co ověří IT a bezpečnost (`#bezpecnost`), linka, back office a asistenční služby |
| Energetika a telekomunikace | kontaktní centrum, kanceláře a prodejny v jednom plánu, docházka a výkon (`#reference`) |

## Firma a důvěra

**Reference** (`/reference`): tabulka zákazníků s počty pracovníků a napojením, případové studie (`#pripady`), citace,
ocenění a mřížka log.

**Bezpečnost** (`/bezpecnost`): certifikát ISO/IEC 27001:2022 (platnost do 27. 6. 2028), odpovědi pro výběrová řízení
(`#it`), kde AristoTelos poběží, zabezpečený cloud a zálohy (`ZalohyDat.tsx`), zákony a NIS2 a DORA, časté otázky.

**O nás** (`/o-nas`): matematický model, školení a nasazení ve třech etapách, milníky od roku 2009, firma a kontakty
(`#kontakt`).

## Kalkulačky úspor

Rozcestník `/kalkulacka-uspor` a dvě kalkulačky, `/kalkulacka-uspor/kontaktni-centrum` a `/kalkulacka-uspor/retail`,
s přepínačem mezi nimi. Časté otázky se vykreslují přímo z `faq.json`. Podrobně v [kalkulačkách](kalkulacky.md)
a [formulářích](formulare-a-emaily.md).

## Ochrana osobních údajů

`/ochrana-osobnich-udaju` je návrh textu se zástupnými texty v hranatých závorkách (kontaktní e-mail, právní základy,
lhůty, zpracovatelé, cookies). Doplní se před spuštěním, do té doby má stránka značku noindex a vede na ni jen patička.

## Zkušební varianty

`/varianta-uvodu` a `/varianta-integrace` jsou animované verze úvodní stránky a Integrace a API. Na zkušební adrese je
mezi verzemi přepínač v hlavičce, popis v [animované verzi webu](varianta-uvodu.md).

## Zástupné texty

Texty v hranatých závorkách, například „[Doplnit po ověření.]“, čekají na potvrzení obsahu. Dnes jsou v části NIS2
a DORA a v její časté otázce na stránkách Bezpečnost a Banky a pojišťovny a na stránce Ochrana osobních údajů. Otázka
NIS2 a DORA není v `faq.json`, aby se zástupný text nedostal do strukturovaných dat; po doplnění odpovědi ji přidejte
i tam. Najdete je takto:

```bash
grep -rn "\[Doplnit\|\[doplnit\|\[ověřit\|\[e-mail" src
```
