// Czytanki z lektorem - glowne teksty z kolejnych lekcji podrecznika, nagrane
// przez ElevenLabs (audio-czytanki/generuj.py).
//
// Mp3 nie leza w repo (repo jest publiczne, a teksty/nagrania sa objete prawami
// autorskimi). W produkcji sa w PRYWATNYM buckecie Supabase Storage "czytanki"
// i odtwarzamy je przez podpisany URL, wiec slucha tylko zalogowany nauczyciel.
// W dev ida z public/audio/czytanki/ (tez gitignorowane).

import { getSupabase, isSupabaseConfigured } from './supabase';

export type Czytanka = {
  /** Nazwa pliku mp3 bez rozszerzenia - musi zgadzac sie z teksty/NN-<id>.txt. */
  id: string;
  /** Numer lekcji z podrecznika, np. "1-2" dla tematu na dwie godziny. */
  lekcja: string;
  temat: string;
  title: string;
  author?: string;
  pages?: string; // np. "12-13" - strony w podreczniku
  /** Rozdzial lektury (zamiast stron podrecznika), np. "II". */
  rozdzial?: string;
};

/** Skad jest tekst: "s. 12-13" z podrecznika albo "rozdz. II" z lektury. */
export function czytankaGdzie(c: Czytanka): string {
  return c.rozdzial ? `rozdz. ${c.rozdzial}` : `s. ${c.pages ?? ''}`;
}

export const CZYTANKI: Czytanka[] = [
  { id: 'moje-lato-z-szablozebnym', lekcja: '1-2', temat: 'Krok po kroku tworzymy pierwszą wspólną opowieść', title: 'Moje lato z szablozębnym - całość', author: 'Weronika Kurosz', pages: '12-14' },
  { id: 'ja-rusinek', lekcja: '3', temat: 'Być sobą, czyli kim?', title: 'Ja', author: 'Michał Rusinek', pages: '16' },
  { id: 'notatka-kluczem-do-sukcesu', lekcja: '4', temat: 'Notatka kluczem do sukcesu', title: 'Każdy z nas ma niezwykłe narzędzie - to mózg', pages: '18' },
  { id: 'alfabet', lekcja: '5-6', temat: 'Sekrety wyrazów - głoski, litery i sylaby', title: 'Alfabet to zbiór liter', pages: '22' },
  { id: 'autoportret-chotomska', lekcja: '7', temat: 'Malujemy pędzlem i słowem', title: 'Autoportret', author: 'Wanda Chotomska', pages: '26' },
  { id: 'nauki-medrca', lekcja: '8', temat: 'Dlaczego warto być sobą?', title: 'Nauki mędrca', author: 'Michel Piquemal', pages: '29-30' },
  { id: 'dzien-kropki', lekcja: '9-10', temat: 'Dzień tematyczny: Międzynarodowy Dzień Kropki', title: 'Czym jest Dzień Kropki', pages: '33' },
  { id: 'kropka', lekcja: '9-10', temat: 'Dzień tematyczny: Międzynarodowy Dzień Kropki', title: 'Kropka', author: 'Peter H. Reynolds', pages: '33-34' },
  { id: 'wielka-historia-malej-kreski', lekcja: '9-10', temat: 'Dzień tematyczny: Międzynarodowy Dzień Kropki', title: 'Wielka historia małej kreski', author: 'Serge Bloch', pages: '35' },
  { id: 'co-robisz-z-pomyslem', lekcja: '9-10', temat: 'Dzień tematyczny: Międzynarodowy Dzień Kropki', title: 'Co robisz z pomysłem?', author: 'Kobi Yamada', pages: '36' },
  { id: 'historia-o-akceptacji', lekcja: '15', temat: 'Tworzymy plan ramowy', title: 'Historia o akceptacji. Stoję murem za Bartkiem', author: 'Marek Michalak', pages: '46-47' },
  { id: 'ksiaze-ktory-chcial-byc-zaba', lekcja: '16', temat: 'Co już wiesz? Co umiesz?', title: 'Książę, który chciał być żabą', author: 'Àlex Rovira, Francesc Miralles', pages: '50-52' },
  // Klasa 5, dzial "W poszukiwaniu przyjazni" (src/data/textbook5.ts).
  { id: 'sztuka-programowania', lekcja: 'V.2', temat: 'Jak zapisać dialog? (Sztuka programowania)', title: 'Sztuka programowania', author: 'Wojciech Cesarz', pages: '14-18' },
  { id: 'pax', lekcja: 'V.5', temat: 'Pax - przyjaźń oczami lisa', title: 'Pax', author: 'Sara Pennypacker', pages: '25-27' },
  { id: 'dziesiaty-poziom', lekcja: 'V.7', temat: 'Dziesiąty poziom - czym jest pomaganie?', title: 'Dziesiąty poziom', author: 'Jody J. Little', pages: '31-34' },
  { id: 'wielki-wybuch-k-kontra-k', lekcja: 'V.9', temat: 'Wielki wybuch, czyli K kontra K', title: 'Wielki wybuch, czyli K kontra K', author: 'Barbara Kosmowska, Grzegorz Kasdepke', pages: '36-39' },
  // Wlasny tekst (nie z podrecznika) - prostsza wersja artykulu z s. 54.
  { id: 'wikipedia', lekcja: 'V.15', temat: 'Wikipedia i sposoby komunikowania się', title: 'Wikipedia. Największa encyklopedia świata', pages: '54-55' },
  // Klasa 5, dzial 2 "Uwaga, uczucia!" (src/data/textbook5dzial2.ts).
  { id: 'co-to-jest-radosc', lekcja: 'V.17', temat: 'Przenośnia', title: 'Co to jest radość?', author: 'Joanna Kulmowa', pages: '60' },
  { id: 'przenosnie', lekcja: 'V.17', temat: 'Przenośnia', title: 'Przenośnie', author: 'Roman Pisarski', pages: '61-62' },
  { id: 'co-to-znaczy', lekcja: 'V.18', temat: 'Związki frazeologiczne', title: 'Co to znaczy...', author: 'Grzegorz Kasdepke', pages: '64-65' },
  { id: 'lwy', lekcja: 'V.20', temat: 'Co robić ze złością?', title: 'Lwy', author: 'Hanna Januszewska', pages: '81-82' },
  // Klasa 4, rozdzial II "Pośród słów i znaczeń" (src/data/textbook4rozdzial2.ts).
  { id: 'dynastia-miziolkow', lekcja: '18', temat: 'Wyrazy potoczne', title: 'Dynastia Miziołków (fragmenty)', author: 'Joanna Olech', pages: '56-57' },
  { id: 'wiersze-beszczynska', lekcja: '19', temat: 'Porównanie', title: 'wiersze', author: 'Zofia Beszczyńska', pages: '59' },
  { id: 'kurs-fotografii', lekcja: '25', temat: 'Opinia i argument', title: 'Kurs fotografii, czyli o tym, co to jest przekonywanie', author: 'Michał Rusinek, Aneta Załazińska', pages: '76-78' },
  { id: 'pani-z-tramwaju', lekcja: '26', temat: 'Asertywność', title: 'Historia o własnym zdaniu. Pani z tramwaju', author: 'Marek Michalak', pages: '80-82' },
  // Klasa 4, rozdzial III "Od pomysłu do działania" (src/data/textbook4rozdzial3.ts).
  { id: 'i-ty-mozesz-zmienic-swiat', lekcja: '30', temat: 'Przedsiębiorczy, czyli jaki?', title: 'I ty możesz zmienić świat (fragmenty)', author: 'Karolina Grabarczyk', pages: '99-101' },
  { id: '8-plus-2-i-domek-w-lesie', lekcja: '39', temat: 'Co już wiesz? Co umiesz?', title: '8 + 2 i domek w lesie (fragment)', author: 'Anne-Catharina Vestly', pages: '120-122' },
  // Klasa 4, rozdzial IV "Nasze korzenie" (src/data/textbook4rozdzial4.ts).
  { id: 'legenda-o-lechu', lekcja: '41', temat: 'Legendarne początki naszego państwa', title: 'Legenda o Lechu, Czechu i Rusie (fragmenty)', author: 'Wanda Chotomska', pages: '127-129' },
  { id: 'mazurek-dabrowskiego', lekcja: '46', temat: 'Do hymnu! O czym pisał Józef Wybicki?', title: 'Mazurek Dąbrowskiego', author: 'Józef Wybicki', pages: '146' },
  // Klasa 5, dzial 3 "Ideały, autorytety, idole" (src/data/textbook5dzial3.ts).
  { id: 'rece', lekcja: 'V.30', temat: 'Epitet', title: 'Ręce', author: 'Jan Twardowski', pages: '108' },
  { id: 'lewy', lekcja: 'V.31', temat: 'Autorytet czy idol? Dedykacja', title: 'Lewy. Chłopak, który zachwycił świat (fragmenty)', author: 'Yvette Żółtowska-Darska', pages: '110-113' },
  // Klasa 4, lektura „Chłopcy z Placu Broni” (src/data/lekturaChlopcy.ts) - ok. 4 min
  // fragmentu na start kazdej lekcji. Przeklad T. Olszanskiego, teksty jak zawsze poza repo.
  { id: 'placu-broni-plac', lekcja: 'Lektura 1', temat: 'Plac Broni - czas i miejsce akcji', title: 'Plac, pusty plac...', author: 'Ferenc Molnár', rozdzial: 'II' },
  { id: 'placu-broni-wybory', lekcja: 'Lektura 2', temat: 'Bohaterowie „Chłopców z Placu Broni”', title: 'Wybór przewodniczącego', author: 'Ferenc Molnár', rozdzial: 'II' },
  { id: 'placu-broni-nemeczek', lekcja: 'Lektura 3', temat: 'Nemeczek - cechy bohatera i dowody', title: 'Nemeczek na wyspie', author: 'Ferenc Molnár', rozdzial: 'V' },
  { id: 'placu-broni-gereb', lekcja: 'Lektura 4', temat: 'Gereb - oceniamy postępowanie bohatera', title: 'Gereb przy furtce', author: 'Ferenc Molnár', rozdzial: 'VI' },
  { id: 'placu-broni-bitwa', lekcja: 'Lektura 5', temat: 'Bitwa o Plac Broni', title: 'Punkt kulminacyjny bitwy', author: 'Ferenc Molnár', rozdzial: 'VIII' },
  { id: 'placu-broni-koniec', lekcja: 'Lektura 6', temat: 'Dlaczego Nemeczek musiał umrzeć?', title: 'Zakończenie', author: 'Ferenc Molnár', rozdzial: 'X' },
];

export type GrupaCzytanek = { lekcja: string; temat: string; czytanki: Czytanka[] };

/** Czytanki w kolejnosci z rejestru, zgrupowane po lekcji - tak jak w podreczniku. */
export function grupujWgLekcji(czytanki: Czytanka[]): GrupaCzytanek[] {
  const grupy: GrupaCzytanek[] = [];
  for (const c of czytanki) {
    const ostatnia = grupy[grupy.length - 1];
    if (ostatnia && ostatnia.lekcja === c.lekcja) ostatnia.czytanki.push(c);
    else grupy.push({ lekcja: c.lekcja, temat: c.temat, czytanki: [c] });
  }
  return grupy;
}

const WAZNOSC_URL_S = 8 * 60 * 60; // caly dzien lekcji bez ponownego podpisywania

/**
 * Adres pliku z prywatnego bucketu "czytanki" (mp3, json z czasami slow,
 * skany ramek z podrecznika). Rzuca blad z czytelnym komunikatem.
 */
export async function czytankiPlikUrl(plik: string): Promise<string> {
  if (import.meta.env.DEV || !isSupabaseConfigured()) return `/audio/czytanki/${plik}`;
  const { data, error } = await getSupabase().storage.from('czytanki').createSignedUrl(plik, WAZNOSC_URL_S);
  if (error || !data) throw new Error('Brak pliku w chmurze albo nie jesteś zalogowany.');
  return data.signedUrl;
}

/** Adres mp3 do odtworzenia. */
export function czytankaUrl(c: Czytanka): Promise<string> {
  return czytankiPlikUrl(`${c.id}.mp3`);
}

export function czytankaById(id: string): Czytanka | undefined {
  return CZYTANKI.find((c) => c.id === id);
}

/** Slowo czytanki: [tekst, start_s, koniec_s] - z audio-czytanki/synchronizuj.py. */
export type SlowoCzytanki = [string, number, number];
export type AkapitCzytanki = { slowa: SlowoCzytanki[]; odstep: boolean };

/** Czasy slow do podswietlania tekstu w rytm lektorki (<id>.json obok mp3). */
export async function wczytajSynchro(c: Czytanka): Promise<AkapitCzytanki[]> {
  const res = await fetch(await czytankiPlikUrl(`${c.id}.json`));
  if (!res.ok) throw new Error('Brak tekstu z czasami słów (synchronizuj.py).');
  const data = (await res.json()) as { akapity: AkapitCzytanki[] };
  return data.akapity;
}

/** Obraz z bucketu czytanek podany w slajdzie jako "czytanki:plik.webp". */
export const CZYTANKI_URL_PREFIX = 'czytanki:';
