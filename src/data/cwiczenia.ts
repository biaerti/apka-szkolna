// Rejestr cwiczen do slajdu "Ćwiczymy razem" (kind: 'cwiczenie'). Slajd
// trzyma tylko id, a tresc zyje tutaj - jak filmiki i czytanki - zeby
// poprawka przykladu nie wymagala odswiezania lekcji w bazie.
//
// Bartek (2026-10-13): na prezentacji brakowalo zadan robionych wspolnie, na
// wielu przykladach naraz, z "Sprawdź". Dwa typy:
// - `luki`: lista przykladow ze znacznikami z src/lib/cwiczenia.ts
//   ([[odp]], [[?otwarta]], {{a|*b}}), pokazywana stronami po `naRaz`,
// - `tabela`: odmiana (przypadki, osoby) - wiersze x kolumny, w kazdej
//   komorce tekst podany albo luka; "Następny wyraz" przewija zestaw.

import { CWICZENIA4 } from './cwiczenia4';
import { CWICZENIA4_ROZDZIAL3 } from './cwiczenia4rozdzial3';
import { CWICZENIA4_ROZDZIAL4 } from './cwiczenia4rozdzial4';
import { CWICZENIA5 } from './cwiczenia5';
import { CWICZENIA5_DZIAL3 } from './cwiczenia5dzial3';

export interface CwiczenieLuki {
  id: string;
  typ: 'luki';
  tytul: string;
  polecenie: string;
  przyklady: string[];
  /**
   * Naglowki kolumn, gdy przyklady sa podzielone " | " na komorki - wtedy
   * cwiczenie rysuje sie jako rowna tabela (np. wyraz / synonim / antonim).
   */
  naglowki?: string[];
  /** Ile przykladow na jednym ekranie (domyslnie 6). */
  naRaz?: number;
  /** Krotkie przyklady w dwoch tabelach obok siebie (np. "kot | [[koty]]"). */
  kolumny?: 1 | 2;
  /** Luki sprawdzane z wielkoscia liter (cwiczenia o wielkiej literze). */
  wielkoscLiter?: boolean;
  /**
   * Wybory {{a|b|c}} jako lista rozwijana zamiast rzedu przyciskow - gdy w
   * wierszu sa dwa wybory po kilka opcji (np. pytanie, potem czesc mowy).
   */
  rozwijane?: boolean;
  /** Regula do zadania - przycisk "Info" obok "Sprawdź" (nauczyciel pokazuje ja przed sprawdzaniem). */
  info?: string;
  /** Po tej karcie uczniowie robia sami zadanie z karty pracy, np. "zad. 3" - znaczek w rogu slajdu. */
  samodzielnie?: string;
}

export interface CwiczenieTabela {
  id: string;
  typ: 'tabela';
  tytul: string;
  polecenie: string;
  /** Naglowki wierszy: [nazwa, podpowiedz], np. ['Dopełniacz', 'kogo? czego? (nie ma)']. */
  wiersze: Array<[string, string]>;
  kolumny: string[];
  /** Kazdy wyraz to osobny zestaw: komorki[wiersz][kolumna] w znacznikach. */
  wyrazy: Array<{ haslo: string; komorki: string[][] }>;
  /** Jak w CwiczenieLuki. */
  info?: string;
  samodzielnie?: string;
}

export type Cwiczenie = CwiczenieLuki | CwiczenieTabela;

export const CWICZENIA: Cwiczenie[] = [...CWICZENIA4, ...CWICZENIA4_ROZDZIAL3, ...CWICZENIA4_ROZDZIAL4, ...CWICZENIA5, ...CWICZENIA5_DZIAL3];

export function cwiczenieById(id: string): Cwiczenie | undefined {
  return CWICZENIA.find((c) => c.id === id);
}
