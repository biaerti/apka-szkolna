// Kahoot - klasa 4, rozdział III „Od pomysłu do działania”: przedsiębiorczość, przysłowia, czytanki (Grabarczyk, Vestly),
// przymiotnik, odmiana, stopniowanie, „nie” z przymiotnikami, opis przedmiotu, ogłoszenie, rodzina wyrazów, ó i u, opis postaci.
// node materialy/kahoot.mjs klasa4-rozdzial3 -> output/kahoot/klasa4-rozdzial3-kahoot.pdf
// Przykłady własne: inne niż w filmikach, kartach, ćwiczeniach do domu i puli sprawdzianu.
// `ok` = numer poprawnej odpowiedzi (od 1), `czas` domyślnie 20 s, `img` = hasło do zdjęcia z Unsplash w Kahoocie.

export const KAHOOT = {
  plik: 'klasa4-rozdzial3-kahoot',
  tytul: 'Kahoot - klasa 4, rozdział III',
  opis: 'przedsiębiorczość, przysłowia, czytanki, przymiotnik (odmiana, stopniowanie, „nie”), opis przedmiotu i postaci, ogłoszenie, rodzina wyrazów, ó i u',
  pytania: [
    // Przedsiębiorczość
    { t: 'Osoba przedsiębiorcza to ktoś, kto…', o: ['ma bardzo dużo pieniędzy', 'nigdy nie popełnia błędów', 'ma pomysł i zabiera się do działania', 'zawsze robi to samo co inni'], ok: 3, img: 'light bulb idea' },
    { t: 'Kto zachowuje się przedsiębiorczo?', o: ['Bartek marzy o sklepiku, ale nic nie robi.', 'Iga robi zakładki do książek i sprzedaje je na kiermaszu.', 'Filip czeka, aż ktoś coś wymyśli za niego.', 'Ola narzeka, że w szkole jest nudno.'], ok: 2, czas: 30, img: 'bookmark' },
    { t: 'Staś po raz dwudziesty próbuje zrobić trik na deskorolce. Jaki jest Staś?', o: ['leniwy', 'wytrwały', 'nieśmiały', 'roztargniony'], ok: 2, img: 'skateboard' },
    { t: 'Na wycieczce pękł ci pasek plecaka. Co zrobi osoba zaradna?', o: ['Usiądzie i będzie płakać.', 'Wyrzuci plecak do kosza.', 'Obrazi się na cały świat.', 'Zwiąże pasek sznurkiem i pójdzie dalej.'], ok: 4, img: 'hiking backpack' },
    // Przysłowia
    { t: 'Czym jest przysłowie?', o: ['krótkim, mądrym zdaniem powtarzanym od dawna', 'długim opowiadaniem o zwierzętach', 'ogłoszeniem na tablicy', 'wierszem o miłości'], ok: 1, img: 'old books' },
    { t: '„Ziarnko do ziarnka, a zbierze się miarka.” O czym mówi to przysłowie?', o: ['Trzeba jeść dużo zboża.', 'Małe oszczędności z czasem dają dużo.', 'Nie warto zbierać pieniędzy.', 'Ptaki lubią ziarno.'], ok: 2, img: 'coins jar' },
    { t: 'Pięć osób naraz dekoruje klasę i wychodzi bałagan. Które przysłowie pasuje?', o: ['Kto rano wstaje, temu Pan Bóg daje.', 'Ziarnko do ziarnka, a zbierze się miarka.', 'Gdzie kucharek sześć, tam nie ma co jeść.', 'Nie chwal dnia przed zachodem słońca.'], ok: 3, czas: 30, img: 'messy room' },
    { t: 'Babcia dała ci w prezencie sweter, który ci się nie podoba. Które przysłowie pasuje?', o: ['Darowanemu koniowi nie zagląda się w zęby.', 'Gdzie kucharek sześć, tam nie ma co jeść.', 'Co nagle, to po diable.', 'Kto rano wstaje, temu Pan Bóg daje.'], ok: 1, czas: 30, img: 'knitted sweater' },
    // Czytanki
    { t: 'Co wymyślił 15-letni Chester Greenwood?', o: ['łyżwy', 'czapkę z daszkiem', 'szalik z polaru', 'nauszniki'], ok: 4, img: 'earmuffs' },
    { t: 'Dlaczego Chester wymyślił swój wynalazek?', o: ['Chciał wygrać konkurs.', 'Wełniana czapka go gryzła i uczulała.', 'Kazał mu nauczyciel.', 'Zgubił szalik.'], ok: 2, img: 'ice skating' },
    { t: 'Mikaila Ulmer sprzedaje lemoniadę z miodem. Komu pomaga część zysku?', o: ['pszczołom', 'psom ze schroniska', 'kolegom z klasy', 'rybom w oceanie'], ok: 1, img: 'honey bee' },
    { t: 'Co sprzedawano w zabawie w sklep w tekście „8 + 2 i domek w lesie”?', o: ['lody', 'pączki', 'gofry', 'lemoniadę'], ok: 3, img: 'waffles' },
    { t: 'Co zaskoczyło bohaterów tekstu „8 + 2 i domek w lesie”?', o: ['Zgubili klucze do domku.', 'Spadł śnieg w lipcu.', 'Do lasu przyszedł niedźwiedź.', 'Przyszli prawdziwi klienci.'], ok: 4, img: 'forest cabin' },
    // Przymiotnik
    { t: 'Na jakie pytania odpowiada przymiotnik?', o: ['co robi? co się z nim dzieje?', 'jaki? jaka? jakie?', 'kto? co?', 'jak? gdzie? kiedy?'], ok: 2, img: 'question mark' },
    { t: 'Który wyraz jest przymiotnikiem?', o: ['słodzić', 'słodycz', 'słodko', 'słodki'], ok: 4, img: 'candy' },
    { t: 'Ile przymiotników jest w zdaniu: „Mały, puszysty kotek śpi na miękkiej poduszce”?', o: ['jeden', 'dwa', 'trzy', 'cztery'], ok: 3, czas: 30, img: 'sleeping kitten' },
    { t: '„Kamil szybko biegnie.” Czy „szybko” to przymiotnik?', o: ['Tak, bo nazywa cechę.', 'Tak, bo stoi przy czasowniku.', 'Nie, bo odpowiada na pytanie: jak?', 'Nie, bo to rzeczownik.'], ok: 3, img: 'running track' },
    { t: '„Pies głośno szczeka.” Jaką częścią mowy jest wyraz „głośno”?', o: ['przymiotnik', 'rzeczownik', 'czasownik', 'przysłówek'], ok: 4, img: 'barking dog' },
    // Odmiana przymiotnika
    { t: 'Przez co odmienia się przymiotnik?', o: ['tylko przez osoby', 'przez przypadki, liczby i rodzaje', 'tylko przez czasy', 'w ogóle się nie odmienia'], ok: 2, img: 'puzzle pieces' },
    { t: 'Który zapis jest poprawny?', o: ['czerwona jabłko', 'czerwony jabłko', 'czerwonych jabłko', 'czerwone jabłko'], ok: 4, img: 'red apple' },
    { t: 'Uzupełnij: „Po meczu … kibice śpiewali na trybunach.”', o: ['radosne', 'radośni', 'radosny', 'radosna'], ok: 2, img: 'football fans' },
    { t: 'Uzupełnij: „Pojechaliśmy nad morze … pociągiem.”', o: ['nocnym', 'nocny', 'nocnego', 'nocna'], ok: 1, img: 'night train' },
    { t: 'W którym zdaniu jest błąd?', o: ['Lubię moją nową bluzę.', 'Szukam zielonego długopisu.', 'Bawię się z młodszym siostrą.', 'Mam nowe trampki.'], ok: 3, img: 'sisters playing' },
    // Stopniowanie
    { t: 'Jak nazywają się stopnie przymiotnika?', o: ['mały, średni, duży', 'równy, wyższy, najwyższy', 'pierwszy, drugi, trzeci', 'krótki, dłuższy, długi'], ok: 2, img: 'podium' },
    { t: 'Jaki jest stopień najwyższy przymiotnika „zimny”?', o: ['zimniejszy', 'bardzo zimny', 'najzimniejszy', 'najbardziej zimniejszy'], ok: 3, img: 'snowy mountain' },
    { t: 'Stopień wyższy przymiotnika „dobry” to…', o: ['dobrzejszy', 'bardziej dobry', 'najlepszy', 'lepszy'], ok: 4, img: 'thumbs up' },
    { t: 'Który przymiotnik stopniuje się nieregularnie?', o: ['mały', 'cichy', 'wąski', 'tani'], ok: 1, img: 'tiny toy' },
    { t: 'Który przymiotnik się NIE stopniuje?', o: ['ciepły', 'gruby', 'srebrny', 'miły'], ok: 3, img: 'silver jewelry' },
    { t: 'Która forma jest BŁĘDNA?', o: ['najmądrzejszy', 'mniejszy', 'najbardziej ciekawy', 'bardziej najlepszy'], ok: 4, img: 'owl' },
    // „Nie” z przymiotnikami
    { t: 'Jak piszemy „nie” z przymiotnikami?', o: ['razem', 'osobno', 'z kreską: nie-miły', 'wielką literą'], ok: 1, img: 'glue stick' },
    { t: 'Który zapis jest poprawny?', o: ['Ta zupa jest nie słona.', 'Ta zupa jest niesłona.', 'Ta zupa jest Nie słona.', 'Ta zupa jest nie-słona.'], ok: 2, img: 'salt shaker' },
    { t: 'W którym zdaniu „nie” piszemy OSOBNO?', o: ['To (nie)duży pies.', 'Mam (nie)wygodne buty.', 'To (nie)zwykły dzień.', 'Ja (nie)lubię szpinaku.'], ok: 4, img: 'spinach' },
    // Opis przedmiotu
    { t: 'Z jakich części składa się opis przedmiotu?', o: ['nagłówek, kontakt, podpis', 'wstęp, rozwinięcie, zakończenie', 'tylko z listy cech', 'z pytań i odpowiedzi'], ok: 2, img: 'notebook pen' },
    { t: 'Co piszemy we wstępie opisu przedmiotu?', o: ['co to za przedmiot i skąd go mam', 'jakiego koloru są guziki', 'numer telefonu', 'co jadłem na obiad'], ok: 1, img: 'teddy bear' },
    { t: 'W jakiej kolejności opisujemy przedmiot w rozwinięciu?', o: ['od szczegółu do ogółu', 'w dowolnej, byle szybko', 'od ogółu do szczegółu', 'od końca do początku'], ok: 3, img: 'magnifying glass' },
    { t: '„Mój zegarek cicho tyka.” Jakim zmysłem to poznajemy?', o: ['wzrokiem', 'węchem', 'dotykiem', 'słuchem'], ok: 4, img: 'wristwatch' },
    { t: 'Które zdanie pasuje do ZAKOŃCZENIA opisu parasola?', o: ['Parasol ma żółtą rączkę.', 'Materiał jest w niebieskie paski.', 'Lubię ten parasol, bo dostałem go od taty na urodziny.', 'Parasol składa się na pół.'], ok: 3, czas: 30, img: 'yellow umbrella' },
    { t: 'Którym słowem najlepiej opiszesz koc w dotyku?', o: ['ładny', 'miękki', 'fajny', 'normalny'], ok: 2, img: 'cozy blanket' },
    // Ogłoszenie
    { t: 'Czym jest ogłoszenie?', o: ['listem do przyjaciela', 'opisem przyrody', 'długim opowiadaniem', 'krótką informacją dla wielu ludzi'], ok: 4, img: 'bulletin board' },
    { t: 'Czego brakuje w ogłoszeniu: „Zgubiłem rower. Proszę o zwrot.”?', o: ['opisu roweru i kontaktu', 'wierszyka', 'przysłowia', 'stopnia najwyższego'], ok: 1, img: 'red bicycle' },
    { t: 'Które zdanie warto WYRZUCIĆ z ogłoszenia o znalezionym kotku?', o: ['Kotek jest rudy i ma białą łapkę.', 'Znaleziony przy ul. Leśnej 5.', 'Rano jadłem płatki z mlekiem.', 'Kontakt: pokój nauczycielski.'], ok: 3, czas: 30, img: 'ginger kitten' },
    { t: 'Który nagłówek pasuje do ogłoszenia o kiermaszu ciast?', o: ['Zgubiono!', 'Zapraszamy na kiermasz ciast!', 'Sprzedam rower', 'Kupię znaczki'], ok: 2, img: 'cupcakes' },
    { t: 'Co MUSI być w ogłoszeniu o turnieju szachowym?', o: ['wygląd organizatora', 'historia szachów', 'co, gdzie, kiedy i kontakt', 'tylko podpis'], ok: 3, img: 'chess' },
    // Rodzina wyrazów
    { t: 'Co łączy wyrazy z jednej rodziny?', o: ['ta sama długość', 'ta sama pierwsza litera', 'rym', 'wspólna cząstka i podobne znaczenie'], ok: 4, img: 'family tree' },
    { t: 'Który wyraz NIE należy do rodziny wyrazu „mak”?', o: ['makowiec', 'makowy', 'makaron', 'maczek'], ok: 3, img: 'poppy flowers' },
    { t: 'Który wyraz jest pokrewny do wyrazu „pszczoła”?', o: ['pszenica', 'pszczelarz', 'piszczałka', 'psotnik'], ok: 2, img: 'beekeeper' },
    { t: 'Który wyraz z rodziny podpowiada, że w „wóz” piszemy ó?', o: ['wózek', 'wozy', 'wuj', 'wózkowy'], ok: 2, img: 'wooden cart' },
    // Ó i u
    { t: 'Dlaczego w wyrazie „sznurówka” piszemy ó?', o: ['bo ma zakończenie -ówka', 'bo wymienia się na u', 'bo jest na początku wyrazu', 'bo to wyjątek'], ok: 1, img: 'shoelaces' },
    { t: 'Która reguła tłumaczy pisownię wyrazu „nóż”?', o: ['zakończenie -ów', 'u na początku wyrazu', 'ó wymienia się na o: noże', 'zakończenie -unek'], ok: 3, img: 'cutlery' },
    { t: 'W którym wyrazie w lukę wpiszesz u?', o: ['ł_dka', 'samoch_d', 'kr_lik', 'ład_nek'], ok: 4, img: 'cargo truck' },
    { t: 'Który wyraz zapisano BŁĘDNIE?', o: ['ołówek', 'umywalka', 'żułw', 'Kraków'], ok: 3, img: 'turtle' },
    { t: 'Dlaczego w wyrazie „kupuję” piszemy u?', o: ['bo ó wymienia się na o', 'bo jest cząstka -uj- (kupujesz)', 'bo ma zakończenie -ów', 'bo to wyjątek'], ok: 2, img: 'shopping basket' },
    // Opis postaci
    { t: 'Od czego zaczynamy opis postaci?', o: ['od ubioru', 'od opinii o niej', 'od przedstawienia: kto to i skąd go znam', 'od butów'], ok: 3, img: 'portrait' },
    { t: 'Które zdanie mówi najwięcej o wyglądzie wujka?', o: ['Mój wujek jest normalny.', 'Mój wujek ma rudą brodę i okulary w grubych oprawkach.', 'Mój wujek jest ładny.', 'Mój wujek jest fajny.'], ok: 2, czas: 30, img: 'man with beard' },
    { t: 'Co piszemy w zakończeniu opisu postaci?', o: ['co o niej myślę i dlaczego', 'jaki ma numer buta', 'jej adres', 'ile kosztuje jej kurtka'], ok: 1, img: 'grandmother' },
  ],
};
