// Quiz na zywo - klasa 4C przed swietami (grudzien 2026): trzy legendy z rozdzialu IV
// (Lech, Czech i Rus - lekcja 41, Piast - lekcja 42, Wars i Sawa - lekcja 43), zwyczaje i potrawy wigilijne,
// na koniec kilka pytan na smiech. Szczegoly legend tylko takie, jakie byly na lekcjach
// (Chotomska, komiks z podrecznika, film o Warsie i Sawie). Prawie polowa pytan pisana.

import type { PytanieGry } from '../../lib/gra';

export const PYTANIA: PytanieGry[] = [
  // Lech, Czech i Rus
  { typ: 'jeden', t: 'Ilu braci wyruszyło w drogę w legendzie o początkach Polski?', o: ['dwóch', 'trzech', 'czterech', 'siedmiu'], ok: 1, dlaczego: 'Trzech: Lech, Czech i Rus.' },
  { typ: 'krotka', t: 'Który z trzech braci założył Gniezno? (wpisz imię)', ok: ['Lech'], dlaczego: 'Lech został przy orlim gnieździe i zbudował tam gród.' },
  { typ: 'jeden', t: 'Jakiego ptaka zobaczył Lech nad gniazdem na wielkim dębie?', o: ['czarnego kruka', 'bociana', 'białego orła', 'sokoła'], ok: 2, dlaczego: 'Nad gniazdem krążył biały orzeł. Dlatego mamy go w godle.' },
  { typ: 'krotka', t: 'Według legendy nazwa Gniezno pochodzi od słowa… (jeden wyraz)', ok: ['gniazdo', 'gniazda', 'od gniazda', 'gniazdo orła', 'od słowa gniazdo'], dlaczego: 'Gniezno - gniazdo orła. Uczeni dodają: a może od słowa kniaź, czyli książę.' },
  { typ: 'jeden', t: 'Jaki znak miał Lech w swojej skórzanej sakiewce?', o: ['białe pióro', 'złotą monetę', 'ząb wilka', 'żołądź'], ok: 0, dlaczego: 'Białe pióro. Takie samo znalazł potem na polanie pod dębem.' },
  { typ: 'krotka', t: 'Jakiego koloru był święty koń w osadzie braci?', ok: ['biały', 'białego', 'biały koń', 'białe', 'bialy'], dlaczego: 'Święte były: dąb, źródło spod dębu i biały koń.' },
  { typ: 'jeden', t: 'Co dziś przypomina nam o legendzie o Lechu?', o: ['herb Warszawy', 'flaga Unii Europejskiej', 'smok na Wawelu', 'godło Polski z białym orłem'], ok: 3, dlaczego: 'Biały orzeł w koronie na czerwonym tle to godło Polski.' },
  { typ: 'jeden', t: 'Dokąd według legendy poszedł Czech?', o: ['na północ, nad morze', 'na południe', 'na wschód', 'nigdzie, został z Lechem'], ok: 1, dlaczego: 'Czech poszedł na południe, Rus na wschód, a Lech został.' },
  { typ: 'wiele', t: 'Zaznacz WSZYSTKIE elementy fantastyczne.', o: ['koń, który nigdy nie myli drogi', 'krzewy, które się kłaniają', 'bracia jadą przez puszczę', 'orzeł ma gniazdo na dębie'], ok: [0, 1], dlaczego: 'Fantastyczne jest to, co nie mogło się zdarzyć. Jazda przez puszczę i gniazdo na dębie są realistyczne.' },
  { typ: 'krotka', t: 'Dawna opowieść, w której prawda miesza się z fantazją, to… (jeden wyraz)', ok: ['legenda', 'legendy'], dlaczego: 'Legenda przechodziła z ust do ust, z pokolenia na pokolenie.' },
  { typ: 'jeden', t: '„Gniezno to prawdziwe miasto w Wielkopolsce” - jaki to element legendy?', o: ['fantastyczny', 'baśniowy', 'historyczny', 'zmyślony'], ok: 2, dlaczego: 'Prawdziwe miejsca, osoby i wydarzenia to elementy historyczne.' },
  { typ: 'otwarta', t: 'Czym legenda różni się od baśni? Napisz jednym zdaniem.', wzor: 'Legenda dzieje się w prawdziwym miejscu i często wyjaśnia, skąd coś się wzięło (nazwa miasta, godło), a baśń dzieje się „za górami, za lasami”, nie wiadomo gdzie i kiedy.', kryteria: '1 pkt: coś prawdziwego o legendzie (prawdziwe miejsce, postać albo wyjaśnia pochodzenie nazwy, godła). 1 pkt: coś prawdziwego o baśni (nieokreślone miejsce i czas, „dawno, dawno temu”, wszystko zmyślone). Błędy ortograficzne nie obniżają oceny.', maks: 2, czas: 75 },

  // Piast
  { typ: 'jeden', t: 'Kim z zawodu był Piast?', o: ['rybakiem', 'kołodziejem', 'bartnikiem', 'kowalem'], ok: 1, dlaczego: 'Piast był ubogim kołodziejem.' },
  { typ: 'krotka', t: 'Co robił kołodziej? Dokończ: robił … do wozów.', ok: ['koła', 'kola', 'koło', 'kółka'], dlaczego: 'Kołodziej - od słowa koło. Bartnik zbierał miód, kmieć orał pole.' },
  { typ: 'krotka', t: 'Jak miała na imię żona Piasta?', ok: ['Rzepicha', 'Rzepka', 'Żepicha', 'Rzepiha'], dlaczego: 'Rzepicha. To ona razem z Piastem ugościła wędrowców.' },
  { typ: 'jeden', t: 'Jak książę Popiel potraktował wędrowców?', o: ['zaprosił ich na ucztę', 'dał im konie na drogę', 'kazał ich wyrzucić z grodu', 'zamknął ich w wieży'], ok: 2, dlaczego: 'Popiel przegonił gości. Piast, choć biedny, zaprosił ich do stołu.' },
  { typ: 'jeden', t: 'Z jakiej okazji Piast urządził przyjęcie?', o: ['wesela córki', 'końca żniw', 'urodzin żony', 'postrzyżyn syna'], ok: 3, dlaczego: 'To były postrzyżyny syna Piasta i Rzepichy.' },
  { typ: 'jeden', t: 'Postrzyżyny to dawny zwyczaj…', o: ['pierwszego obcięcia włosów chłopcu', 'strzyżenia owiec na wiosnę', 'golenia brody rycerzowi', 'plecenia wianków'], ok: 0, dlaczego: 'Chłopcu obcinano włosy i nadawano imię. Od tej pory wychowywał go ojciec.' },
  { typ: 'jeden', t: 'Co niezwykłego działo się z jedzeniem w chacie Piasta?', o: ['zamieniło się w złoto', 'nie ubywało go, choć wszyscy jedli', 'zniknęło ze stołu', 'zrobiło się gorzkie'], ok: 1, dlaczego: 'Jedzenia i picia było coraz więcej - tak goście podziękowali za gościnność.' },
  { typ: 'krotka', t: 'Jakie imię dostał od wędrowców syn Piasta?', ok: ['Ziemowit', 'Siemowit', 'Ziemowid', 'Siemowid'], dlaczego: 'Ziemowit (w innych wersjach: Siemowit).' },
  { typ: 'jeden', t: 'Według innej znanej legendy złego Popiela zjadły…', o: ['wilki', 'niedźwiedzie', 'smoki', 'myszy'], ok: 3, dlaczego: 'Myszy dopadły Popiela w wieży w Kruszwicy. Do dziś stoi tam Mysia Wieża.' },
  { typ: 'krotka', t: 'Dokończ przysłowie: „Gość w dom, … w dom”.', ok: ['Bóg', 'Bog'], dlaczego: 'Gość w dom, Bóg w dom - gościa trzeba przyjąć jak najlepiej. Tak zrobił Piast.' },
  { typ: 'otwarta', t: 'Dlaczego władcą został biedny Piast, a nie ktoś bogaty? Napisz jednym zdaniem.', wzor: 'Piast został władcą, bo był dobry i gościnny: podzielił się z wędrowcami tym, co miał, choć sam miał niewiele, a Popiel ich wyrzucił.', kryteria: '1 pkt: cecha albo czyn Piasta (dobry, gościnny, przyjął wędrowców, podzielił się jedzeniem). 1 pkt: uzasadnienie albo porównanie (choć był biedny; Popiel był zły i wygonił gości; goście byli niezwykli i mu pomogli). Błędy ortograficzne nie obniżają oceny.', maks: 2, czas: 75 },

  // Wars i Sawa
  { typ: 'jeden', t: 'Kim był Wars?', o: ['rycerzem', 'kupcem', 'rybakiem', 'księciem'], ok: 2, dlaczego: 'Wars był młodym rybakiem.' },
  { typ: 'krotka', t: 'Nad jaką rzeką mieszkał Wars?', ok: ['Wisła', 'Wisłą', 'nad Wisłą', 'Wisla', 'Wisły', 'Wisłę'], dlaczego: 'Nad Wisłą - tą samą, która płynie dziś przez Warszawę.' },
  { typ: 'jeden', t: 'Kim była Sawa?', o: ['syreną', 'królewną', 'czarownicą', 'córką rybaka'], ok: 0, dlaczego: 'Sawa była syreną: pół kobietą, pół rybą.' },
  { typ: 'jeden', t: 'Jak Wars pierwszy raz trafił na Sawę?', o: ['złowił ją w sieć', 'usłyszał jej piękny śpiew', 'zobaczył ją we śnie', 'kupił od niej ryby'], ok: 1, dlaczego: 'Pewnego wieczoru usłyszał nad rzeką piękny śpiew.' },
  { typ: 'jeden', t: 'Co stało się z ogonem Sawy, gdy pokochała człowieka?', o: ['zrobił się złoty', 'urósł jeszcze dłuższy', 'nic, został ogonem', 'zamienił się w nogi'], ok: 3, dlaczego: 'Zamiast ogona dostała nogi i mogła wyjść na brzeg.' },
  { typ: 'krotka', t: 'Nazwę którego miasta tłumaczy legenda o Warsie i Sawie?', ok: ['Warszawa', 'Warszawy', 'Warszawę'], dlaczego: 'Ludzie mówili: idziemy do Warsa i Sawy. Tak powstała Warszawa.' },
  { typ: 'jeden', t: 'Co trzyma Syrenka w herbie Warszawy?', o: ['wędkę i sieć', 'koronę i berło', 'miecz i tarczę', 'lustro i grzebień'], ok: 2, dlaczego: 'Miecz i tarczę - Syrenka broni miasta.' },
  { typ: 'wiele', t: 'Zaznacz WSZYSTKIE elementy fantastyczne w legendzie o Warsie i Sawie.', o: ['syrena śpiewa w rzece', 'rybak łowi ryby', 'ogon zmienia się w nogi', 'Wisła płynie przez Warszawę'], ok: [0, 2], dlaczego: 'Syren nie ma, a ogon nie zmienia się w nogi. Rybak jest realistyczny, Wisła i Warszawa - historyczne.' },
  { typ: 'jeden', t: 'Słowo „syrena” ma też inne znaczenie. Które?', o: ['głośny sygnał alarmowy', 'mała łódka', 'rodzaj sieci na ryby', 'wiatr od morza'], ok: 0, dlaczego: 'Syrena wyje w karetce i wozie strażackim. To wyraz wieloznaczny.' },
  { typ: 'otwarta', t: 'Co Sawa zyskała, a co straciła, gdy została człowiekiem? Podaj po jednej rzeczy.', wzor: 'Zyskała miłość Warsa, rodzinę i życie na lądzie. Straciła ogon, morze i swoje siostry syreny.', kryteria: '1 pkt: sensowna rzecz, którą zyskała (miłość, mąż, rodzina, nogi, życie na lądzie). 1 pkt: sensowna rzecz, którą straciła (ogon, morze, pływanie pod wodą, siostry syreny, dawne życie). Błędy ortograficzne nie obniżają oceny.', maks: 2, czas: 75 },
  { typ: 'krotka', t: 'A legenda o Kraku i smoku? O którym mieście opowiada?', ok: ['Kraków', 'Krakow', 'Krakowie', 'o Krakowie', 'Krakowa'], dlaczego: 'Kraków - gród Kraka. Smok mieszkał w jamie pod Wawelem.' },

  // Wigilia - zwyczaje
  { typ: 'krotka', t: 'Którego dnia grudnia jest Wigilia? (wpisz liczbę)', ok: ['24', '24 grudnia', 'dwudziestego czwartego', '24.12'], dlaczego: 'Wigilia jest 24 grudnia, dzień przed Bożym Narodzeniem.' },
  { typ: 'jeden', t: 'Na co czekamy, zanim usiądziemy do wigilijnej kolacji?', o: ['na północ', 'na pierwszy śnieg', 'na pierwszą gwiazdkę', 'na koniec „Kevina”'], ok: 2, dlaczego: 'Pierwsza gwiazdka na niebie to znak, że można siadać do stołu.' },
  { typ: 'krotka', t: 'Ile potraw powinno być według tradycji na wigilijnym stole? (liczba)', ok: ['12', 'dwanaście', 'dwanascie'], dlaczego: 'Dwanaście - tyle, ilu było apostołów i ile jest miesięcy w roku.' },
  { typ: 'krotka', t: 'Czym dzielimy się przed kolacją, kiedy składamy sobie życzenia?', ok: ['opłatek', 'opłatkiem', 'oplatek', 'oplatkiem'], dlaczego: 'Opłatek to cienki biały płatek z mąki i wody. Łamiemy się nim i składamy życzenia.' },
  { typ: 'jeden', t: 'Co kładzie się pod wigilijny obrus?', o: ['sianko', 'monety', 'liście dębu', 'list do Mikołaja'], ok: 0, dlaczego: 'Sianko przypomina o stajence i żłóbku.' },
  { typ: 'jeden', t: 'Po co zostawiamy przy stole jedno puste miejsce?', o: ['na prezenty', 'dla kota', 'żeby było luźniej', 'dla niespodziewanego gościa'], ok: 3, dlaczego: 'W Wigilię nikt nie powinien być sam. Kto zapuka, ma miejsce przy stole.' },
  { typ: 'jeden', t: 'Który bohater legendy najlepiej rozumiałby zwyczaj pustego miejsca przy stole?', o: ['Popiel', 'Piast', 'smok wawelski', 'Czech'], ok: 1, dlaczego: 'Piast przyjął nieznajomych wędrowców, choć sam miał niewiele. Popiel by ich wygonił.' },
  { typ: 'krotka', t: 'Jak nazywa się msza odprawiana o północy w Wigilię?', ok: ['pasterka', 'pasterką', 'pasterkę'], dlaczego: 'Pasterka - na pamiątkę pasterzy, którzy pierwsi przyszli do stajenki.' },
  { typ: 'jeden', t: 'Co według tradycji potrafią zwierzęta w wigilijną noc?', o: ['latać', 'mówić ludzkim głosem', 'znikać', 'śpiewać kolędy na głosy'], ok: 1, dlaczego: 'O północy zwierzęta mówią ludzkim głosem. Podobno lepiej ich nie podsłuchiwać.' },
  { typ: 'krotka', t: 'Jak nazywamy świąteczną pieśń, np. „Cicha noc” albo „Lulajże, Jezuniu”?', ok: ['kolęda', 'kolędy', 'koleda', 'kolędą'], dlaczego: 'Kolęda to pieśń o Bożym Narodzeniu.' },

  // Wigilia - potrawy
  { typ: 'krotka', t: 'Co pływa w czerwonym wigilijnym barszczu?', ok: ['uszka', 'uszko', 'uszka z grzybami', 'uszek'], dlaczego: 'Uszka to małe pierożki z grzybami.' },
  { typ: 'krotka', t: 'Jaka ryba jest najbardziej znaną wigilijną potrawą?', ok: ['karp', 'karpia', 'karp smażony'], dlaczego: 'Karp: smażony, w galarecie albo po żydowsku.' },
  { typ: 'jeden', t: 'Po co niektórzy wkładają do portfela łuskę wigilijnego karpia?', o: ['żeby portfel ładnie pachniał', 'żeby się nie zgubił', 'żeby nie zabrakło pieniędzy', 'żeby odstraszyć złodzieja'], ok: 2, dlaczego: 'Łuska karpia ma przynieść pieniądze w nowym roku. To przesąd, ale wielu go lubi.' },
  { typ: 'jeden', t: 'Z czego robi się kutię?', o: ['z ryby i cebuli', 'z pszenicy, maku i miodu', 'z ziemniaków i sera', 'z buraków i śmietany'], ok: 1, dlaczego: 'Kutia to słodka potrawa z pszenicy, maku, miodu i bakalii.' },
  { typ: 'jeden', t: 'Z czego jest tradycyjny wigilijny kompot?', o: ['z truskawek', 'z pomarańczy', 'z cytryn', 'z suszonych owoców'], ok: 3, dlaczego: 'Kompot z suszu: suszone śliwki, jabłka i gruszki.' },
  { typ: 'wiele', t: 'Zaznacz WSZYSTKIE potrawy wigilijne.', o: ['pierogi z kapustą i grzybami', 'barszcz z uszkami', 'kotlet schabowy', 'makowiec'], ok: [0, 1, 3], dlaczego: 'Tradycyjna Wigilia jest postna, czyli bez mięsa. Schabowy poczeka do pierwszego dnia świąt.' },
  { typ: 'jeden', t: 'Czego tradycyjnie NIE je się w Wigilię?', o: ['mięsa', 'ryb', 'grzybów', 'ciasta'], ok: 0, dlaczego: 'Kolacja wigilijna jest postna - bez mięsa, za to z rybą.' },

  // Na smiech
  { typ: 'jeden', t: 'Czego lepiej NIE podawać smokowi wawelskiemu na Wigilię?', o: ['pierogów', 'barana z siarką', 'makowca', 'kompotu z suszu'], ok: 1, dlaczego: 'Po baranie z siarką smok wypił pół Wisły i pękł. Pierogi są bezpieczniejsze.' },
  { typ: 'krotka', t: 'Jak ma na imię renifer z czerwonym nosem?', ok: ['Rudolf', 'Rudolph', 'Rudolf Czerwononosy'], dlaczego: 'Rudolf Czerwononosy - jego nos świeci i pokazuje saniom drogę.' },
  { typ: 'jeden', t: 'Dokąd poleciała rodzina Kevina, kiedy został sam w domu?', o: ['do Warszawy', 'do Londynu', 'do Paryża', 'do Laponii'], ok: 2, dlaczego: 'Do Paryża. A Kevin został sam i co roku w święta broni domu przed złodziejami.' },
  { typ: 'jeden', t: 'Który prezent NIE zmieści się pod choinką?', o: ['skarpetki', 'książka', 'klocki', 'słoń'], ok: 3, dlaczego: 'Słoń zmieści się najwyżej obok choinki. I zje sianko spod obrusa.' },
  { typ: 'jeden', t: 'Którędy według opowieści Święty Mikołaj wchodzi do domu?', o: ['przez komin', 'przez piwnicę', 'przez okno w łazience', 'przez drzwi dla kota'], ok: 0, dlaczego: 'Przez komin. Jak to robi w bloku, nikt nie wie.' },
  { typ: 'krotka', t: 'Co zostaje z bałwana, kiedy przychodzi odwilż? (jeden wyraz)', ok: ['woda', 'kałuża', 'kaluza', 'marchewka', 'marchew', 'wody', 'kałuże'], dlaczego: 'Kałuża wody. I marchewka, jeśli nikt jej nie zjadł.' },
  { typ: 'krotka', t: 'Dokończ: „Hej, kolęda, …!”', ok: ['kolęda', 'koleda'], dlaczego: 'Hej, kolęda, kolęda!' },
  { typ: 'otwarta', t: 'Twój pies albo kot mówi w Wigilię ludzkim głosem. Co ci powie? Jedno zdanie.', wzor: 'Na przykład: „Wreszcie mogę ci powiedzieć, że to ja zjadłem twoją kanapkę, i wcale nie żałuję”.', kryteria: 'To pytanie na śmiech. 1 pkt: pełne zdanie, które mogłoby powiedzieć zwierzę do właściciela. 2 pkt: zdanie jest do tego pomysłowe albo zabawne. 0 pkt: pusta odpowiedź, jedno słowo bez sensu albo coś obraźliwego. Błędy ortograficzne nie obniżają oceny.', maks: 2, czas: 75 },
  { typ: 'otwarta', t: 'Lech zamiast gniazda orła zobaczył na dębie coś innego. Co? I jak nazywałoby się wtedy miasto?', wzor: 'Na przykład: Lech zobaczył na dębie dziuplę wiewiórki, więc miasto nazywałoby się Dziuplno. Albo: zobaczył sowę, więc powstałoby Sowno.', kryteria: 'To pytanie na śmiech. 1 pkt: podane, co Lech zobaczył. 1 pkt: wymyślona nazwa miasta, która pasuje do tej rzeczy (pochodzi od tego słowa). 0 pkt: pusta odpowiedź albo coś obraźliwego. Błędy ortograficzne nie obniżają oceny.', maks: 2, czas: 90 },
];
