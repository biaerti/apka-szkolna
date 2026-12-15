// Cwiczenia "Ćwiczymy razem" dla klasy 4, rozdzial IV "Nasze korzenie"
// (src/data/textbook4rozdzial4.ts). Przyklady wlasne - inne niz w filmach
// (filmiki/legenda ... podsumowanie4-dzial4) i w kole.
// Zapis jak w cwiczenia4.ts: [[odp]], [[?otwarta]], {{a|*b}} albo wybor(...).

import type { Cwiczenie } from './cwiczenia';
import { wybor } from './cwiczeniaKlocki';

const ELEMENTY = ['realistyczny', 'fantastyczny', 'historyczny'];
const LEGENDA_BASN = ['legenda', 'baśń'];
const ZNACZENIA = ['opowieść', 'mapa', 'sławny'];

export const CWICZENIA4_ROZDZIAL4: Cwiczenie[] = [
  // ---------- 41. Legenda ----------
  {
    id: 'k4-legenda-elementy',
    typ: 'luki',
    tytul: 'Jaki to element legendy?',
    polecenie: 'Mogło się zdarzyć, nie mogło czy to prawdziwe miejsce albo osoba?',
    naglowki: ['element legendy', 'jaki?'],
    naRaz: 5,
    przyklady: [
      `Rybak łowi ryby w Wiśle. | ${wybor(ELEMENTY, 'realistyczny')}`,
      `Złota kaczka mówi ludzkim głosem. | ${wybor(ELEMENTY, 'fantastyczny')}`,
      `Akcja dzieje się w Poznaniu. | ${wybor(ELEMENTY, 'historyczny')}`,
      `Koziołki z ratusza same się trykają. | ${wybor(ELEMENTY, 'fantastyczny')}`,
      `Kucharz przypala pieczeń na uczcie. | ${wybor(ELEMENTY, 'realistyczny')}`,
      `Król Bolesław Chrobry jedzie przez las. | ${wybor(ELEMENTY, 'historyczny')}`,
      `Diabeł Boruta pilnuje skarbu. | ${wybor(ELEMENTY, 'fantastyczny')}`,
      `Kupiec wiezie sól na wozie. | ${wybor(ELEMENTY, 'realistyczny')}`,
      `Akcja dzieje się w Malborku. | ${wybor(ELEMENTY, 'historyczny')}`,
      `Kwiat paproci świeci w nocy jak latarnia. | ${wybor(ELEMENTY, 'fantastyczny')}`,
      `Dzieci zbierają chrust w lesie. | ${wybor(ELEMENTY, 'realistyczny')}`,
      `Królowa Jadwiga oddaje klejnoty. | ${wybor(ELEMENTY, 'historyczny')}`,
    ],
  },
  {
    id: 'k4-legenda-czy-basn',
    typ: 'luki',
    tytul: 'Legenda czy baśń?',
    polecenie: 'Legenda: prawdziwe miejsce. Baśń: „za górami, za lasami”.',
    naglowki: ['początek opowieści', 'co to?'],
    naRaz: 5,
    przyklady: [
      `Dawno temu w Gdańsku żył bursztynnik, który... | ${wybor(LEGENDA_BASN, 'legenda')}`,
      `Za siedmioma górami mieszkała królewna... | ${wybor(LEGENDA_BASN, 'baśń')}`,
      `Skąd wzięła się nazwa Częstochowy? Podobno... | ${wybor(LEGENDA_BASN, 'legenda')}`,
      `Był sobie ubogi szewczyk, który miał trzech synów... | ${wybor(LEGENDA_BASN, 'baśń')}`,
      `Dlaczego hejnał z wieży Mariackiej się urywa? | ${wybor(LEGENDA_BASN, 'legenda')}`,
      `W pewnym królestwie żyła zła macocha... | ${wybor(LEGENDA_BASN, 'baśń')}`,
      `W kopalni w Wieliczce znaleziono pierścień Kingi... | ${wybor(LEGENDA_BASN, 'legenda')}`,
      `W dalekim kraju żył smok o trzech głowach... | ${wybor(LEGENDA_BASN, 'baśń')}`,
      `Na Wawelu w Krakowie ukryty jest skarb... | ${wybor(LEGENDA_BASN, 'legenda')}`,
      `Młynarz zostawił synom młyn, osła i kota... | ${wybor(LEGENDA_BASN, 'baśń')}`,
    ],
  },
  {
    id: 'k4-legenda-znaczenia',
    typ: 'luki',
    tytul: 'Które znaczenie słowa „legenda”?',
    polecenie: 'Opowieść, objaśnienie mapy czy ktoś sławny?',
    naglowki: ['zdanie', 'znaczenie'],
    naRaz: 5,
    przyklady: [
      `Babcia zna legendę o złotej kaczce. | ${wybor(ZNACZENIA, 'opowieść')}`,
      `Z legendy wiem, że linia to rzeka. | ${wybor(ZNACZENIA, 'mapa')}`,
      `Ten bramkarz to żywa legenda klubu. | ${wybor(ZNACZENIA, 'sławny')}`,
      `Sprawdź w legendzie, co znaczy kropka. | ${wybor(ZNACZENIA, 'mapa')}`,
      `Legenda o Lechu mówi o Gnieźnie. | ${wybor(ZNACZENIA, 'opowieść')}`,
      `Przyjechała legenda polskiego rocka. | ${wybor(ZNACZENIA, 'sławny')}`,
      `W legendzie jest znak schroniska. | ${wybor(ZNACZENIA, 'mapa')}`,
      `Dziadek zna legendy o naszym mieście. | ${wybor(ZNACZENIA, 'opowieść')}`,
      `Ta tenisistka to żywa legenda. | ${wybor(ZNACZENIA, 'sławny')}`,
    ],
  },
];
