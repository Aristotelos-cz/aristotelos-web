# Obsah a texty

## Slovník webu

| Píšeme | Nepíšeme | Poznámka |
| --- | --- | --- |
| pracovníci | lidé | Výjimky: „mluvíte přímo s lidmi, kteří systém navrhli“ (O nás), „Slovy lidí, kteří s AristoTelem plánují“ (Reference) |
| operátoři | agenti, linka | O lidech v kontaktním centru, „linka“ ne jako počet osob |
| distribuční centra | DC | |
| Veřejný plán | hlavní plán | Anglicky „Main schedule“ |
| znalosti | skilly, dovednosti | Anglicky „Skills“ |

Pojmy z aplikace a jejich anglické názvy pro budoucí anglickou verzi jsou ve [slovníku pro anglickou verzi](slovnik-en.md).

## Tvrzení na webu

- Čísla a fakta (počet pracovníků, zákazníci, certifikace, délka nasazení) musí na všech stránkách, v `llms.txt`,
  v popisech v `PAGES` a ve strukturovaných datech souhlasit. Kde je hledat: [kde se fakta opakují](#kde-se-fakta-opakují).
- Fakta se nevymýšlejí. Nové tvrzení (zákazník, číslo, certifikace, lokalita, způsob přihlášení) se na web dává jen
  potvrzené obchodem; nepotvrzené místo zůstane jako [zástupný text](stranky.md#zástupné-texty).
- Přehled funkcí tvrzení ostatních stránek jen doplňuje, nikdy je nezeslabuje (například 100% hlídání zákoníku práce).
- Všechny funkce jsou součástí AristoTela. Které zákazník využije, záleží na typu provozu, proto se nepíše „modul navíc“.
- API se popisuje oblastmi (plán směn a požadavky, agentury, objem práce, stavy zaměstnanců, hromadná synchronizace,
  příjem souborů). Technické názvy rozhraní se nezveřejňují, zákazník je dostane v dokumentaci.
- Ceny se na webu neuvádějí („ceny se připravují na míru“), kalkulačky ukazují jen úsporu.
- Provoz a zálohy (potvrdil obchod v prosinci 2026, platí pro provoz jako služba): datové centrum ČRa s úrovní Tier III,
  data ve třech lokalitách v Česku (ČRa a dvě další), zálohy šifrované a nejméně jednou denně, obnovu ze zálohy
  pravidelně zkoušíme. Města lokalit, četnost záloh přesněji než „nejméně jednou denně“ ani automatické přepnutí
  provozu do jiné lokality se neuvádějí. Texty jsou v `ZalohyDat.tsx`, v odpovědi „Kde jsou naše data?“ na stránce
  Bezpečnost (`Bezpecnost.tsx` a `faq.json`) a v `llms.txt`.

## Kde se fakta opakují

Čísla a fakta jsou napsaná přímo v textech stránek, ne v jedné konstantě. Při změně proto prohledejte celý `src`
(stránky, `faq.json`, `prehled-funkci.json`, popisy v `PAGES`, `llms.txt`, strukturovaná data v `layout.tsx`):

| Fakt | Dnešní znění | Hledat |
| --- | --- | --- |
| Rozsah | více než 20 000 pracovníků ve směnách | `20 000` |
| Albert | 17 000 zaměstnanců, 350 prodejen, 3 distribuční centra | `17 000`, `350 prodejen` |
| Rychlost | měsíční plán za 2–3 hodiny místo 2–3 dnů (distribuční centra, asi 800 pracovníků) | `2–3` |
| Firma | vyvíjíme v Praze od roku 2009, matematici a fyzici z Univerzity Karlovy | `2009` |
| Certifikace | ISO/IEC 27001:2022, certifikační orgán TAYLLORCOX, platnost do 27. 6. 2028 | `27001`, `2028` |
| Bezpečnost | každoroční penetrační test nezávislou firmou (OWASP), nové funkce průběžně | `penetrační` |
| Provoz a zálohy | ČRa Tier III, data ve třech lokalitách v Česku, šifrované zálohy nejméně jednou denně | `Tier`, `lokalit` |
| Přihlášení | Microsoft (Entra ID), Google, Active Directory a LDAP; SAML, OpenID Connect | `LDAP`, `SAML` |
| Telefonní platformy | Genesys, Cisco, Daktela, Sprinkl | `Daktel`, `Sprinkl` |
| Mzdové systémy (příklady) | SAP, OKbase | `SAP`, `OKbase` |
| Nasazení | typicky 3 až 9 měsíců, ve třech etapách | `9 měsíců` |
| Mobilní aplikace | iOS a Android; česky, slovensky, anglicky, maďarsky | `maďar` |
| Pracovní právo | Česko, Slovensko, Německo, Rakousko | `Rakousk` |
| Ocenění | dvakrát Czech Contact Center Award (Allianz, Conectart) | `Award` |
| Přehled funkcí | více než 200 funkcí ve 21 oblastech | počty hlídá `npm test` |
| Kontakty | viz [níže](#kontakty-a-údaje-o-firmě) | telefon a e-mail hlídá `npm test` |

Část souladu hlídá automaticky `tests/soulad.test.mjs` (`npm test`): stejné texty častých otázek v komponentě
a `faq.json`, počty v přehledu funkcí, telefon a e-mail, odkazy mezi stránkami. Ostatní fakta v tabulce je potřeba
při změně dohledat ručně.

## Časté otázky

Časté otázky jsou v `src/content/faq.json` pod adresou stránky. Z tohoto souboru vznikají strukturovaná data FAQPage
(`page.tsx`), takže vyhledávače vidí přesně tyto otázky a odpovědi. Google vyžaduje, aby stejný text byl vidět
i na stránce, proto:

- na stránkách kalkulaček se otázky vykreslují přímo z `faq.json` (`FaqSekce.tsx`), stačí upravit soubor,
- na ostatních stránkách je text otázek napsaný i v komponentě stránky a musí být shodný s `faq.json`.
  Při změně upravte obě místa. Shodu hlídá `npm test`.
- Otázka s odpovědí, která ještě není potvrzená (dnes NIS2 a DORA na stránkách Bezpečnost a Banky a pojišťovny),
  je jen v komponentě a do `faq.json` se přidá až s hotovou odpovědí, viz [zástupné texty](stranky.md#zástupné-texty).

## Stránka Od předpovědi po mzdy

Adresa `/funkce` se v menu, v patičce a v odkazech jmenuje „Od předpovědi po mzdy“, aby se nepletla s Přehledem funkcí.
Titulek pro vyhledávače zůstává „Funkce plánování směn a docházky“. Pod každou částí kromě mobilní aplikace vede
odkaz „Všechny funkce … →“ na odpovídající oblast Přehledu funkcí, mobilní aplikace odkazuje na svou stránku.

## Kontakty a údaje o firmě

Telefon +420 606 337 182, e-mail info@aristotelos.com, sídlo Podskalská 2046/14, 128 00 Praha 2, IČO 28478614.
Opakují se na několika stránkách, ve strukturovaných datech, v `llms.txt`, v e-mailech a v PDF. E-maily, PDF a chybové
hlášky serveru berou telefon a e-mail z konstant `KONTAKT_TELEFON` a `KONTAKT_EMAIL` v `src/lib/formular.ts`, ostatní
místa (stránky, patička, kalkulačka v prohlížeči, `layout.tsx`, `llms.txt`) mají údaje napsané přímo. Při změně je najděte všechny:

```bash
grep -rn "606 337 182\|606337182\|info@aristotelos.com\|Podskalská\|28478614" src
```
