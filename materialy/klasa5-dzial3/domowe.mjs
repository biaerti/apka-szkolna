// Ćwiczenia do domu przed sprawdzianem - klasa 5, dział 3 „Ideały, autorytety, idole”.
// Link idzie do VULCANA razem z zapowiedzią sprawdzianu: uczeń wypełnia w przeglądarce albo na telefonie
// (przycisk „Sprawdź” przy zadaniu, „Info” z regułą i przykładem krok po kroku) albo drukuje PDF.
// Tematy jak na sprawdzianie, własne przykłady - inne niż w puli sprawdzianu, filmach, kartach k5d3-* i karcie pracy.
// Generator: node materialy/karta.mjs klasa5-dzial3 domowe.mjs
//   -> public/materialy/karty/klasa5-dzial3-domowe.html i public/materialy/klasa5-dzial3-domowe.pdf
// Znaczniki jak w materialy/klasa4-rozdzial1/karta.mjs; w luce „a / b” = obie odpowiedzi dobre, „np. ...” = odpowiedź własna.

export const KARTA = {
  plik: 'klasa5-dzial3-domowe',
  domowa: true,
  klasa: 'Klasa 5',
  tytul: 'Poćwicz przed sprawdzianem',
  podtytul: 'Dział 3 - Ideały, autorytety, idole',
  wstep: 'Przy każdym temacie najpierw przeczytaj kolorową ramkę z regułą, potem zrób zadania. Wpisuj w luki i klikaj odpowiedzi. Nie wiesz, jak zacząć? Kliknij **Info** przy zadaniu. Kiedy skończysz zadanie, kliknij **Sprawdź**: zielone jest dobrze, czerwone pokaże poprawną odpowiedź. Tam, gdzie piszesz coś od siebie, zobaczysz przykład do porównania. Na sprawdzianie będą bardzo podobne zadania!',
  tematy: [
    {
      tytul: 'Epitet',
      wiedza: [
        '**Epitet** to wyraz, który określa rzeczownik. Odpowiada na pytanie **jaki? jaka? jakie?**: ==polne== kwiaty, ==zimny== wiatr.',
        'Dobry epitet pokazuje coś konkretnego. „Fajny”, „ładny”, „dobry” pasują do wszystkiego, więc mówią mało.',
      ],
      zadania: [
        {
          polecenie: 'Kliknij epitet w każdym zdaniu.',
          info: 'Znajdź rzeczownik i zapytaj o niego: jaki? jaka? jakie? Wyraz, który odpowiada, to epitet.',
          przyklad: [
            'Na stole leżał czerwony długopis.',
            'Rzeczownik: ==długopis==. Jaki długopis? ==czerwony==.',
            'Epitet: **czerwony**.',
          ],
          linie: [
            'Na łące rosły ((polne)) kwiaty.',
            'Mama zaparzyła ((gorącą)) herbatę.',
            'Za oknem wył ((lodowaty)) wiatr.',
            'Kupiłem ((niebieski)) zeszyt.',
            'Pod drzewem leżały ((brązowe)) kasztany.',
          ],
        },
        {
          polecenie: 'Zamień słowo w nawiasie na trafniejszy epitet.',
          info: 'Zapytaj: jaki naprawdę jest ten przedmiot? Jak wygląda, jak smakuje, jak brzmi, co czujesz? Wpisz jedno słowo, które to pokaże.',
          przyklad: [
            '(fajna) piosenka',
            'Jaka naprawdę? ==wesoła==, ==spokojna==, ==głośna==.',
            '**wesoła piosenka** - od razu wiadomo, o jaką chodzi.',
          ],
          linie: [
            '(ładna) [[np. kwiecista / długa|30]] sukienka',
            '(dobry) [[np. pyszny / pomidorowy|30]] sos',
            '(fajny) [[np. pomocny / zabawny|30]] kolega',
          ],
        },
      ],
    },
    {
      tytul: 'Autorytet, idol, dedykacja',
      wiedza: [
        '**Autorytet** to ktoś, kogo szanujemy i od kogo uczymy się, **jak postępować**: jest mądry, uczciwy, pomaga. **Idol** to ktoś, kogo podziwiamy, często za **sławę, wygląd, styl**.',
        '**Dedykacja** to krótki zapis przed tekstem utworu. Mówi, **komu autor poświęca** swoje dzieło: Mamie, Dla Kasi.',
      ],
      zadania: [
        {
          polecenie: 'Autorytet czy idol? Zakreśl.',
          info: 'Zapytaj: za co podziwiamy tę osobę? Za to, jak postępuje (uczciwość, pomoc, mądrość)? Autorytet. Za sławę, wygląd, styl? Idol.',
          przyklad: [
            'Pan od WF-u, który zawsze gra fair i chwali też przeciwników.',
            'Podziwiamy go za ==to, jak postępuje== ➜ **autorytet**.',
            'Aktorka, której fryzurę chcą mieć wszystkie koleżanki.',
            'Podziwiamy ją za ==wygląd== ➜ **idol**.',
          ],
          linie: [
            'Strażak, który uczy dzieci, jak zachować się w czasie pożaru. {{*autorytet|idol}}',
            'Influencerka, której ubrania kopiują nastolatki. {{autorytet|*idol}}',
            'Bibliotekarka, która cierpliwie pomaga każdemu znaleźć książkę. {{*autorytet|idol}}',
            'Zespół, którego zdjęcia mam na piórniku. {{autorytet|*idol}}',
            'Tata, który umie przyznać się do błędu i przeprosić. {{*autorytet|idol}}',
          ],
        },
        {
          polecenie: 'Czy to dedykacja? Zakreśl.',
          info: 'Dedykacja mówi, komu autor poświęca utwór. Tytuł rozdziału, spis treści czy podpis pod obrazkiem to nie dedykacja.',
          przyklad: [
            'Dziadkowi Józefowi, który opowiadał mi bajki',
            'Mówi, ==komu== autor poświęca książkę ➜ **dedykacja**.',
          ],
          linie: [
            'Dla mojej siostry Hani {{*tak|nie}}',
            'Rozdział pierwszy. Tajemniczy list {{tak|*nie}}',
            'Mamie i Tacie - za wszystko {{*tak|nie}}',
            'Spis treści {{tak|*nie}}',
          ],
        },
        {
          polecenie: 'Napisz dedykację do książki, którą chcesz podarować komuś ważnemu.',
          info: 'Dedykacja jest krótka. Napisz, komu ją dajesz (Dla... albo imię w celowniku: Babci, Kubie) i możesz dodać, dlaczego.',
          przyklad: [
            'Komu? ==Cioci Ewie==. Dlaczego? ==bo zabrała mnie pierwszy raz w góry==.',
            'Cioci Ewie, która pokazała mi góry.',
          ],
          pisanie: 1,
          wzor: 'np. Dla Babci Zosi, która nauczyła mnie kochać książki.',
        },
      ],
    },
    {
      tytul: 'Tekst publicystyczny',
      wiedza: [
        '**Tekst publicystyczny** mówi o sprawach ważnych dla ludzi. Znajdziesz go w prasie, radiu, telewizji i internecie. Najczęstsze to **artykuł** (pisze dziennikarz) i **wywiad** (rozmowa: pytania i odpowiedzi).',
        '**Informację** da się sprawdzić. **Opinia** to czyjaś ocena. Opinię zdradzają słowa: ==moim zdaniem, sądzę, chyba, najlepszy, wszyscy, nikt==.',
      ],
      zadania: [
        {
          polecenie: 'Informacja czy opinia? Zakreśl.',
          info: 'Zapytaj: czy da się to sprawdzić (policzyć, zobaczyć w kalendarzu, w cenniku)? Informacja. Czy to czyjaś ocena albo przypuszczenie? Opinia.',
          przyklad: [
            'Pociąg odjechał o 8.15.',
            'Da się ==sprawdzić== w rozkładzie ➜ **informacja**.',
            'To najwygodniejszy pociąg w Polsce.',
            '==najwygodniejszy== to czyjaś ocena ➜ **opinia**.',
          ],
          linie: [
            'W szkolnej bibliotece jest 3000 książek. {{*informacja|opinia}}',
            'Najciekawsze książki są o smokach. {{informacja|*opinia}}',
            'Spektakl trwał dwie godziny. {{*informacja|opinia}}',
            'Sądzę, że aktorzy grali znakomicie. {{informacja|*opinia}}',
            'Wszyscy uczniowie uwielbiają matematykę. {{informacja|*opinia}}',
          ],
        },
        {
          polecenie: 'Kliknij trzy słowa, które zdradzają opinię.',
          info: 'Szukaj słów, które oceniają (najlepszy, najciekawszy), mówią o czyimś zdaniu (moim zdaniem, sądzę) albo przesadnie uogólniają (wszyscy, nikt, zawsze).',
          przyklad: [
            'Moim zdaniem nikt nie gra lepiej od niej.',
            '==Moim zdaniem== - czyjeś zdanie, ==nikt== - przesada.',
          ],
          linie: ['((Moim zdaniem)) to ((najciekawsza)) wystawa w mieście i ((wszyscy)) powinni ją zobaczyć.'],
        },
        {
          polecenie: 'Artykuł czy wywiad? Zakreśl.',
          info: 'Wywiad to rozmowa: dziennikarz zadaje pytania, rozmówca odpowiada. Artykuł pisze sam dziennikarz.',
          przyklad: [
            'Reporter pyta piekarza, o której wstaje, a piekarz odpowiada.',
            'Są ==pytania i odpowiedzi== ➜ **wywiad**.',
          ],
          linie: [
            'Dziennikarka pyta pływaczkę o treningi, a ta odpowiada. {{artykuł|*wywiad}}',
            'Dziennikarz opisuje otwarcie nowej biblioteki na osiedlu. {{*artykuł|wywiad}}',
          ],
        },
      ],
    },
    {
      tytul: 'Odmiana przymiotnika',
      wiedza: [
        'Przymiotnik odmienia się przez **przypadki, liczby i rodzaje** - dopasowuje się do rzeczownika: mały kot, z małym kotem, małe koty.',
        'W liczbie mnogiej są dwa rodzaje: **męskoosobowy** (oni: mili panowie, mili koledzy) i **niemęskoosobowy** (one: miłe panie, miłe psy, miłe dzieci).',
        'Przymiotniki na **-cy, -dzy** w rodzaju męskoosobowym się nie zmieniają: obcy ludzie, cudzy goście. Wyjątek: duży - ==duzi==.',
      ],
      zadania: [
        {
          polecenie: 'Wpisz przymiotnik z nawiasu w dobrej formie.',
          info: 'Zapytaj, z kim się łączy: oni czy one? Mężczyźni albo grupa z co najmniej jednym mężczyzną - oni (mili). Kobiety, dzieci, zwierzęta, rzeczy - one (miłe). Potem dopasuj przypadek.',
          przyklad: [
            '(mądry) ... lekarze',
            'lekarze to ==oni== ➜ forma męskoosobowa',
            '**mądrzy** lekarze',
          ],
          linie: [
            'Na lekcję przyszli (nowy) [[nowi|20]] uczniowie.',
            'W lesie rosły (wysoki) [[wysokie|20]] sosny.',
            'Bawię się z (mały) [[małym|20]] kotkiem.',
            'Do drzwi zapukali (obcy) [[obcy|20]] ludzie.',
            'Przy stole siedzieli (duży) [[duzi|20]] synowie sąsiadki.',
          ],
        },
        {
          polecenie: 'Oni czy one? Zakreśl.',
          info: 'Uwaga na pułapki! Dzieci to one, nawet gdy są w grupie chłopcy. Brat i siostra razem to oni - wystarczy jeden mężczyzna.',
          przyklad: [
            'grzeczni chłopcy ➜ ==oni==',
            'grzeczne dzieci ➜ ==one== (dzieci zawsze: one)',
          ],
          kolumny: 2,
          linie: [
            'grzeczne dzieci {{oni|*one}}',
            'mądrzy nauczyciele {{*oni|one}}',
            'zmęczone konie {{oni|*one}}',
            'brat i siostra {{*oni|one}}',
          ],
        },
      ],
    },
    {
      tytul: 'Stopniowanie przymiotników',
      wiedza: [
        'Przymiotnik ma trzy stopnie: **równy** (ciepły), **wyższy** (cieplejszy), **najwyższy** (najcieplejszy).',
        'Stopniujemy: **regularnie** (-szy / -ejszy: miły - milszy), **nieregularnie** (zmienia się cały wyraz: dobry - lepszy, zły - gorszy, mały - mniejszy, duży - większy), **opisowo** (bardziej, najbardziej zadowolony).',
        'Nie stopniujemy przymiotników, które mówią, **z czego coś jest**: drewniany, jedwabny.',
      ],
      zadania: [
        {
          polecenie: 'Uzupełnij brakujące stopnie.',
          info: 'Spróbuj dodać -szy albo -ejszy. Brzmi dziwnie? Stopniuj opisowo: bardziej, najbardziej. Pamiętaj o czterech nieregularnych: dobry, zły, mały, duży.',
          przyklad: [
            'jasny ➜ ==jaśniejszy== ➜ ==najjaśniejszy== (regularnie)',
            'zadowolony ➜ „zadowoleńszy”? dziwnie ➜ ==bardziej zadowolony==',
          ],
          tabela: {
            naglowki: ['stopień równy', 'stopień wyższy', 'stopień najwyższy'],
            wiersze: [
              ['**łatwy**', '[[łatwiejszy|30]]', '[[najłatwiejszy|34]]'],
              ['[[duży|30]]', '**większy**', '[[największy|34]]'],
              ['**zainteresowany**', '[[bardziej zainteresowany|42]]', '[[najbardziej zainteresowany|46]]'],
              ['[[zły|30]]', '[[gorszy|30]]', '**najgorszy**'],
            ],
          },
        },
        {
          polecenie: 'Jak stopniujemy ten przymiotnik? Zakreśl.',
          info: 'Najpierw sprawdź, czy w ogóle się stopniuje (dodaj „bardziej”). Potem: -szy / -ejszy - regularnie; zupełnie inny wyraz - nieregularnie; bardziej / najbardziej - opisowo.',
          przyklad: [
            'gruby ➜ ==grubszy== ➜ **regularnie**',
            'srebrny ➜ „bardziej srebrny łańcuszek”? ==bez sensu== ➜ **nie stopniujemy**',
          ],
          linie: [
            'słodki {{*regularnie|nieregularnie|opisowo|nie stopniujemy}}',
            'mały {{regularnie|*nieregularnie|opisowo|nie stopniujemy}}',
            'zachwycony {{regularnie|nieregularnie|*opisowo|nie stopniujemy}}',
            'jedwabny {{regularnie|nieregularnie|opisowo|*nie stopniujemy}}',
          ],
        },
      ],
    },
    {
      tytul: 'Ludzie filmu i rodzaje filmów',
      wiedza: [
        'Na planie filmowym pracują: **reżyser** (kieruje całą ekipą), **aktor**, **scenarzysta** (pisze scenariusz), **operator** (filmuje), **scenograf** (projektuje dekoracje), **charakteryzator** (zmienia wygląd aktorów), **kaskader**, **realizator dźwięku**, **montażysta** (skleja nagrane sceny), **producent** (zdobywa pieniądze na film).',
        'Film **fabularny** - wymyślona historia grana przez aktorów. **Dokumentalny** - prawdziwe wydarzenia i ludzie. **Animowany** - rysunki, lalki, grafika komputerowa.',
      ],
      zadania: [
        {
          polecenie: 'Kto to robi? Wpisz nazwę zawodu.',
          info: 'Zapytaj: co dokładnie robi ta osoba? Gra? Skleja sceny? Zdobywa pieniądze? Każda praca przy filmie ma swoją nazwę - zajrzyj do ramki.',
          przyklad: [
            'Robi aktorowi bliznę i doczepia długie włosy.',
            'Zmienia ==wygląd aktora== ➜ **charakteryzator**.',
          ],
          linie: [
            'Skleja nagrane sceny w jedną całość. ➜ [[montażysta|36]]',
            'Zdobywa pieniądze na film i pilnuje wydatków. ➜ [[producent|36]]',
            'Gra rolę bohatera filmu. ➜ [[aktor|36]]',
            'Projektuje dekoracje, np. statek piratów. ➜ [[scenograf|36]]',
          ],
        },
        {
          polecenie: 'Jaki to film? Zakreśl.',
          info: 'Prawdziwi ludzie i zwierzęta, prawdziwe zdarzenia? Dokumentalny. Wymyślona historia z aktorami? Fabularny. Postacie narysowane albo z plasteliny? Animowany.',
          przyklad: [
            'Film o tym, jak naprawdę budowano most w Gdańsku.',
            '==prawdziwa== budowa ➜ **dokumentalny**',
          ],
          linie: [
            'Film o prawdziwej podróży polarnika na biegun. {{fabularny|*dokumentalny|animowany}}',
            'Kreskówka o przygodach rudego kota. {{fabularny|dokumentalny|*animowany}}',
            'Aktorzy grają rycerzy, którzy szukają skarbu. {{*fabularny|dokumentalny|animowany}}',
          ],
        },
      ],
    },
    {
      tytul: 'Sprawozdanie z filmu',
      wiedza: [
        '**Wstęp**: kiedy, gdzie i z kim oglądałem film, tytuł, czasem reżyser i gatunek.',
        '**Rozwinięcie**: krótko, o czym jest film (**bez zdradzania zakończenia!**) i co zrobiło wrażenie: gra aktorów, muzyka, efekty specjalne, kostiumy, scenografia.',
        '**Zakończenie**: moja ocena i **dlaczego** taka. Mogę polecić film innym.',
      ],
      zadania: [
        {
          polecenie: 'Z której części sprawozdania jest zdanie? Jedno nie pasuje do sprawozdania.',
          info: 'Wstęp: fakty o seansie (kiedy, gdzie, tytuł). Rozwinięcie: o czym film i co zrobiło wrażenie. Zakończenie: ocena. Zdanie zdradza zakończenie filmu? Nie pasuje - psuje innym oglądanie.',
          przyklad: [
            'W poniedziałek z klasą obejrzałam w kinie film „Zielony balon”.',
            'Mówi ==kiedy, gdzie, z kim, tytuł== ➜ **wstęp**.',
          ],
          linie: [
            'W sobotę z babcią poszliśmy do kina Bajka na film „Mały wynalazca”. {{*wstęp|rozwinięcie|zakończenie|nie pasuje}}',
            'Film opowiada o chłopcu, który buduje robota. {{wstęp|*rozwinięcie|zakończenie|nie pasuje}}',
            'Świetne były efekty specjalne, szczególnie latający robot. {{wstęp|*rozwinięcie|zakończenie|nie pasuje}}',
            'Na samym końcu robot ratuje miasto przed powodzią. {{wstęp|rozwinięcie|zakończenie|*nie pasuje}}',
            'Polecam ten film, bo uczy, że warto się nie poddawać. {{wstęp|rozwinięcie|*zakończenie|nie pasuje}}',
          ],
        },
        {
          polecenie: 'Napisz zakończenie sprawozdania z filmu, który lubisz (2 zdania): ocena i dlaczego.',
          info: 'Zakończenie to twoja opinia. Napisz, czy film ci się podobał, i podaj powód. Możesz dodać, komu go polecasz.',
          przyklad: [
            'Ocena: ==bardzo mi się podobał==. Dlaczego? ==bo był zabawny i wzruszający==.',
            'Film bardzo mi się podobał, bo był zabawny i wzruszający. Polecam go całym rodzinom.',
          ],
          pisanie: 2,
          wzor: 'np. Uważam, że to jeden z najlepszych filmów, jakie widziałem, bo trzyma w napięciu do ostatniej minuty. Polecam go wszystkim, którzy lubią przygody.',
        },
      ],
    },
    {
      tytul: 'Liczebnik główny i porządkowy',
      wiedza: [
        '**Liczebnik** określa liczbę albo kolejność. **Główny** odpowiada na pytanie **ile?** (dwadzieścia osób). **Porządkowy** - **który? która? które?** (dwudziesty uczeń).',
        'Z mężczyznami mówimy **dwaj** (albo dwóch) panowie, z kobietami **dwie** panie, z pozostałymi **dwa**: dwa psy, dwa stoły, dwa okna.',
      ],
      zadania: [
        {
          polecenie: 'Główny czy porządkowy? Zakreśl.',
          info: 'Zadaj pytanie: ile? - główny. Który? Która? Które? - porządkowy (mówi o kolejności).',
          przyklad: [
            'pięć jabłek ➜ ==ile?== ➜ **główny**',
            'piąta klasa ➜ ==która?== ➜ **porządkowy**',
          ],
          kolumny: 2,
          linie: [
            'dwadzieścia osób {{*główny|porządkowy}}',
            'pierwsze miejsce {{główny|*porządkowy}}',
            'sześćdziesiąt sekund {{*główny|porządkowy}}',
            'dziesiąta rocznica {{główny|*porządkowy}}',
          ],
        },
        {
          polecenie: 'Napisz słowami liczebnik porządkowy.',
          info: 'Zapytaj: które? którym? Liczebnik porządkowy odmienia się jak przymiotnik: czwarte piętro, na czwartym piętrze.',
          przyklad: [
            'Jadę na (3) ... wycieczkę.',
            'Na którą? ==trzecią== wycieczkę.',
          ],
          linie: [
            'Mieszkam na (4) [[czwartym|24]] piętrze.',
            'To moja (2) [[druga|24]] wizyta w zoo.',
            'Siedzę w (7) [[siódmej|24]] ławce.',
          ],
        },
        {
          polecenie: 'Wpisz: dwa, dwie albo dwaj.',
          info: 'Kto to? Mężczyźni (oni) - dwaj. Kobiety albo rzeczowniki rodzaju żeńskiego - dwie. Wszystko inne - dwa.',
          przyklad: [
            '... siostry ➜ ==dwie== siostry',
            '... rycerze ➜ ==dwaj== rycerze',
          ],
          kolumny: 2,
          linie: [
            '[[dwaj|14]] chłopcy',
            '[[dwie|14]] wiewiórki',
            '[[dwa|14]] okna',
            '[[dwaj|14]] sąsiedzi',
          ],
        },
      ],
    },
    {
      tytul: 'Liczebnik zbiorowy. Lata',
      wiedza: [
        '**Liczebniki zbiorowe**: dwoje, troje, czworo, pięcioro... Łączymy je z **dziećmi i młodymi zwierzętami** (czworo kociąt), z grupą, w której są **kobiety i mężczyźni** (dwoje sąsiadów = pani i pan), i z wyrazami tylko w liczbie mnogiej (troje drzwi).',
        'Odmiana: ==dwoje, dwojga, dwojgu, dwojgiem, o dwojgu==.',
        'Rok czytamy tak: odmieniamy tylko **dwa ostatnie wyrazy** - w tysiąc dziewięćset ==dziewięćdziesiątym dziewiątym== roku.',
      ],
      zadania: [
        {
          polecenie: 'Wpisz liczebnik zbiorowy w dobrej formie.',
          info: 'Najpierw sprawdź, kto to jest. Potem zadaj pytanie: ile? - dwoje, troje; kogo? czego? - dwojga; komu? - dwojgu; z kim? - dwojgiem.',
          przyklad: [
            'Pani pomogła (2) ... dzieciom.',
            'Pomogła (komu?) ==dwojgu== dzieciom.',
          ],
          linie: [
            'Ciocia ma (3) [[troje|24]] dzieci.',
            'Kotka urodziła (4) [[czworo|24]] kociąt.',
            'Rozmawiałam z (2) [[dwojgiem|24]] sąsiadów: panią Anią i panem Tomkiem.',
            'Na próbę nie przyszło (5) [[pięcioro|24]] uczniów: chłopcy i dziewczynki.',
            'Nie widzę tu (2) [[dwojga|24]] dzieci.',
          ],
        },
        {
          polecenie: 'Dokończ zapis roku słowami.',
          info: 'Pierwsze wyrazy (tysiąc dziewięćset, dwa tysiące) się nie zmieniają. Odmieniasz tylko dwa ostatnie, jak przymiotnik: w którym roku?',
          przyklad: [
            '1980 ➜ w tysiąc dziewięćset ==osiemdziesiątym== roku',
          ],
          linie: [
            '1999 ➜ w tysiąc dziewięćset [[dziewięćdziesiątym dziewiątym|56]] roku',
            '2024 ➜ w dwa tysiące [[dwudziestym czwartym|46]] roku',
          ],
        },
      ],
    },
    {
      tytul: 'Kropka a liczby. Daty',
      wiedza: [
        'Gdy całą datę zapisujemy **cyframi arabskimi**, stawiamy kropki: ==15.08.2027==.',
        'Gdy miesiąc jest **słowem** albo **cyfrą rzymską**, kropek nie ma: 15 sierpnia 2027, ==15 VIII 2027==.',
        'Kropkę stawiamy po liczebniku **porządkowym** zapisanym cyfrą: na 2. piętrze, 1. miejsce. Ale nie przy dniu z nazwą miesiąca: 9 marca.',
      ],
      zadania: [
        {
          polecenie: 'Zapisz datę na dwa inne sposoby.',
          info: 'Cyframi arabskimi: dzień.miesiąc.rok z kropkami. Z rzymską: miesiąc cyfrą rzymską (I, II, III... XII), bez kropek.',
          przyklad: [
            '4 lutego 2027 r.',
            'arabskimi: ==4.02.2027==',
            'z rzymską: ==4 II 2027==',
          ],
          tabela: {
            naglowki: ['miesiąc słowem', 'cyframi arabskimi', 'miesiąc cyfrą rzymską'],
            wiersze: [
              ['15 sierpnia 2027 r.', '[[15.08.2027|34]]', '[[15 VIII 2027|34]]'],
              ['31 października 2026 r.', '[[31.10.2026|34]]', '[[31 X 2026|34]]'],
              ['1 stycznia 2028 r.', '[[1.01.2028 / 01.01.2028|34]]', '[[1 I 2028|34]]'],
            ],
          },
        },
        {
          polecenie: 'Dobrze czy źle zapisana data? Zakreśl.',
          info: 'Same cyfry arabskie - z kropkami. Rzymska cyfra albo nazwa miesiąca - bez kropek.',
          przyklad: [
            '9.III.2027 ➜ cyfra rzymska z kropkami ➜ ==źle==',
            'Dobrze: ==9 III 2027== albo ==9.03.2027==',
          ],
          kolumny: 2,
          linie: [
            '12.V.2027 {{dobrze|*źle}}',
            '7.06.2026 {{*dobrze|źle}}',
            '7 czerwca 2026 {{*dobrze|źle}}',
            '7. czerwca 2026 {{dobrze|*źle}}',
            '30 IX 2026 {{*dobrze|źle}}',
          ],
        },
        {
          polecenie: 'Czy w miejscu ▢ trzeba postawić kropkę? Zakreśl.',
          info: 'Przeczytaj liczbę na głos. Brzmi „drugie”, „pierwszy” (który?) - kropka. Brzmi „dziewięć” (ile?) - bez kropki. Przy dniu z nazwą miesiąca kropki nie ma.',
          przyklad: [
            'Wysiadam na 4▢ przystanku.',
            'Czytam: na ==czwartym== przystanku (którym?) ➜ **kropka**: na 4. przystanku',
          ],
          linie: [
            'Wjechaliśmy windą na 2▢ piętro. {{*tak|nie}}',
            'Oddaj książkę przed 9▢ marca. {{tak|*nie}}',
            'Do końca lekcji zostało 9▢ minut. {{tak|*nie}}',
            'To mój 1▢ wiersz w życiu. {{*tak|nie}}',
          ],
        },
      ],
    },
    {
      tytul: 'Ó i u. Zdrobnienia',
      wiedza: [
        '**Ó** piszemy, gdy w innej formie albo w wyrazie z rodziny jest **o, e, a**: sokół - sokoły, twój - twoja. Także w końcówkach **-ów, -ówka, -ówna**: dziadków, sznurówka.',
        '**U** piszemy w końcówkach **-unek, -us, -usz, -uch, -ura, -ulec, -uje**: opatrunek, maluch.',
        'W zdrobnieniach piszemy **u**: ==-uszek, -uszka, -utki, -uchny, -uś, -usia==: kwiatuszek, leciutki, babusia.',
      ],
      zadania: [
        {
          polecenie: 'Wpisz ó albo u. Obok napisz dowód: wyraz z o albo końcówkę.',
          info: 'Odmień wyraz albo poszukaj wyrazu z rodziny. Pojawia się o? Piszesz ó. Nie ma? Sprawdź końcówkę: -unek, -uch, -utki, -uś, -usia to zawsze u.',
          przyklad: [
            'pok…j',
            'Odmieniam: ==pokoje== - jest o ➜ pok**ó**j.',
            'dzbanek ➜ dzban…szek',
            'Zdrobnienie na ==-uszek== ➜ dzban**u**szek.',
          ],
          kolumny: 2,
          linie: [
            'sok[[ó|6]]ł ➜ [[sokoły|22]]',
            'tw[[ó|6]]j ➜ [[twoja|22]]',
            'dziadk[[ó|6]]w ➜ [[-ów|22]]',
            'opatr[[u|6]]nek ➜ [[-unek|22]]',
            'kwiat[[u|6]]szek ➜ [[-uszek|22]]',
            'leci[[u|6]]tki ➜ [[-utki|22]]',
            'bab[[u|6]]sia ➜ [[-usia|22]]',
            'mal[[u|6]]ch ➜ [[-uch|22]]',
          ],
        },
      ],
    },
  ],
};
