// Křížová kontrola obsahu: místa, která musí souhlasit mezi sebou (stránky, časté otázky, počty, kontakty,
// odkazy a dokumentace). Spouští se s ostatními testy: npm test. Popis: docs/nasazeni-a-kontroly.md
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'
import { PAGES } from '../src/lib/site.ts'

const KOREN = path.resolve(import.meta.dirname, '..')
const cti = (soubor) => readFileSync(path.join(KOREN, soubor), 'utf-8')
const bezMezer = (s) => s.replace(/&nbsp;| /g, ' ').replace(/\s+/g, ' ')
const soubory = (slozka) =>
  readdirSync(path.join(KOREN, slozka), { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? soubory(path.join(slozka, e.name)) : [path.join(slozka, e.name)],
  )
const ADRESY = PAGES.map((p) => p.path)

// Adresa → soubor komponenty podle src/app/[[...slug]]/page.tsx
const TRASA = cti('src/app/[[...slug]]/page.tsx')
const IMPORTY = Object.fromEntries([...TRASA.matchAll(/import (\w+) from '@\/components\/pages\/(\w+)'/g)].map((m) => [m[1], m[2]]))
const KOMPONENTY = Object.fromEntries(
  [...TRASA.slice(TRASA.indexOf('const COMPONENTS')).matchAll(/'([^']+)': (\w+),/g)].map((m) => [m[1], `src/components/pages/${IMPORTY[m[2]]}.tsx`]),
)

test('stránky: PAGES a COMPONENTS mají stejné adresy', () => {
  assert.deepEqual(Object.keys(KOMPONENTY).sort(), [...ADRESY].sort())
  for (const soubor of Object.values(KOMPONENTY)) assert.ok(existsSync(path.join(KOREN, soubor)), `chybí ${soubor}`)
})

test('stránky: každá je popsaná v docs/stranky.md', () => {
  const dok = cti('docs/stranky.md')
  for (const adresa of ADRESY) assert.ok(dok.includes('`' + adresa + '`'), `docs/stranky.md nezmiňuje \`${adresa}\``)
  for (const soubor of Object.values(KOMPONENTY)) assert.ok(dok.includes(path.basename(soubor)), `docs/stranky.md nezmiňuje ${path.basename(soubor)}`)
})

test('časté otázky: faq.json patří ke stránkám a stejný text je na stránce', () => {
  const faq = JSON.parse(cti('src/content/faq.json'))
  for (const [adresa, otazky] of Object.entries(faq)) {
    assert.ok(ADRESY.includes(adresa), `faq.json: neznámá adresa ${adresa}`)
    const zdroj = cti(KOMPONENTY[adresa])
    // Kalkulačky vykreslují otázky přímo z faq.json (FaqSekce), ostatní stránky je mají napsané v komponentě
    if (zdroj.includes('<FaqSekce')) {
      assert.ok(zdroj.includes(`path="${adresa}"`), `${KOMPONENTY[adresa]}: FaqSekce s jinou adresou`)
      continue
    }
    const text = bezMezer(zdroj)
    for (const { q, a } of otazky) {
      assert.ok(text.includes(bezMezer(q)), `${KOMPONENTY[adresa]}: otázka z faq.json chybí nebo se liší: ${q}`)
      assert.ok(text.includes(bezMezer(a)), `${KOMPONENTY[adresa]}: odpověď z faq.json chybí nebo se liší: ${q}`)
    }
  }
})

test('přehled funkcí: počty v textech, ikony a kotvy souhlasí s katalogem', () => {
  const katalog = JSON.parse(cti('src/content/prehled-funkci.json'))
  const oblasti = katalog.faze.flatMap((f) => f.oblasti)
  const funkci = oblasti.flatMap((o) => o.skupiny.flatMap((s) => s.funkce)).length
  for (const soubor of ['src/lib/site.ts', 'src/app/llms.txt/route.ts']) {
    const text = cti(soubor)
    assert.ok(text.includes(`ve ${oblasti.length} oblastech`), `${soubor}: počet oblastí není ${oblasti.length}`)
    const tvrzeni = text.match(/[Vv]íce než (\d+) funkcí/)
    assert.ok(tvrzeni && Number(tvrzeni[1]) < funkci, `${soubor}: „více než … funkcí“ nesouhlasí s počtem ${funkci}`)
  }
  const seznam = cti('src/components/PrehledFunkciSeznam.tsx')
  const ikony = new Set([...seznam.slice(seznam.indexOf('const IKONY')).split('}')[0].matchAll(/^\s*'?([\w-]+)'?:/gm)].map((m) => m[1]))
  const obsazene = ['obsah', 'prehled', 'demo', 'pf-dotaz', 'pf-role', 'hlavni-menu', 'menu-produkt', 'menu-reseni']
  const ids = oblasti.map((o) => o.id)
  assert.equal(new Set(ids).size, ids.length, 'id oblastí se opakují')
  for (const id of ids) {
    assert.ok(ikony.has(id), `oblast ${id} nemá ikonu v IKONY`)
    assert.ok(!obsazene.includes(id), `id oblasti ${id} koliduje s jiným id na stránce`)
  }
  // Odkazy s kotvou oblasti (např. ze stránky Od předpovědi po mzdy) musí vést na existující oblast
  const kod = soubory('src').filter((f) => /\.tsx?$/.test(f)).map(cti).join('\n')
  for (const [, kotva] of kod.matchAll(/\/prehled-funkci#([\w-]+)/g)) assert.ok(ids.includes(kotva), `odkaz na neexistující oblast #${kotva}`)
})

test('kontakty: telefon a e-mail jsou všude stejné', () => {
  const formular = cti('src/lib/formular.ts')
  const telefon = formular.match(/KONTAKT_TELEFON = '([^']+)'/)[1]
  const email = formular.match(/KONTAKT_EMAIL = '([^']+)'/)[1]
  for (const soubor of ['src/app/layout.tsx', 'src/app/llms.txt/route.ts', 'src/components/SiteFooter.tsx']) {
    const text = cti(soubor)
    assert.ok(text.includes(telefon), `${soubor}: chybí telefon ${telefon}`)
    assert.ok(text.includes(email), `${soubor}: chybí e-mail ${email}`)
  }
  // Jinak zapsaný telefon nebo e-mail na stránkách by znamenal, že se při změně zapomene
  const jine = soubory('src').filter((f) => /\.(tsx?|json)$/.test(f)).flatMap((f) => {
    const text = cti(f)
    return [...text.matchAll(/(\+420[\d ]{9,13}\d)|([\w.-]+@aristotelos\.com)/g)]
      .map((m) => m[0].trim())
      .filter((v) => v !== telefon && v !== telefon.replace(/\s/g, '') && v !== email)
      .map((v) => `${f}: ${v}`)
  })
  assert.deepEqual(jine, [], 'jiný telefon nebo e-mail')
})

test('odkazy: interní adresy vedou na existující stránky', () => {
  const chyby = []
  for (const soubor of soubory('src').filter((f) => /\.tsx?$/.test(f))) {
    for (const [, cil] of cti(soubor).matchAll(/href[=:]\s*\{?["'`](\/[^"'`#?]*)/g)) {
      const adresa = cil.replace(/\/$/, '') || '/'
      if (/^\/(screens|brand|logos|api)\//.test(adresa)) continue
      if (!ADRESY.includes(adresa)) chyby.push(`${soubor}: ${cil}`)
    }
  }
  assert.deepEqual(chyby, [], 'odkaz na neexistující stránku')
})

test('odkazy: Domluvit ukázku vede na formulář, na úvodní stránku jen logo a stránka 404', () => {
  const chyby = []
  for (const soubor of soubory('src').filter((f) => f.endsWith('.tsx'))) {
    const text = cti(soubor)
    // Tlačítko Domluvit ukázku: #demo (část na stejné stránce) nebo /#demo (formulář na úvodní stránce)
    for (const [, cil] of text.matchAll(/href=\{?["'`]([^"'`]*)["'`]\}?[^>]*>\s*Domluvit ukázku/g)) {
      if (!['#demo', '/#demo'].includes(cil)) chyby.push(`${soubor}: Domluvit ukázku → ${cil}`)
    }
    // Odkaz na samotnou úvodní stránku byl v minulosti náhradou za chybějící cíl
    if (/href=\{?["'`]\/["'`]/.test(text) && !/SiteHeader\.tsx$|not-found\.tsx$/.test(soubor)) chyby.push(`${soubor}: odkaz na úvodní stránku`)
  }
  assert.deepEqual(chyby, [], 'odkaz vede jinam, než má')
})

test('dokumentace: odkazy na docs/ z kódu vedou na existující dokumenty', () => {
  const chyby = []
  for (const soubor of [...soubory('src'), ...soubory('scripts'), ...soubory('tests')].filter((f) => /\.(tsx?|mjs|css)$/.test(f))) {
    for (const [dok] of cti(soubor).matchAll(/docs\/[\w-]+\.md/g)) if (!existsSync(path.join(KOREN, dok))) chyby.push(`${soubor}: ${dok}`)
  }
  assert.deepEqual(chyby, [], 'odkaz na neexistující dokument')
})
