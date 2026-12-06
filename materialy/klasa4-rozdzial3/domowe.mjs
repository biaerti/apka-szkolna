// node materialy/karta.mjs klasa4-rozdzial3 domowe.mjs
// Własne zadania, zgodne z zakresem lekcji 30-39. Bez zadań ze sprawdzianu.
import { czesciMowy, DOM } from './czesci-mowy.mjs';
export const KARTA = {
  plik: 'klasa4-rozdzial3-domowe', domowa: true, klasa: 'Klasa 4',
  tytul: 'Poćwicz przed sprawdzianem', podtytul: 'Rozdział III',
  wstep: 'Od pomysłu do działania. Wpisuj odpowiedzi w luki, klikaj wybrane odpowiedzi i wyrazy do podkreślenia. Zacznij od części mowy - to ważny temat na sprawdzianie. Info podpowie, jak zacząć, a Sprawdź pokaże wynik. Pracuj po 15-20 minut, nie musisz robić wszystkiego naraz. Przy pisaniu porównaj tekst ze wzorem - twój może być inny i też poprawny. Odpowiedzi zapisują się w tej przeglądarce.',
  tematy: [
    ...czesciMowy(DOM),
    { tytul: 'Przedsiębiorczość i przysłowia', wiedza: [
      '**Przedsiębiorczość** to pomysł + działanie. Osoba kreatywna ma nowe pomysły, wytrwała nie poddaje się, odpowiedzialna dotrzymuje zobowiązań.',
      '**Przysłowie** to krótkie, utrwalone powiedzenie zawierające myśl lub radę o życiu. Nie od razu Kraków zbudowano - na efekty potrzeba czasu.',
    ], zadania: [
      { polecenie: 'Wybierz cechę pasującą do zachowania.', info: 'Kreatywność to wymyślanie, wytrwałość to kolejne próby, odpowiedzialność to wywiązywanie się z obowiązków.', linie: [
        'Iga wymyśliła grę z nakrętek. {{*kreatywność|wytrwałość}}',
        'Leon ćwiczy jazdę, choć znów się przewrócił. {{odwaga|*wytrwałość}}',
        'Mila codziennie podlewa klasową roślinę, jak obiecała. {{*odpowiedzialność|kreatywność}}',
      ] },
      { polecenie: 'Dopasuj przysłowie. Wpisz A, B lub C.', info: 'Nie czytaj przysłowia dosłownie. Wybierz radę, która pasuje do sytuacji.', linie: [
        'A. Kto pyta, nie błądzi. B. Bez pracy nie ma kołaczy. C. Co nagle, to po diable.',
        'Franek spieszył się i pomylił wszystkie etykiety. [[C|12]]',
        'Nina zapytała o drogę i trafiła do biblioteki. [[A|12]]',
        'Żeby zagrać utwór, trzeba regularnie ćwiczyć. [[B|12]]',
      ] },
    ] },
    { tytul: 'Rozpoznaj przymiotnik', wiedza: [
      '**Przymiotnik** nazywa cechy i właściwości. Pytamy od rzeczownika: **jaki? jaka? jakie?** - miękki szalik.',
      'O czynność pytamy **jak?**: mówi cicho. Wyraz cicho to przysłówek, a cichy to przymiotnik.',
    ], zadania: [
      { polecenie: 'Podkreśl cztery przymiotniki.', info: 'Znajdź rzeczownik i zapytaj: jaki? jaka? jakie? Nie podkreślaj wyrazu „spokojnie” - odpowiada na pytanie jak?', linie: [
        '((Rudy)) chomik spokojnie chrupie ((świeżą)) marchewkę. Obok stoi ((mała)), ((drewniana)) budka.',
      ] },
      { polecenie: 'Wybierz wyraz pasujący do zdania.', info: 'Jaki głos? - przymiotnik. Jak śpiewa? - przysłówek.', linie: [
        'To {{*cicha|cicho}} melodia.',
        'Zosia mówi {{cicha|*cicho}}.',
        'To {{*dokładny|dokładnie}} szkic.',
        'Tomek rysuje {{dokładny|*dokładnie}}.',
      ] },
    ] },
    { tytul: 'Odmiana przymiotnika', wiedza: [
      'Przymiotnik ma ten sam **rodzaj, liczbę i przypadek** co rzeczownik: nowa torba, nowej torby.',
      'Liczba pojedyncza: ten miły, ta miła, to miłe. Mnoga: **ci mili uczniowie**, **te miłe uczennice i psy**.',
      '**Mianownik (M):** kto? co?; **dopełniacz (D):** kogo? czego?; **celownik (C):** komu? czemu?; **biernik (B):** kogo? co?; **narzędnik (N):** z kim? z czym?; **miejscownik (Ms):** o kim? o czym?; **wołacz (W):** o!',
    ], zadania: [
      { polecenie: 'Wpisz przymiotnik z nawiasu w odpowiedniej formie.', info: 'Najpierw przeczytaj rzeczownik. Dopasuj przymiotnik do jego formy. „Nie ma” podpowiada dopełniacz, „z” w tych zdaniach - narzędnik.', linie: [
        'Nie mam [[ciepłego|27]] (ciepły) swetra.',
        'Idę z [[najlepszą|27]] (najlepszy) koleżanką.',
        'Przyglądam się [[kolorowemu|32]] (kolorowy) motylowi.',
        'Rozmawiamy o [[ciekawych|28]] (ciekawy) książkach.',
      ] },
      { polecenie: 'Wybierz poprawną formę.', info: 'Ci - męskoosobowy, np. chłopcy. Te - niemęskoosobowy, np. dziewczynki, koty, drzewa.', linie: [
        '{{*Uważni|Uważne}} chłopcy. {{Uważni|*Uważne}} dziewczynki.',
        '{{Weseli|*Wesołe}} koty. {{*Weseli|Wesołe}} nauczyciele.',
      ] },
    ] },
    { tytul: 'Stopniowanie i „nie”', wiedza: [
      '**Równy - wyższy - najwyższy**. Regularnie: ciepły - cieplejszy - najcieplejszy. Nieregularnie: dobry - lepszy - najlepszy. Opisowo: kolorowy - bardziej kolorowy - najbardziej kolorowy.',
      'Nie stopniujemy np. drewniany, szklany. **Nie z przymiotnikiem piszemy razem**: niemiły, niedobry. Z czasownikiem osobno: nie lubię.',
    ], zadania: [
      { polecenie: 'Uzupełnij tabelę stopniowania.', info: 'Najwyższy stopień zaczyna się od „naj-” albo „najbardziej”. Przy „kolorowy” zastosuj stopniowanie opisowe.', tabela: {
        naglowki: ['równy', 'wyższy', 'najwyższy'], wiersze: [
          ['słaby', '[[słabszy|30]]', '[[najsłabszy|35]]'],
          ['duży', '[[większy|30]]', '[[największy|35]]'],
          ['kolorowy', '[[bardziej kolorowy|37]]', '[[najbardziej kolorowy|43]]'],
        ],
      } },
      { polecenie: 'Zapisz poprawnie wyrazy z „nie”.', info: 'Zapytaj o wyraz: jaki? - przymiotnik, razem. Co robi? - czasownik, osobno.', kolumny: 2, linie: [
        '(nie)grzeczny ➜ [[niegrzeczny|30]]', '(nie)czyta ➜ [[nie czyta|30]]',
        '(nie)wesoła ➜ [[niewesoła|30]]', '(nie)piszę ➜ [[nie piszę|30]]',
      ] },
    ] },
    { tytul: 'Rodzina wyrazów', wiedza: [
      '**Wyrazy pokrewne** mają wspólną cząstkę i powiązane znaczenie: ryba, rybak, rybny. Tworzą **rodzinę wyrazów**.',
      'Samo podobne brzmienie nie wystarczy. Kot i kotlet nie są pokrewne. Dom, domu, domem to formy tego samego wyrazu.',
    ], zadania: [
      { polecenie: 'Podkreśl po trzy wyrazy pokrewne do wyróżnionego słowa.', info: 'Sprawdź znaczenie i budowę wyrazu. Nie wybieraj innej formy tego samego słowa.', linie: [
        '**las**: ((leśny)), laska, ((leśnik)), lasem, ((lasek)).',
        '**kwiat**: ((kwiatek)), kwiatem, ((kwiaciarnia)), kwit, ((kwiatowy)).',
      ] },
      { polecenie: 'Wybierz odpowiedź.', info: 'Inna końcówka przypadkowa nie tworzy nowego wyrazu. Wyraz pokrewny ma własne znaczenie.', linie: [
        '„Szkoła” i „szkolny” to {{*wyrazy pokrewne|formy jednego wyrazu}}.',
        '„Szkoła” i „szkołą” to {{wyrazy pokrewne|*formy jednego wyrazu}}.',
      ] },
    ] },
    { tytul: 'Ó czy u?', wiedza: [
      '**Ó** wymienia się na **o, e, a**: mróz - mrozy, niósł - niesie, wrócić - wracać. Piszemy je też w zakończeniach **-ów, -ówka** (wyjątki: skuwka, zasuwka, wsuwka).',
      '**U**: -unek, -uszek, -utki, -uś, -usia; czasowniki z **-uj-**: maluję. Wyrazy takie jak król, żółw, ogórek trzeba zapamiętać.',
    ], zadania: [
      { polecenie: 'Wpisz ó lub u.', info: 'Sprawdź wymianę, potem zakończenie. W „maluje” i „buduje” występuje -uj-.', kolumny: 3, linie: [
        'kr[[ó|6]]l', 'rach[[u|6]]nek', 'Krak[[ó|6]]w', 'mal[[u|6]]je', 'poczt[[ó|6]]wka', 'mal[[u|6]]tki',
        'ż[[ó|6]]łw', 'og[[ó|6]]rek', 'sk[[u|6]]wka',
      ] },
      { polecenie: 'Uzasadnij ó. Wybierz wyrazy: mrozy, skracać, stoły, wiezie.', info: 'Zmień formę wyrazu lub poszukaj wyrazu pokrewnego. Np. lód - lody. W odpowiedzi ma być o, e lub a w miejscu ó.', kolumny: 2, linie: [
        'stół - [[stoły|24]]', 'wiózł - [[wiezie|24]]', 'skrócić - [[skracać|24]]', 'mróz - [[mrozy|24]]',
      ] },
      { polecenie: 'Uzasadnij u: wpisz cząstkę -uj-, -unek lub -utki.', info: 'Przy ó szukamy wyrazu z wymianą na o, e lub a. W tych wyrazach z u wskaż cząstkę, która wyjaśnia pisownię.', kolumny: 3, linie: [
        'pracuje - [[-uj-|20]]', 'rysunek - [[-unek|20]]', 'cichutki - [[-utki|20]]',
      ] },
    ] },
    { tytul: 'Ogłoszenie', wiedza: [
      'Ogłoszenie jest **krótkie i konkretne**. Potrzebuje nagłówka, informacji o sprawie, potrzebnych szczegółów, **kontaktu i podpisu**.',
      'Przy wydarzeniu podaj miejsce, datę i godzinę. Przy zgubie opisz rzecz i napisz, gdzie oraz kiedy zaginęła. Kontakt może prowadzić przez wychowawcę - nie podawaj prawdziwych danych.',
    ], zadania: [
      { polecenie: 'Czego brakuje? Wybierz.', info: 'Czy czytelnik wie, co ma zrobić i jak skontaktować się z autorem?', linie: [
        '„ZAGINĄŁ PIÓRNIK! We wtorek w sali 8 zaginął czerwony piórnik w gwiazdki. Antek z 4a”. Brakuje {{koloru|*sposobu kontaktu}}.',
        '„KIERMASZ! Zapraszamy 12 grudnia o 10.00. Książki po 2 zł. Kontakt: wychowawca 4b. Klasa 4b”. Brakuje {{*miejsca|ceny}}.',
      ] },
      { polecenie: 'Napisz ogłoszenie o znalezionej na boisku rękawiczce. Wymyśl szczegóły. Kontakt przez wychowawcę.', info: 'Lista do sprawdzenia: nagłówek, co znaleziono, wygląd, miejsce i czas, kontakt, podpis. Wzór to tylko jedna z poprawnych odpowiedzi.', pisanie: 5,
        wzor: 'ZNALEZIONO RĘKAWICZKĘ!\nW poniedziałek na szkolnym boisku znalazłam granatową rękawiczkę z białym paskiem. Właściciela proszę o kontakt przez wychowawcę klasy 4a.\nLena z 4a',
        kryteria: 'Sprawdź: nagłówek; przedmiot i wygląd; miejsce i czas; kontakt; podpis. Nie musisz przepisywać wzoru.',
      },
    ] },
    { tytul: 'Opis przedmiotu', wiedza: [
      '**Wstęp**: co to jest i skąd to masz. **Rozwinięcie**: wielkość, kształt, kolor, materiał, szczegóły i zastosowanie. **Zakończenie**: twoja opinia z uzasadnieniem.',
      'Pisz od ogółu do szczegółu, używaj przymiotników. Trzy części oddziel akapitami. Zamiast „kubek, kubek” użyj „on”, „naczynie”.',
    ], zadania: [
      { polecenie: 'Które zdanie pasuje do zakończenia opisu?', info: 'Zakończenie zawiera twoją ocenę przedmiotu i wyjaśnienie, skąd ta ocena.', linie: [
        '{{Ma okrągłe dno.|*Bardzo go lubię, ponieważ przypomina mi wakacje.|Dostałam go od wujka.}}',
      ] },
      { polecenie: 'Opisz swój ulubiony kubek w 5-6 zdaniach i trzech akapitach. Użyj co najmniej czterech przymiotników.', info: 'Zacznij od przedstawienia rzeczy. Potem opisz wygląd, materiał i szczegół. Na końcu napisz, czy lubisz ten przedmiot i dlaczego.', pisanie: 7,
        wzor: 'Mój ulubiony kubek dostałem od dziadka.\nJest niewielki i ma okrągły kształt. Wykonano go z gładkiej ceramiki. Na niebieskim tle widać białą żaglówkę. Duże ucho ułatwia trzymanie naczynia.\nLubię ten kubek, ponieważ przypomina mi wspólny wyjazd nad jezioro.',
        kryteria: 'Sprawdź: przedstawienie; wygląd i materiał; szczegół; opinia z powodem; cztery przymiotniki; trzy akapity.',
      },
    ] },
    { tytul: 'Opis postaci', wiedza: [
      '**Wstęp**: kogo opisujesz. **Rozwinięcie**: sylwetka i wzrost, włosy, twarz, ubiór i szczegóły. **Zakończenie**: twoja opinia z uzasadnieniem.',
      'Zachowaj kolejność. Zamiast „ma, ma, ma” użyj: nosi, wyróżnia się, jej oczy są. Opis postaci to nie opowiadanie o jej przygodach.',
    ], zadania: [
      { polecenie: 'Który fragment opisuje wygląd?', info: 'Wygląd to to, co można zobaczyć: włosy, wzrost, twarz, ubranie.', linie: [
        '{{Wczoraj pojechała na wycieczkę.|*Ma kręcone włosy i nosi okrągłe okulary.|Zawsze pomaga innym.}}',
      ] },
      { polecenie: 'Opisz wymyślonego wynalazcę w 5-6 zdaniach i trzech akapitach. Przedstaw go, opisz wygląd i ubiór, na końcu oceń z uzasadnieniem.', info: 'Najpierw zbierz pomysły: imię, wzrost, włosy, twarz, ubranie, znak szczególny. Potem połącz je w zdania. Wzór nie musi być taki jak twój opis.', pisanie: 7,
        wzor: 'Pan Filip jest wynalazcą niezwykłych latarek.\nTo wysoki, szczupły mężczyzna. Ma siwe włosy i wąskie wąsy. Na nosie nosi czerwone okulary. Ubiera się w zielony fartuch z wielkimi kieszeniami.\nUważam go za pomysłowego człowieka, ponieważ potrafi znaleźć zastosowanie dla starych części.',
        kryteria: 'Sprawdź: przedstawienie; sylwetka; głowa i twarz; ubiór; opinia z powodem; trzy akapity; brak ciągłych powtórzeń.',
      },
    ] },
  ],
};
