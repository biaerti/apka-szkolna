// Zestawy do quizu na zywo, po jednym na dzial (klucz = folder z materialyDzialow.ts).
// Przycisk "Quiz na żywo" pojawia sie na pasku "Po dziale", gdy dzial ma tu zestaw.

import type { PytanieGry } from '../../lib/gra';
import { PYTANIA as KLASA4_R3 } from './klasa4-rozdzial3';
import { PYTANIA as KLASA5_D3 } from './klasa5-dzial3';
import { PYTANIA as KLASA8_EGZAMIN } from './klasa8-egzamin';
import { PYTANIA as KLASA7_OPOWIESC } from './klasa7-opowiesc-wigilijna';

/** `prezentacja` = link do lekcji na projektor (np. na zastepstwo), pokazuje sie w zakladce Gra. */
export type ZestawGry = { tytul: string; pytania: PytanieGry[]; prezentacja?: string };

export const ZESTAWY_GIER: Record<string, ZestawGry> = {
  'klasa4-rozdzial3': { tytul: 'Rozdział III. Od pomysłu do działania', pytania: KLASA4_R3 },
  'klasa5-dzial3': { tytul: 'Dział 3. Ideały, autorytety, idole', pytania: KLASA5_D3 },
  'klasa8-egzamin': { tytul: 'Klasa 8. Przed egzaminem ósmoklasisty', pytania: KLASA8_EGZAMIN },
  'klasa7-opowiesc-wigilijna': {
    tytul: 'Klasa 7. „Opowieść wigilijna” - gatunek, problematyka, motywy',
    pytania: KLASA7_OPOWIESC,
    prezentacja: '/materialy/zastepstwa/7a-opowiesc-wigilijna.html',
  },
};
