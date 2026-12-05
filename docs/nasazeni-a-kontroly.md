# Nasazení a kontroly

## Kde web běží

| Co | Kde |
| --- | --- |
| Repozitář | GitHub `Aristotelos-cz/aristotelos-web`, větev `main`, veřejný |
| Hosting | Vercel, projekt aristotelos-web, nasazuje se automaticky po každém commitu do `main` |
| Zkušební adresa | https://aristotelos-web.vercel.app (skrytá před vyhledávači) |
| Produkční doména | aristotelos.com, zatím nepřipojená (běží na ní starý web) |

Vercelová aplikace pro GitHub má přístup jen k tomuto repozitáři.

## Nová verze u otevřených stránek

Kdo web otevře nebo načte znovu (F5), dostane vždy právě nasazenou verzi: stránky mají od Vercelu hlavičku
Cache-Control s hodnotou max-age=0 a must-revalidate, takže si je prohlížeč neukládá, a Vercel po každém nasazení
posílá novou verzi. Skripty a styly mají v názvu otisk obsahu, takže se nikdy nepletou.

Stránka, kterou má návštěvník otevřenou už z doby před nasazením, se obnoví sama (`HlidacVerze.tsx` v `layout.tsx`):

- Při sestavení se do každé stránky i do `/verze.json` zapíše verze nasazení (`VERZE_WEBU` v `src/lib/site.ts`,
  na Vercelu ID nasazení, jinak otisk commitu).
- Otevřená stránka se na `/verze.json` ptá každou minutu, ale jen když je záložka vidět, a hned po návratu do záložky.
- Když běží jiná verze, stránka se obnoví a vrátí návštěvníka na stejné místo. Rozepsaný formulář se ztratí
  (tak to obchod v prosinci 2026 chtěl).
- Pojistka: na stejnou novou verzi se stránka obnoví jen jednou, takže se nikdy neobnovuje dokola. Bez úložiště
  prohlížeče (`sessionStorage`) se neobnovuje vůbec.
- Na vlastním počítači verze není (`VERZE_WEBU` je prázdná) a hlídač nic nedělá.

## Proměnné prostředí

| Proměnná | Povinná | Význam |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | ne | Produkční adresa pro canonical, mapu webu a robots.txt, výchozí `https://aristotelos.com` |
| `SITE_INDEXING` | ne | `on` nebo `off` ručně zapne nebo vypne indexování, bez nastavení rozhoduje doména (níže) |
| `MS_TENANT_ID`, `MS_CLIENT_ID`, `MS_CLIENT_SECRET`, `MAIL_FROM` | pro e-maily | Odesílání přes Microsoft 365, viz [formulare-a-emaily.md](formulare-a-emaily.md#odesílání-přes-microsoft-365) |
| `LEAD_EMAIL_TO` | ne | Kam chodí žádosti obchodu, výchozí `info@aristotelos.com` |
| `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET` | ne | Připravené pro Sanity (`kgbqsodt`, `production`), kód je zatím nepoužívá |

Vzor je v `.env.example`. Soubory `.env*` se do repozitáře nedávají, výjimkou je jen `.env.example`.

## Indexování

Vyhledávače web indexují, jen když běží jako produkční nasazení na doméně z `NEXT_PUBLIC_SITE_URL`
(`INDEXABLE` v `src/lib/site.ts`). Adresa `*.vercel.app` i náhledová nasazení jsou skryté (robots.txt zakáže vše
a stránky mají značku noindex), aby nekonkurovaly starému webu. Na vlastním počítači (bez `VERCEL_ENV`) je indexování
zapnuté. Po připojení domény aristotelos.com na Vercelu stačí web znovu nasadit a indexování se zapne samo.

## Kontroly před nahráním

```bash
npm test             # výpočet kalkulaček a křížová kontrola obsahu
npm run typecheck
npm run lint
npm run build        # musí projít bez chyb, jinak Vercel nenasadí
node scripts/kontrola-dokumentace.mjs   # odkazy, kotvy, cesty a názvy v dokumentaci existují v kódu
```

Potřebujete Node.js 22.18 nebo novější: testy spouštějí TypeScript přímo v Node.js. Samotný Next.js by stačil s 20.9.

`npm test` spouští i křížovou kontrolu `tests/soulad.test.mjs`: `PAGES` a `COMPONENTS` mají stejné adresy a každá
je v [přehledu stránek](stranky.md), text častých otázek v komponentě je stejný jako ve `faq.json`, počty v přehledu
funkcí odpovídají katalogu, telefon a e-mail jsou všude stejné, odkazy vedou na existující stránky, oblasti a dokumenty,
tlačítka „Domluvit ukázku“ vedou na `#demo` nebo `/#demo` a na samotnou úvodní stránku odkazuje jen logo a stránka 404.

Kontrola dokumentace najde jen to, co v kódu chybí (přejmenovaný soubor, smazanou konstantu, kotvu, rozbitý odkaz).
Jestli dokument správně popisuje chování, je potřeba ověřit při každé změně ručně.

Po změně vzhledu nebo textů navíc kontrola rozvržení v 11 velikostech okna, viz
[vzhled-a-rozvrzeni.md](vzhled-a-rozvrzeni.md#kontrola-v-11-velikostech-okna).

## Nahrání a pořadí commitů

Každý commit do `main` se hned nasazuje, proto musí každý commit sám o sobě projít sestavením. Když změna zasahuje
do víc souborů, které na sobě závisí, nahrávejte je v takovém pořadí, aby po každém commitu web šel sestavit
(například nejdřív nová data i se starou strukturou, pak kód, nakonec úklid). Neúspěšné sestavení posílá e-maily
o chybě nasazení.

Po nahrání ověřte, že Vercel nasazení dokončil (stav commitu na GitHubu je „success“), a projděte změnu na zkušební adrese.

## Nahrání z cloudové relace

Postup pro AI asistenta, který pracuje v cloudu: `git push` odtud nejde a z cloudu nejsou dostupné ani API GitHubu
a adresy `*.vercel.app` (čtení souborů z `raw.githubusercontent.com` funguje). Nahrává se proto přes webové rozhraní
GitHubu v Chrome uživatele, kde je uživatel přihlášený. Hesla ani ověřovací kódy asistent nezadává.

1. Rozdělte změnu na commity, které každý sám projde sestavením (viz výše). Jeden commit = jedna složka.
2. Soubory zkopírujte do `/mnt/user-data/uploads/aristotelos-web/<stejná cesta>` a nahrajte na
   `github.com/Aristotelos-cz/aristotelos-web/upload/main/<složka>` do pole „choose your files“.
   Před potvrzením zkontrolujte, že seznam nahraných souborů přesně odpovídá, a napište popis commitu.
3. Složky s hranatými závorkami (`[[...slug]]`) přes nahrání nejdou: soubor upravte na stránce `/edit/main/<cesta>`
   (vložte celý nový obsah do editoru), potvrďte „Commit changes…“ a v dialogu počkejte, až se načte, než ho odešlete.
4. Ověřte: hashe souborů v `git/trees/main` se shodují s `git hash-object` místních souborů, stav commitu
   (`commits/<sha>/status`) je „success“ a změna je vidět na https://aristotelos-web.vercel.app (ověřujte v Chrome
   nebo v cloudovém prohlížeči). Nakonec zavřete své záložky.

## Co je v repozitáři záměrně jinak

- Šablona business casu `src/assets/business-case-sablona.xlsx` v repozitáři není a do veřejného repozitáře se nedává.
- `AGENTS.md` zapisuje a obnovuje `next dev`, ručně se neupravuje.
- Playwright pro kontrolu rozvržení není v závislostech, aby se neinstaloval při každém nasazení.
