'use client'

// Varianta úvodní stránky s živým řídicím panelem (zkušební adresa /varianta-uvodu, viz docs/varianta-uvodu.md).
// Úvod: text vlevo, vpravo síť „vstupy → AristoTelos → výstupy“ s počítadlem a krátkým záznamem.
// Druhá část: řídicí panel plánovače (předpověď, pokrytí intervalů, záznam, zákoník práce, přání, provoz).
// Všechna čísla i jména v animacích jsou ilustrační (smyšlená), panely to říkají. Tlačítko pro zastavení
// obchod nechtěl (prosinec 2026); při nastavení „omezit pohyb“ v systému se ukázka nespustí vůbec.
import { type CSSProperties, useEffect, useReducer, useSyncExternalStore } from 'react'

const MONO = "'IBM Plex Mono', Menlo, monospace"

type Role = 'PŘEDPOVĚĎ' | 'KAPACITY' | 'PLÁN' | 'PŘÁNÍ' | 'ZÁKONÍK' | 'DOCHÁZKA'
const ROLE: Record<Role, [string, string]> = {
  PŘEDPOVĚĎ: ['#DCEFFA', '#005A80'],
  KAPACITY: ['#E7E9FB', '#3D47A8'],
  PLÁN: ['#FFE6DA', '#B23A0E'],
  PŘÁNÍ: ['#DDF3EA', '#0B6B52'],
  ZÁKONÍK: ['#FFF1CC', '#7A5600'],
  DOCHÁZKA: ['#E8EDF1', '#33424F'],
}
const UDALOSTI: [Role, string][] = [
  ['PŘEDPOVĚĎ', 'Po 8:00 · 412 hovorů'],
  ['KAPACITY', 'Po 8:00 · 34 operátorů'],
  ['PLÁN', 'lepší pokrytí špičky'],
  ['PŘÁNÍ', 'Jana: volno v pátek ✓'],
  ['ZÁKONÍK', 'odpočinek ≥ 11 h ✓'],
  ['PLÁN', 'noční směny vyrovnány'],
  ['PŘÁNÍ', 'výměna Petr ↔ Lucie ✓'],
  ['ZÁKONÍK', 'přestávka po 6 h ✓'],
  ['DOCHÁZKA', 'nemoc Tomáše → záskok'],
  ['PLÁN', 'nabídnuto 5 pracovníkům'],
  ['KAPACITY', 'So 10:00 · 21 operátorů'],
  ['ZÁKONÍK', 'vyrovnávací období ✓'],
]
type Zaznam = { id: number; cas: string; role: Role; text: string }
const POCATECNI: Zaznam[] = UDALOSTI.slice(0, 7).map(([role, text], i) => ({ id: -i, cas: `09:41:0${7 - i}`, role, text }))

// Síť v úvodu: co do plánu vstupuje a co z něj odchází (konkrétně, podle stránky Integrace a API)
const VSTUPY = [
  { nazev: 'Hovory, prodeje, návštěvnost', detail: 'po 15 min z ústředny a pokladen', barva: '#006E99' },
  { nazev: 'Zaměstnanci', detail: 'úvazky, znalosti, týmy', barva: '#5B63C9' },
  { nazev: 'Přání z mobilu', detail: 'dovolené, volna, směny, výměny', barva: '#2E9C8A' },
  { nazev: 'Docházka', detail: 'příchody, odchody, nemoci online', barva: '#5B6B78' },
  { nazev: 'Zákoník práce a pravidla', detail: 'odpočinek, přestávky, vaše pravidla', barva: '#C99A06' },
  { nazev: 'Výkonnostní data', detail: 'KPI a variabilní složka mzdy', barva: '#3BA9E0' },
]
const VYSTUPY = [
  { nazev: 'Plán směn', detail: 'kdo, kdy a kde pracuje' },
  { nazev: 'Potřeba pracovníků', detail: 'počet a znalosti po intervalech' },
  { nazev: 'Směny v mobilu', detail: 'plán, změny a volné směny' },
  { nazev: 'Podklady pro mzdy', detail: 'hodiny a příplatky, např. do SAP' },
  { nazev: 'Reporty a KPI', detail: 'dodržování plánu a přesčasy' },
]
// Telefon: krátké názvy pro „dopravník“ (vstupy jedou do AristoTela, výstupy z něj odjíždějí)
const DOPRAVNIK_VSTUPY = [
  { nazev: 'Hovory', barva: '#006E99' },
  { nazev: 'Zaměstnanci', barva: '#5B63C9' },
  { nazev: 'Přání z mobilu', barva: '#2E9C8A' },
  { nazev: 'Docházka', barva: '#5B6B78' },
  { nazev: 'Zákoník práce', barva: '#C99A06' },
  { nazev: 'KPI', barva: '#3BA9E0' },
]
const DOPRAVNIK_VYSTUPY = ['Plán směn', 'Potřeba pracovníků', 'Směny v mobilu', 'Podklady pro mzdy', 'Reporty a KPI']
// Proudy mezi rámečky a jádrem: souřadnice 0–100 na šířku, 0–600 na výšku (svg se roztáhne na výšku seznamů)
const PROUDY_VSTUP = VSTUPY.map((v, i) => {
  const y = (i + 0.5) * 100
  return { barva: v.barva, cesta: `M0 ${y}C45 ${y} 40 300 50 300`, cesta2: `M0 ${y + 6}C42 ${y + 6} 44 ${296 + i * 2} 50 ${296 + i * 2}` }
})
const PROUDY_VYSTUP = VYSTUPY.map((_, i) => {
  const y = (i + 0.5) * 120
  return `M50 300C60 300 55 ${y} 100 ${y}`
})

const DNY = ['Po', 'Út', 'St', 'Čt', 'Pá', 'So', 'Ne']
// Časová osa týdne (z varianty B na plátně): 6 operátorů × 7 dní, směny se postupně doplňují.
// Jména jsou smyšlená, stejná jako v záznamu (Tomáš na řádku 4 onemocní).
const LIDE = ['Jana N.', 'Petr K.', 'Lucie M.', 'Tomáš H.', 'Eva S.', 'Ondřej D.']
const volno = (r: number, d: number) => (r + d * 3) % 7 === 0 || (r + d) % 9 === 4
const CELKEM_SMEN = LIDE.reduce((a, _, r) => a + DNY.filter((_, d) => !volno(r, d)).length, 0)

// Předpověď během dne (6:00–22:00): dvě špičky, pásmo nejistoty a část skutečnosti
function grafy() {
  const objem = (x: number) => 70 + 48 * Math.exp(-(((x - 0.18) / 0.12) ** 2)) + 38 * Math.exp(-(((x - 0.62) / 0.16) ** 2)) - 20 * x
  const body: [number, number][] = []
  for (let i = 0; i <= 64; i++) body.push([(i / 64) * 360, 132 - objem(i / 64)])
  const cara = (b: [number, number][]) => 'M' + b.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L')
  const horni = body.map((p, i): [number, number] => [p[0], p[1] - 10 - 8 * Math.sin(i / 7)])
  const dolni = body.map((p, i): [number, number] => [p[0], p[1] + 10 + 6 * Math.cos(i / 9)]).reverse()
  return {
    krivka: cara(body),
    pasmo: cara(horni.concat(dolni)) + 'Z',
    skutecnost: cara(body.slice(0, 34).map((p, i): [number, number] => [p[0], p[1] + 7 * Math.sin(i * 1.7)])),
  }
}
const GRAF = grafy()

const PRAVIDLA = [
  ['Odpočinek mezi směnami aspoň 11 h', '✓ splněno'],
  ['Nepřetržitý odpočinek v týdnu', '✓ splněno'],
  ['Přestávka nejpozději po 6 h práce', '✓ splněno'],
  ['Vyrovnávací období a přesčasy', '✓ v limitu'],
  ['Kvalifikace a znalosti na směně', '✓ splněno'],
]
const PRANI = [
  ['Volna a preferované směny', '41 / 44', '93%'],
  ['Dovolené', '12 / 12', '100%'],
  ['Výměny směn', '3 / 3', '100%'],
]

const cislo = (n: number) => String(Math.floor(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
const stitek = (role: Role, velikost: string) => ({ padding: '1px 6px', borderRadius: '3px', background: ROLE[role][0], color: ROLE[role][1], fontWeight: 600, fontSize: velikost, textAlign: 'center' as const, whiteSpace: 'nowrap' as const })
const karta = { border: '1px solid #DCE3E9', borderRadius: '12px', background: '#FFFFFF', padding: 'clamp(12px, 2vh, 18px)', display: 'flex', flexDirection: 'column' as const, gap: 'clamp(8px, 1.4vh, 12px)', minWidth: 0 }
const hlavickaKarty = { display: 'flex', justifyContent: 'space-between', gap: '8px', fontFamily: MONO, fontSize: '12px', textTransform: 'uppercase' as const, letterSpacing: '0.06em', color: '#4A5866' }

type Stav = { t: number; kombinace: number; zaznam: Zaznam[] }
// Jeden krok ukázky (každých 110 ms): přibudou prověřené kombinace, každý 11. krok nový záznam
function krok(s: Stav, a: { pridej: number; cas: string }): Stav {
  const t = s.t + 1
  if (t % 11 !== 0) return { ...s, t, kombinace: s.kombinace + a.pridej }
  const [role, text] = UDALOSTI[Math.floor(t / 11) % UDALOSTI.length]
  return { t, kombinace: s.kombinace + a.pridej, zaznam: [{ id: t, cas: a.cas, role, text }, ...s.zaznam].slice(0, 7) }
}

// Kdo má v systému nastavené omezení pohybu, tomu se ukázka sama nespustí
const omezeniPohybu = (zmena: () => void) => {
  const m = window.matchMedia('(prefers-reduced-motion: reduce)')
  m.addEventListener('change', zmena)
  return () => m.removeEventListener('change', zmena)
}

export default function ZivyUvod() {
  const [{ t, kombinace, zaznam }, dalsiKrok] = useReducer(krok, { t: 0, kombinace: 1284116402, zaznam: POCATECNI })
  const omezit = useSyncExternalStore(omezeniPohybu, () => window.matchMedia('(prefers-reduced-motion: reduce)').matches, () => false)
  const pauza = omezit
  const tridaPohybu = pauza ? ' zv-pauza' : ''

  useEffect(() => {
    if (pauza) return
    const tik = setInterval(() => dalsiKrok({ pridej: 40000 + Math.floor(Math.random() * 90000), cas: new Date().toTimeString().slice(0, 8) }), 110)
    return () => clearInterval(tik)
  }, [pauza])

  // Plán se „skládá“ den po dni, pak chvíli stojí hotový a začne znovu
  const krokPlanu = Math.min(42, Math.floor(t / 2.5) % 62)
  let naplanovano = 0
  const osa = LIDE.map((kdo, r) => ({
    kdo,
    dny: DNY.map((_, d) => {
      const i = r * 7 + d
      const vidi = i < krokPlanu && !volno(r, d)
      if (vidi) naplanovano++
      const nemoc = r === 3 && d === 2 && krokPlanu >= 42
      const znak = nemoc ? ['✕', '#7A5600'] : vidi && i % 11 === 3 ? ['◆', '#0B6B52'] : vidi && i % 17 === 5 ? ['⇄', '#3D47A8'] : null
      return { vidi, ranni: (r + d) % 3 !== 0, nemoc, znak }
    }),
  }))
  const procentPlanu = Math.round((naplanovano / CELKEM_SMEN) * 100)
  const hotovoProcent = procentPlanu + '\u00a0%'
  const stav = pauza ? 'pozastaveno' : krokPlanu >= 42 ? 'plán hotový' : 'počítá'

  return (
    <>
      <section className={'zv-uvod' + tridaPohybu}>
        <div className="zv-paska" aria-hidden="true">
          <div className="zv-jizda">
            {[0, 1].map((k) => (
              <span key={k}>
                <span><span style={{ color: '#FF6633' }}>●</span> Živá ukázka plánovače</span>
                <span>ČSOB ↔ Genesys</span>
                <span>Albert → SAP</span>
                <span>T-Mobile ↔ Sprinkl a SAP</span>
                <span>innogy, Kooperativa ↔ Cisco</span>
                <span>20 000+ pracovníků ve směnách</span>
                <span>ISO/IEC 27001:2022</span>
                <span>Vyvíjíme v Praze od roku 2009</span>
              </span>
            ))}
          </div>
        </div>
        <div className="hero-grid zv-mrizka" style={{ maxWidth: '1200px', margin: '0 auto auto' }}>
          <div className="hero-text" style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="hero-eyebrow" style={{ display: 'flex', alignItems: 'center', gap: '12px', fontFamily: MONO, fontSize: '13px', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#4A5866' }}>
              <span aria-hidden="true" style={{ display: 'flex', width: '44px', height: '4px' }}>
                <span style={{ flex: '55', background: '#006699' }}></span>
                <span style={{ flex: '45', background: '#FF6633' }}></span>
              </span>
              <span>Plánování směn a docházka</span>
            </div>
            <h1 className="hero-h1" style={{ margin: 0, lineHeight: 1.05, letterSpacing: '-0.025em', fontWeight: 700, textWrap: 'balance' }}>
              Plán směn za hodiny, ne za dny. <span style={{ color: '#006E99' }}>S jistotou zákoníku práce.</span>
            </h1>
            <p className="hero-lead" style={{ margin: 0, fontSize: '1.1rem', lineHeight: 1.5, color: '#33424F', maxWidth: '36em' }}>
              AristoTelos předpoví objem práce, spočítá potřebný počet pracovníků a z miliard možných kombinací vybere <span className="jen-pc">plán, ve kterém sedí provoz, náklady i přání zaměstnanců. Podívejte se, jak to vypadá uvnitř.</span><span className="jen-mobil">nejlepší plán.</span>
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <a href="#demo" style={{ display: 'inline-flex', alignItems: 'center', minHeight: '52px', padding: '0 26px', borderRadius: '8px', background: '#0072A3', color: '#FFFFFF', fontWeight: 600, fontSize: '16px', textDecoration: 'none' }}>Domluvit ukázku</a>
            </div>
            {/* Telefon: „dopravník“ hned na první obrazovce místo panelu se sítí (ten je na telefonu skrytý) */}
            <div className="zv-dop" aria-hidden="true">
              <div className="zv-dop-hlava">
                <span><span style={{ color: '#C2410C' }}>01</span> · Data → jeden plán</span>
                <span className="zv-dop-stav"><span className="zv-puls">●</span>{stav}</span>
              </div>
              <div className="zv-dop-pas">
                <span className="zv-dop-cara"></span>
                <span className="zv-dop-popis" style={{ left: '14px', color: '#006E99' }}>Vstupy →</span>
                <span className="zv-dop-popis" style={{ right: '14px', color: '#C2410C' }}>→ Výstupy</span>
                <div className="zv-dop-vlevo">
                  <div className="zv-dop-jizda">
                    {[0, 1].map((k) => (
                      <span key={k}>
                        {DOPRAVNIK_VSTUPY.map((v) => (
                          <span key={v.nazev} className="zv-dop-stitek" style={{ '--barva': v.barva } as CSSProperties}><i></i>{v.nazev}</span>
                        ))}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="zv-dop-vpravo">
                  <div className="zv-dop-jizda zv-dop-jizda-ven">
                    {[0, 1].map((k) => (
                      <span key={k}>
                        {DOPRAVNIK_VYSTUPY.map((v) => <span key={v} className="zv-dop-stitek zv-dop-stitek-ven">{v}</span>)}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="zv-dop-jadro">
                  <span className="zv-dop-vlna"></span>
                  <svg viewBox="0 0 104 104">
                    <circle cx="52" cy="52" r="50" fill="#FFF1EB" />
                    <g className="zv-otoc"><circle cx="52" cy="52" r="44" fill="none" stroke="#FF6633" strokeWidth="1.6" strokeDasharray="3 7" /></g>
                    <g className="zv-otoc2"><circle cx="52" cy="52" r="36" fill="none" stroke="#006E99" strokeOpacity="0.6" strokeWidth="1.2" strokeDasharray="14 6 2 6" /></g>
                  </svg>
                  <span className="zv-dop-znak"><b>AristoTelos</b><small>model</small></span>
                </div>
              </div>
              <div className="zv-dop-pata">
                <div className="zv-dop-radek"><span>prověřeno kombinací</span><b>{cislo(kombinace)}</b></div>
                <div className="zv-dop-plan">
                  <span>Plán směn</span>
                  <span className="zv-dop-pruh"><span style={{ width: procentPlanu + '%' }}></span></span>
                  <em>{procentPlanu >= 100 ? 'hotovo' : hotovoProcent}</em>
                </div>
              </div>
            </div>
            <div className="zv-cisla">
              <div><strong>20 000+</strong><span>pracovníků ve směnách</span></div>
              <div><strong>2–3 h</strong><span>místo 2–3 dnů na plán</span></div>
              <div><strong style={{ color: '#006E99' }}>100 %</strong><span>dodržení zákoníku práce</span></div>
            </div>
          </div>

          <div className="zv-panel">
            <div className="zv-panel-hlava">
              <span><span style={{ color: '#C2410C' }}>01</span> · Všechna data → jeden plán</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '12px' }}>
                <span className="zv-pocitadlo">prověřeno <span style={{ color: '#0E1A24' }}>{cislo(kombinace)}</span></span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '3px 8px', borderRadius: '4px', background: '#FFEDE5', color: '#B23A0E' }}>
                  <span className="zv-puls" aria-hidden="true">●</span>{stav}
                </span>
              </span>
            </div>
            <div className="zv-sit">
              <div className="zv-popisky" aria-hidden="true">
                <div><span style={{ color: '#006E99' }}>← VSTUPY</span><small>data, ze kterých plán vzniká</small></div>
                <div><small>co z plánovače odchází</small><span style={{ color: '#C2410C' }}>VÝSTUPY →</span></div>
              </div>
              <div className="zv-sit-mrizka">
                <div>
                  <h2 className="zv-nadpis-seznamu" style={{ color: '#006E99' }}>Vstupy</h2>
                  <ul className="zv-vstupy">
                    {VSTUPY.map((v) => (
                      <li key={v.nazev}>
                        <div>
                          <strong><span aria-hidden="true" className="zv-tecka" style={{ background: v.barva }}></span>{v.nazev}</strong>
                          <span>{v.detail}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="zv-stred" aria-hidden="true">
                  <svg className="zv-proudy" viewBox="0 0 100 600" preserveAspectRatio="none">
                    {PROUDY_VSTUP.map((p) => (
                      <g key={p.cesta}>
                        <path d={p.cesta} fill="none" stroke={p.barva} strokeOpacity="0.18" strokeWidth="5" vectorEffect="non-scaling-stroke" />
                        <path className="zv-tok" d={p.cesta} fill="none" stroke={p.barva} strokeWidth="1.6" strokeDasharray="3 22" vectorEffect="non-scaling-stroke" />
                        <path className="zv-tok2" d={p.cesta2} fill="none" stroke={p.barva} strokeOpacity="0.6" strokeWidth="1" strokeDasharray="1 14" vectorEffect="non-scaling-stroke" />
                      </g>
                    ))}
                    {PROUDY_VYSTUP.map((d) => (
                      <g key={d}>
                        <path d={d} fill="none" stroke="#FF6633" strokeOpacity="0.16" strokeWidth="5" vectorEffect="non-scaling-stroke" />
                        <path className="zv-tok" d={d} fill="none" stroke="#FF6633" strokeWidth="1.4" strokeDasharray="3 20" vectorEffect="non-scaling-stroke" />
                      </g>
                    ))}
                  </svg>
                  <div className="zv-jadro">
                    <svg viewBox="0 0 160 160">
                      <circle cx="80" cy="80" r="78" fill="url(#zv-jadro)" />
                      <g className="zv-otoc">
                        <ellipse cx="80" cy="80" rx="66" ry="24" fill="none" stroke="#FF6633" strokeOpacity="0.75" strokeDasharray="2 6" />
                        <ellipse cx="80" cy="80" rx="24" ry="66" fill="none" stroke="#006E99" strokeOpacity="0.55" strokeDasharray="1 5" />
                      </g>
                      <g className="zv-otoc2">
                        <circle cx="80" cy="80" r="50" fill="none" stroke="#C2410C" strokeOpacity="0.35" strokeDasharray="20 10 2 10" />
                      </g>
                      <defs>
                        <radialGradient id="zv-jadro" cx="50%" cy="50%" r="50%">
                          <stop offset="0" stopColor="#FFFFFF" />
                          <stop offset="0.35" stopColor="#FF6633" stopOpacity="0.3" />
                          <stop offset="1" stopColor="#FF6633" stopOpacity="0" />
                        </radialGradient>
                      </defs>
                    </svg>
                    <span className="zv-jadro-nazev">AristoTelos</span>
                    <small>matematický model</small>
                  </div>
                </div>
                <div>
                  <h2 className="zv-nadpis-seznamu" style={{ color: '#C2410C' }}>Výstupy</h2>
                  <ul className="zv-vystupy">
                    {VYSTUPY.map((v, i) => (
                      <li key={v.nazev}>
                        <div>
                          <strong>{v.nazev}{i === 0 && <em>hotovo {hotovoProcent}</em>}</strong>
                          <span>{v.detail}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <div className="zv-log-kratky">
              {zaznam.slice(0, 3).map((z) => (
                <div key={z.id}>
                  <span style={{ color: '#5B6B78' }}>{z.cas}</span>
                  <span style={stitek(z.role, '11px')}>{z.role}</span>
                  <span>{z.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="zv-panel-nadpis" className={tridaPohybu.trim() || undefined} style={{ padding: '104px 0', background: '#F5F8FA', borderTop: '1px solid #E3E8ED', borderBottom: '1px solid #E3E8ED' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', display: 'flex', flexDirection: 'column', gap: 'clamp(16px, 3vh, 28px)' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '12px 16px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '980px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontFamily: MONO, fontSize: '13px', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#4A5866' }}>
                <span aria-hidden="true" style={{ display: 'flex', width: '44px', height: '4px' }}>
                  <span style={{ flex: '55', background: '#006699' }}></span>
                  <span style={{ flex: '45', background: '#FF6633' }}></span>
                </span>
                <span>Řídicí panel plánovače</span>
              </div>
              <h2 id="zv-panel-nadpis" style={{ margin: 0, fontSize: 'clamp(1.7rem, min(3.2vw, 5.2vh), 2.8rem)', lineHeight: 1.1, letterSpacing: '-0.02em', fontWeight: 700, textWrap: 'balance' }}>Od předpovědi po hotový plán, krok za krokem</h2>
            </div>
            <span style={{ fontFamily: MONO, fontSize: '12px', color: '#5B6B78', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Ukázka výpočtu · ilustrační data</span>
          </div>

          <div className="zv-karty">
            <div style={karta}>
              <div style={hlavickaKarty}><span><span style={{ color: '#006E99' }}>02</span> · Předpověď objemu práce</span><span style={{ color: '#006E99' }}>po 15 min</span></div>
              <svg className="zv-graf" viewBox="0 0 360 134" preserveAspectRatio="none" role="img" aria-label="Předpověď hovorů během dne s pásmem nejistoty">
                <path d={GRAF.pasmo} fill="#006E99" fillOpacity="0.12" />
                <path d={GRAF.krivka} fill="none" stroke="#006E99" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                <path d={GRAF.skutecnost} fill="none" stroke="#0E1A24" strokeWidth="1.2" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
                <g className="zv-ted"><line x1="30" y1="4" x2="30" y2="132" stroke="#FF6633" strokeWidth="1.2" vectorEffect="non-scaling-stroke" /></g>
                <line x1="0" y1="133" x2="360" y2="133" stroke="#DCE3E9" vectorEffect="non-scaling-stroke" />
              </svg>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: '11px', color: '#5B6B78' }}><span>6:00</span><span>14:00</span><span>22:00</span></div>
              <p className="zv-popis">Z historie hovorů, prodejů nebo návštěvnosti, se sezónností a promoakcemi.</p>
            </div>

            <div style={karta}>
              <div style={hlavickaKarty}><span><span style={{ color: '#C2410C' }}>03</span> · Plán směn týmu</span><span style={{ color: '#C2410C' }}>{naplanovano} / {CELKEM_SMEN} směn</span></div>
              <div className="zv-osa" aria-hidden="true">
                <span></span>
                {DNY.map((d) => <span key={d}>{d}</span>)}
                {osa.map((r) => (
                  <div key={r.kdo} style={{ display: 'contents' }}>
                    <span>{r.kdo}</span>
                    {r.dny.map((d, i) => (
                      <span key={i} className="zv-osa-bunka">
                        {d.vidi && <span className="zv-osa-smena" style={{ left: d.ranni ? '5%' : '38%', width: d.ranni ? '52%' : '57%', background: d.nemoc ? '#FFD166' : '#FF8A5C' }}></span>}
                        {d.znak && <span className="zv-osa-znak" style={{ color: d.znak[1] }}>{d.znak[0]}</span>}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 12px', fontSize: '13px', color: '#4A5866' }}>
                <span><span aria-hidden="true" style={{ color: '#FF8A5C' }}>■</span> směna</span>
                <span><span aria-hidden="true" style={{ color: '#0B6B52' }}>◆</span> přání</span>
                <span><span aria-hidden="true" style={{ color: '#3D47A8' }}>⇄</span> výměna</span>
                <span><span aria-hidden="true" style={{ color: '#7A5600' }}>✕</span> nemoc</span>
              </div>
            </div>

            <div style={karta}>
              <div style={hlavickaKarty}><span><span style={{ color: '#C2410C' }}>04</span> · Živý záznam plánovače</span><span className="zv-puls" style={{ color: '#C2410C' }}>● živě</span></div>
              <div className="zv-log">
                {zaznam.map((z) => (
                  <div key={z.id}>
                    <span style={{ color: '#5B6B78' }}>{z.cas}</span>
                    <span style={stitek(z.role, '10.5px')}>{z.role}</span>
                    <span>{z.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={karta}>
              <div style={hlavickaKarty}><span><span style={{ color: '#7A5600' }}>05</span> · Zákoník práce a pravidla</span></div>
              <div className="zv-pravidla">
                {PRAVIDLA.map(([text, stav]) => (
                  <div key={text}><span>{text}</span><span style={{ fontFamily: MONO, color: '#0B6B52', whiteSpace: 'nowrap' }}>{stav}</span></div>
                ))}
              </div>
            </div>

            <div style={karta}>
              <div style={hlavickaKarty}><span><span style={{ color: '#0B6B52' }}>06</span> · Přání zaměstnanců</span></div>
              {PRANI.map(([text, pocet, sirka]) => (
                <div key={text} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', fontSize: '14.5px' }}><span>{text}</span><span style={{ fontFamily: MONO }}>{pocet}</span></div>
                  <div style={{ height: '6px', borderRadius: '3px', background: '#E3E8ED' }}><div style={{ height: '6px', borderRadius: '3px', width: sirka, background: '#2E9C8A' }}></div></div>
                </div>
              ))}
              <p className="zv-popis">Pracovníci je zadávají v mobilu. Co nejde splnit, systém vysvětlí.</p>
            </div>

            <div style={karta}>
              <div style={hlavickaKarty}><span><span style={{ color: '#33424F' }}>07</span> · Provoz a docházka dnes</span></div>
              <div className="zv-provoz">
                <div><strong>41 z 42</strong><span>pracovníků přišlo podle plánu</span></div>
                <div><strong style={{ color: '#C2410C' }}>1</strong><span>nemoc, směnu převzal kolega</span></div>
                <div><strong>3</strong><span>výměny směn schválené v mobilu</span></div>
                <div><strong style={{ color: '#0B6B52' }}>→ mzdy</strong><span>odpracovaný čas a příplatky</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
