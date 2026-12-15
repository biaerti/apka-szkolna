// Zestawy do quizu na zywo, po jednym na dzial (klucz = folder z materialyDzialow.ts).
// Przycisk "Quiz na żywo" pojawia sie na pasku "Po dziale", gdy dzial ma tu zestaw.

import type { PytanieGry } from '../../lib/gra';
import { PYTANIA as KLASA4_R3 } from './klasa4-rozdzial3';
import { PYTANIA as KLASA5_D3 } from './klasa5-dzial3';
import { PYTANIA as KLASA8_EGZAMIN } from './klasa8-egzamin';

export type ZestawGry = { tytul: string; pytania: PytanieGry[] };

export const ZESTAWY_GIER: Record<string, ZestawGry> = {
  'klasa4-rozdzial3': { tytul: 'Rozdział III. Od pomysłu do działania', pytania: KLASA4_R3 },
  'klasa5-dzial3': { tytul: 'Dział 3. Ideały, autorytety, idole', pytania: KLASA5_D3 },
  'klasa8-egzamin': { tytul: 'Klasa 8. Przed egzaminem ósmoklasisty', pytania: KLASA8_EGZAMIN },
};
