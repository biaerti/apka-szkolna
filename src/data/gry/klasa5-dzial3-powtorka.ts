// Powtorka dzialu 3 (klasa 5) z nauczycielem i telefonami: temat = slajd "Przypomnienie"
// (src/data/przypomnienia.ts, id p5-d3-*), nauczyciel tlumaczy, a zaraz potem 3 pytania
// na telefony: 2 x A-D i 1 pisane. Tak jak lekcja 29a z karta pracy, tylko zamiast karty quiz.
// `temat` stoi przy pierwszym pytaniu kazdego tematu - ekran quizu pokazuje wtedy slajd.
// Przyklady wlasne, inne niz w zestawie klasa5-dzial3, kartach k5d3-* i sprawdzianie.

import type { PytanieGry } from '../../lib/gra';

/** Pytanie wpisywane i otwarte dostaja troche wiecej czasu niz A-D (20 s). */
const WPISZ = 40;
const NAPISZ = 60;

export const PYTANIA: PytanieGry[] = [
  // 1. Epitet
  { temat: 'p5-d3-epitet', typ: 'jeden', t: 'Który wyraz jest epitetem w zdaniu: „Dziadek naprawił stary zegar”?', o: ['naprawił', 'zegar', 'dziadek', 'stary'], ok: 3, dlaczego: 'Jaki zegar? Stary. Epitet określa rzeczownik.' },
  { typ: 'jeden', t: 'Który epitet zbuduje nastrój GROZY: „W … domu skrzypiały schody”?', o: ['przytulnym', 'opuszczonym', 'słonecznym', 'kolorowym'], ok: 1, dlaczego: 'Opuszczony dom budzi niepokój. Pozostałe epitety kojarzą się miło.' },
  { typ: 'otwarta', czas: NAPISZ, t: 'Dopisz dwa trafne epitety do rzeczownika „burza”.', wzor: 'Np. gwałtowna, letnia burza (albo: groźna, głośna, nocna).', kryteria: '1 pkt za każdy z dwóch epitetów, który pasuje do burzy i odpowiada na pytanie jaka? Nie liczą się puste słowa: fajna, ładna, super. Błędy ortograficzne nie odbierają punktów.', maks: 2 },

  // 2. Autorytet, idol, dedykacja
  { temat: 'p5-d3-autorytet', typ: 'jeden', t: 'Kogo nazwiemy AUTORYTETEM?', o: ['sąsiadkę, bo pomaga innym i dotrzymuje słowa', 'youtubera, bo ma milion widzów', 'aktorkę, bo modnie się ubiera', 'piosenkarza, bo jest w telewizji'], ok: 0, czas: 30, dlaczego: 'Autorytet szanujemy za to, jak postępuje. Sława, wygląd i liczba widzów to powody, żeby mieć idola.' },
  { typ: 'jeden', t: 'Zosia ma 12 plakatów piosenkarki i czesze się tak jak ona. Kim jest dla niej piosenkarka?', o: ['autorytetem', 'narratorką', 'idolką', 'reżyserką'], ok: 2, dlaczego: 'Zosia podziwia sławną osobę i naśladuje jej wygląd - to idolka.' },
  { typ: 'otwarta', czas: NAPISZ, t: 'Napisz krótką dedykację do książki dla osoby, której chcesz za coś podziękować.', wzor: 'Np. Mojemu bratu Antkowi - za to, że nauczył mnie jeździć na rowerze.', kryteria: '1 pkt: wiadomo, komu poświęcamy książkę (Dla..., Mojemu..., Pani...). 1 pkt: wiadomo, za co dziękujemy.', maks: 2 },

  // 3. Informacja czy opinia
  { temat: 'p5-d3-opinia', typ: 'jeden', t: 'Które zdanie jest OPINIĄ?', o: ['Wycieczka kosztuje 80 złotych.', 'Autokar odjeżdża o ósmej.', 'Jedziemy do Torunia.', 'Ta wycieczka jest za krótka.'], ok: 3, dlaczego: '„Za krótka” to czyjaś ocena. Cenę, godzinę i miejsce da się sprawdzić.' },
  { typ: 'jeden', t: 'Które słowo zdradza opinię: „Chyba będzie padać podczas meczu”?', o: ['padać', 'podczas', 'chyba', 'meczu'], ok: 2, dlaczego: '„Chyba” pokazuje, że ktoś tylko przypuszcza.' },
  { typ: 'otwarta', czas: NAPISZ, t: 'Zamień informację w opinię: „Ten film trwa trzy godziny.”', wzor: 'Np. Moim zdaniem ten film jest za długi.', kryteria: '1 pkt: zdanie jest oceną albo przypuszczeniem (moim zdaniem, sądzę, chyba, za długi, najlepszy...). 1 pkt: dotyczy tego filmu albo jego długości.', maks: 2 },

  // 4. Odmiana przymiotnika
  { temat: 'p5-d3-przymiotnik', typ: 'jeden', t: 'Uzupełnij: „Na lotnisku czekali … piloci.”', o: ['zmęczone', 'zmęczony', 'zmęczeni', 'zmęczonych'], ok: 2, dlaczego: 'Piloci to oni - rodzaj męskoosobowy: zmęczeni piloci.' },
  { typ: 'jeden', t: 'Które połączenie jest POPRAWNE?', o: ['leniwi koty', 'leniwe koty', 'leniwy koty', 'leniwych koty'], ok: 1, dlaczego: 'Koty to one - rodzaj niemęskoosobowy: leniwe koty.' },
  { typ: 'krotka', czas: WPISZ, t: 'Wpisz przymiotnik w dobrej formie: „Na boisko wybiegli (wysoki) … koszykarze.”', ok: ['wysocy', 'wysocy koszykarze'], dlaczego: 'Koszykarze to oni - rodzaj męskoosobowy: wysocy.' },

  // 5. Stopniowanie
  { temat: 'p5-d3-stopniowanie', typ: 'jeden', t: 'Który przymiotnik stopniuje się NIEREGULARNIE?', o: ['ciepły', 'zły', 'nowy', 'gruby'], ok: 1, dlaczego: 'Zły - gorszy - najgorszy: stopień wyższy to zupełnie inny wyraz.' },
  { typ: 'jeden', t: 'Który przymiotnik się NIE stopniuje?', o: ['gliniany', 'jasny', 'twardy', 'drogi'], ok: 0, dlaczego: 'Gliniany mówi, z czego coś jest. Nic nie może być „bardziej gliniane”.' },
  { typ: 'krotka', czas: WPISZ, t: 'Wpisz stopień wyższy przymiotnika „lekki”.', ok: ['lżejszy'], dlaczego: 'Lekki - lżejszy - najlżejszy.' },

  // 6. Ludzie filmu i rodzaje filmów
  { temat: 'p5-d3-film', typ: 'jeden', t: 'Kto obsługuje kamerę i filmuje aktora z bliska albo z daleka?', o: ['operator', 'scenograf', 'montażysta', 'kaskader'], ok: 0, dlaczego: 'Operator filmuje. Montażysta dopiero potem skleja nagrane sceny.' },
  { typ: 'jeden', t: 'Film o prawdziwym życiu Marii Skłodowskiej-Curie, ze starymi zdjęciami i listami, to film…', o: ['animowany', 'fantasy', 'fabularny', 'dokumentalny'], ok: 3, dlaczego: 'Pokazuje prawdziwe wydarzenia i prawdziwe pamiątki - to film dokumentalny.' },
  { typ: 'krotka', czas: WPISZ, t: 'Kto projektuje dekoracje do filmu? Wpisz nazwę zawodu.', ok: ['scenograf', 'scenografka'], dlaczego: 'Scenograf projektuje dekoracje, czyli scenografię.' },

  // 7. Sprawozdanie z filmu
  { temat: 'p5-d3-sprawozdanie', typ: 'jeden', t: 'Gdzie w sprawozdaniu napiszesz: „W czwartek klasa obejrzała w kinie »Wyspę sów«”?', o: ['we wstępie', 'w rozwinięciu', 'w zakończeniu', 'nigdzie, to zbędne'], ok: 0, dlaczego: 'Kiedy, gdzie, z kim i tytuł - to informacje do wstępu.' },
  { typ: 'jeden', t: 'Które zdanie pasuje do ROZWINIĘCIA sprawozdania z filmu?', o: ['Polecam ten film wszystkim.', 'W sobotę byłam w kinie.', 'Na końcu sowa okazuje się królową.', 'Nastrojowa muzyka budowała napięcie.'], ok: 3, czas: 30, dlaczego: 'W rozwinięciu piszemy, co zrobiło wrażenie. Polecenie to zakończenie, data - wstęp, a finału nie zdradzamy.' },
  { typ: 'otwarta', czas: NAPISZ, t: 'Co zrobiło na tobie wrażenie w filmie, który znasz? Napisz jedno zdanie do rozwinięcia sprawozdania.', wzor: 'Np. Największe wrażenie zrobiły na mnie kostiumy, bo zbroje rycerzy wyglądały jak prawdziwe.', kryteria: '1 pkt: wskazany element filmu (gra aktorów, muzyka, kostiumy, scenografia, efekty, zdjęcia, dialogi). 1 pkt: napisane, jaki był albo dlaczego zrobił wrażenie. Tytuł filmu nie jest wymagany.', maks: 2 },

  // 8. Liczebnik główny i porządkowy
  { temat: 'p5-d3-liczebnik', typ: 'jeden', t: 'Który wyraz jest liczebnikiem GŁÓWNYM?', o: ['dziewiąty', 'setny', 'czternaście', 'pierwsza'], ok: 2, dlaczego: 'Ile? Czternaście. Pozostałe odpowiadają na pytanie który? która? - są porządkowe.' },
  { typ: 'jeden', t: 'Uzupełnij: „Po gałęzi biegały … wiewiórki.”', o: ['dwa', 'dwaj', 'dwoje', 'dwie'], ok: 3, dlaczego: 'Ta wiewiórka - rodzaj żeński, więc: dwie wiewiórki.' },
  { typ: 'krotka', czas: WPISZ, t: 'Napisz datę słowami: „Święto Trzech Króli jest (6) … stycznia.”', ok: ['szóstego', 'szóstego stycznia'], dlaczego: 'W dacie używamy liczebnika porządkowego: szóstego stycznia.' },

  // 9. Liczebnik zbiorowy, lata
  { temat: 'p5-d3-zbiorowy', typ: 'jeden', t: 'Uzupełnij: „W zagrodzie stało … źrebiąt.”', o: ['trzy', 'trzech', 'trzej', 'troje'], ok: 3, dlaczego: 'Źrebięta to młode zwierzęta - używamy liczebnika zbiorowego: troje źrebiąt.' },
  { typ: 'jeden', t: 'Jak przeczytasz: „w 2028 roku”?', o: ['w dwutysięcznym dwudziestym ósmym roku', 'w dwa tysiące dwudziestym ósmym roku', 'w dwa tysiące dwadzieścia osiem roku', 'w dwa tysiące dwadzieścia ósmym roku'], ok: 1, czas: 30, dlaczego: 'Odmieniamy tylko dwa ostatnie wyrazy: dwudziestym ósmym. Dwa tysiące się nie zmienia.' },
  { typ: 'krotka', czas: WPISZ, t: 'Wpisz słowem liczebnik zbiorowy: „W gnieździe siedzi (5) … piskląt.”', ok: ['pięcioro', 'pięcioro piskląt'], dlaczego: 'Pisklęta to młode zwierzęta: pięcioro piskląt.' },

  // 10. Daty i kropka
  { temat: 'p5-d3-daty', typ: 'jeden', t: 'Który zapis daty jest POPRAWNY?', o: ['14.II.2027', '14 II 2027', '14. lutego 2027', '14. II 2027'], ok: 1, dlaczego: 'Miesiąc cyfrą rzymską albo słowem - nie stawiamy kropek: 14 II 2027.' },
  { typ: 'jeden', t: 'W którym zdaniu brakuje kropki po liczbie?', o: ['Mam 7 ołówków.', 'Wrócę 9 kwietnia.', 'Siedzę w 4 ławce.', 'Kupiłam 2 bilety.'], ok: 2, czas: 30, dlaczego: 'W której ławce? W czwartej. To liczebnik porządkowy, więc piszemy: w 4. ławce.' },
  { typ: 'krotka', czas: WPISZ, t: 'Zapisz datę z miesiącem cyfrą rzymską: 25 września 2027 r.', ok: ['25 IX 2027', '25 IX 2027 r.', '25 IX 2027 roku'], dlaczego: 'Wrzesień to dziewiąty miesiąc: IX. Bez kropek: 25 IX 2027.' },

  // 11. Ó i u
  { temat: 'p5-d3-ou', typ: 'jeden', t: 'Który wyraz jest dowodem, że „mróz” piszemy przez ó?', o: ['mrozy', 'mruczeć', 'mrówka', 'zmrużyć'], ok: 0, dlaczego: 'Mróz - mrozy: ó wymienia się na o.' },
  { typ: 'jeden', t: 'Który wyraz zapisano BŁĘDNIE?', o: ['dzidziuś', 'cieplutki', 'wizerónek', 'wędrówka'], ok: 2, dlaczego: 'Zakończenie -unek zawsze piszemy przez u: wizerunek.' },
  { typ: 'krotka', czas: WPISZ, t: 'Utwórz zdrobnienie z zakończeniem -uszko od wyrazu „jabłko”.', ok: ['jabłuszko'], dlaczego: 'Zdrobnienia na -uszko piszemy przez u: jabłuszko.' },
];
