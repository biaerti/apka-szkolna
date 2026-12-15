// Mapa lekcji w portalu ucznia (/uczen): lekcje, ktore klasa juz miala w tym
// roku szkolnym (portal_lekcje, migracja 0049), po dzialach. Na mapie sa tylko
// lekcje, przy ktorych jest co robic w domu: cwiczenia z kart "Ćwiczymy razem"
// albo film. Najnowszy dzial na gorze, w dziale lekcje po kolei.

import { kluczZadania, maZadanie, notatkaLekcji, type LekcjaZadania, type SlajdZadania } from './zadaniaDomowe';

export interface LekcjaPortalu extends LekcjaZadania {
  dzial: string | null;
  kolejnosc: number;
  /** Uczen byl nieobecny na tej lekcji (frekwencja w apce). */
  nieobecny: boolean;
}

export interface WynikWpis {
  lekcja: string;
  punkty: number;
  maks: number;
}

export const kluczFilmu = (lekcjaId: string) => `film:${lekcjaId}`;

export function filmyLekcji(l: { slajdy: SlajdZadania[] }): string[] {
  return l.slajdy
    .filter((s): s is { kind: 'video'; videoId: string } => s.kind === 'video' && typeof (s as { videoId?: unknown }).videoId === 'string')
    .map((s) => s.videoId);
}

/** Czy lekcja trafia na mape. */
export function naMapie(l: LekcjaPortalu): boolean {
  return maZadanie(l) || filmyLekcji(l).length > 0;
}

export function najlepszyWynik(wyniki: WynikWpis[], klucz: string): number | null {
  let best: number | null = null;
  for (const w of wyniki) {
    if (w.lekcja !== klucz || w.maks <= 0) continue;
    const r = w.punkty / w.maks;
    if (best === null || r > best) best = r;
  }
  return best;
}

export interface StanLekcji {
  lekcja: LekcjaPortalu;
  cwiczenia: boolean;
  filmy: string[];
  notatka: string | null;
  najlepszy: number | null;
  film: boolean;
  /** Zrobione: cwiczenia (gdy sa) albo obejrzany film (gdy cwiczen nie ma). */
  zrobiona: boolean;
}

export function stanLekcji(l: LekcjaPortalu, wyniki: WynikWpis[]): StanLekcji {
  const cwiczenia = maZadanie(l);
  const najlepszy = najlepszyWynik(wyniki, kluczZadania(l.lekcja_id));
  const film = wyniki.some((w) => w.lekcja === kluczFilmu(l.lekcja_id));
  return {
    lekcja: l,
    cwiczenia,
    filmy: filmyLekcji(l),
    notatka: notatkaLekcji(l),
    najlepszy,
    film,
    zrobiona: cwiczenia ? najlepszy !== null : film,
  };
}

export interface DzialMapy {
  nazwa: string;
  lekcje: StanLekcji[];
  zrobione: number;
}

const nazwaDzialu = (d: string | null) => (d && d.trim() ? d.trim() : 'Inne lekcje');

/** Dzialy od najnowszego, lekcje w dziale po kolei. */
export function mapa(lekcje: LekcjaPortalu[], wyniki: WynikWpis[]): DzialMapy[] {
  const grupy = new Map<string, LekcjaPortalu[]>();
  for (const l of [...lekcje].filter(naMapie).sort((a, b) => a.kolejnosc - b.kolejnosc)) {
    const n = nazwaDzialu(l.dzial);
    if (!grupy.has(n)) grupy.set(n, []);
    grupy.get(n)!.push(l);
  }
  const ostatnia = (ls: LekcjaPortalu[]) => Math.max(...ls.map((l) => l.data ?? '').map((d) => (d ? Date.parse(d) : 0)));
  return [...grupy.entries()]
    .sort((a, b) => ostatnia(b[1]) - ostatnia(a[1]) || b[1][0].kolejnosc - a[1][0].kolejnosc)
    .map(([nazwa, ls]) => {
      const stany = ls.map((l) => stanLekcji(l, wyniki));
      return { nazwa, lekcje: stany, zrobione: stany.filter((s) => s.zrobiona).length };
    });
}

/**
 * Jedna lekcja "Zrób teraz": najnowsza niezrobiona (nieobecnosc ma pierwszenstwo
 * w obrebie tej samej daty), a gdy wszystko zrobione - najslabszy wynik ponizej 100%.
 */
export function zrobTeraz(lekcje: LekcjaPortalu[], wyniki: WynikWpis[]): StanLekcji | null {
  const stany = lekcje.filter(naMapie).map((l) => stanLekcji(l, wyniki));
  const nowsza = (a: StanLekcji, b: StanLekcji) =>
    (b.lekcja.data ?? '').localeCompare(a.lekcja.data ?? '') ||
    Number(b.lekcja.nieobecny) - Number(a.lekcja.nieobecny) ||
    b.lekcja.kolejnosc - a.lekcja.kolejnosc;
  const niezrobione = stany.filter((s) => !s.zrobiona).sort(nowsza);
  if (niezrobione.length) return niezrobione[0];
  const doPoprawy = stany.filter((s) => s.cwiczenia && (s.najlepszy ?? 0) < 1).sort((a, b) => (a.najlepszy ?? 0) - (b.najlepszy ?? 0) || nowsza(a, b));
  return doPoprawy[0] ?? null;
}
