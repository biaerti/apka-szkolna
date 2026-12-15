// Filmiki lekcyjne (HTML + narracja ElevenLabs -> mp4, patrz filmiki/czasownik/).
// Puszczane w prezentacji jako slajd `video`.
//
// Mp4 nie leza w repo (po kilka MB, generuja sie skryptem renderuj.mjs). W
// produkcji sa w prywatnym buckecie Supabase Storage "filmiki" (wrzuca je
// filmiki/wyslij.py) i odtwarzamy je przez podpisany URL - tak jak czytanki.
// W dev ida z public/filmiki/ (gitignorowane).

import { getSupabase, isSupabaseConfigured } from './supabase';

export type Filmik = {
  /** Nazwa pliku mp4 bez rozszerzenia (output/filmiki/<id>.mp4). */
  id: string;
  /** Numer lekcji z podrecznika, np. "12-13". */
  lekcja: string;
  title: string;
};

export const FILMIKI: Filmik[] = [
  { id: 'czasownik-film1', lekcja: '11', title: 'Czasownik - czynności, stany i „nie”' },
  { id: 'czasownik-film2', lekcja: '12-13', title: 'Odmiana czasownika - osoba, liczba, czas, rodzaj' },
  // Wszystko w jednym: 4 zadania bez sprawdzania - odpowiedzi rozlicza kolo fortuny po filmie.
  { id: 'czasownik-film3', lekcja: '11-13', title: 'Czasownik w całości - 4 zadania + koło fortuny' },
  { id: 'wypowiedzenia-film1', lekcja: '14', title: 'Zdanie i równoważnik zdania - 4 zadania' },
  { id: 'plan-ramowy-film1', lekcja: '15', title: 'Plan ramowy - najważniejsze wydarzenia po kolei (4 zadania)' },
  { id: 'podsumowanie4-dzial1-film1', lekcja: '16', title: 'Podsumowanie rozdziału I - Co już wiesz? Co umiesz? (5 zadań)' },
  { id: 'opowiadanie-film1', lekcja: 'V.3', title: 'Opowiadanie - co to jest i jak je napisać' },
  // Przypomnienie z s. 23 + miekkie/twarde, syczace/szumiace/ciszace, dzwieczne - 5 zadan pod kolo fortuny.
  { id: 'gloski-film1', lekcja: 'V.4', title: 'Głoski - miękkie, syczące, dźwięczne (5 zadań)' },
  { id: 'tryby-czasownika-film1', lekcja: 'V.13', title: 'Tryby czasownika - informacja, polecenie i przypuszczenie' },
  { id: 'wikipedia-film1', lekcja: 'V.15', title: 'Wikipedia - czy można jej wierzyć? (3 zadania)' },
  // Podsumowanie s. 56 - caly dzial 1 kl. 5 w 10 min, 8 zadan ze sprawdzeniem po kazdym.
  { id: 'podsumowanie5-dzial1-film1', lekcja: 'V.16', title: 'Podsumowanie działu 1 - To wiem! To potrafię! (8 zadań)' },
  // Dzial 2 kl. 5: filmik do kazdej lekcji, zadania ze sprawdzeniem + podsumowanie na koncu.
  { id: 'przenosnia-film1', lekcja: 'V.17', title: 'Przenośnia - porównanie, przenośnia, jak ją odczytać (3 zadania)' },
  { id: 'frazeologizmy-film1', lekcja: 'V.18', title: 'Związki frazeologiczne - czuć miętę, serce, uczucia (3 zadania)' },
  { id: 'zdrobnienia-film1', lekcja: 'V.19', title: 'Zdrobnienia i zgrubienia, siła uczuć (3 zadania)' },
  { id: 'zlosc-film1', lekcja: 'V.20', title: '„Lwy” - co robić ze złością? (3 zadania)' },
  { id: 'recytacja-film1', lekcja: 'V.21', title: 'Jak recytować? (2 zadania na głos)' },
  { id: 'rzeczownik-film1', lekcja: 'V.22', title: 'Rzeczownik - rodzaj, przypadki, własne i pospolite (3 zadania)' },
  { id: 'nietypowe-film1', lekcja: 'V.23', title: 'Nietypowa odmiana - muzeum, jedne drzwi (3 zadania)' },
  { id: 'ogonki-film1', lekcja: 'V.24', title: 'Ę i ą na końcu wyrazu (3 zadania)' },
  { id: 'temat-film1', lekcja: 'V.25', title: 'Temat i końcówka, trik na ó (3 zadania)' },
  { id: 'sprawozdanie-film1', lekcja: 'V.26', title: 'Sprawozdanie - części, fakty, słowa porządkujące (3 zadania)' },
  { id: 'dwukropek-film1', lekcja: 'V.27', title: 'Dwukropek i piszemy sprawozdanie (3 zadania)' },
  { id: 'reklama-film1', lekcja: 'V.28', title: 'Tekst reklamowy - słowa, sztuczki, prawda (4 zadania)' },
  { id: 'podsumowanie5-dzial2-film1', lekcja: 'V.29', title: 'Podsumowanie działu 2 - To wiem! To potrafię! (3 zadania)' },
  // Klasa 4, rozdzial II "Pośród słów i znaczeń" - plan: docs/klasa4-rozdzial2-posrod-slow.md
  { id: 'potoczne-film1', lekcja: '18', title: 'Wyrazy potoczne - kiedy wolno, a kiedy nie (3 zadania)' },
  { id: 'porownanie-film1', lekcja: '19', title: 'Porównanie - jak, jakby, niczym, niby (3 zadania)' },
  { id: 'synonimy-film1', lekcja: '20', title: 'Synonimy i antonimy (3 zadania)' },
  { id: 'list-film1', lekcja: '21', title: 'Jak się pisze list? (3 zadania)' },
  { id: 'rzeczownik4-film1', lekcja: '22', title: 'Rzeczownik - co nazywa, liczba i rodzaj (3 zadania)' },
  { id: 'przypadki-film1', lekcja: '23', title: 'Przypadki - drużyna siedmiu pomocników (3 zadania)' },
  { id: 'przypadki-mnoga-film1', lekcja: '24', title: 'Przypadki w liczbie mnogiej (3 zadania)' },
  { id: 'opinia-film1', lekcja: '25', title: 'Opinia i argument (3 zadania)' },
  { id: 'asertywnosc-film1', lekcja: '26', title: 'Asertywność - jak grzecznie powiedzieć NIE (3 zadania)' },
  { id: 'wielka-litera-film1', lekcja: '27', title: 'Wielka czy mała litera? (3 zadania)' },
  { id: 'nie-rzeczownik-film1', lekcja: '28', title: 'Nie z rzeczownikami (3 zadania)' },
  { id: 'podsumowanie4-dzial2-film1', lekcja: '29', title: 'Podsumowanie rozdziału II - Pośród słów i znaczeń (3 zadania)' },
  // Klasa 4, rozdzial III "Od pomysłu do działania" - nowy format: ok. 8 min, 3 zadania z minuta na kazde.
  { id: 'przedsiebiorczy-film1', lekcja: '30', title: 'Przedsiębiorczy, czyli jaki? Cechy i przysłowia (3 zadania)' },
  { id: 'przymiotnik-film1', lekcja: '31', title: 'Przymiotnik - król opisu (3 zadania)' },
  { id: 'przymiotnik-odmiana-film1', lekcja: '32', title: 'Odmiana przymiotnika (3 zadania)' },
  { id: 'stopniowanie-film1', lekcja: '33', title: 'Stopniowanie przymiotników i „nie” razem (3 zadania)' },
  { id: 'opis-przedmiotu-film1', lekcja: '34', title: 'Opis przedmiotu (3 zadania)' },
  { id: 'ogloszenie-film1', lekcja: '35', title: 'Ogłoszenie (3 zadania)' },
  { id: 'rodzina-wyrazow-film1', lekcja: '36', title: 'Rodzina wyrazów (3 zadania)' },
  { id: 'o-u-film1', lekcja: '37', title: 'Pisownia ó i u (3 zadania)' },
  { id: 'opis-postaci-film1', lekcja: '38', title: 'Opis postaci (3 zadania)' },
  { id: 'podsumowanie4-dzial3-film1', lekcja: '39', title: 'Podsumowanie rozdziału III - Od pomysłu do działania (3 zadania)' },
  // Klasa 4, rozdzial IV "Nasze korzenie" (textbook4rozdzial4.ts): ok. 7 min, 3 zadania z minuta na kazde.
  { id: 'legenda-film1', lekcja: '41', title: 'Legenda - elementy, legenda a baśń, znaczenia słowa (3 zadania)' },
  { id: 'komiks-film1', lekcja: '42', title: 'Komiks i plan wydarzeń (3 zadania)' },
  { id: 'przyczyna-skutek-film1', lekcja: '43', title: 'Przyczyna i skutek - bo, więc, przecinek (3 zadania)' },
  { id: 'nazwy-film1', lekcja: '44', title: 'Skąd się wzięły nazwy? Dawne słowa (3 zadania)' },
  { id: 'symbole-patriota-film1', lekcja: '45', title: 'Symbole narodowe i patriota (3 zadania)' },
  { id: 'hymn-film1', lekcja: '46', title: 'Hymn - wers, strofa, rym, refren (3 zadania)' },
  { id: 'prawa-dziecka-film1', lekcja: '47', title: 'Prawa dziecka i Janusz Korczak (3 zadania)' },
  { id: 'ch-h-film1', lekcja: '48', title: 'Pisownia ch i h (3 zadania)' },
  { id: 'podsumowanie4-dzial4-film1', lekcja: '49', title: 'Podsumowanie rozdziału IV - Nasze korzenie (3 zadania)' },
  // Klasa 4, lektura „Chłopcy z Placu Broni” (lekturaChlopcy.ts): ok. 8 min, 3 zadania z minuta na kazde.
  { id: 'placu-broni-film1', lekcja: 'L1', title: 'Plac Broni - streszczenie, czas i miejsce akcji (2 zadania)' },
  { id: 'placu-broni-film2', lekcja: 'L2', title: 'Dwie drużyny - bohater główny, drugoplanowy, zbiorowy (3 zadania)' },
  { id: 'placu-broni-film3', lekcja: 'L3', title: 'Nemeczek - cechy bohatera i dowody (3 zadania)' },
  { id: 'placu-broni-film4', lekcja: 'L4', title: 'Gereb - czyn i motyw, sympatia i zaufanie (3 zadania)' },
  { id: 'placu-broni-film5', lekcja: 'L5', title: 'Bitwa o Plac Broni - przyczyna, skutek, punkt kulminacyjny (3 zadania)' },
  { id: 'placu-broni-film6', lekcja: 'L6', title: 'Przesłanie i wartości - podsumowanie lektury (3 zadania)' },
  // Klasa 5, dzial 3 "Ideały, autorytety, idole" (textbook5dzial3.ts) - nowy format: ok. 8 min, 3 zadania z minuta na kazde.
  { id: 'epitet5-film1', lekcja: 'V.30', title: 'Epitet - obraz, nastrój, trafne słowo (3 zadania)' },
  { id: 'autorytet-film1', lekcja: 'V.31', title: 'Autorytet czy idol? Dedykacja (3 zadania)' },
  { id: 'publicystyka-film1', lekcja: 'V.32', title: 'Tekst publicystyczny - informacja czy opinia? (3 zadania)' },
  { id: 'przymiotnik5-film1', lekcja: 'V.33', title: 'Przymiotnik - odmiana, oni i one, pułapka -cy (3 zadania)' },
  { id: 'stopniowanie5-film1', lekcja: 'V.34', title: 'Stopniowanie przymiotników (3 zadania)' },
  { id: 'ludzie-filmu-film1', lekcja: 'V.35', title: 'Ludzie filmu, rodzaje i gatunki filmów (3 zadania)' },
  { id: 'sprawozdanie-film-film1', lekcja: 'V.36', title: 'Sprawozdanie z filmu lub spektaklu (3 zadania)' },
  { id: 'liczebnik-film1', lekcja: 'V.37', title: 'Liczebnik główny i porządkowy (3 zadania)' },
  { id: 'liczebnik-zbiorowy-film1', lekcja: 'V.38', title: 'Liczebnik zbiorowy i lata (3 zadania)' },
  { id: 'daty-film1', lekcja: 'V.39', title: 'Kropka a liczby. Zapisywanie dat (3 zadania)' },
  { id: 'o-u5-film1', lekcja: 'V.40', title: 'Ó czy u? Zdrobnienia, lód i lud (3 zadania)' },
  { id: 'podsumowanie5-dzial3-film1', lekcja: 'V.41', title: 'Podsumowanie działu 3 - To wiem! To potrafię! (3 zadania)' },
];

export function filmikById(id: string): Filmik | undefined {
  return FILMIKI.find((f) => f.id === id);
}

const WAZNOSC_URL_S = 8 * 60 * 60; // caly dzien lekcji bez ponownego podpisywania

/** Adres mp4 do odtworzenia. Rzuca blad z czytelnym komunikatem, gdy nie da sie go dostac. */
export async function filmikUrl(id: string): Promise<string> {
  const plik = `${id}.mp4`;
  if (import.meta.env.DEV || !isSupabaseConfigured()) return `/filmiki/${plik}`;
  const { data, error } = await getSupabase().storage.from('filmiki').createSignedUrl(plik, WAZNOSC_URL_S);
  if (error || !data) throw new Error('Brak filmu w chmurze albo nie jesteś zalogowany.');
  return data.signedUrl;
}
