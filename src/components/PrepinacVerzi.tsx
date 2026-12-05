// Přepínač verzí webu pro kolegy: dnešní web (1) a animovaná verze (2), u každé úvodní stránka a Integrace a API.
// Je jen na zkušební adrese (INDEXABLE je false, např. *.vercel.app), na aristotelos.com se nikdy neukáže.
// Plave dole uprostřed, takže nemění výšku částí. Popis: docs/varianta-uvodu.md
import Link from 'next/link'

// Stránky, které mají obě verze: [dnešní, animovaná]
export const STRANKY_VERZI = [
  { nazev: 'Úvod', verze: ['/', '/varianta-uvodu'] },
  { nazev: 'Integrace a API', verze: ['/integrace-a-api', '/varianta-integrace'] },
]
// Dočasně pro původní page.tsx, další commit ji odstraní
export const VERZE_UVODU = STRANKY_VERZI.flatMap((s) => s.verze).map((cesta) => ({ cesta }))
const NAZVY_VERZI = ['Dnešní web', 'Animovaná']

export default function PrepinacVerzi({ cesta }: { cesta: string }) {
  const stranka = STRANKY_VERZI.find((s) => s.verze.includes(cesta)) ?? STRANKY_VERZI[0]
  const verze = Math.max(0, stranka.verze.indexOf(cesta))
  return (
    <nav aria-label="Zkušební verze webu" className="pv">
      <span className="pv-skupina">
        <span className="pv-popis">Verze</span>
        {NAZVY_VERZI.map((nazev, i) => (
          <Link key={nazev} href={stranka.verze[i]} aria-current={i === verze ? 'page' : undefined} className="pv-odkaz">
            <span aria-hidden="true">{i + 1}</span>
            {nazev}
          </Link>
        ))}
      </span>
      <span className="pv-skupina">
        <span className="pv-popis">Stránka</span>
        {STRANKY_VERZI.map((s) => (
          <Link key={s.nazev} href={s.verze[verze]} aria-current={s === stranka ? 'true' : undefined} className="pv-odkaz pv-stranka">
            {s.nazev}
          </Link>
        ))}
      </span>
    </nav>
  )
}
