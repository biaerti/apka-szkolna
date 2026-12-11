// Quiz na zywo - klasa 8, trening przed egzaminem osmoklasisty z polskiego.
// Zakres wg wymagan CKE: lektury obowiazkowe (te, ktore sa na liscie z 2017 i 2024 r.),
// srodki stylistyczne, rodzaje i gatunki, czesci mowy, skladnia, slowotworstwo,
// fonetyka, pisownia i formy wypowiedzi. Przyklady wlasne, bez zadan z arkuszy CKE.

import type { PytanieGry } from '../../lib/gra';

export const PYTANIA: PytanieGry[] = [
    // Lektury
    { typ: 'jeden', t: 'O co spierają się Cześnik i Rejent w „Zemście” Fredry?', o: ['o spadek po stryju', 'o mur graniczny w zamku', 'o rękę Klary', 'o konia Papkina'], ok: 1 },
    { typ: 'jeden', t: 'Jaki jest Papkin z „Zemsty”?', o: ['skromny i odważny', 'cichy i pracowity', 'tchórzliwy, ale lubi się przechwalać', 'surowy i oszczędny'], ok: 2 },
    { typ: 'jeden', t: 'Kto pierwszy odwiedza Scrooge’a w „Opowieści wigilijnej”?', o: ['duch Marleya, dawnego wspólnika', 'Duch Przyszłych Świąt', 'Bob Cratchit', 'siostrzeniec Fred'], ok: 0 },
    { typ: 'jeden', t: 'Jak zmienia się Scrooge na końcu „Opowieści wigilijnej”?', o: ['wyjeżdża z Londynu', 'staje się jeszcze bardziej skąpy', 'zamyka kantor i ubożeje', 'staje się hojny i życzliwy dla ludzi'], ok: 3 },
    { typ: 'jeden', t: 'Kogo odbijają harcerze w Akcji pod Arsenałem („Kamienie na szaniec”)?', o: ['Zośkę', 'Alka', 'Rudego', 'Andrzeja Morro'], ok: 2 },
    { typ: 'jeden', t: 'Czym był „mały sabotaż” w „Kamieniach na szaniec”?', o: ['zamachem na generała', 'napisami, kotwicami i ulotkami na murach', 'wysadzaniem mostów', 'tajnym nauczaniem w domach'], ok: 1, czas: 30 },
    { typ: 'jeden', t: 'Dlaczego Józio i Rózia z „Dziadów cz. II” nie mogą trafić do nieba?', o: ['nie zaznali w życiu goryczy', 'byli okrutni dla ludzi', 'nikogo nie kochali', 'nie modlili się'], ok: 0 },
    { typ: 'jeden', t: 'Kto prowadzi obrzęd w „Dziadach cz. II”?', o: ['Ksiądz', 'Pustelnik', 'Starzec', 'Guślarz'], ok: 3 },
    { typ: 'jeden', t: 'Kim okazuje się ksiądz Robak w „Panu Tadeuszu”?', o: ['Hrabią', 'Jackiem Soplicą', 'Gerwazym', 'Stolnikiem Horeszką'], ok: 1 },
    { typ: 'jeden', t: 'Dlaczego Skawiński z „Latarnika” traci posadę?', o: ['zasnął na warcie', 'pokłócił się z konsulem', 'zaczytany nie zapalił latarni', 'uciekł z wyspy'], ok: 2 },
    { typ: 'jeden', t: 'Czego uczy lis Małego Księcia?', o: ['że oswojenie tworzy więzy i odpowiedzialność', 'jak polować na kury', 'że róże są złośliwe', 'jak wrócić na planetę'], ok: 0 },
    { typ: 'jeden', t: 'Od czego zależy w „Balladynie”, która siostra poślubi Kirkora?', o: ['od pojedynku rycerzy', 'która pierwsza przyniesie pełny dzban malin', 'od decyzji Pustelnika', 'która ma większy posag'], ok: 1, czas: 30 },
    { typ: 'wiele', t: 'Zaznacz WSZYSTKIE utwory, które są dramatami.', o: ['„Zemsta”', '„Dziady cz. II”', '„Latarnik”', '„Balladyna”'], ok: [0, 1, 3] },
    { typ: 'otwarta', t: 'Podaj jeden argument z lektury do tezy: „Prawdziwa przyjaźń wymaga poświęcenia”.', wzor: 'Np. w „Kamieniach na szaniec” Alek i Zośka ryzykują życie, żeby odbić Rudego z rąk gestapo w Akcji pod Arsenałem. Pokazuje to, że prawdziwy przyjaciel poświęca dla drugiego nawet własne bezpieczeństwo.', kryteria: '1 pkt: poprawnie przywołana lektura (tytuł i zdarzenie zgodne z treścią). 1 pkt: wyjaśnienie, jak to zdarzenie potwierdza tezę o poświęceniu.', maks: 2 },

    // Rodzaje i gatunki
    { typ: 'jeden', t: 'Do jakiego rodzaju literackiego należy ballada?', o: ['tylko do epiki', 'tylko do liryki', 'tylko do dramatu', 'łączy cechy epiki, liryki i dramatu'], ok: 3 },
    { typ: 'jeden', t: 'Utwór żałobny, napisany po śmierci bliskiej osoby, to…', o: ['tren', 'fraszka', 'hymn', 'sonet'], ok: 0 },
    { typ: 'jeden', t: 'Którą cechę ma epopeja, np. „Pan Tadeusz”?', o: ['jest krótkim żartobliwym wierszem', 'ma tylko dialogi i didaskalia', 'pokazuje losy narodu na tle ważnych wydarzeń', 'ma jeden wątek i pointę'], ok: 2, czas: 30 },
    { typ: 'jeden', t: 'Krótki utwór, który przez historię z życia uczy prawdy moralnej (np. o synu marnotrawnym), to…', o: ['nowela', 'przypowieść', 'reportaż', 'komedia'], ok: 1, czas: 30 },
    { typ: 'otwarta', t: 'Czym różni się narrator od autora? Wyjaśnij.', wzor: 'Autor to prawdziwy człowiek, który napisał utwór. Narrator to wymyślony przez autora opowiadacz, który mówi w tekście i opowiada historię, np. jako jeden z bohaterów (narracja pierwszoosobowa) albo z zewnątrz (trzecioosobowa).', kryteria: '1 pkt: autor to rzeczywista osoba, która napisała tekst. 1 pkt: narrator to opowiadacz w tekście, stworzony przez autora (może być bohaterem).', maks: 2 },

    // Srodki stylistyczne
    { typ: 'jeden', t: '„Wiatr szeptał coś do drzew.” Jaki to środek stylistyczny?', o: ['porównanie', 'epitet', 'uosobienie', 'wyliczenie'], ok: 2 },
    { typ: 'jeden', t: '„Oczy jak dwa jeziora.” Jaki to środek stylistyczny?', o: ['porównanie', 'oksymoron', 'apostrofa', 'anafora'], ok: 0 },
    { typ: 'jeden', t: '„Gorący lód”, „głośna cisza” to przykłady…', o: ['hiperboli', 'oksymoronu', 'archaizmu', 'neologizmu'], ok: 1 },
    { typ: 'jeden', t: '„Mówiłem ci to już milion razy!” Jaki to środek?', o: ['ironia', 'eufemizm', 'pytanie retoryczne', 'hiperbola (wyolbrzymienie)'], ok: 3 },
    { typ: 'jeden', t: '„O, młodości! Dodaj mi skrzydeł!” Bezpośredni zwrot do kogoś lub czegoś to…', o: ['apostrofa', 'epitet', 'porównanie', 'wyraz dźwiękonaśladowczy'], ok: 0 },
    { typ: 'jeden', t: 'Kilka wersów zaczyna się od tego samego słowa. Jak nazywa się ten środek?', o: ['przerzutnia', 'anafora', 'refren', 'wykrzyknienie'], ok: 1 },
    { typ: 'jeden', t: '„Pięknie się spisałeś!” - mówi mama, patrząc na zbitą szybę. To przykład…', o: ['porównania', 'ożywienia', 'ironii', 'epitetu'], ok: 2, czas: 30 },
    { typ: 'wiele', t: 'Zaznacz WSZYSTKIE wyrazy dźwiękonaśladowcze.', o: ['szelest', 'zegar', 'kukać', 'brzęczeć'], ok: [0, 2, 3] },
    { typ: 'otwarta', t: 'Co to jest pytanie retoryczne? Wyjaśnij i podaj przykład.', wzor: 'Pytanie retoryczne to pytanie, na które nie oczekujemy odpowiedzi, bo jest ona oczywista. Służy do podkreślenia myśli i przekonania słuchacza. Np. „Kto z nas nie chciałby mieć prawdziwego przyjaciela?”', kryteria: '1 pkt: nie oczekuje się na nie odpowiedzi (odpowiedź jest oczywista albo pytanie ma coś podkreślić). 1 pkt: poprawny własny przykład.', maks: 2 },

    // Czesci mowy
    { typ: 'jeden', t: 'Który wyraz jest imiesłowem przysłówkowym współczesnym?', o: ['czytany', 'czytając', 'przeczytawszy', 'czytający'], ok: 1 },
    { typ: 'jeden', t: 'Jaki to imiesłów: „zmęczony”?', o: ['przymiotnikowy czynny', 'przysłówkowy uprzedni', 'przymiotnikowy bierny', 'przysłówkowy współczesny'], ok: 2 },
    { typ: 'jeden', t: 'Który zapis jest poprawny?', o: ['nie palący', 'nie wiedząc', 'niewiedząc', 'nie umyty'], ok: 1 },
    { typ: 'jeden', t: '„Czy pójdziesz ze mną?” Jaką częścią mowy jest „czy”?', o: ['spójnik', 'przyimek', 'partykuła', 'zaimek'], ok: 2, czas: 30 },
    { typ: 'wiele', t: 'Zaznacz WSZYSTKIE nieodmienne części mowy.', o: ['przyimek', 'liczebnik', 'spójnik', 'wykrzyknik'], ok: [0, 2, 3] },
    { typ: 'krotka', t: 'Utwórz imiesłów przymiotnikowy czynny od czasownika „śpiewać”.', ok: ['śpiewający', 'śpiewająca', 'śpiewające'] },

    // Skladnia
    { typ: 'jeden', t: '„Pojechaliśmy nad jezioro.” Jaki to podmiot?', o: ['szeregowy', 'gramatyczny', 'logiczny', 'domyślny (my)'], ok: 3 },
    { typ: 'jeden', t: '„Mój brat jest ratownikiem.” Jakie to orzeczenie?', o: ['czasownikowe', 'imienne', 'domyślne', 'zespolone'], ok: 1 },
    { typ: 'jeden', t: '„Wczoraj zdałam test.” Jaką częścią zdania jest „wczoraj”?', o: ['okolicznikiem czasu', 'przydawką', 'dopełnieniem', 'podmiotem'], ok: 0 },
    { typ: 'jeden', t: '„Padał deszcz, więc zostaliśmy w domu.” Jakie to zdanie złożone współrzędnie?', o: ['łączne', 'rozłączne', 'przeciwstawne', 'wynikowe'], ok: 3 },
    { typ: 'jeden', t: '„Lubię książki, które mają zaskakujące zakończenie.” Jakie to zdanie podrzędne?', o: ['okolicznikowe', 'przydawkowe', 'dopełnieniowe', 'podmiotowe'], ok: 1, czas: 30 },
    { typ: 'jeden', t: 'Które wypowiedzenie jest równoważnikiem zdania?', o: ['Zamknij okno.', 'Zimno.', 'Wiatr wieje.', 'Ola śpi.'], ok: 1 },
    { typ: 'jeden', t: 'W którym zdaniu przecinek jest postawiony poprawnie?', o: ['Wiem, że jutro będzie padać.', 'Kupiłam chleb, i masło.', 'Ola, czyta książkę.', 'Wróciłem do domu, bo, padało.'], ok: 0 },
    { typ: 'otwarta', t: 'Co to jest imiesłowowy równoważnik zdania? Wyjaśnij i podaj przykład.', wzor: 'To część zdania złożonego z imiesłowem przysłówkowym (zakończonym na -ąc, -łszy, -wszy) zamiast orzeczenia. Wykonawca obu czynności musi być ten sam. Oddzielamy go przecinkiem. Np. „Wracając ze szkoły, spotkałem kolegę.”', kryteria: '1 pkt: zawiera imiesłów przysłówkowy (-ąc, -łszy, -wszy) zamiast osobowej formy czasownika. 1 pkt: poprawny przykład (ten sam wykonawca obu czynności).', maks: 2 },

    // Slowotworstwo
    { typ: 'jeden', t: 'Co jest formantem w wyrazie „piekarz”?', o: ['piek-', '-arz', 'pie-', '-rz'], ok: 1 },
    { typ: 'jeden', t: 'Od jakiego wyrazu pochodzi „zielonkawy”?', o: ['zieleń', 'zielenić', 'zielony', 'zieleniak'], ok: 2 },
    { typ: 'jeden', t: 'Który wyraz to zrost (dwa wyrazy zrośnięte bez łącznika)?', o: ['Wielkanoc', 'długopis', 'maszyna do szycia', 'gwiazdozbiór'], ok: 0 },
    { typ: 'krotka', t: 'Wpisz wyraz podstawowy dla wyrazu „pisarz”.', ok: ['pisać'] },
    { typ: 'otwarta', t: 'Czym różni się wyraz podstawowy od wyrazu pochodnego? Podaj przykład pary.', wzor: 'Wyraz podstawowy to ten, od którego tworzymy nowy wyraz. Wyraz pochodny powstaje od niego przez dodanie formantu (np. przyrostka albo przedrostka) i ma znaczenie z nim związane. Np. kot (podstawowy) → kotek (pochodny, formant -ek).', kryteria: '1 pkt: od podstawowego tworzymy pochodny (pochodny powstaje z podstawowego przez formant). 1 pkt: poprawna para wyrazów.', maks: 2 },

    // Fonetyka i pisownia
    { typ: 'jeden', t: 'Jak wymawiamy wyraz „ławka”?', o: ['[ławka]', '[łafka]', '[lawka]', '[ławga]'], ok: 1 },
    { typ: 'jeden', t: 'W którym wyrazie akcent pada na trzecią sylabę od końca?', o: ['matematyka', 'zeszyt', 'szkoła', 'piórnik'], ok: 0, czas: 30 },
    { typ: 'krotka', t: 'Zapisz poprawnie: (nie)przeczytana książka.', ok: ['nieprzeczytana', 'nieprzeczytana książka'] },
    { typ: 'krotka', t: 'Wpisz związek frazeologiczny z mitologii: bezsensowna, bezowocna praca to … praca.', ok: ['syzyfowa'] },
    { typ: 'otwarta', t: 'Co znaczy związek frazeologiczny „pięta achillesowa”? Wyjaśnij i użyj go w zdaniu.', wzor: 'Pięta achillesowa to czyjś słaby punkt, najbardziej wrażliwe miejsce (od mitu o Achillesie, którego można było zranić tylko w piętę). Np. „Ortografia to pięta achillesowa mojego brata.”', kryteria: '1 pkt: znaczenie - słaby punkt, słaba strona (nie dosłownie o nodze). 1 pkt: poprawne zdanie, w którym związek ma to znaczenie.', maks: 2 },

    // Formy wypowiedzi
    { typ: 'jeden', t: 'Czym jest teza w rozprawce?', o: ['przykładem z lektury', 'stanowiskiem, które udowadniamy', 'pytaniem bez odpowiedzi', 'podsumowaniem na końcu'], ok: 1 },
    { typ: 'jeden', t: 'Kiedy w rozprawce stawiamy hipotezę zamiast tezy?', o: ['gdy dopiero rozważamy, czy coś jest prawdą', 'gdy piszemy list', 'gdy brakuje nam argumentów', 'zawsze w zakończeniu'], ok: 0, czas: 30 },
    { typ: 'wiele', t: 'Zaznacz WSZYSTKO, co pasuje do przemówienia.', o: ['zwroty do słuchaczy', 'pytania retoryczne', 'didaskalia', 'argumenty, które przekonują'], ok: [0, 1, 3] },
    { typ: 'jeden', t: 'Co NIE pasuje do charakterystyki postaci?', o: ['przedstawienie postaci', 'cechy z przykładami zachowań', 'ocena postaci', 'streszczenie całej lektury'], ok: 3 },
    { typ: 'jeden', t: 'Najważniejszy, najbardziej napięty moment opowiadania to…', o: ['wstęp', 'retrospekcja', 'punkt kulminacyjny', 'puenta'], ok: 2 },
];
