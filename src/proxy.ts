// Zkušební web: kdo si v hlavičce zvolí animovanou verzi (cookie verze-webu=animovana, PrepinacVerzi.tsx),
// dostane na adresách / a /integrace-a-api jejich animované varianty. Adresa v prohlížeči zůstává stejná,
// takže menu, logo i odkazy vedou dál do zvolené verze. Na aristotelos.com (INDEXABLE) se nic nepřepisuje.
// Popis: docs/varianta-uvodu.md
import { NextResponse, type NextRequest } from 'next/server'
import { INDEXABLE } from '@/lib/site'

const VARIANTY: Record<string, string> = { '/': '/varianta-uvodu', '/integrace-a-api': '/varianta-integrace' }

export function proxy(request: NextRequest) {
  const cil = VARIANTY[request.nextUrl.pathname]
  if (!INDEXABLE && cil && request.cookies.get('verze-webu')?.value === 'animovana') {
    const url = request.nextUrl.clone()
    url.pathname = cil
    return NextResponse.rewrite(url)
  }
  return NextResponse.next()
}

// Proxy běží jen pro dvě adresy a jen u těch, kdo mají zvolenou animovanou verzi
export const config = {
  matcher: [
    { source: '/', has: [{ type: 'cookie', key: 'verze-webu', value: 'animovana' }] },
    { source: '/integrace-a-api', has: [{ type: 'cookie', key: 'verze-webu', value: 'animovana' }] },
  ],
}
