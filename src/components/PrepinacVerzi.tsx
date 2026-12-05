'use client'

// Přepínač verzí webu v hlavičce vedle „Domluvit ukázku“: 1 Původní, 2 Animovaná. Jen na zkušební adrese
// (INDEXABLE je false, např. *.vercel.app), na aristotelos.com se nikdy neukáže. Volba se uloží do cookie
// verze-webu a src/proxy.ts podle ní na stejných adresách (/, /integrace-a-api) vrací animované varianty,
// takže se v menu i přes logo zůstává ve zvolené verzi. Popis: docs/varianta-uvodu.md
import { useSyncExternalStore } from 'react'

const COOKIE_VERZE = 'verze-webu'
// Přímé adresy variant vedou po přepnutí na společnou adresu, kde už rozhodne cookie
const SPOLECNA_ADRESA: Record<string, string> = { '/varianta-uvodu': '/', '/varianta-integrace': '/integrace-a-api' }
const VERZE = [
  { cislo: 1, nazev: 'Původní', hodnota: 'puvodni' },
  { cislo: 2, nazev: 'Animovaná', hodnota: 'animovana' },
]

const bezZmen = () => () => {}
const zvolenaVerze = () => {
  if (location.pathname.startsWith('/varianta-')) return 2
  return document.cookie.split('; ').includes(COOKIE_VERZE + '=animovana') ? 2 : 1
}

// Uloží volbu na půl roku a stránku načte celou znovu, aby se nepoužila už stažená podoba druhé verze
function prepni(hodnota: string) {
  document.cookie = `${COOKIE_VERZE}=${hodnota}; path=/; max-age=${60 * 60 * 24 * 180}; samesite=lax`
  const cil = SPOLECNA_ADRESA[location.pathname] ?? location.pathname
  if (cil === location.pathname) location.reload()
  else location.assign(cil)
}

export default function PrepinacVerzi() {
  // Na serveru verzi neznáme (stránky jsou statické), tlačítka se označí až v prohlížeči
  const verze = useSyncExternalStore(bezZmen, zvolenaVerze, () => 0)
  return (
    <div className="pv" role="group" aria-label="Verze webu">
      {VERZE.map((v) => (
        <button key={v.cislo} type="button" aria-pressed={verze === v.cislo} aria-label={v.nazev + ' verze webu'} title={v.nazev + ' verze webu'} onClick={() => prepni(v.hodnota)}>
          <span className="pv-cislo" aria-hidden="true">{v.cislo}</span>
          <span className="pv-nazev" aria-hidden="true">{v.nazev}</span>
        </button>
      ))}
    </div>
  )
}
