// Materialy po dziale (materialy/<folder>/): zeszyt powtorzeniowy, sprawdzian i karta pracy.
// Zeszyt jest publiczny (public/materialy/, link dla uczniow do VULCANA).
// Sprawdzian, klucz i karta pracy z rozwiazaniami NIE moga byc w publicznym repo - leza w prywatnym buckecie
// Supabase "materialy" (wrzuca je materialy/wyslij.py) i otwieramy je przez podpisany URL.

import { getSupabase, isSupabaseConfigured } from './supabase';

export type MaterialyDzialu = {
  grade: string;
  /** Dokladnie taki jak Lesson.dzial - po nim pasek trafia do zakladki. */
  dzial: string;
  /** Folder w materialy/ i przedrostek plikow PDF. */
  folder: string;
  /** Jest karta pracy na 2 strony (materialy/karta.mjs) - wersja do druku i z rozwiazaniami. */
  karta?: boolean;
  /** Opcjonalny przedrostek osobnej karty powtórkowej. */
  kartaFolder?: string;
  /** Sprawdzian ma wersje na projektor do omowienia (materialy/karta.mjs <folder> sprawdzian-karta.mjs). */
  sprawdzianProjektor?: boolean;
  /** false = dzial nie ma zeszytu powtorzeniowego (np. tylko karta pracy i sprawdzian). */
  zeszyt?: boolean;
  /** Jest sprawdzian dostosowany dla uczniow z orzeczeniem (node materialy/sprawdzian.mjs <folder> --dostosowany). */
  sprawdzianDostosowany?: boolean;
  /** false = dzial nie ma sprawdzianu (np. sama karta pracy) - bez przyciskow Sprawdzian i Klucz. */
  sprawdzian?: boolean;
  /** Sa cwiczenia do domu przed sprawdzianem (materialy/<folder>/domowe.mjs) - link dla uczniow do VULCANA. */
  domowe?: boolean;
};

export const MATERIALY_DZIALOW: MaterialyDzialu[] = [
  { grade: 'IV', dzial: 'Rozdział I. Poznajemy siebie i innych', folder: 'klasa4-rozdzial1', karta: true },
  { grade: 'IV', dzial: 'Rozdział II. Pośród słów i znaczeń', folder: 'klasa4-rozdzial2', karta: true, domowe: true, sprawdzianProjektor: true },
  { grade: 'IV', dzial: 'Rozdział III. Od pomysłu do działania', folder: 'klasa4-rozdzial3', karta: true, kartaFolder: 'klasa4-rozdzial3-powtorka', zeszyt: false, domowe: true, sprawdzianProjektor: true },
  { grade: 'V', dzial: 'Dział 1 - W poszukiwaniu przyjaźni', folder: 'klasa5-dzial1', karta: true, zeszyt: false, sprawdzianProjektor: true },
  { grade: 'V', dzial: 'Dział 2 - Uwaga, uczucia!', folder: 'klasa5-dzial2', karta: true, domowe: true, sprawdzianProjektor: true },
  { grade: 'V', dzial: 'Dział 3 - Ideały, autorytety, idole', folder: 'klasa5-dzial3', karta: true, zeszyt: false, domowe: true, sprawdzianProjektor: true },
];

export function materialyDzialu(grade: string, dzial: string | undefined): MaterialyDzialu | undefined {
  if (!dzial) return undefined;
  return MATERIALY_DZIALOW.find((m) => m.grade.toUpperCase() === grade.toUpperCase() && m.dzial === dzial);
}

/** Publiczny link do zeszytu - ten wklejamy w VULCANIE. */
export function zeszytUrl(folder: string): string {
  return `https://szkola.klippi.pl/materialy/${folder}-powtorka.pdf`;
}

/** Cwiczenia do domu: wypelniane w przegladarce (tez na telefonie), z linkiem do PDF-u do druku. */
export function domoweUrl(folder: string): string {
  return `https://szkola.klippi.pl/materialy/karty/${folder}-domowe.html`;
}

/** Karta pracy do wypelniania na projektorze (materialy/karta.mjs -> public/materialy/karty/). */
export function kartaNaProjektorUrl(folder: string): string {
  return `/materialy/karty/${folder}-karta.html`;
}

/** Pliki w prywatnym buckecie: <folder>-<rodzaj>.pdf */
export type PrywatnyPlik = 'sprawdzian' | 'sprawdzian-klucz' | 'karta' | 'karta-rozwiazania' | 'sprawdzian-dostosowany' | 'sprawdzian-dostosowany-klucz';

/** Podpisany adres sprawdzianu, klucza albo karty pracy z prywatnego bucketu. */
export async function prywatnyUrl(folder: string, rodzaj: PrywatnyPlik): Promise<string> {
  if (!isSupabaseConfigured()) throw new Error('Plik jest w chmurze - zaloguj się.');
  const { data, error } = await getSupabase().storage.from('materialy').createSignedUrl(`${folder}-${rodzaj}.pdf`, 60 * 60);
  if (error || !data) throw new Error('Brak pliku w chmurze albo nie jesteś zalogowany.');
  return data.signedUrl;
}

/** Sprawdzian na projektor: HTML z prywatnego bucketu. Storage nie serwuje HTML jako strony,
 * wiec pobieramy tresc i otwieramy ja jako blob (localStorage dziala wtedy jak na karcie). */
export async function sprawdzianNaProjektorUrl(folder: string): Promise<string> {
  if (!isSupabaseConfigured()) throw new Error('Plik jest w chmurze - zaloguj się.');
  const { data, error } = await getSupabase().storage.from('materialy').createSignedUrl(`${folder}-sprawdzian-projektor.html`, 60);
  if (error || !data) throw new Error('Brak pliku w chmurze albo nie jesteś zalogowany.');
  const res = await fetch(data.signedUrl);
  if (!res.ok) throw new Error('Nie udało się pobrać sprawdzianu.');
  return URL.createObjectURL(new Blob([await res.text()], { type: 'text/html;charset=utf-8' }));
}
