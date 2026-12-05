import { VERZE_WEBU } from '@/lib/site'

// Aktuální verze webu pro otevřené stránky (HlidacVerze.tsx). Vzniká při sestavení, takže vždy patří
// k právě nasazené verzi. Popis: docs/nasazeni-a-kontroly.md
export const dynamic = 'force-static'

export function GET() {
  return Response.json({ verze: VERZE_WEBU })
}
