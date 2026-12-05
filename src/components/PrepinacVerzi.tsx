// Přepínač verzí úvodní stránky pro kolegy: dnešní úvod (/) a varianta s živým úvodem a zálohami (/varianta-uvodu).
// Je jen na zkušební adrese (INDEXABLE je false, např. *.vercel.app), na aristotelos.com se nikdy neukáže.
// Plave dole uprostřed, takže nemění výšku částí. Popis: docs/varianta-uvodu.md
import Link from 'next/link'

export const VERZE_UVODU = [
  { cesta: '/', cislo: '1', nazev: 'Dnešní web' },
  { cesta: '/varianta-uvodu', cislo: '2', nazev: 'Živý úvod a zálohy' },
]

export default function PrepinacVerzi({ cesta }: { cesta: string }) {
  return (
    <nav aria-label="Zkušební verze úvodní stránky" className="pv">
      <span className="pv-popis">Verze</span>
      {VERZE_UVODU.map((v) => (
        <Link key={v.cesta} href={v.cesta} aria-current={v.cesta === cesta ? 'page' : undefined} className="pv-odkaz">
          <span aria-hidden="true">{v.cislo}</span>
          {v.nazev}
        </Link>
      ))}
    </nav>
  )
}
