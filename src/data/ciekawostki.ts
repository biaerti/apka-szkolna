// Ciekawostki o jezyku i literaturze w portalu ucznia (/uczen): uczen dostaje
// je po kolei - jedna za kazdy nowy poziom i czasem ze skrzynki
// (src/lib/nagrody.ts, ileCiekawostek). Kolejnosc ma znaczenie: pierwsze sa
// najlatwiejsze i najzabawniejsze. Tylko sprawdzone fakty, krotko (2 zdania).

export interface Ciekawostka {
  /** Krotki znak na kafelku kolekcji (1-3 znaki). */
  znak: string;
  tytul: string;
  tresc: string;
}

export const CIEKAWOSTKI: Ciekawostka[] = [
  { znak: '32', tytul: 'Ile liter?', tresc: 'Polski alfabet ma 32 litery. Nie ma w nim q, v ani x - spotkasz je tylko w wyrazach z innych języków, np. „quiz”.' },
  { znak: 'Ąę', tytul: 'Wszystkie litery w jednym zdaniu', tresc: 'Zdanie „Pchnąć w tę łódź jeża lub ośm skrzyń fig” ma wszystkie polskie litery. Takie zdanie to pangram.' },
  { znak: '⇄', tytul: 'Czytaj od tyłu', tresc: '„Kobyła ma mały bok” czytane od końca brzmi tak samo. Takie zdanie to palindrom.' },
  { znak: 'Chr', tytul: 'Łamaniec językowy', tresc: '„W Szczebrzeszynie chrząszcz brzmi w trzcinie” to początek wiersza Jana Brzechwy „Chrząszcz”.' },
  { znak: 'Dł', tytul: 'Długie słowo', tresc: 'Jednym z najdłuższych polskich słów jest „konstantynopolitańczykowianeczka”. Ma 32 litery - tyle, ile cały alfabet.' },
  { znak: 'Źdź', tytul: 'Cztery spółgłoski na start', tresc: 'Słowo „źdźbło” zaczyna się od czterech spółgłosek: ź, dź, b, ł. Spróbuj powiedzieć je szybko trzy razy.' },
  { znak: 'Ó', tytul: 'Ó na początku', tresc: 'Na początku wyrazu „ó” piszemy tylko w kilku słowach: „ósmy”, „ów”, „ówczesny”, „ówdzie”.' },
  { znak: 'np.', tytul: 'Kropka po skrócie', tresc: 'Piszemy „np.” z kropką, bo skrót nie kończy się ostatnią literą słowa. „Dr” (doktor) kończy się na „r”, więc kropki nie ma.' },
  { znak: '7', tytul: 'Siedmiu pomocników', tresc: 'Polski rzeczownik ma 7 przypadków. Ostatni, wołacz, służy do wołania: „Kocie!”, „Mamo!”.' },
  { znak: '+', tytul: 'Jeden człowiek, wielu ludzi', tresc: 'Liczba mnoga od „człowiek” to „ludzie”, a od „rok” - „lata”. Zupełnie inne słowa!' },
  { znak: 'Ala', tytul: 'Ala ma kota', tresc: 'Zdanie „Ala ma kota” pochodzi z „Elementarza” Mariana Falskiego. Uczyły się z niego czytać całe pokolenia.' },
  { znak: '1270', tytul: 'Najstarsze zdanie', tresc: 'Najstarsze zapisane zdanie po polsku pochodzi z „Księgi henrykowskiej” sprzed ok. 750 lat: „Daj, ać ja pobrusze, a ty poczywaj”. Mąż mówi do żony, że teraz on pomiele zboże.' },
  { znak: 'Rej', tytul: 'Polacy nie gęsi', tresc: 'Mikołaj Rej napisał, że „Polacy nie gęsi, iż swój język mają”. Namawiał, żeby pisać po polsku, a nie po łacinie.' },
  { znak: 'Rz', tytul: 'Rz i ż', tresc: 'Dawniej „rz” brzmiało inaczej niż „ż” - jak „r” i „ż” wymówione naraz. Dziś brzmią tak samo, a pisownię trzeba zapamiętać.' },
  { znak: 'Óo', tytul: 'Ó i u', tresc: 'Dawniej „ó” wymawiano inaczej niż „u”, bliżej „o”. Dlatego „ó” często wymienia się na „o”: stół - stoły, lód - lodu, wóz - wozy.' },
  { znak: '🦅', tytul: 'Orle gniazdo', tresc: 'Według legendy Lech zobaczył orła w gnieździe i tam założył gród. Stąd nazwa Gniezno i orzeł w godle.' },
  { znak: 'W+S', tytul: 'Wars i Sawa', tresc: 'Według legendy nazwa Warszawy pochodzi od imion rybaka Warsa i jego żony Sawy.' },
  { znak: '🐉', tytul: 'Smok wawelski', tresc: 'W legendzie szewc pokonał smoka spod Wawelu podstępem: dał mu owcę wypchaną siarką.' },
  { znak: 'Pl', tytul: 'Skąd „Polska”?', tresc: 'Nazwa Polski pochodzi najpewniej od plemienia Polan, a ta od słowa „pole”.' },
  { znak: '1797', tytul: 'Hymn z Włoch', tresc: 'Słowa hymnu, „Mazurka Dąbrowskiego”, napisał Józef Wybicki w 1797 roku we Włoszech, dla polskich legionów.' },
  { znak: '☕', tytul: 'Kawa z Turcji', tresc: 'Słowo „kawa” przyszło do nas z tureckiego („kahve”). Razem z samą kawą.' },
  { znak: 'De', tytul: 'Słowa z niemieckiego', tresc: '„Szlafrok” to niemieckie „Schlafrock”, czyli „suknia do spania”. Z niemieckiego mamy też np. „rynek”.' },
  { znak: '🤖', tytul: 'Skąd się wziął robot', tresc: 'Słowo „robot” wymyślili Czesi - bracia Karel i Josef Čapkowie, sto lat temu. Pochodzi od słowa „robota”, czyli praca.' },
  { znak: 'Sł', tytul: 'Rodzina języków', tresc: 'Polski to język słowiański, najbliżej mu do czeskiego i słowackiego. Dlatego Czecha i Słowaka często da się trochę zrozumieć.' },
  { znak: '21', tytul: 'Święto języka', tresc: '21 lutego to Międzynarodowy Dzień Języka Ojczystego. Tego dnia świętuje się wszystkie języki świata.' },
  { znak: 'Nob', tytul: 'Polscy nobliści', tresc: 'Literacką Nagrodę Nobla dostało pięcioro Polaków, m.in. Henryk Sienkiewicz, Wisława Szymborska i Olga Tokarczuk.' },
  { znak: 'H.S.', tytul: 'Pierwszy Nobel', tresc: 'Henryk Sienkiewicz dostał Nobla w 1905 roku. Napisał też „W pustyni i w puszczy” - może przeczytasz ją w klasie 5 albo 6.' },
  { znak: 'P.T.', tytul: '„Pan Tadeusz” z Paryża', tresc: 'Adam Mickiewicz napisał „Pana Tadeusza” w Paryżu, daleko od Polski, za którą tęsknił.' },
  { znak: 'J.K.', tytul: 'Fraszki', tresc: 'Jan Kochanowski pisał fraszki - krótkie, często żartobliwe wierszyki. Ma ich prawie 300.' },
  { znak: 'kot', tytul: 'Zdrobnienie zdrobnienia', tresc: 'Od jednego słowa zrobisz kilka zdrobnień: kot - kotek - koteczek. Im dłuższe, tym czulsze.' },
  { znak: 'Brz', tytul: 'Brzęczyszczykiewicz', tresc: 'Grzegorz Brzęczyszczykiewicz to bohater sceny z filmu „Jak rozpętałem drugą wojnę światową”. Niemiecki oficer nie umiał zapisać jego nazwiska.' },
  { znak: 'M', tytul: 'Mama', tresc: 'W wielu językach „mama” brzmi podobnie: mama, mom, maman. To jedne z pierwszych sylab, jakie wymawia małe dziecko.' },
  { znak: 'Wig', tytul: 'Wigilia', tresc: 'Słowo „wigilia” pochodzi z łaciny i znaczy „czuwanie”. W Wigilię czeka się na święta.' },
  { znak: 'Bog', tytul: 'Najstarsza pieśń', tresc: '„Bogurodzica” to jeden z najstarszych polskich tekstów poetyckich. Śpiewali ją rycerze przed bitwą pod Grunwaldem.' },
  { znak: '⇄', tytul: 'Długi palindrom', tresc: '„Może jutro ta dama da tortu jeżom” czytane od tyłu brzmi tak samo. Sprawdź!' },
  { znak: 'ę', tytul: 'Samogłoski nosowe', tresc: '„Ą” i „ę” to samogłoski nosowe - część powietrza ucieka nosem. Takich liter nie ma np. w angielskim.' },
  { znak: '?!', tytul: 'Lęk przed długimi słowami', tresc: 'Żartobliwe słowo „hipopotomonstroseskwipedaliofobia” oznacza lęk przed długimi słowami. Samo jest bardzo długie.' },
  { znak: '9:5', tytul: '9 liter, 5 głosek', tresc: '„Chrząszcz” ma 9 liter, ale tylko 5 głosek: ch, rz, ą, sz, cz. Sprawdź na palcach!' },
  { znak: 'Fal', tytul: 'Fala słów', tresc: 'Co roku do słowników trafiają nowe słowa, a stare znikają. Język żyje i zmienia się razem z ludźmi.' },
  { znak: '★', tytul: 'Mistrz kolekcji', tresc: 'Masz wszystkie ciekawostki! Teraz ty opowiedz jedną w klasie.' },
];
