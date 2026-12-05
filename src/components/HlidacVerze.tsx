'use client'

// Otevřená stránka a nová verze webu: každou minutu (jen když je záložka vidět) a hned po návratu do záložky
// se zeptá na /verze.json. Když už běží jiné nasazení, než ze kterého stránka je, sama se obnoví a vrátí
// návštěvníka na stejné místo. Rozepsaný formulář se přitom ztratí (rozhodnutí obchodu, prosinec 2026).
// Pojistka: na stejnou novou verzi se obnoví jen jednou, aby se stránka nikdy neobnovovala dokola.
// Popis: docs/nasazeni-a-kontroly.md
import { useEffect } from 'react'

const KAZDYCH_MS = 60_000
const POZICE = 'aristotelos-pozice-po-obnove'
const OBNOVENO_NA = 'aristotelos-obnoveno-na-verzi'

function obnov(nova: string) {
  try {
    if (sessionStorage.getItem(OBNOVENO_NA) === nova) return
    sessionStorage.setItem(OBNOVENO_NA, nova)
    sessionStorage.setItem(POZICE, String(Math.round(window.scrollY)))
  } catch {
    // bez sessionStorage (soukromé okno, zakázané úložiště) raději neobnovovat, nešlo by hlídat opakování
    return
  }
  window.location.reload()
}

export default function HlidacVerze({ verze }: { verze: string }) {
  useEffect(() => {
    if (!verze) return

    // Po obnově vrátit návštěvníka tam, kde byl
    try {
      const pozice = sessionStorage.getItem(POZICE)
      if (pozice !== null) {
        sessionStorage.removeItem(POZICE)
        window.scrollTo(0, Number(pozice))
      }
    } catch {}

    let bezi = false
    const zkontroluj = async () => {
      if (bezi || document.visibilityState !== 'visible') return
      bezi = true
      try {
        const odpoved = await fetch('/verze.json', { cache: 'no-store' })
        const nova = odpoved.ok ? ((await odpoved.json()) as { verze?: string }).verze : ''
        if (nova && nova !== verze) obnov(nova)
      } catch {
        // bez připojení nic, zkusí se to příště
      } finally {
        bezi = false
      }
    }

    const casovac = window.setInterval(zkontroluj, KAZDYCH_MS)
    const priNavratu = () => { if (document.visibilityState === 'visible') zkontroluj() }
    // Návrat tlačítkem Zpět ze stránky mimo web (stránka obnovená z paměti prohlížeče)
    const priZobrazeni = (e: PageTransitionEvent) => { if (e.persisted) zkontroluj() }
    document.addEventListener('visibilitychange', priNavratu)
    window.addEventListener('pageshow', priZobrazeni)
    return () => {
      window.clearInterval(casovac)
      document.removeEventListener('visibilitychange', priNavratu)
      window.removeEventListener('pageshow', priZobrazeni)
    }
  }, [verze])

  return null
}
