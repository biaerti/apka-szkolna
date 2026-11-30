// Terminowosc w kursie "Polski krok po kroku" (Bartek, 2026-11-30): pasek do
// piatki za lekcje zrobione w terminie i minus za kazde 3 spoznienia.
// Termin lekcji = niedziela przed nastepna lekcja (terminLekcji). Liczy sie
// pierwsza skonczona proba (zapis wyniku), niezaleznie od punktow.
// Lekcja niezrobiona po terminie to tez spoznienie - do czasu, az ja zrobi.

import { DYKTANDA, type DyktandoLekcja } from '../data/dyktanda';
import { toDateKey } from './dates';
import { terminLekcji } from './dyktandoPostepy';

/** Ile lekcji w terminie daje piatke (z 10 w kursie). */
export const DO_PIATKI = 8;
/** Co tyle spoznien - minus. */
export const SPOZNIEN_NA_MINUS = 3;

export type StanTerminu = 'naCzas' | 'spozniona' | 'brak' | 'trwa' | 'przyszla';

export interface TerminLekcji {
  lekcja: DyktandoLekcja;
  termin: string;
  stan: StanTerminu;
}

export interface Terminowosc {
  lekcje: TerminLekcji[];
  naCzas: number;
  /** Zrobione po terminie + niezrobione po terminie. */
  spoznienia: number;
  minusy: number;
  piatka: boolean;
  /** Czy piatka jest jeszcze do zdobycia (zostalo dosc lekcji przed terminem). */
  piatkaMozliwa: boolean;
  /** Ile spoznien do kolejnego minusa. */
  doMinusa: number;
}

export function terminowosc(
  proby: Array<{ lekcja: string; created_at: string }>,
  dzis: string,
  lekcje: DyktandoLekcja[] = DYKTANDA,
): Terminowosc {
  const posortowane = [...lekcje].sort((a, b) => a.nr - b.nr);
  const lista: TerminLekcji[] = posortowane.map((lekcja) => {
    const termin = terminLekcji(lekcja, posortowane);
    const daty = proby.filter((p) => p.lekcja === lekcja.id).map((p) => toDateKey(new Date(p.created_at))).sort();
    const pierwsza = daty[0];
    let stan: StanTerminu;
    if (pierwsza) stan = pierwsza <= termin ? 'naCzas' : 'spozniona';
    else if (lekcja.od > dzis) stan = 'przyszla';
    else stan = termin < dzis ? 'brak' : 'trwa';
    return { lekcja, termin, stan };
  });
  const naCzas = lista.filter((l) => l.stan === 'naCzas').length;
  const spoznienia = lista.filter((l) => l.stan === 'spozniona' || l.stan === 'brak').length;
  const otwarteSzanse = lista.filter((l) => l.stan === 'trwa' || l.stan === 'przyszla').length;
  return {
    lekcje: lista,
    naCzas,
    spoznienia,
    minusy: Math.floor(spoznienia / SPOZNIEN_NA_MINUS),
    piatka: naCzas >= DO_PIATKI,
    piatkaMozliwa: naCzas + otwarteSzanse >= DO_PIATKI,
    doMinusa: SPOZNIEN_NA_MINUS - (spoznienia % SPOZNIEN_NA_MINUS),
  };
}
