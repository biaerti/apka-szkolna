// Zestawy do quizu na zywo, po jednym na dzial (klucz = folder z materialyDzialow.ts).
// Przycisk "Quiz na żywo" pojawia sie na pasku "Po dziale", gdy dzial ma tu zestaw.

import type { PytanieGry } from '../../lib/gra';
import { PYTANIA as KLASA4_R3 } from './klasa4-rozdzial3';
import { PYTANIA as KLASA5_D3 } from './klasa5-dzial3';
import { PYTANIA as KLASA5_D3_POWTORKA } from './klasa5-dzial3-powtorka';
import { PYTANIA as KLASA8_EGZAMIN } from './klasa8-egzamin';
import { PYTANIA as KLASA7_OPOWIESC } from './klasa7-opowiesc-wigilijna';
import { PYTANIA as KLASA6B_GRUDZIEN } from './klasa6b-grudzien';
import { PYTANIA as KLASA5_DZIALY_1_3 } from './klasa5-dzialy1-3';
import { PYTANIA as KLASA7B_HISTORIA } from './klasa7b-historia';
import { PYTANIA as KLASA6A_GRUDZIEN } from './klasa6a-grudzien';
import { PYTANIA as KLASA4C_LEGENDY } from './klasa4c-legendy-wigilia';

/** `prezentacja` = link do lekcji na projektor (np. na zastepstwo), pokazuje sie w zakladce Gra. */
export type ZestawGry = { tytul: string; pytania: PytanieGry[]; prezentacja?: string };

export const ZESTAWY_GIER: Record<string, ZestawGry> = {
  'klasa4-rozdzial3': { tytul: 'Rozdział III. Od pomysłu do działania', pytania: KLASA4_R3 },
  'klasa4c-legendy-wigilia': { tytul: 'Klasa 4C. Legendy (Lech, Piast, Wars i Sawa) i Wigilia', pytania: KLASA4C_LEGENDY },
  'klasa5-dzial3': { tytul: 'Dział 3. Ideały, autorytety, idole', pytania: KLASA5_D3 },
  // <folder>-powtorka = wyjasnienie na slajdzie przed kazdym tematem (pole `temat`), osobny przycisk w pasku "Po dziale".
  'klasa5-dzial3-powtorka': { tytul: 'Klasa 5. Powtórka działu 3 - wyjaśnienie i pytania', pytania: KLASA5_D3_POWTORKA },
  'klasa8-egzamin': { tytul: 'Klasa 8. Przed egzaminem ósmoklasisty', pytania: KLASA8_EGZAMIN },
  'klasa7-opowiesc-wigilijna': {
    tytul: 'Klasa 7. „Opowieść wigilijna” - gatunek, problematyka, motywy',
    pytania: KLASA7_OPOWIESC,
    prezentacja: '/materialy/zastepstwa/7a-opowiesc-wigilijna.html',
  },
  'klasa6a-grudzien': { tytul: 'Klasa 6A. Dział 2, charakterystyka, bajki i dział 3', pytania: KLASA6A_GRUDZIEN },
  'klasa6b-grudzien': { tytul: 'Klasa 6B. Zaimki, telewizja, telefon, bajki Krasickiego', pytania: KLASA6B_GRUDZIEN },
  'klasa7b-historia': { tytul: 'Klasa 7B, historia. XIX wiek: rozdziały I-IV „Wczoraj i dziś 7”', pytania: KLASA7B_HISTORIA },
  'klasa5-dzialy1-3': { tytul: 'Klasa 5. Powtórka działów 1-3 i „Lew, czarownica i stara szafa”', pytania: KLASA5_DZIALY_1_3 },
};
