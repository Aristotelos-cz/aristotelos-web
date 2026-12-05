'use client'

// Část „Zabezpečený cloud a zálohy“ na stránce Bezpečnost a ve variantě úvodní stránky (docs/varianta-uvodu.md).
// Schéma po čtyřech krocích podle videa o rozkládání zátěže: uložení v cloudu → šifrované zálohy do dvou dalších
// lokalit → výpadek hlavní lokality → obnova ze zálohy. Fakta jsou v docs/obsah-a-texty.md (Tvrzení na webu):
// tři lokality v Česku, zálohy šifrované a nejméně jednou denně, obnovu pravidelně zkoušíme. Platí pro provoz jako služba.
// Schéma neslibuje automatické přepnutí provozu, jen obnovu ze zálohy. Tlačítko pro zastavení obchod nechtěl
// (prosinec 2026); při nastavení „omezit pohyb“ v systému se schéma samo nespustí a kroky jdou proklikat.
import { useEffect, useReducer, useSyncExternalStore } from 'react'

const MONO = "'IBM Plex Mono', Menlo, monospace"
const DELKA_KROKU = 5 // sekund

const KROKY = [
  { nazev: 'Ukládání', text: 'Každá změna plánu, docházky i přání se uloží v zabezpečeném cloudu v datovém centru ČRa.' },
  { nazev: 'Zálohy', text: 'Nejméně jednou denně odchází šifrovaná záloha do dvou dalších lokalit v Česku.' },
  { nazev: 'Výpadek', text: 'Když hlavní lokalita vypadne, zálohy zůstávají v bezpečí ve dvou dalších.' },
  { nazev: 'Obnova', text: 'Data obnovíme z poslední zálohy. Obnovu ze zálohy pravidelně zkoušíme.' },
]

const FAKTA = [
  'Šifrované zálohy nejméně jednou denně',
  'Kopie ve dvou dalších lokalitách',
  'Data zůstávají v Česku',
  'Obnovu ze zálohy pravidelně zkoušíme',
]

type Akce = { typ: 'tik' } | { typ: 'krok'; krok: number }
const posun = (t: number, a: Akce) => (a.typ === 'tik' ? t + 1 : a.krok * DELKA_KROKU)

// Kdo má v systému nastavené omezení pohybu, tomu se schéma samo nespustí
const omezeniPohybu = (zmena: () => void) => {
  const m = window.matchMedia('(prefers-reduced-motion: reduce)')
  m.addEventListener('change', zmena)
  return () => m.removeEventListener('change', zmena)
}

const Zamek = ({ trida }: { trida: string }) => (
  <svg className={trida} viewBox="0 0 12 14" aria-hidden="true">
    <path d="M3.2 6V4.3a2.8 2.8 0 0 1 5.6 0V6" fill="none" stroke="#C2410C" strokeWidth="1.5" />
    <rect x="1" y="6" width="10" height="7.5" rx="1.6" fill="#FF6633" />
  </svg>
)

export default function ZalohyDat({ cislo }: { cislo?: string }) {
  // Začíná krokem Zálohy, ten vystihuje celou část i bez pohybu
  const [t, dalsi] = useReducer(posun, DELKA_KROKU)
  const omezit = useSyncExternalStore(omezeniPohybu, () => window.matchMedia('(prefers-reduced-motion: reduce)').matches, () => false)
  const pauza = omezit

  useEffect(() => {
    if (pauza) return
    const tik = setInterval(() => dalsi({ typ: 'tik' }), 1000)
    return () => clearInterval(tik)
  }, [pauza])

  const krok = Math.floor(t / DELKA_KROKU) % KROKY.length
  const s = t % DELKA_KROKU
  const hlavni = krok === 2 ? 'vypadek' : krok === 3 && s < 3 ? 'obnova' : 'ok'
  const prijima = krok === 1 && s < 3
  const stavZalohy = (lokalita: number) =>
    prijima ? ['↓ přijímá zálohu', 'ceka'] : krok === 3 && s < 3 && lokalita === 2 ? ['↑ obnova odtud', 'obnova'] : krok >= 2 ? ['✓ v bezpečí', 'ok'] : ['✓ záloha uložena', 'ok']
  const lokality = hlavni === 'ok' ? 3 : 2
  const tridaPohybu = pauza ? ' zl-pauza' : ''

  return (
    <section aria-labelledby="zl-nadpis" className={'zl' + tridaPohybu} style={{ padding: '104px 0', background: '#FFFFFF', borderBottom: '1px solid #E3E8ED' }}>
      <div className="zl-mrizka" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(12px, 2.4vh, 20px)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontFamily: MONO, fontSize: '13px', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#4A5866' }}>
            <span aria-hidden="true" style={{ display: 'flex', width: '44px', height: '4px' }}>
              <span style={{ flex: '55', background: '#006699' }}></span>
              <span style={{ flex: '45', background: '#FF6633' }}></span>
            </span>
            <span>Bezpečnost dat</span>
          </div>
          <h2 id="zl-nadpis" style={{ margin: 0, fontSize: 'clamp(1.7rem, min(3.2vw, 5.2vh), 2.8rem)', lineHeight: 1.1, letterSpacing: '-0.02em', fontWeight: 700, textWrap: 'balance' }}>
            Zabezpečený cloud a zálohy ve dvou dalších lokalitách
          </h2>
          <p className="jen-pc" style={{ margin: 0, fontSize: '1.1rem', lineHeight: 1.5, color: '#33424F', maxWidth: '34em' }}>
            Jako službu provozujeme AristoTelos v zabezpečeném cloudu v datovém centru Českých Radiokomunikací (ČRa) s úrovní Tier III. Vaše data jsou tak ve třech lokalitách v Česku.
          </p>
          {/* Telefon: jen krátký text, fakta jsou i v popisu kroků schématu */}
          <p className="jen-mobil" style={{ margin: 0, fontSize: '1rem', lineHeight: 1.5, color: '#33424F' }}>
            Ve službě jsou data ve třech lokalitách v Česku. Šifrované zálohy odcházejí nejméně jednou denně.
          </p>
          <ul className="zl-fakta">
            {FAKTA.map((f) => (
              <li key={f}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20"><path d="M4 10.5l4 4 8-9" style={{ fill: 'none', stroke: '#006E99', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' }} /></svg>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <p className="zl-poznamka">Při instalaci ve vaší infrastruktuře se zálohy řídí pravidly vašeho IT.</p>
        </div>

        <div className="zl-panel">
          <div className="zl-panel-hlava">
            <span>{cislo && <><span style={{ color: '#C2410C' }}>{cislo}</span> · </>}Zálohy a obnova dat</span>
          </div>

          <div className="zl-kroky" role="group" aria-label="Kroky schématu">
            {KROKY.map((k, i) => (
              <button key={k.nazev} type="button" aria-pressed={krok === i} className={krok === i ? 'zl-krok zl-krok-ted' : 'zl-krok'} onClick={() => dalsi({ typ: 'krok', krok: i })}>
                <span>{i + 1}</span>{k.nazev}
              </button>
            ))}
          </div>

          <div className="zl-stavy" aria-hidden="true">
            <span className={lokality === 3 ? 'zl-stav-ok' : hlavni === 'obnova' ? 'zl-stav-obnova' : 'zl-stav-chyba'}>lokality <b>{lokality}/3</b></span>
            <span className="zl-stav-ok">zálohy <b>šifrované</b></span>
            <span className="zl-stav-ok">data <b>v Česku</b></span>
          </div>

          <div className="zl-schema" aria-hidden="true">
            <div className="zl-uzel zl-zdroj" style={{ gridArea: 'a' }}>
              <strong>Plánovači a pracovníci</strong>
              <span>web a mobilní aplikace</span>
            </div>

            <div className="zl-spoj" style={{ gridArea: 'c1' }}>
              <svg className="zl-cary" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M0 50H100" className="zl-podklad" vectorEffect="non-scaling-stroke" />
                <path d="M0 50H100" className={'zl-tok' + (krok === 0 ? ' zl-tok-ted' : '')} stroke="#006E99" vectorEffect="non-scaling-stroke" />
              </svg>
              {hlavni === 'vypadek' && <span className="zl-prerus">✕</span>}
            </div>

            <div className={'zl-uzel zl-hlavni zl-' + hlavni} style={{ gridArea: 'b' }}>
              <em>Lokalita 1 · Česko</em>
              <svg className="zl-mrak" viewBox="0 0 36 24">
                <path d="M9 22h18.5a6.5 6.5 0 0 0 .7-13A9 9 0 0 0 11 8.2 7 7 0 0 0 9 22Z" fill="#E6F2F8" stroke="#006E99" strokeWidth="1.5" />
                <rect x="14.5" y="12.5" width="7" height="5.5" rx="1.2" fill="#006E99" />
                <path d="M16 12.5v-1.6a2 2 0 0 1 4 0v1.6" fill="none" stroke="#006E99" strokeWidth="1.3" />
              </svg>
              <strong>Zabezpečený cloud</strong>
              <span>datové centrum Tier III</span>
              <b className="zl-stav">{hlavni === 'vypadek' ? '✕ výpadek' : hlavni === 'obnova' ? '↻ obnova ze zálohy' : '● v provozu'}</b>
              {/* Pruh je tu vždy (jen neviditelný), aby rámeček neměnil výšku; vnitřek se připojí s obnovou a animace začne znovu */}
              <span className={'zl-prubeh' + (hlavni === 'obnova' ? '' : ' zl-skryty')}>{hlavni === 'obnova' && <span></span>}</span>
            </div>

            <div className="zl-spoj" style={{ gridArea: 'c2' }}>
              <svg className="zl-cary" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M0 50C50 50 50 25 100 25" className="zl-podklad" vectorEffect="non-scaling-stroke" />
                <path d="M0 50C50 50 50 75 100 75" className="zl-podklad" vectorEffect="non-scaling-stroke" />
                <path d="M0 50C50 50 50 25 100 25" className={'zl-tok' + (prijima ? ' zl-tok-ted' : '')} stroke="#FF6633" vectorEffect="non-scaling-stroke" />
                <path d="M0 50C50 50 50 75 100 75" className={'zl-tok' + (prijima ? ' zl-tok-ted' : '')} stroke="#FF6633" vectorEffect="non-scaling-stroke" />
                <path d="M0 50C50 50 50 25 100 25" className={'zl-tok zl-tok-zpet' + (hlavni === 'obnova' ? ' zl-tok-ted' : '')} stroke="#0B6B52" vectorEffect="non-scaling-stroke" />
              </svg>
              {prijima && <><Zamek trida="zl-zamek zl-zamek-1" /><Zamek trida="zl-zamek zl-zamek-2" /></>}
            </div>

            {/* Telefon: rámečky jsou pod sebou a místo čar mezi nimi tlusté linky s putujícími tečkami (na počítači skryté) */}
            <span className={'zl-m zl-m1' + (hlavni === 'vypadek' ? ' zl-m-chyba' : '')} style={{ gridArea: 'm1' }}>
              <svg viewBox="0 0 20 34">
                <path d="M10 0V34" className="zl-m-podklad" />
                <path d="M10 0V34" className={'zl-m-tok' + (krok === 0 ? ' zl-m-ted' : '')} stroke="#006E99" />
              </svg>
              {hlavni === 'vypadek' && <span className="zl-m-krizek">✕</span>}
            </span>
            <span className="zl-m zl-m-vidlice" style={{ gridArea: 'v' }}>
              <svg viewBox="0 0 300 46" preserveAspectRatio="none">
                <path d="M150 0C150 26 75 20 75 46" className="zl-m-podklad" vectorEffect="non-scaling-stroke" />
                <path d="M150 0C150 26 225 20 225 46" className="zl-m-podklad" vectorEffect="non-scaling-stroke" />
                <path d="M150 0C150 26 75 20 75 46" className={'zl-m-tok' + (prijima ? ' zl-m-ted' : '')} stroke="#FF6633" vectorEffect="non-scaling-stroke" />
                <path d="M150 0C150 26 225 20 225 46" className={'zl-m-tok' + (prijima ? ' zl-m-ted' : '')} stroke="#FF6633" vectorEffect="non-scaling-stroke" />
                <path d="M150 0C150 26 75 20 75 46" className={'zl-m-tok zl-m-zpet' + (hlavni === 'obnova' ? ' zl-m-ted' : '')} stroke="#0B6B52" vectorEffect="non-scaling-stroke" />
              </svg>
              {prijima && <><Zamek trida="zl-m-zamek zl-m-zamek-1" /><Zamek trida="zl-m-zamek zl-m-zamek-2" /></>}
            </span>

            {[2, 3].map((l) => {
              const [text, druh] = stavZalohy(l)
              return (
                <div key={l} className={'zl-uzel zl-zaloha zl-' + druh + (krok === 2 ? ' zl-zvyraznit' : '')} style={{ gridArea: l === 2 ? 'd' : 'e' }}>
                  <em>Lokalita {l}<span className="zl-zeme"> · Česko</span></em>
                  <strong>Šifrovaná záloha</strong>
                  <b className="zl-stav">{text}</b>
                </div>
              )
            })}
          </div>

          <div className="zl-dny" aria-hidden="true">
            <div><span>Zálohy za posledních 14 dní</span><span>nejméně 1× denně</span></div>
            <div className="zl-dny-pas">
              {Array.from({ length: 14 }, (_, i) => (
                <span key={i} className={i === 13 && prijima ? 'zl-den zl-den-ted' : 'zl-den'}>{i === 13 && prijima ? '' : '✓'}</span>
              ))}
            </div>
          </div>

          {/* Všechny popisy kroků leží přes sebe a vidět je jen aktuální: panel má stále výšku nejdelšího a neposkakuje */}
          <div className="zl-popisek">
            {KROKY.map((k, i) => (
              <p key={k.nazev} className={i === krok ? undefined : 'zl-skryty'}>
                <span>Krok {i + 1}/4 · {k.nazev}</span>
                {k.text}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
