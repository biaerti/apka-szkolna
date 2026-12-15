// Pasek, poziomy, skrzynki i plecak w portalu ucznia (/uczen), projekt:
// docs/zadania-domowe-semestr2.md. Prawdziwe punkty i losowanie skrzynek liczy
// baza (migracja 0049: portal_xp, portal_otworz_skrzynke) - tu sa te same
// reguly tylko do pokazania ich uczniowi (ile doszlo do paska, ile brakuje).

/** Punkty za jedna lekcje: do 30 proporcjonalnie do wyniku, +10 za 100%. */
export const XP_ZA_LEKCJE = 30;
export const XP_PREMIA_100 = 10;
export const XP_ZA_FILM = 5;
/** Tyle punktow = jedna skrzynka. */
export const XP_NA_SKRZYNKE = 100;
/** Tyle punktow = jeden poziom. */
export const XP_NA_POZIOM = 150;

/** Punkty za wynik (0..1) - tak samo jak w portal_xp. */
export function xpZaWynik(wynik: number): number {
  if (!(wynik > 0)) return 0;
  const w = Math.min(1, wynik);
  return Math.round(XP_ZA_LEKCJE * w) + (w >= 1 ? XP_PREMIA_100 : 0);
}

/** Ile punktow doda nowa proba (liczy sie tylko poprawa najlepszego wyniku). */
export function xpZaProbe(nowy: number, najlepszyPrzed: number | null): number {
  return Math.max(0, xpZaWynik(nowy) - xpZaWynik(najlepszyPrzed ?? 0));
}

/** Gwiazdki z najlepszego wyniku: 3 = 100%, 2 = od 70%, 1 = zrobione. */
export function gwiazdki(najlepszy: number | null | undefined): 0 | 1 | 2 | 3 {
  if (najlepszy == null) return 0;
  if (najlepszy >= 1) return 3;
  if (najlepszy >= 0.7) return 2;
  return 1;
}

export const POZIOMY = [
  'Kropka',
  'Przecinek',
  'Średnik',
  'Dwukropek',
  'Pytajnik',
  'Wykrzyknik',
  'Cudzysłów',
  'Wielokropek',
  'Akapit',
  'Rozdział',
  'Książka',
  'Biblioteka',
  'Bestseller',
  'Mistrz pióra',
];

export function poziom(xp: number): { nr: number; nazwa: string; w: number; do: number; nastepny: string } {
  const nr = Math.floor(Math.max(0, xp) / XP_NA_POZIOM) + 1;
  const nazwa = (i: number) => POZIOMY[Math.min(i - 1, POZIOMY.length - 1)] + (i > POZIOMY.length ? ` ${i - POZIOMY.length + 1}` : '');
  return { nr, nazwa: nazwa(nr), w: Math.max(0, xp) % XP_NA_POZIOM, do: XP_NA_POZIOM, nastepny: nazwa(nr + 1) };
}

/** Pasek do nastepnej skrzynki. */
export function pasekSkrzynki(xp: number): { w: number; do: number } {
  return { w: Math.max(0, xp) % XP_NA_SKRZYNKE, do: XP_NA_SKRZYNKE };
}

export type RodzajNagrody = 'joker' | 'notatka' | 'plus' | 'podpowiedz' | 'lekcja';
export type ZawartoscSkrzynki = RodzajNagrody | 'pusta' | 'ciekawostka';

export const NAGRODY: Record<RodzajNagrody, { nazwa: string; opis: string; rzadkosc: string; kolor: string }> = {
  joker: { nazwa: 'Joker na kole', opis: 'Raz nie odpowiadasz, koło losuje kogoś innego.', rzadkosc: 'Rzadkie', kolor: '#f39a2d' },
  notatka: { nazwa: 'Notatka do wklejenia', opis: 'Raz nie przepisujesz notatki - dostajesz wydruk do wklejenia.', rzadkosc: 'Rzadkie', kolor: '#22a95b' },
  plus: { nazwa: 'Podwójny plus', opis: 'Następny plus z koła liczy się podwójnie.', rzadkosc: 'Bardzo rzadkie', kolor: '#2f7fd8' },
  podpowiedz: { nazwa: 'Podpowiedź na sprawdzianie', opis: 'Pan podpowie ci jedno całe zadanie na sprawdzianie.', rzadkosc: 'Legendarne', kolor: '#6c4bd8' },
  lekcja: { nazwa: 'Poprowadź lekcję', opis: 'Prowadzisz lekcję z tematu, który sam wybierzesz.', rzadkosc: 'Legendarne', kolor: '#c0362c' },
};

export const RODZAJE_NAGROD = Object.keys(NAGRODY) as RodzajNagrody[];

export function jestNagroda(z: string): z is RodzajNagrody {
  return z in NAGRODY;
}

/** Zarty na pusta skrzynke. */
export const PUSTE = [
  'Tylko kurz i jeden spinacz.',
  'Pusto. Ktoś tu był przed tobą?',
  'W środku tylko echo... echo... echo...',
  'Mały pająk mówi: „Zajęte”.',
  'Nic. Ale skrzynka pachnie nowością.',
  'Pusto, za to pasek ładuje się od nowa.',
  'Znalazłeś okruszek. Zjedz go na szczęście.',
  'Ta skrzynka ćwiczyła znikanie. Wyszło.',
];

export function zartNaPusta(los: () => number = Math.random): string {
  return PUSTE[Math.floor(los() * PUSTE.length) % PUSTE.length];
}

/** Stan ucznia z portal_postep. */
export interface PostepUcznia {
  xp: number;
  tygodnie: number;
  skrzynki_zdobyte: number;
  skrzynki_otwarte: number;
  ciekawostki_ze_skrzynek: number;
  wlaczone: boolean;
  nagrody: Array<{ id: string; rodzaj: RodzajNagrody; zdobyta_at: string; uzyta_at: string | null }>;
}

export function doOtwarcia(p: PostepUcznia | null): number {
  return p ? Math.max(0, p.skrzynki_zdobyte - p.skrzynki_otwarte) : 0;
}

/** Ile ciekawostek ma uczen: jedna za kazdy awans + te ze skrzynek. */
export function ileCiekawostek(p: PostepUcznia | null): number {
  if (!p) return 0;
  return poziom(p.xp).nr - 1 + p.ciekawostki_ze_skrzynek;
}

/** Nieuzyte nagrody policzone wg rodzaju. */
export function plecak(p: PostepUcznia | null): Array<{ rodzaj: RodzajNagrody; ile: number; od: string }> {
  const nieuzyte = (p?.nagrody ?? []).filter((n) => !n.uzyta_at);
  return RODZAJE_NAGROD.map((rodzaj) => {
    const te = nieuzyte.filter((n) => n.rodzaj === rodzaj);
    return { rodzaj, ile: te.length, od: te.map((n) => n.zdobyta_at).sort()[0] ?? '' };
  }).filter((x) => x.ile > 0);
}
