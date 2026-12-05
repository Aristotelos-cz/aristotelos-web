'use client'

// Úvod stránky Integrace a API se „stromem napojení“ (varianta A z plátna Web AT – živý řídicí panel, stránka
// Integrace a API, podle videa s „týmem“ AI agentů). Uprostřed AristoTelos API, pod ním sedm napojených systémů.
// Napojení se spouštějí postupně: aktivní větev a karta svítí, do terminálu přibývají řádky a dole běží průběh
// importu a způsob napojení. Systémy, oblasti API, způsoby napojení a přihlášení jsou ze stránky, čísla
// v terminálech jsou ilustrační a panel to říká. Tlačítko pro zastavení obchod nechtěl (prosinec 2026);
// při „omezit pohyb“ v systému se strom sám nespustí.
// Rozvržení a co se na nízkých a úzkých oknech schová: docs/varianta-uvodu.md (Rozvržení)
import { type CSSProperties, useEffect, useReducer, useSyncExternalStore } from 'react'

const MONO = "'IBM Plex Mono', Menlo, monospace"
const KROK_MS = 800
const TAKTU = 7 // kroků na jeden systém: načtení, kontrola, zápis, log a chvíle hotovo

const ZPUSOBY = ['API a webové služby', 'Přímo do databáze', 'Výměna souborů CSV a XLS']
const KROKY = ['Načtení', 'Kontrola dat', 'Zápis', 'Log', 'Hotovo']

type Ikona = 'lide' | 'zamek' | 'telefon' | 'obchod' | 'hodiny' | 'mzdy' | 'graf'
type System = {
  nazev: string
  popis: string
  detail: string
  smer: 'in' | 'out'
  stitek: string
  oblast: string
  zpusob: number
  zpusobText?: string
  barva: string
  ikona: Ikona
  log: string[]
}

const SYSTEMY: System[] = [
  { nazev: 'Personální systém', popis: 'zaměstnanci a struktura', detail: 'zaměstnanci a organizační struktura', smer: 'in', stitek: '↓ vstup', oblast: 'hromadná synchronizace', zpusob: 1, barva: '#5B63C9', ikona: 'lide',
    log: ['> sync zaměstnanců', '1 240 záznamů ✓', '+3 nástupy, −1 odchod', 'struktura beze změny'] },
  { nazev: 'Jednotné přihlášení', popis: 'Microsoft, Google, AD, LDAP', detail: 'Microsoft (Entra ID), Google, Active Directory a LDAP', smer: 'in', stitek: '↓ přihlášení', oblast: 'přihlášení a role', zpusob: -1, zpusobText: 'SAML nebo OpenID Connect', barva: '#6B3FA0', ikona: 'zamek',
    log: ['> jednotné přihlášení', 'Microsoft, Google ✓', 'AD a LDAP ✓', 'role ze struktury ✓'] },
  { nazev: 'Telefonní platforma', popis: 'Genesys, Cisco, Daktela, Sprinkl', detail: 'Genesys, Cisco, Daktela, Sprinkl', smer: 'in', stitek: '↓ vstup', oblast: 'objem práce a předpovědi', zpusob: 0, barva: '#006E99', ikona: 'telefon',
    log: ['> hovory po 15 min', 'Po 8:00 · 412 hovorů', 'stavy operátorů ✓', 'pro předpověď ✓'] },
  { nazev: 'Pokladny a sklady', popis: 'návštěvnost a prodeje', detail: 'návštěvnost, prodeje, pracovní položky', smer: 'in', stitek: '↓ vstup', oblast: 'objem práce a předpovědi', zpusob: 2, barva: '#1F7F70', ikona: 'obchod',
    log: ['> soubor prodeje.csv', '35 prodejen ✓', 'návštěvnost ✓', 'potřeba pracovníků ✓'] },
  { nazev: 'Docházkový systém', popis: 'příchody a odchody online', detail: 'příchody a odchody online, např. Astea', smer: 'in', stitek: '↓ vstup', oblast: 'stavy zaměstnanců', zpusob: 0, barva: '#5B6B78', ikona: 'hodiny',
    log: ['> příchody online', '41 z 42 podle plánu', '1 nemoc → záskok', 'porovnání s plánem ✓'] },
  { nazev: 'Mzdový systém', popis: 'například SAP, OKbase', detail: 'odpracovaný čas, příplatky, odměny', smer: 'out', stitek: '↑ výstup', oblast: 'reporty', zpusob: 2, barva: '#C2410C', ikona: 'mzdy',
    log: ['> uzávěrka měsíce', 'odpracovaný čas ✓', 'příplatky, odměny ✓', 'export do SAP ✓'] },
  { nazev: 'Datový sklad a BI', popis: 'výsledky reportů', detail: 'výsledky všech reportů', smer: 'out', stitek: '↑ výstup', oblast: 'reporty', zpusob: 0, barva: '#8A6A00', ikona: 'graf',
    log: ['> výsledky reportů', 'dodržení plánu ✓', 'přesčasy a KPI ✓', 'export do skladu ✓'] },
]
const OBVOD = 2 * Math.PI * 22
// Větve stromu: z AristoTela (nahoře uprostřed) ke středu každé karty, souřadnice 0–600 × 0–100
const VETVE = SYSTEMY.map((_, i) => {
  const x = Math.round(((i + 0.5) * 600) / SYSTEMY.length)
  return `M300 0C300 55 ${x} 45 ${x} 100`
})

function IkonaSystemu({ druh }: { druh: Ikona }) {
  const tah = { fill: 'none', stroke: '#FFFFFF', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" width="14" height="14" {...tah}>
      {druh === 'lide' && <><circle cx="9" cy="8" r="3.2" /><path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5" /><path d="M16 5.5a3 3 0 0 1 0 5.6M18 13.8c1.8.6 3 2.4 3 5.2" /></>}
      {druh === 'zamek' && <><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /><path d="M12 15v2" /></>}
      {druh === 'telefon' && <><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><rect x="3" y="13" width="4" height="6" rx="1.5" /><rect x="17" y="13" width="4" height="6" rx="1.5" /><path d="M19 19c0 1.7-1.8 2.5-5 2.5" /></>}
      {druh === 'obchod' && <><path d="M4 9l1.5-4h13L20 9" /><path d="M4 9h16v2a2.7 2.7 0 0 1-5.3 0 2.7 2.7 0 0 1-5.4 0A2.7 2.7 0 0 1 4 11z" /><path d="M5.5 13v6h13v-6" /></>}
      {druh === 'hodiny' && <><circle cx="12" cy="12" r="8" /><path d="M12 7.5V12l3 2" /></>}
      {druh === 'mzdy' && <><rect x="3" y="6.5" width="18" height="11" rx="2" /><circle cx="12" cy="12" r="2.6" /><path d="M6.5 9.5v5M17.5 9.5v5" /></>}
      {druh === 'graf' && <><path d="M4 20h16" /><rect x="6" y="11" width="3" height="7" /><rect x="11" y="7" width="3" height="11" /><rect x="16" y="13" width="3" height="5" /></>}
    </svg>
  )
}

// Kdo má v systému nastavené omezení pohybu, tomu se ukázka sama nespustí
const omezeniPohybu = (zmena: () => void) => {
  const m = window.matchMedia('(prefers-reduced-motion: reduce)')
  m.addEventListener('change', zmena)
  return () => m.removeEventListener('change', zmena)
}

// Začíná druhým krokem prvního systému, aby byl hned vidět rozpracovaný import
export default function IntegraceZivyUvod() {
  const [t, dalsi] = useReducer((x: number) => x + 1, 2)
  const omezit = useSyncExternalStore(omezeniPohybu, () => window.matchMedia('(prefers-reduced-motion: reduce)').matches, () => false)
  const pauza = omezit
  const tridaPohybu = pauza ? ' iz-pauza' : ''

  useEffect(() => {
    if (pauza) return
    const tik = setInterval(dalsi, KROK_MS)
    return () => clearInterval(tik)
  }, [pauza])

  const j = Math.floor(t / TAKTU) % SYSTEMY.length
  const p = t % TAKTU
  const a = SYSTEMY[j]
  const hotovo = j + (p >= 4 ? 1 : 0)
  const krokTed = Math.min(p, 4)
  const stav = hotovo === SYSTEMY.length ? 'vše hotovo' : p >= 4 ? 'hotovo, další systém' : 'běží: ' + a.nazev

  return (
    <section className={'iz-uvod' + tridaPohybu}>
      <div className="hero-wrap iz-obal">
        <div className="iz-hlava">
          <div className="iz-text">
            <div className="hero-eyebrow" style={{ display: 'flex', alignItems: 'center', gap: '12px', fontFamily: MONO, fontSize: '13px', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#4A5866' }}>
              <span aria-hidden="true" style={{ display: 'flex', width: '44px', height: '4px' }}>
                <span style={{ flex: '55', background: '#006699' }}></span>
                <span style={{ flex: '45', background: '#FF6633' }}></span>
              </span>
              <span>Integrace a API</span>
            </div>
            <h1 className="hero-h1-stranka" style={{ margin: 0, lineHeight: 1.04, letterSpacing: '-0.025em', fontWeight: 700, textWrap: 'balance' }}>Napojí se na systémy, které už používáte</h1>
          </div>
          <div className="iz-vpravo">
            <p className="hero-lead" style={{ margin: 0, fontSize: '1.05rem', lineHeight: 1.5, color: '#33424F', maxWidth: '40em' }}>
              <span className="jen-pc">AristoTelos má propracované API pro import i export dat. Vymění si data s personálním, mzdovým a docházkovým systémem, s telefonní platformou i datovým skladem.</span><span className="jen-mobil">Personální, mzdový a docházkový systém, telefonní platforma i datový sklad.</span> Napojení zajistíme my, nebo si ho vaše IT udělá samo.
            </p>
            <div className="iz-akce">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <a href="#demo" className="iz-tlacitko iz-tlacitko-hlavni">Probrat napojení s IT</a>
                <a href="#praxe" className="iz-tlacitko iz-tlacitko-druhe"><span className="jen-pc">Napojení z praxe</span><span className="jen-mobil">Z praxe →</span></a>
              </div>
              <div className="iz-prsten" aria-hidden="true">
                <svg viewBox="0 0 56 56" width="44" height="44">
                  <circle cx="28" cy="28" r="22" fill="none" stroke="#E3E8ED" strokeWidth="5" />
                  <circle cx="28" cy="28" r="22" fill="none" stroke="#FF6633" strokeWidth="5" strokeLinecap="round" strokeDasharray={`${((OBVOD * hotovo) / SYSTEMY.length).toFixed(1)} ${OBVOD.toFixed(1)}`} transform="rotate(-90 28 28)" />
                  <text x="28" y="32" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="12" fontWeight="600" fill="#0E1A24">{hotovo}/7</text>
                </svg>
                <span>
                  <strong>{hotovo} z 7 importů hotovo</strong>
                  <em><span className="iz-puls">●</span>{stav}</em>
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="iz-panel">
          <div className="iz-panel-hlava">
            <span><span style={{ color: '#C2410C' }}>01</span> · Síť napojení</span>
            <span className="iz-panel-akce">
              <span className="iz-ilustr">Ukázka · ilustrační data</span>
            </span>
          </div>
          <div className="iz-telo">
            <div className="iz-horni" aria-hidden="true">
              <div className="iz-box">
                <span className="iz-tecka" style={{ background: a.barva }}></span>
                <span>
                  <small>{a.smer === 'in' ? 'Ze systému' : 'Do systému'}</small>
                  <strong>{a.nazev}</strong>
                  <span>{a.detail}</span>
                </span>
              </div>
              <div className="iz-uzel">
                <span className="iz-vlna"></span>
                <span className="iz-uzel-znak">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/brand/aristotelos-logo.svg" alt="" width="56" height="13" />
                  <b>API</b>
                </span>
                <small>úloha {j + 1} z 7</small>
              </div>
              <div className="iz-box">
                <span>
                  <small>Oblast API</small>
                  <strong className="iz-oblast">/{a.oblast}</strong>
                  <span>{a.zpusobText ?? ZPUSOBY[a.zpusob]}</span>
                </span>
              </div>
            </div>


            {/* Telefon: místo stromu a mřížky karet linka s balíčky dat, karta právě napojovaného systému
                s terminálem a krokovač ze sedmi systémů (na počítači skryté) */}
            <div className="iz-m" aria-hidden="true" style={{ '--barva': a.barva } as CSSProperties}>
              <span className={'iz-m-linka' + (p < 5 ? (a.smer === 'in' ? ' iz-m-nahoru' : ' iz-m-dolu') : '')}>
                <i></i><i></i><i></i>
              </span>
              <div className="iz-m-karta">
                <span className="iz-m-pruh"><span>{a.stitek}</span><span>{p >= 4 ? '✓ hotovo' : '● běží'}</span></span>
                <span className="iz-m-hlava">
                  <strong>{a.nazev}</strong>
                  <span>{a.popis} · {a.zpusobText ?? ZPUSOBY[a.zpusob]}</span>
                </span>
                <span className="iz-m-terminal">
                  {a.log.slice(0, Math.min(4, p + 1)).map((radek, r) => (
                    <span key={r} style={{ color: r === 0 ? '#FF8A5C' : radek.includes('✓') ? '#7BD3B8' : undefined }}>
                      {radek}
                      {p < 4 && r === Math.min(4, p + 1) - 1 && <span className="iz-kurzor">▌</span>}
                    </span>
                  ))}
                </span>
              </div>
              <div className="iz-m-krokovac">
                {SYSTEMY.map((s, i) => {
                  const hotovy = i < j || (i === j && p >= 4)
                  const ted = i === j && p < 4
                  return (
                    <span key={s.nazev} className={'iz-m-kolecko' + (hotovy ? ' iz-m-hotovo' : ted ? ' iz-m-ted' : '')} style={{ '--barva': s.barva } as CSSProperties}>
                      {hotovy ? '✓' : <IkonaSystemu druh={s.ikona} />}
                    </span>
                  )
                })}
              </div>
              <span className="iz-m-stav"><span><b>{hotovo} z 7</b> importů hotovo</span><span><span className="iz-puls">●</span> {KROKY[krokTed].toLowerCase()}</span></span>
              <span className="iz-m-kroky">
                {KROKY.map((k, i) => <span key={k} className={i < krokTed || p >= 4 ? 'iz-m-krok-hotovo' : i === krokTed ? 'iz-m-krok-ted' : undefined}></span>)}
              </span>
            </div>

            <svg className="iz-strom" viewBox="0 0 600 100" preserveAspectRatio="none" aria-hidden="true">
              {VETVE.map((d, i) => (
                <g key={d}>
                  <path d={d} fill="none" stroke="#C5D0D9" strokeWidth="1.4" strokeDasharray="2 4" vectorEffect="non-scaling-stroke" />
                  <path d={d} className={'iz-tok' + (SYSTEMY[i].smer === 'in' ? ' iz-tok-zpet' : '')} fill="none" stroke={SYSTEMY[i].barva} strokeWidth="2.6" strokeLinecap="round" strokeDasharray="2 15" opacity={i === j && p < 5 ? 1 : 0} vectorEffect="non-scaling-stroke" />
                </g>
              ))}
            </svg>

            <ul className="iz-karty">
              {SYSTEMY.map((s, i) => {
                const aktivni = i === j
                const viditelne = aktivni ? Math.min(4, p + 1) : 4
                const odznak = i < j || (aktivni && p >= 4) ? '✓' : aktivni ? '●' : '·'
                return (
                  <li key={s.nazev} className="iz-karta" style={{ borderColor: aktivni ? s.barva : undefined, boxShadow: aktivni ? `0 0 0 3px ${s.barva}22, 0 16px 28px -18px ${s.barva}` : undefined, opacity: i > j ? 0.62 : 1 }}>
                    <span className="iz-karta-pruh" style={{ background: s.barva }}>
                      <span className="iz-stitek"><IkonaSystemu druh={s.ikona} />{s.stitek}</span>
                      <span className="iz-odznak" style={{ color: s.barva }} aria-hidden="true">{odznak}</span>
                    </span>
                    <span className="iz-karta-hlava">
                      <strong>{s.nazev}</strong>
                      <span>{s.popis}</span>
                    </span>
                    <span className="iz-terminal" aria-hidden="true">
                      {s.log.slice(0, viditelne).map((radek, r) => (
                        <span key={r} style={{ color: r === 0 ? '#FF8A5C' : radek.includes('✓') ? '#7BD3B8' : undefined }}>
                          {radek}
                          {aktivni && p < 4 && r === viditelne - 1 && <span className="iz-kurzor">▌</span>}
                        </span>
                      ))}
                    </span>
                  </li>
                )
              })}
            </ul>

            <div className="iz-dole" aria-hidden="true">
              <span className="iz-dole-cast">
                <span className="iz-dole-nadpis">Průběh importu</span>
                <span className="iz-kroky">
                  {KROKY.map((k, i) => (
                    <span key={k} className={i === krokTed ? 'iz-krok iz-krok-ted' : 'iz-krok'}>
                      <span className="iz-krok-tecka" style={{ background: i < krokTed ? a.barva : '#FFFFFF', borderColor: i <= krokTed ? a.barva : '#C5D0D9' }}></span>
                      {k}
                    </span>
                  ))}
                </span>
              </span>
              <span className="iz-dole-cast">
                <span className="iz-dole-nadpis">Způsob napojení</span>
                <span className="iz-cipy">
                  {ZPUSOBY.map((z, i) => (
                    <span key={z} className={i === a.zpusob ? 'iz-cip iz-cip-ted' : 'iz-cip'}>{z}</span>
                  ))}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
