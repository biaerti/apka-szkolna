// Karta pracy - klasa 5, dział 3 „Ideały, autorytety, idole”. 2 strony A4 do rozdania.
// Tematy w kolejności lekcji 30-40. Każdy temat: ramka z wiedzą od zera + zadania na własnych przykładach.
// Przykłady inne niż w filmach (filmiki/<folder>/scenariusz.py), kartach k5d3-* (cwiczenia5dzial3.ts),
// ćwiczeniach do domu (domowe.mjs) i sprawdzianie (sprawdzian-karta.mjs).
// Projektor: public/materialy/karty/klasa5-dzial3-karta.html, przy zadaniu „Info” (reguła + przykład krok po kroku).
// Generator: node materialy/karta.mjs klasa5-dzial3 -> karta (dla uczniów) i karta-rozwiazania (do wyświetlenia).
// Znaczniki jak w materialy/klasa4-rozdzial1/karta.mjs; w luce „a / b” = obie odpowiedzi dobre.

export const KARTA = {
  plik: 'klasa5-dzial3-karta',
  klasa: 'Klasa 5',
  tytul: 'Karta pracy - dział 3',
  podtytul: 'Ideały, autorytety, idole',
  tematy: [
    {
      tytul: 'Epitet',
      wiedza: ['**Epitet** określa rzeczownik i odpowiada na pytanie **jaki? jaka? jakie?**: ==szary== kot, ==ciepłe== ręce.'],
      zadania: [
        {
          polecenie: 'Podkreśl epitet w każdym zdaniu.',
          info: 'Znajdź rzeczownik i zapytaj o niego: jaki? jaka? jakie? Wyraz, który odpowiada, to epitet.',
          przyklad: [
            'Na dachu siedział czarny kruk.',
            'Rzeczownik: ==kruk==. Jaki kruk? ==czarny==.',
            'Epitet: **czarny**.',
          ],
          kolumny: 2,
          linie: [
            'Dziadek nosi ((wełniany)) sweter.',
            'Z kuchni szedł ((słodki)) zapach.',
            'Na półce stał ((gliniany)) dzbanek.',
            'Nad jeziorem zapadł ((cichy)) wieczór.',
          ],
        },
        {
          polecenie: 'Zamiast „fajny” wpisz trafniejszy epitet.',
          info: '„Fajny” pasuje do wszystkiego, więc nic nie mówi. Zapytaj: jaki naprawdę był ten tort albo ta wycieczka? Jak smakował, jak wyglądał, co czułeś?',
          przyklad: [
            'fajna zupa',
            'Jaka naprawdę? ==gorąca==, ==pomidorowa==, ==gęsta==.',
            '**gęsta zupa** mówi więcej niż „fajna zupa”.',
          ],
          kolumny: 2,
          linie: [
            'fajny tort ➜ [[np. czekoladowy|26]]',
            'fajny las ➜ [[np. gęsty / cichy|26]]',
          ],
        },
      ],
    },
    {
      tytul: 'Autorytet, idol, dedykacja',
      wiedza: [
        '**Autorytet** - szanujemy go za to, **jak postępuje**. **Idol** - podziwiamy go za **sławę, wygląd, styl**.',
        '**Dedykacja** - zapis przed utworem: komu autor go poświęca.',
      ],
      zadania: [
        {
          polecenie: 'Autorytet czy idol? Zakreśl.',
          info: 'Zapytaj: za co podziwiamy tę osobę? Za to, jak postępuje (uczciwość, pomoc, mądrość)? Autorytet. Za sławę, wygląd, styl? Idol.',
          przyklad: [
            'Babcia, która zawsze mówi prawdę i umie doradzić.',
            'Podziwiamy ją za ==to, jak postępuje== ➜ **autorytet**.',
            'Raper, którego czapkę kupiło pół klasy.',
            'Podziwiamy go za ==styl i sławę== ➜ **idol**.',
          ],
          linie: [
            'Trener, który uczy nas grać fair. {{*autorytet|idol}}',
            'Piosenkarka z plakatów w pokoju Zosi. {{autorytet|*idol}}',
            'Sąsiadka, która od lat pomaga w schronisku. {{*autorytet|idol}}',
          ],
        },
        {
          polecenie: 'Napisz dedykację do własnej książki o przyjaźni.',
          info: 'Dedykacja jest krótka i stoi przed tekstem. Mówi, komu poświęcasz utwór, czasem dlaczego. Często zaczyna się od „Dla...” albo od imienia w celowniku: „Mamie”.',
          przyklad: [
            'Komu? ==Bratu Kubie==. Dlaczego? ==bo uczył mnie jeździć na rowerze==.',
            'Bratu Kubie, który nauczył mnie jeździć na rowerze.',
          ],
          wLinii: true,
          linie: ['[[np. Dla Ani - przyjaciółki, która zawsze we mnie wierzy.|120]]'],
        },
      ],
    },
    {
      tytul: 'Tekst publicystyczny',
      wiedza: [
        '**Tekst publicystyczny** (artykuł, wywiad): prasa, radio, TV, internet. **Informację** da się sprawdzić. **Opinia** to czyjaś ocena: moim zdaniem, sądzę, najlepszy, wszyscy.',
      ],
      zadania: [
        {
          polecenie: 'Informacja czy opinia? Zakreśl.',
          info: 'Zapytaj: czy da się to sprawdzić (w kalendarzu, w cenniku, na zdjęciu)? To informacja. Czy to czyjaś ocena albo zgadywanie? To opinia.',
          przyklad: [
            'Sklep otwarto w poniedziałek.',
            'Da się ==sprawdzić== ➜ **informacja**.',
            'To najlepszy sklep na osiedlu.',
            'Słowo ==najlepszy== - czyjaś ocena ➜ **opinia**.',
          ],
          linie: [
            'Basen przy ulicy Polnej otwarto w sobotę. {{*informacja|opinia}}',
            'Moim zdaniem to najładniejszy basen w mieście. {{informacja|*opinia}}',
            'Bilet dla ucznia kosztuje 8 zł. {{*informacja|opinia}}',
            'Wszyscy będą tam chodzić co tydzień. {{informacja|*opinia}}',
          ],
        },
      ],
    },
    {
      tytul: 'Odmiana przymiotnika',
      wiedza: [
        'Odmiana przez **przypadki, liczby, rodzaje**. W lm.: **męskoosobowy** (oni - mili panowie) i **niemęskoosobowy** (one - miłe panie, psy). Obcy, cudzy sąsiedzi - bez zmiany. Wyjątek: ==duzi==.',
      ],
      zadania: [
        {
          polecenie: 'Wpisz przymiotnik z nawiasu w dobrej formie.',
          info: 'Zapytaj, z kim się łączy: oni czy one? Mężczyźni albo grupa z co najmniej jednym mężczyzną - oni (wysocy). Kobiety, zwierzęta, rzeczy - one (szybkie). Potem dopasuj przypadek: z kim? - miłą.',
          przyklad: [
            '(zdolny) ... uczniowie',
            'uczniowie to ==oni== ➜ forma męskoosobowa',
            '**zdolni** uczniowie',
          ],
          linie: [
            'Na boisku grali (wysoki) [[wysocy|20]] koszykarze.',
            'Po polu skakały (szybki) [[szybkie|20]] zające.',
            'Przy stole siedzieli (cudzy) [[cudzy|20]] goście.',
            'Na podwórko wyszli (duży) [[duzi|20]] kuzyni.',
          ],
        },
      ],
    },
    {
      tytul: 'Stopniowanie przymiotników',
      wiedza: [
        '**Regularnie**: ciepły - cieplejszy. **Nieregularnie**: dobry - lepszy. **Opisowo**: bardziej zmęczony. **Nie stopniujemy**: z czego coś jest (drewniany).',
      ],
      zadania: [
        {
          polecenie: 'Uzupełnij brakujące stopnie.',
          info: 'Najpierw spróbuj dodać -szy / -ejszy. Brzmi dziwnie („zmęczeńszy”)? Stopniuj opisowo: bardziej, najbardziej. Pamiętaj o nieregularnych: dobry, zły, mały, duży.',
          przyklad: [
            'miły ➜ ==milszy== ➜ ==najmilszy== (regularnie)',
            'mały ➜ ==mniejszy== (zmienia się cały wyraz - nieregularnie)',
            'kolorowy ➜ „kolorowszy”? dziwnie ➜ ==bardziej kolorowy==',
          ],
          tabela: {
            naglowki: ['stopień równy', 'stopień wyższy', 'stopień najwyższy'],
            wiersze: [
              ['**krótki**', '[[krótszy|30]]', '[[najkrótszy|34]]'],
              ['[[mały|30]]', '**mniejszy**', '[[najmniejszy|34]]'],
              ['**zmęczony**', '[[bardziej zmęczony|38]]', '[[najbardziej zmęczony|42]]'],
            ],
          },
        },
        {
          polecenie: 'Czy przymiotnik się stopniuje? Zakreśl.',
          info: 'Dodaj „bardziej”. Brzmi sensownie („bardziej wysoki”)? Stopniuje się. Bez sensu („bardziej skórzana”)? Nie stopniuje się - mówi, z czego coś jest.',
          przyklad: [
            'metalowa łyżka',
            '„bardziej metalowa”? ==bez sensu== ➜ **nie stopniuje się**',
          ],
          kolumny: 2,
          linie: [
            'skórzana torba {{tak|*nie}}',
            'tani bilet {{*tak|nie}}',
            'wełniany szalik {{tak|*nie}}',
            'mądry pies {{*tak|nie}}',
          ],
        },
      ],
    },
    {
      tytul: 'Ludzie filmu',
      wiedza: [
        '**reżyser** kieruje ekipą · **scenarzysta** pisze scenariusz · **operator** filmuje · **charakteryzator** zmienia wygląd aktorów · **kaskader** - niebezpieczne sceny.',
      ],
      zadania: [
        {
          polecenie: 'Kto to robi? Wpisz nazwę zawodu.',
          info: 'Zapytaj: co ta osoba robi własnymi rękami? Pisze? Filmuje? Maluje twarze? Skacze? Każda praca na planie ma swoją nazwę.',
          przyklad: [
            'Ustawia kamerę i filmuje scenę.',
            'Pracuje ==kamerą== ➜ **operator**.',
          ],
          linie: [
            'Przykleja aktorowi sztuczną brodę i siwi mu włosy. ➜ [[charakteryzator|38]]',
            'Zamiast aktora skacze z jadącego pociągu. ➜ [[kaskader|38]]',
            'Wymyśla dialogi i kolejne sceny filmu. ➜ [[scenarzysta|38]]',
          ],
        },
      ],
    },
    {
      tytul: 'Sprawozdanie z filmu',
      wiedza: [
        '**Wstęp**: kiedy, gdzie, tytuł. **Rozwinięcie**: o czym film (bez zakończenia!), co zrobiło wrażenie. **Zakończenie**: ocena i dlaczego.',
      ],
      zadania: [
        {
          polecenie: 'Skąd jest zdanie? Jedno nie pasuje do sprawozdania.',
          info: 'Wstęp: fakty o seansie (kiedy, gdzie, tytuł). Rozwinięcie: o czym film i co zrobiło wrażenie. Zakończenie: ocena. Zdradzanie zakończenia filmu nie pasuje - psuje innym oglądanie.',
          przyklad: [
            'W piątek z klasą obejrzałam w kinie „Księżycowy pociąg”.',
            'Mówi ==kiedy, gdzie, z kim, tytuł== ➜ **wstęp**.',
            'Na końcu bohater wygrywa wyścig.',
            'Zdradza ==zakończenie== ➜ **nie pasuje**.',
          ],
          linie: [
            'Zachwyciła mnie muzyka w scenach pościgu. {{wstęp|*rozwinięcie|zakończenie|nie pasuje}}',
            'Na końcu złodziejem okazuje się ogrodnik. {{wstęp|rozwinięcie|zakończenie|*nie pasuje}}',
            'Polecam ten film, bo trzyma w napięciu. {{wstęp|rozwinięcie|*zakończenie|nie pasuje}}',
          ],
        },
      ],
    },
    {
      tytul: 'Liczebnik główny i porządkowy',
      wiedza: [
        '**Główny** - ile? (pięć). **Porządkowy** - który? (piąty). **Dwaj** (dwóch) panowie, **dwie** panie, **dwa** psy.',
      ],
      zadania: [
        {
          polecenie: 'Główny czy porządkowy? Zakreśl.',
          info: 'Zadaj pytanie: ile? - główny. Który? Która? - porządkowy (mówi o kolejności).',
          przyklad: [
            'trzy jabłka',
            'Ile jabłek? ==trzy== ➜ **główny**',
            'trzecia ławka',
            'Która ławka? ==trzecia== ➜ **porządkowy**',
          ],
          kolumny: 2,
          linie: [
            'siedem kredek {{*główny|porządkowy}}',
            'dziewiąte urodziny {{główny|*porządkowy}}',
            'osiem stron {{*główny|porządkowy}}',
            'setny gość {{główny|*porządkowy}}',
          ],
        },
        {
          polecenie: 'Wpisz: dwa, dwie albo dwaj.',
          info: 'Zapytaj, kto to jest. Mężczyźni (oni) - dwaj. Kobiety albo rzeczowniki rodzaju żeńskiego - dwie. Wszystko inne - dwa.',
          przyklad: [
            '... lekarki ➜ kobiety ➜ ==dwie== lekarki',
            '... kierowcy ➜ mężczyźni ➜ ==dwaj== kierowcy',
          ],
          kolumny: 2,
          linie: [
            '[[dwie|14]] koleżanki',
            '[[dwaj|14]] strażacy',
            '[[dwa|14]] rowery',
            '[[dwie|14]] żyrafy',
          ],
        },
      ],
    },
    {
      tytul: 'Liczebnik zbiorowy. Lata',
      wiedza: [
        '**Zbiorowe** (dwoje, troje): **dzieci i młode zwierzęta**, **pani i pan** razem, wyrazy tylko w lm. (troje drzwi). Dwoje, dwojga, dwojgiem. W roku odmieniamy **dwa ostatnie wyrazy**: w dwa tysiące ==dwudziestym piątym==.',
      ],
      zadania: [
        {
          polecenie: 'Wpisz liczebnik w dobrej formie.',
          info: 'Kto to? Dzieci, młode zwierzęta, para pani i pan? Liczebnik zbiorowy. Potem dobierz formę do pytania: z kim? - dwojgiem, kogo? - dwojga. W roku zmieniasz tylko dwa ostatnie słowa.',
          przyklad: [
            'Opiekuję się (2) ... szczeniąt.',
            'szczenięta to ==młode zwierzęta== ➜ zbiorowy; opiekuję się (kim?) ➜ ==dwojgiem== szczeniąt',
          ],
          linie: [
            'Na łące pasło się (5) [[pięcioro|26]] źrebiąt.',
            'Pani rozmawiała z (2) [[dwojgiem|26]] rodziców.',
            'Na wycieczkę nie pojechało (3) [[troje|26]] dzieci.',
            'Rok 1958: w tysiąc dziewięćset [[pięćdziesiątym ósmym|46]] roku.',
          ],
        },
      ],
    },
    {
      tytul: 'Kropka a liczby. Daty',
      wiedza: [
        '**Cyframi arabskimi** - z kropkami: 14.02.2027. Miesiąc **słowem** lub **rzymską** - bez kropek: 14 II 2027. Kropka po **porządkowym**: na 4. piętrze, ale 5 maja.',
      ],
      zadania: [
        {
          polecenie: 'Zapisz datę na dwa inne sposoby.',
          info: 'Cyframi arabskimi: dzień.miesiąc.rok, z kropkami. Rzymskimi: miesiąc to cyfra rzymska (I-XII), a odstępy zamiast kropek.',
          przyklad: [
            '1 października 2026 r.',
            'arabskimi: ==1.10.2026==',
            'z rzymską: ==1 X 2026==',
          ],
          tabela: {
            naglowki: ['miesiąc słowem', 'cyframi arabskimi', 'miesiąc cyfrą rzymską'],
            wiersze: [
              ['6 grudnia 2026 r.', '[[6.12.2026 / 06.12.2026|34]]', '[[6 XII 2026|34]]'],
              ['23 marca 2027 r.', '[[23.03.2027|34]]', '[[23 III 2027|34]]'],
            ],
          },
        },
        {
          polecenie: 'Czy w miejscu ▢ trzeba postawić kropkę? Zakreśl.',
          info: 'Przeczytaj liczbę na głos. Brzmi „trzecie”, „dziesiątym” (który?) - kropka. Brzmi „dwa” (ile?) - bez kropki. Przy dniu z nazwą miesiąca kropki nie ma.',
          przyklad: [
            'Siedzę w 3▢ ławce.',
            'Czytam: w ==trzeciej== ławce (która?) ➜ **kropka**: w 3. ławce',
          ],
          kolumny: 2,
          linie: [
            'Zajęłam 3▢ miejsce. {{*tak|nie}}',
            'Urodziny: 5▢ maja. {{tak|*nie}}',
            'To mój 10▢ raz. {{*tak|nie}}',
            'Mam 2▢ siostry. {{tak|*nie}}',
          ],
        },
      ],
    },
    {
      tytul: 'Ó i u. Zdrobnienia',
      wiedza: [
        '**Ó** wymienia się na **o, e, a** (wóz - wozy), też **-ów, -ówka**. **U**: **-unek, -uch, -usz, -ura** i zdrobnienia **-uszek, -utki, -uś, -usia**.',
      ],
      zadania: [
        {
          polecenie: 'Wpisz ó albo u. Obok napisz dowód: wyraz z o albo końcówkę.',
          info: 'Odmień wyraz albo poszukaj wyrazu z rodziny. Pojawia się o? Piszesz ó. Nie ma? Sprawdź końcówkę: -unek, -uch, -utki, -uś to zawsze u.',
          przyklad: [
            'r…g',
            'Odmieniam: ==rogi== - jest o ➜ r**ó**g.',
            'mal…tki',
            'Zdrobnienie na ==-utki== ➜ mal**u**tki.',
          ],
          kolumny: 2,
          linie: [
            'ł[[ó|6]]dka ➜ [[łodzie|22]]',
            'rys[[u|6]]nek ➜ [[-unek|22]]',
            'szk[[ó|6]]łka ➜ [[szkoła|22]]',
            'cich[[u|6]]tki ➜ [[-utki|22]]',
            'tat[[u|6]]ś ➜ [[-uś|22]]',
            'koż[[u|6]]ch ➜ [[-uch|22]]',
          ],
        },
      ],
    },
  ],
};
