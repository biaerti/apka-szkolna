// Quiz na zywo (jak Kahoot): typy pytan, wersja publiczna dla telefonu i punkty.
// Punkty liczy apka nauczyciela po zamknieciu pytania - poprawne odpowiedzi nie
// trafiaja do bazy (telefon ucznia dostaje tylko liczbe kafelkow albo pole do pisania).
// Odpowiedzi otwarte ocenia AI (api/gra-ocen.ts), nauczyciel moze to poprawic.

export type PytanieGry = (
  /** Jednokrotny wybor: `ok` = indeks poprawnej odpowiedzi (od 0). */
  | { typ: 'jeden'; t: string; o: string[]; ok: number; czas?: number; dlaczego?: string }
  /** Wielokrotny wybor: `ok` = indeksy wszystkich poprawnych. */
  | { typ: 'wiele'; t: string; o: string[]; ok: number[]; czas?: number; dlaczego?: string }
  /** Krotka odpowiedz wpisywana: musi pasowac do jednej z wersji (wielkosc liter, kropka i slowa powtorzone z pytania bez znaczenia, ogonki tak). */
  | { typ: 'krotka'; t: string; ok: string[]; czas?: number; dlaczego?: string }
  /** Odpowiedz wlasnymi slowami, ocenia AI wg wzoru i kryteriow. */
  | { typ: 'otwarta'; t: string; wzor: string; kryteria: string; maks: number; czas?: number }
) & {
  /** Powtorka z wyjasnieniem: id przypomnienia (src/data/przypomnienia.ts), ktore nauczyciel omawia PRZED tym pytaniem. */
  temat?: string;
};

export type TypPytania = PytanieGry['typ'];

/** To, co widzi telefon ucznia (zapisane w gra_sesje.pytania). */
/** Po zamknieciu pytania dochodzi `poprawna` (tekst dla telefonu ucznia: dobra odpowiedz albo wzor)
 *  i `dlaczego` - krotkie wyjasnienie, gdy zestaw je ma, a nauczyciel ich nie wylaczyl.
 *  `tablica` = nauczyciel omawia juz nastepny temat (telefon: "Patrz na tablicę"). */
export type PytaniePubliczne = { typ: TypPytania; czas: number; n?: number; t?: string; poprawna?: string; dlaczego?: string; tablica?: string };

/** Odpowiedz ucznia (gra_odpowiedzi.odpowiedz). */
export type OdpowiedzGry = { wybor: number } | { wybor: number[] } | { tekst: string };

export type StanOceny = 'dobrze' | 'czesciowo' | 'zle';
export type Ocena = { stan: StanOceny; dlaczego?: string; ai?: number };

export const MAKS_PUNKTOW = 1000;
export const KOLORY_KAFLI = ['#e5484d', '#3e7bfa', '#e8a317', '#2f9e5b'] as const;
export const LITERY = ['A', 'B', 'C', 'D'] as const;

export const NAZWY_TYPOW: Record<TypPytania, string> = {
  jeden: 'jednokrotny wybór',
  wiele: 'wielokrotny wybór',
  krotka: 'wpisz odpowiedź',
  otwarta: 'odpowiedź własnymi słowami',
};

export function czasPytania(p: PytanieGry): number {
  if (p.czas) return p.czas;
  if (p.typ === 'otwarta') return 90;
  if (p.typ === 'jeden') return 20;
  return 30;
}

/** Czas wybrany przy starcie gry nadpisuje czas z zestawu (0 = jak w zestawie). Otwarte maja osobny czas. */
export function zCzasem(p: PytanieGry, u: { czasZamkniete: number; czasOtwarte: number }): PytanieGry {
  const czas = p.typ === 'otwarta' ? u.czasOtwarte : u.czasZamkniete;
  return czas > 0 ? { ...p, czas } : p;
}

/** Poprawna odpowiedz do pokazania po pytaniu (tablica i telefon). Otwarte - wzor. */
export function poprawnaOdpowiedz(p: PytanieGry): string {
  if (p.typ === 'jeden') return `${LITERY[p.ok]}: ${p.o[p.ok]}`;
  if (p.typ === 'wiele') return p.ok.map((i) => `${LITERY[i]}: ${p.o[i]}`).join(' · ');
  if (p.typ === 'krotka') return p.ok[0];
  return p.wzor;
}

/** Gra bez wyjasnien na telefonach (ustawienie na starcie). */
export function bezWyjasnien(p: PytanieGry): PytanieGry {
  if (p.typ === 'otwarta' || !p.dlaczego) return p;
  const { dlaczego: _, ...reszta } = p;
  return reszta as PytanieGry;
}

/** Wersja publiczna po zamknieciu pytania: poprawna odpowiedz i wyjasnienie (jesli jest). */
export function poWynikach(p: PytanieGry): PytaniePubliczne {
  const pub: PytaniePubliczne = { ...publiczne(p), poprawna: poprawnaOdpowiedz(p) };
  if (p.typ !== 'otwarta' && p.dlaczego) pub.dlaczego = p.dlaczego;
  return pub;
}

export function publiczne(p: PytanieGry): PytaniePubliczne {
  const czas = czasPytania(p);
  if (p.typ === 'jeden' || p.typ === 'wiele') return { typ: p.typ, czas, n: p.o.length };
  return { typ: p.typ, czas, t: p.t };
}

/** Porownanie krotkich odpowiedzi: bez wielkosci liter, spacji na brzegach i kropki na koncu. Ogonki sie licza (ó/u!). */
export function normalizuj(tekst: string): string {
  return tekst
    .normalize('NFC')
    .toLowerCase()
    .replace(/[„”"'«»]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[.!?,;:]+$/, '')
    .trim();
}

/** Slowa, ktore uczniowie dopisuja do dobrej odpowiedzi („był biały”, „to Lech”). Bez „nie” - zmienia sens. */
const DODATKOWE = new Set(['to', 'jest', 'był', 'była', 'było', 'były', 'są', 'kolor', 'koloru', 'robi', 'robił', 'nazywa', 'się', 'nazywał', 'nazywała', 'od', 'o', 'w', 'na', 'nad', 'do']);
/** Tylko po spacjach i bez interpunkcji na brzegach slowa: kropki w dacie „9.11.2026” dalej sie licza. */
const slowa = (tekst: string): string[] => normalizuj(tekst).split(' ').map((s) => s.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '')).filter(Boolean);

/** Krotka odpowiedz: dokladnie jedna z wersji albo wersja + slowa powtorzone z pytania („koła do wozów”).
 *  Literowki nadal sa bledem. Przy pytaniu „X czy Y” slow z pytania nie pomijamy (uczen wpisalby oba). */
export function pasujeKrotka(pytanie: string, wersje: string[], tekst: string): boolean {
  const n = normalizuj(tekst);
  if (wersje.some((w) => normalizuj(w) === n)) return true;
  const zPytania = slowa(pytanie);
  const pomijalne = new Set([...DODATKOWE, ...(zPytania.includes('czy') ? [] : zPytania)]);
  pomijalne.delete('nie');
  const odp = slowa(tekst);
  return wersje.some((w) => {
    const wzor = slowa(w);
    if (wzor.length === 0) return false;
    // Wersja musi stac w odpowiedzi w calosci, a reszta slow ma byc bez znaczenia.
    return odp.some((_, i) => wzor.every((s, j) => odp[i + j] === s) && odp.every((s, j) => (j >= i && j < i + wzor.length) || pomijalne.has(s)));
  });
}

/** Premia za szybkosc jak w Kahoocie: od 1000 (od razu) do 500 (na ostatnia sekunde). */
function zaCzas(ms: number, czasS: number): number {
  const ulamek = Math.min(1, Math.max(0, ms / (czasS * 1000)));
  return 1 - ulamek / 2;
}

/** Punkty za pytanie zamkniete albo krotka odpowiedz. Otwarte - patrz punktyZaOtwarta. */
export function ocenZamkniete(p: PytanieGry, odp: OdpowiedzGry, ms: number): { punkty: number; ocena: Ocena } {
  const czas = czasPytania(p);
  const zle = { punkty: 0, ocena: { stan: 'zle' as const } };
  if (p.typ === 'jeden') {
    if (!('wybor' in odp) || odp.wybor !== p.ok) return zle;
    return { punkty: Math.round(MAKS_PUNKTOW * zaCzas(ms, czas)), ocena: { stan: 'dobrze' } };
  }
  if (p.typ === 'wiele') {
    if (!('wybor' in odp) || !Array.isArray(odp.wybor)) return zle;
    const wybrane = new Set(odp.wybor);
    const trafione = p.ok.filter((i) => wybrane.has(i)).length;
    const bledne = [...wybrane].filter((i) => !p.ok.includes(i)).length;
    const ulamek = Math.max(0, (trafione - bledne) / p.ok.length);
    if (ulamek === 0) return zle;
    return {
      punkty: Math.round(MAKS_PUNKTOW * ulamek * zaCzas(ms, czas)),
      ocena: { stan: ulamek === 1 ? 'dobrze' : 'czesciowo' },
    };
  }
  if (p.typ === 'krotka') {
    if (!('tekst' in odp)) return zle;
    if (!pasujeKrotka(p.t, p.ok, odp.tekst)) return zle;
    return { punkty: Math.round(MAKS_PUNKTOW * zaCzas(ms, czas)), ocena: { stan: 'dobrze' } };
  }
  throw new Error('Pytanie otwarte ocenia AI');
}

/** Nauczyciel zalicza wpisana odpowiedz (punkty jak za dobra, z premia za czas) albo cofa zaliczenie. */
export function zaliczKrotka(p: Extract<PytanieGry, { typ: 'krotka' }>, ms: number, zaliczona: boolean): { punkty: number; ocena: Ocena } {
  if (!zaliczona) return { punkty: 0, ocena: { stan: 'zle' } };
  return { punkty: ocenZamkniete(p, { tekst: p.ok[0] }, ms).punkty, ocena: { stan: 'dobrze', dlaczego: 'Zaliczył nauczyciel.' } };
}

/** Punkty AI (0..maks) na punkty gry. Bez premii za czas - pisanie trwa. */
export function punktyZaOtwarta(ai: number, maks: number, dlaczego?: string): { punkty: number; ocena: Ocena } {
  const a = Math.max(0, Math.min(maks, Math.round(ai)));
  return {
    punkty: Math.round((MAKS_PUNKTOW * a) / maks),
    ocena: { stan: a === maks ? 'dobrze' : a === 0 ? 'zle' : 'czesciowo', dlaczego, ai: a },
  };
}

/** Wybor pytan do gry: `ile` losowych, ale w kolejnosci z zestawu (tematy ida po kolei). */
export function wybierzPytania<T>(pytania: T[], ile: number, los: () => number = Math.random): T[] {
  if (ile >= pytania.length) return [...pytania];
  const indeksy = pytania.map((_, i) => i);
  for (let i = indeksy.length - 1; i > 0; i--) {
    const j = Math.floor(los() * (i + 1));
    [indeksy[i], indeksy[j]] = [indeksy[j], indeksy[i]];
  }
  return indeksy
    .slice(0, ile)
    .sort((a, b) => a - b)
    .map((i) => pytania[i]);
}

/** Zestaw z wyjasnieniami podzielony na tematy: temat zaczyna sie od pytania z polem `temat`. Zwykly zestaw = []. */
export function podzielNaTematy(pytania: PytanieGry[]): { temat: string; pytania: PytanieGry[] }[] {
  const tematy: { temat: string; pytania: PytanieGry[] }[] = [];
  for (const p of pytania) {
    if (p.temat) tematy.push({ temat: p.temat, pytania: [p] });
    else tematy[tematy.length - 1]?.pytania.push(p);
  }
  return tematy;
}

export type GraczWyniku = { id: string; nick: string };
export type OdpowiedzWyniku = { gracz: string; punkty: number | null };

/** Ranking: suma punktow, przy remisie kolejnosc dolaczenia. */
export function ranking(gracze: GraczWyniku[], odpowiedzi: OdpowiedzWyniku[]) {
  const suma = new Map<string, number>();
  for (const o of odpowiedzi) suma.set(o.gracz, (suma.get(o.gracz) ?? 0) + (o.punkty ?? 0));
  return gracze
    .map((g, i) => ({ ...g, punkty: suma.get(g.id) ?? 0, i }))
    .sort((a, b) => b.punkty - a.punkty || a.i - b.i)
    .map(({ i: _i, ...g }) => g);
}

/** 6-cyfrowy PIN gry (bez zera na poczatku, zeby nikt go nie zgubil). */
export function nowyKod(los: () => number = Math.random): string {
  return String(100000 + Math.floor(los() * 900000));
}
