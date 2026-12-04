// Zkušební varianta úvodní stránky: živý úvod, řídicí panel plánovače a zálohy, pod nimi ostatní části úvodní stránky.
// Adresa /varianta-uvodu je skrytá (noindex, mimo menu, mapu webu a llms.txt). Popis: docs/varianta-uvodu.md
import ZivyUvod from '@/components/ZivyUvod'
import ZalohyDat from '@/components/ZalohyDat'
import MainPage from '@/components/pages/Main'

export default function MainVariantaPage() {
  return (
    <>
      <ZivyUvod />
      <ZalohyDat cislo="08" />
      <MainPage bezUvodu />
    </>
  )
}
