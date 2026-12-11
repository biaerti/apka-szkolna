// Quiz na zywo - klasa 4, rozdział III. Pytania jednokrotne z materialy/klasa4-rozdzial3/kahoot.mjs
// (`ok` liczone od 0) + pytania wielokrotne, wpisywane i otwarte (ocenia AI).

import type { PytanieGry } from '../../lib/gra';

export const PYTANIA: PytanieGry[] = [
    // Przedsiębiorczość
    { typ: 'jeden', t: 'Osoba przedsiębiorcza to ktoś, kto…', o: ['ma bardzo dużo pieniędzy', 'nigdy nie popełnia błędów', 'ma pomysł i zabiera się do działania', 'zawsze robi to samo co inni'], ok: 2 },
    { typ: 'jeden', t: 'Kto zachowuje się przedsiębiorczo?', o: ['Bartek marzy o sklepiku, ale nic nie robi.', 'Iga robi zakładki do książek i sprzedaje je na kiermaszu.', 'Filip czeka, aż ktoś coś wymyśli za niego.', 'Ola narzeka, że w szkole jest nudno.'], ok: 1, czas: 30 },
    { typ: 'jeden', t: 'Staś po raz dwudziesty próbuje zrobić trik na deskorolce. Jaki jest Staś?', o: ['leniwy', 'wytrwały', 'nieśmiały', 'roztargniony'], ok: 1 },
    { typ: 'jeden', t: 'Na wycieczce pękł ci pasek plecaka. Co zrobi osoba zaradna?', o: ['Usiądzie i będzie płakać.', 'Wyrzuci plecak do kosza.', 'Obrazi się na cały świat.', 'Zwiąże pasek sznurkiem i pójdzie dalej.'], ok: 3 },
    { typ: 'otwarta', t: 'Podaj przykład: co może zrobić w szkole osoba przedsiębiorcza?', wzor: 'Osoba przedsiębiorcza ma pomysł i sama zabiera się do działania. Np. organizuje kiermasz ciast, żeby zebrać pieniądze na wycieczkę klasy, albo zakłada gazetkę szkolną.', kryteria: '1 pkt: konkretne działanie (coś robi, a nie tylko marzy). 1 pkt: działanie ma cel albo jest własnym pomysłem ucznia.', maks: 2 },
    // Przysłowia
    { typ: 'jeden', t: 'Czym jest przysłowie?', o: ['krótkim, mądrym zdaniem powtarzanym od dawna', 'długim opowiadaniem o zwierzętach', 'ogłoszeniem na tablicy', 'wierszem o miłości'], ok: 0 },
    { typ: 'jeden', t: '„Ziarnko do ziarnka, a zbierze się miarka.” O czym mówi to przysłowie?', o: ['Trzeba jeść dużo zboża.', 'Małe oszczędności z czasem dają dużo.', 'Nie warto zbierać pieniędzy.', 'Ptaki lubią ziarno.'], ok: 1 },
    { typ: 'jeden', t: 'Pięć osób naraz dekoruje klasę i wychodzi bałagan. Które przysłowie pasuje?', o: ['Kto rano wstaje, temu Pan Bóg daje.', 'Ziarnko do ziarnka, a zbierze się miarka.', 'Gdzie kucharek sześć, tam nie ma co jeść.', 'Nie chwal dnia przed zachodem słońca.'], ok: 2, czas: 30 },
    { typ: 'jeden', t: 'Babcia dała ci w prezencie sweter, który ci się nie podoba. Które przysłowie pasuje?', o: ['Darowanemu koniowi nie zagląda się w zęby.', 'Gdzie kucharek sześć, tam nie ma co jeść.', 'Co nagle, to po diable.', 'Kto rano wstaje, temu Pan Bóg daje.'], ok: 0, czas: 30 },
    { typ: 'otwarta', t: 'Co znaczy przysłowie „Co nagle, to po diable”? Wyjaśnij własnymi słowami.', wzor: 'Przysłowie mówi, że gdy robimy coś w pośpiechu, bez zastanowienia, zwykle wychodzi to źle. Lepiej działać spokojnie i starannie.', kryteria: '2 pkt: sens - pośpiech prowadzi do błędów albo złego efektu. 1 pkt: tylko część sensu, np. samo „nie spiesz się”. 0 pkt: dosłownie o diable albo nie na temat.', maks: 2 },
    // Czytanki
    { typ: 'jeden', t: 'Co wymyślił 15-letni Chester Greenwood?', o: ['łyżwy', 'czapkę z daszkiem', 'szalik z polaru', 'nauszniki'], ok: 3 },
    { typ: 'jeden', t: 'Dlaczego Chester wymyślił swój wynalazek?', o: ['Chciał wygrać konkurs.', 'Wełniana czapka go gryzła i uczulała.', 'Kazał mu nauczyciel.', 'Zgubił szalik.'], ok: 1 },
    { typ: 'jeden', t: 'Mikaila Ulmer sprzedaje lemoniadę z miodem. Komu pomaga część zysku?', o: ['pszczołom', 'psom ze schroniska', 'kolegom z klasy', 'rybom w oceanie'], ok: 0 },
    { typ: 'jeden', t: 'Co sprzedawano w zabawie w sklep w tekście „8 + 2 i domek w lesie”?', o: ['lody', 'pączki', 'gofry', 'lemoniadę'], ok: 2 },
    { typ: 'jeden', t: 'Co zaskoczyło bohaterów tekstu „8 + 2 i domek w lesie”?', o: ['Zgubili klucze do domku.', 'Spadł śnieg w lipcu.', 'Do lasu przyszedł niedźwiedź.', 'Przyszli prawdziwi klienci.'], ok: 3 },
    // Przymiotnik
    { typ: 'jeden', t: 'Na jakie pytania odpowiada przymiotnik?', o: ['co robi? co się z nim dzieje?', 'jaki? jaka? jakie?', 'kto? co?', 'jak? gdzie? kiedy?'], ok: 1 },
    { typ: 'jeden', t: 'Który wyraz jest przymiotnikiem?', o: ['słodzić', 'słodycz', 'słodko', 'słodki'], ok: 3 },
    { typ: 'jeden', t: 'Ile przymiotników jest w zdaniu: „Mały, puszysty kotek śpi na miękkiej poduszce”?', o: ['jeden', 'dwa', 'trzy', 'cztery'], ok: 2, czas: 30 },
    { typ: 'jeden', t: '„Kamil szybko biegnie.” Czy „szybko” to przymiotnik?', o: ['Tak, bo nazywa cechę.', 'Tak, bo stoi przy czasowniku.', 'Nie, bo odpowiada na pytanie: jak?', 'Nie, bo to rzeczownik.'], ok: 2 },
    { typ: 'jeden', t: '„Pies głośno szczeka.” Jaką częścią mowy jest wyraz „głośno”?', o: ['przymiotnik', 'rzeczownik', 'czasownik', 'przysłówek'], ok: 3 },
    { typ: 'wiele', t: 'Zaznacz WSZYSTKIE przymiotniki.', o: ['puszysty', 'biegać', 'ciepłe', 'obok'], ok: [0, 2] },
    { typ: 'otwarta', t: 'Czym jest przymiotnik? Wyjaśnij własnymi słowami i podaj przykład.', wzor: 'Przymiotnik to odmienna część mowy, która nazywa cechy osób, zwierząt, rzeczy i zjawisk. Odpowiada na pytania: jaki? jaka? jakie? Np. wesoły chłopiec, zimna woda.', kryteria: '1 pkt: nazywa cechy albo odpowiada na pytania jaki? jaka? jakie? (własne słowa wystarczą). 1 pkt: poprawny przykład przymiotnika.', maks: 2 },
    // Odmiana przymiotnika
    { typ: 'jeden', t: 'Przez co odmienia się przymiotnik?', o: ['tylko przez osoby', 'przez przypadki, liczby i rodzaje', 'tylko przez czasy', 'w ogóle się nie odmienia'], ok: 1 },
    { typ: 'jeden', t: 'Który zapis jest poprawny?', o: ['czerwona jabłko', 'czerwony jabłko', 'czerwonych jabłko', 'czerwone jabłko'], ok: 3 },
    { typ: 'jeden', t: 'Uzupełnij: „Po meczu … kibice śpiewali na trybunach.”', o: ['radosne', 'radośni', 'radosny', 'radosna'], ok: 1 },
    { typ: 'jeden', t: 'Uzupełnij: „Pojechaliśmy nad morze … pociągiem.”', o: ['nocnym', 'nocny', 'nocnego', 'nocna'], ok: 0 },
    { typ: 'jeden', t: 'W którym zdaniu jest błąd?', o: ['Lubię moją nową bluzę.', 'Szukam zielonego długopisu.', 'Bawię się z młodszym siostrą.', 'Mam nowe trampki.'], ok: 2 },
    // Stopniowanie
    { typ: 'jeden', t: 'Jak nazywają się stopnie przymiotnika?', o: ['mały, średni, duży', 'równy, wyższy, najwyższy', 'pierwszy, drugi, trzeci', 'krótki, dłuższy, długi'], ok: 1 },
    { typ: 'jeden', t: 'Jaki jest stopień najwyższy przymiotnika „zimny”?', o: ['zimniejszy', 'bardzo zimny', 'najzimniejszy', 'najbardziej zimniejszy'], ok: 2 },
    { typ: 'jeden', t: 'Stopień wyższy przymiotnika „dobry” to…', o: ['dobrzejszy', 'bardziej dobry', 'najlepszy', 'lepszy'], ok: 3 },
    { typ: 'jeden', t: 'Który przymiotnik stopniuje się nieregularnie?', o: ['mały', 'cichy', 'wąski', 'tani'], ok: 0 },
    { typ: 'jeden', t: 'Który przymiotnik się NIE stopniuje?', o: ['ciepły', 'gruby', 'srebrny', 'miły'], ok: 2 },
    { typ: 'jeden', t: 'Która forma jest BŁĘDNA?', o: ['najmądrzejszy', 'mniejszy', 'najbardziej ciekawy', 'bardziej najlepszy'], ok: 3 },
    { typ: 'wiele', t: 'Zaznacz WSZYSTKIE przymiotniki w stopniu wyższym.', o: ['mądrzejszy', 'najmłodszy', 'cieplejsza', 'gorszy'], ok: [0, 2, 3] },
    { typ: 'krotka', t: 'Wpisz stopień najwyższy przymiotnika „dobry”.', ok: ['najlepszy'] },
    // „Nie” z przymiotnikami
    { typ: 'jeden', t: 'Jak piszemy „nie” z przymiotnikami?', o: ['razem', 'osobno', 'z kreską: nie-miły', 'wielką literą'], ok: 0 },
    { typ: 'jeden', t: 'Który zapis jest poprawny?', o: ['Ta zupa jest nie słona.', 'Ta zupa jest niesłona.', 'Ta zupa jest Nie słona.', 'Ta zupa jest nie-słona.'], ok: 1 },
    { typ: 'jeden', t: 'W którym zdaniu „nie” piszemy OSOBNO?', o: ['To (nie)duży pies.', 'Mam (nie)wygodne buty.', 'To (nie)zwykły dzień.', 'Ja (nie)lubię szpinaku.'], ok: 3 },
    { typ: 'krotka', t: 'Zapisz poprawnie: (nie)wysoki chłopiec.', ok: ['niewysoki', 'niewysoki chłopiec'] },
    // Opis przedmiotu
    { typ: 'jeden', t: 'Z jakich części składa się opis przedmiotu?', o: ['nagłówek, kontakt, podpis', 'wstęp, rozwinięcie, zakończenie', 'tylko z listy cech', 'z pytań i odpowiedzi'], ok: 1 },
    { typ: 'jeden', t: 'Co piszemy we wstępie opisu przedmiotu?', o: ['co to za przedmiot i skąd go mam', 'jakiego koloru są guziki', 'numer telefonu', 'co jadłem na obiad'], ok: 0 },
    { typ: 'jeden', t: 'W jakiej kolejności opisujemy przedmiot w rozwinięciu?', o: ['od szczegółu do ogółu', 'w dowolnej, byle szybko', 'od ogółu do szczegółu', 'od końca do początku'], ok: 2 },
    { typ: 'jeden', t: '„Mój zegarek cicho tyka.” Jakim zmysłem to poznajemy?', o: ['wzrokiem', 'węchem', 'dotykiem', 'słuchem'], ok: 3 },
    { typ: 'jeden', t: 'Które zdanie pasuje do ZAKOŃCZENIA opisu parasola?', o: ['Parasol ma żółtą rączkę.', 'Materiał jest w niebieskie paski.', 'Lubię ten parasol, bo dostałem go od taty na urodziny.', 'Parasol składa się na pół.'], ok: 2, czas: 30 },
    { typ: 'jeden', t: 'Którym słowem najlepiej opiszesz koc w dotyku?', o: ['ładny', 'miękki', 'fajny', 'normalny'], ok: 1 },
    { typ: 'otwarta', t: 'Opisz jednym zdaniem swój plecak. Użyj co najmniej dwóch przymiotników.', wzor: 'Np. Mój plecak jest duży, granatowy i ma miękkie, szerokie szelki. (Zdanie opisuje wygląd, są co najmniej dwa przymiotniki: duży, granatowy, miękkie, szerokie.)', kryteria: '1 pkt: zdanie opisuje wygląd plecaka. 1 pkt: są co najmniej dwa przymiotniki (np. granatowy, duży, miękki). Błędy ortograficzne nie odbierają punktów.', maks: 2 },
    // Ogłoszenie
    { typ: 'jeden', t: 'Czym jest ogłoszenie?', o: ['listem do przyjaciela', 'opisem przyrody', 'długim opowiadaniem', 'krótką informacją dla wielu ludzi'], ok: 3 },
    { typ: 'jeden', t: 'Czego brakuje w ogłoszeniu: „Zgubiłem rower. Proszę o zwrot.”?', o: ['opisu roweru i kontaktu', 'wierszyka', 'przysłowia', 'stopnia najwyższego'], ok: 0 },
    { typ: 'jeden', t: 'Które zdanie warto WYRZUCIĆ z ogłoszenia o znalezionym kotku?', o: ['Kotek jest rudy i ma białą łapkę.', 'Znaleziony przy ul. Leśnej 5.', 'Rano jadłem płatki z mlekiem.', 'Kontakt: pokój nauczycielski.'], ok: 2, czas: 30 },
    { typ: 'jeden', t: 'Który nagłówek pasuje do ogłoszenia o kiermaszu ciast?', o: ['Zgubiono!', 'Zapraszamy na kiermasz ciast!', 'Sprzedam rower', 'Kupię znaczki'], ok: 1 },
    { typ: 'jeden', t: 'Co MUSI być w ogłoszeniu o turnieju szachowym?', o: ['wygląd organizatora', 'historia szachów', 'co, gdzie, kiedy i kontakt', 'tylko podpis'], ok: 2 },
    { typ: 'wiele', t: 'Zaznacz WSZYSTKO, co powinno być w ogłoszeniu.', o: ['co się wydarzy', 'kiedy i gdzie', 'opis pogody z wczoraj', 'kto ogłasza albo kontakt'], ok: [0, 1, 3] },
    { typ: 'otwarta', t: 'Co to jest ogłoszenie? Wyjaśnij własnymi słowami.', wzor: 'Ogłoszenie to krótki tekst, który informuje wiele osób o czymś ważnym, np. o wydarzeniu, zgubie albo sprzedaży. Mówi: co się stanie, gdzie, kiedy i kto ogłasza albo jak się skontaktować.', kryteria: '1 pkt: krótka informacja skierowana do wielu osób. 1 pkt: o czym może być albo co w nim jest (co, gdzie, kiedy, kontakt) albo trafny przykład.', maks: 2 },
    // Rodzina wyrazów
    { typ: 'jeden', t: 'Co łączy wyrazy z jednej rodziny?', o: ['ta sama długość', 'ta sama pierwsza litera', 'rym', 'wspólna cząstka i podobne znaczenie'], ok: 3 },
    { typ: 'jeden', t: 'Który wyraz NIE należy do rodziny wyrazu „mak”?', o: ['makowiec', 'makowy', 'makaron', 'maczek'], ok: 2 },
    { typ: 'jeden', t: 'Który wyraz jest pokrewny do wyrazu „pszczoła”?', o: ['pszenica', 'pszczelarz', 'piszczałka', 'psotnik'], ok: 1 },
    { typ: 'jeden', t: 'Który wyraz z rodziny podpowiada, że w „wóz” piszemy ó?', o: ['wózek', 'wozy', 'wuj', 'wózkowy'], ok: 1 },
    { typ: 'wiele', t: 'Zaznacz WSZYSTKIE wyrazy z rodziny wyrazu „las”.', o: ['leśniczy', 'lis', 'leśny', 'zalesić'], ok: [0, 2, 3] },
    { typ: 'otwarta', t: 'Co to jest rodzina wyrazów? Wyjaśnij i podaj dwa wyrazy z jednej rodziny.', wzor: 'Rodzina wyrazów to wyrazy pokrewne: mają wspólną część (rdzeń) i są ze sobą związane znaczeniem. Np. dom, domek, domowy, domownik.', kryteria: '1 pkt: wspólna część (rdzeń) albo podobne, związane znaczenie. 1 pkt: dwa poprawne wyrazy z jednej rodziny.', maks: 2 },
    // Ó i u
    { typ: 'jeden', t: 'Dlaczego w wyrazie „sznurówka” piszemy ó?', o: ['bo ma zakończenie -ówka', 'bo wymienia się na u', 'bo jest na początku wyrazu', 'bo to wyjątek'], ok: 0 },
    { typ: 'jeden', t: 'Która reguła tłumaczy pisownię wyrazu „nóż”?', o: ['zakończenie -ów', 'u na początku wyrazu', 'ó wymienia się na o: noże', 'zakończenie -unek'], ok: 2 },
    { typ: 'jeden', t: 'W którym wyrazie w lukę wpiszesz u?', o: ['ł_dka', 'samoch_d', 'kr_lik', 'ład_nek'], ok: 3 },
    { typ: 'jeden', t: 'Który wyraz zapisano BŁĘDNIE?', o: ['ołówek', 'umywalka', 'żułw', 'Kraków'], ok: 2 },
    { typ: 'jeden', t: 'Dlaczego w wyrazie „kupuję” piszemy u?', o: ['bo ó wymienia się na o', 'bo jest cząstka -uj- (kupujesz)', 'bo ma zakończenie -ów', 'bo to wyjątek'], ok: 1 },
    { typ: 'krotka', t: 'Uzupełnij i wpisz cały wyraz: kr_l (władca).', ok: ['król'] },
    { typ: 'krotka', t: 'Utwórz przymiotnik od wyrazu „miód”: … herbata.', ok: ['miodowa', 'miodowa herbata'] },
    { typ: 'otwarta', t: 'Dlaczego w wyrazie „stół” piszemy ó? Wyjaśnij i podaj wyraz z rodziny.', wzor: 'Piszemy ó, bo w innych wyrazach z tej rodziny wymienia się ono na o: stół - stoły, stolik, stołowy.', kryteria: '1 pkt: ó wymienia się na o. 1 pkt: poprawny wyraz z rodziny z o (stoły, stołu, stolik, stołowy).', maks: 2 },
    // Opis postaci
    { typ: 'jeden', t: 'Od czego zaczynamy opis postaci?', o: ['od ubioru', 'od opinii o niej', 'od przedstawienia: kto to i skąd go znam', 'od butów'], ok: 2 },
    { typ: 'jeden', t: 'Które zdanie mówi najwięcej o wyglądzie wujka?', o: ['Mój wujek jest normalny.', 'Mój wujek ma rudą brodę i okulary w grubych oprawkach.', 'Mój wujek jest ładny.', 'Mój wujek jest fajny.'], ok: 1, czas: 30 },
    { typ: 'jeden', t: 'Co piszemy w zakończeniu opisu postaci?', o: ['co o niej myślę i dlaczego', 'jaki ma numer buta', 'jej adres', 'ile kosztuje jej kurtka'], ok: 0 },
];
