// Asystent nagrod (apka nauczyciela, Ctrl+K): Bartek mowi albo pisze
// "Maks z 4c, joker", a apka znajduje ucznia i nagrode w jego plecaku
// (portal_nagrody, migracja 0049). Tu tylko rozbior zdania - bez bazy i Reacta.

import { gradeNumber } from './lessonCode';
import type { RodzajNagrody } from './nagrody';

export function bezOgonkow(s: string): string {
  return s
    .toLowerCase()
    .replace(/ł/g, 'l')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
}

/** "IV C" / "4c" / "4 C" -> "4c". */
export function kluczKlasy(nazwa: string): string {
  const czesci = nazwa.trim().split(/\s+/);
  const nr = gradeNumber(czesci[0] ?? '');
  const litera = (czesci[1] ?? nazwa.replace(/^[^a-zA-Z]*[IVXivx]*\d*\s*/, '')).toLowerCase();
  return `${nr}${litera}`;
}

const SLOWA_NAGROD: Array<[RegExp, RodzajNagrody]> = [
  [/^(joker|dzoker|kolo|kole|kola)/, 'joker'],
  [/^(notat|wklej|wydruk)/, 'notatka'],
  [/^(plus|podwoj|dubel|dubl)/, 'plus'],
  [/^(podpow|sprawdzian)/, 'podpowiedz'],
  // Samo "lekcja" nie, bo "na lekcji" pada w kazdym zdaniu.
  [/^(prowadz|poprowadz)/, 'lekcja'],
];

const ZBEDNE = new Set(['z', 'ze', 'ma', 'chce', 'chcial', 'chciala', 'uzyc', 'uzywa', 'uzyje', 'aktywuje', 'aktywowac', 'aktywuj', 'klasa', 'klasy', 'na', 'lekcji', 'lekcje', 'dzis', 'dzisiaj', 'jutro','i', 'a', 'sobie', 'swoj', 'swojego', 'swoja']);

const RZYMSKIE: Record<string, string> = { iv: '4', v: '5', vi: '6', vii: '7', viii: '8' };
const PORZADKOWE: Record<string, string> = { czwart: '4', piat: '5', szost: '6', siodm: '7', osm: '8' };

export interface Polecenie {
  klasa: string | null;
  nagroda: RodzajNagrody | null;
  slowa: string[];
}

export function rozbierz(tekst: string): Polecenie {
  // Glos czesto daje slownie: "z czwartej c" -> "4c".
  const t = bezOgonkow(tekst)
    .replace(/[,.!?;:]/g, ' ')
    .replace(/\b(czwart|piat|szost|siodm|osm)[a-z]*\s+([a-f])\b/g, (_, w: string, l: string) => `${PORZADKOWE[w]}${l}`);
  let klasa: string | null = null;
  const m = /(?:^|\s)(viii|vii|vi|iv|v|[4-8])\s*([a-f])(?=\s|$)/.exec(t);
  let reszta = t;
  if (m) {
    klasa = `${RZYMSKIE[m[1]] ?? m[1]}${m[2]}`;
    reszta = t.slice(0, m.index) + ' ' + t.slice(m.index + m[0].length);
  }
  let nagroda: RodzajNagrody | null = null;
  const slowa: string[] = [];
  for (const s of reszta.split(/\s+/).filter(Boolean)) {
    const r = SLOWA_NAGROD.find(([re]) => re.test(s));
    if (r) {
      nagroda ??= r[1];
      continue;
    }
    if (!ZBEDNE.has(s)) slowa.push(s);
  }
  return { klasa, nagroda, slowa };
}

export interface UczenDoSzukania {
  id: string;
  firstName: string;
  lastName: string;
  klasa: string;
}

/** Uczniowie pasujacy do polecenia, najlepsi pierwsi. */
export function dopasuj<T extends UczenDoSzukania>(p: Polecenie, uczniowie: T[]): T[] {
  if (p.slowa.length === 0) return [];
  const wyniki: Array<{ u: T; pkt: number }> = [];
  for (const u of uczniowie) {
    if (p.klasa && kluczKlasy(u.klasa) !== p.klasa) continue;
    const imie = bezOgonkow(u.firstName);
    const nazwisko = bezOgonkow(u.lastName);
    let pkt = 0;
    for (const s of p.slowa) {
      if (s.length < 2) continue;
      if (s === imie || s === nazwisko) pkt += 3;
      else if (imie.startsWith(s) || nazwisko.startsWith(s)) pkt += 2;
      else if (s.length >= 4 && (s.startsWith(imie.slice(0, 4)) || s.startsWith(nazwisko.slice(0, 4)))) pkt += 1;
    }
    if (pkt > 0) wyniki.push({ u, pkt });
  }
  wyniki.sort((a, b) => b.pkt - a.pkt || a.u.lastName.localeCompare(b.u.lastName, 'pl'));
  const najlepszy = wyniki[0]?.pkt ?? 0;
  return wyniki.filter((w) => w.pkt >= najlepszy - 1).map((w) => w.u);
}

/** Potwierdzenie glosem ("tak", "uzyj", "dobra"). */
export function toPotwierdzenie(tekst: string): boolean {
  return /^(tak|uzyj|dobra|ok|okej|potwierdzam|zatwierdz)\b/.test(bezOgonkow(tekst).trim());
}
