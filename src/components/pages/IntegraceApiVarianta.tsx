// Zkušební varianta stránky Integrace a API: animovaný úvod se stromem napojení, pod ním ostatní části stránky.
// Patří k druhé (animované) verzi webu spolu s /varianta-uvodu. Adresa /varianta-integrace je skrytá
// (noindex, mimo menu, mapu webu a llms.txt). Popis: docs/varianta-uvodu.md
import IntegraceZivyUvod from '@/components/IntegraceZivyUvod'
import IntegraceApiPage from '@/components/pages/IntegraceApi'

export default function IntegraceApiVariantaPage() {
  return (
    <>
      <IntegraceZivyUvod />
      <IntegraceApiPage bezUvodu />
    </>
  )
}
