// Zkušební varianta úvodní stránky: živý úvod a řídicí panel plánovače, pod nimi ostatní části úvodní stránky.
// Adresa /varianta-uvodu je skrytá (noindex, mimo menu, mapu webu a llms.txt). Popis: docs/varianta-uvodu.md
import ZivyUvod from '@/components/ZivyUvod'
import MainPage from '@/components/pages/Main'

export default function MainVariantaPage() {
  return (
    <>
      <ZivyUvod />
      <MainPage bezUvodu />
    </>
  )
}
