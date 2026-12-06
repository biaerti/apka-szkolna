// node materialy/karta.mjs klasa4-rozdzial3 karta-powtorka.mjs
// Osobna karta z całego działu. Nie zastępuje wcześniejszej karty o częściach mowy.
import { czesciMowy, KLASA } from './czesci-mowy.mjs';
const BAZA = {
  plik: 'klasa4-rozdzial3-powtorka-karta', klasa: 'Klasa 4',
  tytul: 'Karta pracy - rozdział III', podtytul: 'Od pomysłu do działania',
  tematy: [
    ...czesciMowy(KLASA),
    { tytul: 'Pomysł, działanie, przysłowie', wiedza: ['Osoba **przedsiębiorcza** zauważa potrzebę, ma pomysł i działa. **Przysłowie** przekazuje ogólną myśl lub radę.'], zadania: [
      { polecenie: 'Wybierz odpowiedź.', info: 'Sam pomysł to początek. Przedsiębiorcza osoba także realizuje swój plan.', przyklad: ['Brakuje półki na gry. Ola planuje półkę, zbiera materiały i prosi dorosłego o pomoc.', 'Jest pomysł i ==działanie==.'], linie: [
        'Wiktor widzi brak zakładek w bibliotece i organizuje ich wykonanie. Jest {{*przedsiębiorczy|niezdecydowany}}.',
        'Zosia uczy się szyć i po każdej pomyłce próbuje ponownie. Jest {{*wytrwała|roztargniona}}.',
        'Budowa karmnika wymaga kilku dni. Pasuje: {{Kto pyta, nie błądzi.|*Nie od razu Kraków zbudowano.}}',
      ] },
    ] },
    { tytul: 'Przymiotnik i jego odmiana', wiedza: [
      '**Jaki? jaka? jakie?** Przymiotnik dopasowuje się do rzeczownika: rodzaj, liczba i przypadek.',
      'Rodzaj sprawdzisz słówkiem: **ten** - męski, **ta** - żeński, **to** - nijaki.',
      'W liczbie mnogiej: **ci** - mężczyźni i chłopcy (ci mili chłopcy), **te** - cała reszta (te miłe dziewczynki, te miłe psy).',
      '**Przypadki:**',
      '**M** - mianownik: kto? co?',
      '**D** - dopełniacz: kogo? czego?',
      '**C** - celownik: komu? czemu?',
      '**B** - biernik: kogo? co?',
      '**N** - narzędnik: z kim? z czym?',
      '**Ms** - miejscownik: o kim? o czym?',
      '**W** - wołacz: o!',
    ], zadania: [
      { polecenie: 'Wpisz właściwą formę pary z nawiasu i skrót przypadku.', info: 'Zapytaj: nie ma kogo? czego? (D); daję komu? czemu? (C); z kim? z czym? (N); o kim? o czym? (Ms).', linie: [
        'Nie widzę [[białej łódki|38]] (biała łódka). Przypadek: [[D|12]].',
        'Pomagam [[młodszemu koledze|43]] (młodszy kolega). Przypadek: [[C|12]].',
        'Idę z [[wesołym sąsiadem|42]] (wesoły sąsiad). Przypadek: [[N|12]].',
        'Myślę o [[dalekiej podróży|42]] (daleka podróż). Przypadek: [[Ms|12]].',
      ] },
      { polecenie: 'Zakreśl ten, ta lub to. Nazwij rodzaj i dobierz przymiotnik.', info: 'Powiedz w myślach: ten pies, ta sowa, to jabłko. Ten - męski, ta - żeński, to - nijaki. Przymiotnik ma ten sam rodzaj co rzeczownik.', przyklad: ['krzesło - ==to== krzesło', 'to = rodzaj ==nijaki==', 'jakie krzesło? ==wygodne=='], tabela: { naglowki: ['ten / ta / to', 'rodzaj', 'jaki? jaka? jakie?'], wiersze: [
        ['{{*ten|ta|to}} pies', '{{*męski|żeński|nijaki}}', '{{*wierny|wierna|wierne}} pies'],
        ['{{ten|*ta|to}} sowa', '{{męski|*żeński|nijaki}}', '{{mądry|*mądra|mądre}} sowa'],
        ['{{ten|ta|*to}} jabłko', '{{męski|żeński|*nijaki}}', '{{soczysty|soczysta|*soczyste}} jabłko'],
      ] } },
      { polecenie: 'Ci czy te? Zakreśl, potem dobierz przymiotnik.', info: 'Ci - tylko o mężczyznach i chłopcach. Te - o kobietach, dziewczynkach, zwierzętach i rzeczach. Zwierzęta łączymy z „te”, nawet jeśli są samcami.', przyklad: ['koty - ==te== koty (zwierzęta)', 'jakie koty? ==czarne=='], tabela: { naglowki: ['ci / te', 'jacy? jakie?'], wiersze: [
        ['{{*ci|te}} sportowcy', '{{*silni|silne}} sportowcy'],
        ['{{ci|*te}} uczennice', '{{pilni|*pilne}} uczennice'],
        ['{{ci|*te}} lwice', '{{dzielni|*dzielne}} lwice'],
        ['{{*ci|te}} chłopcy', '{{*mili|miłe}} chłopcy'],
      ] } },
    ] },
    { tytul: 'Stopniowanie i pisownia „nie”', wiedza: ['Regularnie: miły - milszy - najmilszy. Nieregularnie: mały - mniejszy - najmniejszy. Opisowo: bardziej, najbardziej. **Nie** z przymiotnikiem **razem**, z czasownikiem **osobno**.'], zadania: [
      { polecenie: 'Uzupełnij stopniowanie. Nazwij sposób: regularny, nieregularny lub opisowy.', info: '„Zły” zmienia temat na „gorszy”. W ostatnim wierszu użyj „bardziej” i „najbardziej”.', tabela: { naglowki: ['równy', 'wyższy', 'najwyższy', 'sposób'], wiersze: [
        ['młody', '[[młodszy|24]]', '[[najmłodszy|28]]', '[[regularny|28]]'],
        ['zły', '[[gorszy|24]]', '[[najgorszy|28]]', '[[nieregularny|28]]'],
        ['interesujący', '[[bardziej interesujący|38]]', '[[najbardziej interesujący|43]]', '[[opisowy|24]]'],
      ] } },
      { polecenie: 'Zapisz poprawnie. Podkreśl też przymiotnik, którego nie stopniujemy.', info: 'Jaki? - przymiotnik. Co robi? - czasownik. Materiał, np. papierowy, nie ma stopni.', linie: [
        '(nie)spokojny ➜ [[niespokojny|32]]; (nie)biega ➜ [[nie biega|30]]',
        '(nie)wygodna ➜ [[niewygodna|32]]; (nie)lubię ➜ [[nie lubię|30]]',
        'jasny, ((papierowy)), dobry, wesoły',
      ] },
    ] },
    { tytul: 'Rodzina wyrazów', wiedza: ['Wyrazy pokrewne łączy **budowa i znaczenie**: góra, górski, góral. Góry i górą to formy tego samego wyrazu.'], zadania: [
      { polecenie: 'Podkreśl po trzy wyrazy należące do rodziny wyróżnionego słowa.', info: 'Odrzuć wyrazy tylko podobne brzmieniem oraz formy tego samego słowa.', linie: [
        '**dom**: ((domek)), domino, ((domowy)), domem, ((domownik))',
        '**ogród**: ((ogrodnik)), ogrodem, ((ogrodowy)), ((ogródek)), ogórek',
      ] },
      { polecenie: 'Zbuduj rodzinę wyrazu: dopisz po trzy wyrazy pokrewne.', info: 'Szukaj wyrazów o podobnym znaczeniu i tej samej cząstce: zdrobnienia, przymiotniki, nazwy osób, czasowniki. Nie wpisuj form tego samego wyrazu (las, lasu, lasem).', przyklad: ['**szkoła**', 'zdrobnienie: ==szkółka==', 'jaka? ==szkolna== wycieczka', 'gdzie chodzą małe dzieci? ==przedszkole=='], linie: [
        '**las**: [[np. lasek, leśny, leśniczy|58]]', '**pisać**: [[np. pisarz, napis, pismo|58]]',
      ], kolumny: 2 },
    ] },
    { tytul: 'Ortografia: ó i u', wiedza: ['**Ó** wymienia się na **o, e, a**: lód - lody. Także -ów, -ówka (wyjątki: skuwka, zasuwka, wsuwka).', '**U**: -unek, -uszek, -utki, w czasownikach **-uj-**.', 'Gdy żadna reguła nie pasuje - wyraz **do zapamiętania**: góra, król, róża, żółw, but, kubek, duży.'], zadania: [
      { polecenie: 'Dopisz wyraz uzasadniający pisownię ó.', info: 'Szukaj innej formy lub wyrazu pokrewnego z o, e albo a.', kolumny: 3, linie: [
        'dół - [[doły|20]]', 'niósł - [[niesie|20]]', 'powrócić - [[powracać|24]]',
      ] },
      { polecenie: 'Wpisz ó lub u. Zakreśl, skąd to wiesz.', info: 'Najpierw szukaj wymiany (ó → o, e, a) i końcówki -ów. Przy u szukaj cząstek -uj-, -unek, -utki, -uszek. Gdy żadna reguła nie pasuje, wyraz trzeba zapamiętać.', przyklad: ['nóżka - ó, bo ==noga== (wymiana)', 'góra - nie ma gora ani gera: ==do zapamiętania=='], tabela: { naglowki: ['wyraz', 'skąd wiem?'], wiersze: [
        ['st[[ó|6]]ł', '{{*wymiana o, e, a|-ów, -ówka|-uj-, -unek, -utki|do zapamiętania}}'],
        ['r[[ó|6]]ża', '{{wymiana o, e, a|-ów, -ówka|-uj-, -unek, -utki|*do zapamiętania}}'],
        ['koleg[[ó|6]]w', '{{wymiana o, e, a|*-ów, -ówka|-uj-, -unek, -utki|do zapamiętania}}'],
        ['k[[u|6]]bek', '{{wymiana o, e, a|-ów, -ówka|-uj-, -unek, -utki|*do zapamiętania}}'],
        ['ż[[ó|6]]łw', '{{wymiana o, e, a|-ów, -ówka|-uj-, -unek, -utki|*do zapamiętania}}'],
        ['mal[[u|6]]tki', '{{wymiana o, e, a|-ów, -ówka|*-uj-, -unek, -utki|do zapamiętania}}'],
      ] } },
    ] },
    { tytul: 'Ogłoszenie', wiedza: ['Podaj **nagłówek, sprawę, potrzebne szczegóły, kontakt i podpis**. Przy wydarzeniu potrzebne są data, godzina i miejsce.'], zadania: [
      { polecenie: 'Napisz ogłoszenie o wymianie gier w sali 12, 15 grudnia o 13.00. Każdy może przynieść jedną grę. Kontakt przez wychowawcę 4b. Organizatorem jest klasa 4b.', info: 'Ułóż fakty z polecenia w krótką, czytelną wiadomość. Nie dodawaj prawdziwego numeru telefonu.', pisanie: 4,
        wzor: 'WYMIANA GIER!\nKlasa 4b zaprasza na wymianę gier 15 grudnia o 13.00 w sali 12. Każdy może przynieść jedną grę. Kontakt przez wychowawcę klasy 4b.\nOrganizator: klasa 4b',
        kryteria: 'Sprawdź: nagłówek; cel; data i godzina; miejsce; zasada udziału; kontakt i podpis.',
      },
    ] },
    { tytul: 'Dwa opisy', wiedza: ['**Wstęp - rozwinięcie - zakończenie**. Przedmiot: wygląd, materiał, zastosowanie. Postać: sylwetka, głowa, twarz, ubiór. Na końcu opinia z uzasadnieniem.'], zadania: [
      { polecenie: 'Opisz wymyślony plecak w 5-6 zdaniach i trzech akapitach. Użyj co najmniej czterech przymiotników.', info: 'Wstęp: co to za rzecz? Rozwinięcie: jaki jest, z czego go wykonano, jakie ma szczegóły? Zakończenie: ocena i powód.', pisanie: 7,
        wzor: 'Mój plecak dostałem na urodziny.\nJest duży i prostokątny. Uszyto go z mocnej, granatowej tkaniny. Z przodu ma żółtą kieszeń. Szerokie szelki ułatwiają noszenie książek.\nLubię go, ponieważ mieści wszystkie potrzebne rzeczy.',
        kryteria: 'Przedstawienie; wygląd i materiał; szczegół lub zastosowanie; opinia z powodem; cztery przymiotniki; trzy akapity.',
      },
      { polecenie: 'Opisz wymyśloną podróżniczkę w 5-6 zdaniach i trzech akapitach. Uwzględnij sylwetkę, twarz, włosy, ubiór i swoją opinię z uzasadnieniem.', info: 'Nie opowiadaj całej przygody. Skup się na wyglądzie osoby. Sprawdź, czy nie zaczynasz każdego zdania od „ma”.', pisanie: 7,
        wzor: 'Pani Ada jest podróżniczką.\nTo niska, szczupła kobieta. Jej ciemne włosy sięgają ramion. Na piegowatej twarzy wyróżniają się zielone oczy. Nosi brązowy kapelusz i kurtkę z licznymi kieszeniami.\nPodziwiam ją za odwagę, ponieważ wyrusza w nieznane miejsca.',
        kryteria: 'Przedstawienie; uporządkowany wygląd; ubiór; opinia z powodem; trzy akapity; ograniczenie powtórzeń.',
      },
    ] },
  ],
};

const OPIS_PRZEDMIOTU = {
  tytul: 'Opis przedmiotu',
  wiedza: [
    '**1. Wstęp:** co opisujesz, do czego służy lub skąd masz tę rzecz.',
    '**2. Rozwinięcie:** wielkość, kształt, kolor, materiał i szczegóły. Od ogółu do szczegółu.',
    '**3. Zakończenie:** twoja opinia i jej uzasadnienie. Każda część w osobnym akapicie.',
  ],
  ilustracja: '/materialy/ilustracje/klasa4-skrzynka-na-skarby.png',
  alt: 'Prostokątna drewniana skrzynka z turkusowym wieczkiem, złotą gwiazdką i metalowym zapięciem.',
  zadania: [{
    polecenie: 'Opisz skrzynkę z ilustracji w 5-6 zdaniach i trzech akapitach. Użyj co najmniej czterech przymiotników. Wyobraź sobie jej wielkość i to, skąd ją masz.',
    info: 'Wstęp - przedstaw skrzynkę. Rozwinięcie - opisz kształt, kolor, materiał i ozdoby. Zakończenie - oceń ją i wyjaśnij dlaczego. Nie opowiadaj przygody. Własny opis może być inny niż wzór.',
    pisanie: 6,
    wzor: 'Moja skrzynka na skarby jest prezentem od babci.\nTo nieduże, prostokątne pudełko z jasnego drewna. Turkusowe wieczko zdobi złota gwiazdka. Z przodu znajduje się metalowe zapięcie. W środku przechowuję ulubione pamiątki.\nLubię tę skrzynkę, ponieważ pomaga mi chronić ważne drobiazgi.',
    kryteria: 'Sprawdź: przedstawienie; wygląd zgodny z ilustracją; materiał i szczegóły; opinia z powodem; cztery przymiotniki; trzy akapity.',
  }],
};
export const KARTA = {
  ...BAZA,
  tematy: [...BAZA.tematy.filter(t => !['Dwa opisy', 'Pomysł, działanie, przysłowie'].includes(t.tytul)), OPIS_PRZEDMIOTU],
};
export const OPISY = {
  plik: 'klasa4-rozdzial3-opisy-karta', klasa: 'Klasa 4',
  tytul: 'Karta pracy - opisy', podtytul: 'Przedmiot i postać',
  tematy: [OPIS_PRZEDMIOTU, ...BAZA.tematy.filter(t => t.tytul === 'Dwa opisy')],
};
