# Klasa 4 - rozdział III "Od pomysłu do działania" (GWO "Między nami 4", s. 93-124)

## Materiały przygotowane 6 grudnia 2026

- Domowe: `node materialy/karta.mjs klasa4-rozdzial3 domowe.mjs` - 4 strony PDF oraz interaktywne `public/materialy/karty/klasa4-rozdzial3-domowe.html`. 25 zadań z regułami, Info i sprawdzaniem. W domu pozostaje szerszy zakres: przedsiębiorczość, przysłowia i dwa opisy.
- Karta powtórkowa: `node materialy/karta.mjs klasa4-rozdzial3 karta-powtorka.mjs` - 2 strony, 17 zadań, rozwiązania i HTML na projektor. Nazwa pliku: `klasa4-rozdzial3-powtorka-karta`. Jedna krótka ramka dla czterech części mowy, nazwy przypadków i pytania, uzasadnienia ó/u. Bez przedsiębiorczości i przysłów. Na końcu opis skrzynki z ilustracji i plan: wstęp, rozwinięcie, zakończenie.
- Dodatkowa karta opisów: `node materialy/karta.mjs klasa4-rozdzial3 karta-opisy.mjs` - `klasa4-rozdzial3-opisy-karta.pdf` oraz rozwiązania i HTML.
- Sprawdzian na dwie lekcje: `node materialy/karta.mjs klasa4-rozdzial3 sprawdzian-karta.mjs`. Grupy A-C po 90 pkt; krótsza grupa D, z większą czcionką, 40 pkt. Każda grupa ma 2 strony. Bez przysłów. D to punkt wyjścia do indywidualnych dostosowań, nie gotowa realizacja każdego orzeczenia.
- Cztery części mowy: rzeczownik, czasownik, przymiotnik i przysłówek (jak?). 15 pojedynczych wyrazów, 10 podpisów w zdaniach, po sześć wyszukań każdej części mowy. Osobne przykłady w domu, na karcie i w każdej grupie sprawdzianu. Dane egzaminu są wyłącznie w ignorowanym pliku `sprawdzian-karta.mjs`.
- PDF-y i klucze: `output/materialy/`. Sprawdziany, ich treść i klucze pozostają poza `public/`; źródło sprawdzianu obejmuje istniejąca reguła `.gitignore`.
- Docelowa publikacja, zgodnie z korektą Bartka: https://szkola.klippi.pl/materialy/karty/klasa4-rozdzial3-domowe.html - główny projekt `biaertis-projects/apka-szkolna`. Wcześniejszy projekt `szkolne-cwiczenia` służy wyłącznie do przekierowania na właściwą domenę.
- W pasku materiałów rozdziału III włączono link do ćwiczeń domowych, nową kartę powtórkową i sprawdziany z kluczem. Prywatne PDF-y i HTML sprawdzianu wysłano do bucketu `materialy`.
- Ilustracja do opisu: `public/materialy/ilustracje/klasa4-skrzynka-na-skarby.png`, wygenerowana wbudowanym imagegen. Prompt: pojedyncza prostokątna skrzynka z jasnego drewna, zamknięte turkusowe wieczko ze złotą gwiazdką, mosiężne zapięcie i zawiasy, ujęcie trzy czwarte, białe tło, ilustracja kredką i tuszem, bez tekstu. Generator osadza obraz w HTML, więc działa także w lokalnym PDF-ie i na projektorze.

Poniższy opis rozdziału i stan z października stanowią wcześniejszą dokumentację planu lekcji.

Podtytuł rozdziału: „Słowa w służbie przedsiębiorczości”. Treść stron wzięta z warstwy
tekstowej multibooka GWO (API `textual-pages`, lokalnie `tmp/gwo/rozdzial3.txt`, poza repo).
Streszczenia poniżej własnymi słowami. Ramka z zasadami ó i u (s. 115) jest w warstwie
tekstowej obrazkiem, trzeba ją obejrzeć na JPG strony.

## Mapa stron

| Strony | Temat | Co jest | Typ |
|---|---|---|---|
| 93 | otwarcie rozdziału | - | - |
| 94-98 | 1. Dzień tematyczny: Światowy Tydzień Przedsiębiorczości | czym jest tydzień (listopad, 200 krajów), „co kupisz za 200 zł”; J. Korczak „Bankructwo małego Dżeka” (fragmenty: Dżek się targuje, liczy, za dolara od dziadka kupuje książki do klasowej biblioteki, kupiec tłumaczy kalkulację i wydatki administracyjne, ok. 2,5 strony, stary język); zad. 1-3 do tekstu, 4 moje zainteresowania i zawody, 5 kapitał, 6 historie Ani (bransoletki) i Tomka (warzywa), 7 sklepik i obliczanie zysku | dzień tematyczny + tekst |
| 99-102 | 2. Przedsiębiorczy, czyli jaki? | „zacznijmy od” - cechy osoby przedsiębiorczej (skuteczny, zaradny, asertywny, kreatywny, wytrwały, pewny siebie) do dopasowania z wyjaśnieniami; K. Grabarczyk „I ty możesz zmienić świat” (dwie prawdziwe historie: Mikaila Ulmer i lemoniada z miodem, która ratuje pszczoły; Chester Greenwood i nauszniki, patent, fabryka, ok. 1,5 strony); zad. 1 pytania, 2 cechy Chestera, 3 schemat podobieństw, 4 pytania do bohaterów, 5 wymyśl przedmiot; ramka **przysłowie** s. 102, zad. 6 trzy przysłowia o pieniądzach | tekst + przysłowie |
| 102-105 | 3-4. Przymiotnik - król opisu | ramka **przymiotnik** (cechy i właściwości, jaki? jaka? jakie?) s. 102; zad. 1 cechy stworka; s. 103 zad. 2 przymiotniki w tekście o stworku, ramka **przymiotnik łączy się z rzeczownikiem**, zad. 3 opis ilustracji, 4 gra w kręgu rzeczownik-przymiotnik; s. 104 zad. 5 trzy mocne strony na kartce, 6 uzupełnij zdania, 7 „biały” w różnych formach + ramka **odmiana przez przypadki, liczby i rodzaje**; s. 105 zad. 8 odmiana „ciekawa książka”, 9 dwa opisy boiska (bez i z przymiotnikami), 10 dlaczego „król opisu” | gramatyka, 2 godziny |
| 106-107 | 5. Przymiotniki w akcji - od dobrego do najlepszego | reklamy z przymiotnikami; ramka **stopniowanie**: równy, wyższy, najwyższy; regularne (-szy, naj-), nieregularne (zły, duży), opisowe (bardziej, najbardziej); nie stopniują się: plastikowy, szklany, gdański; s. 107 zad. 1 tabela, 2 gra z zeszytami, 3 hasła reklamowe, ramka **nie z przymiotnikami razem**, zad. 4 niemały, niemniejszy | gramatyka + ortografia |
| 108-110 | 6. Jak stworzyć ciekawy opis przedmiotu? | wzór opisu świnki-skarbonki z opisanymi częściami (pochodzenie, wielkość, kształt, barwa, materiał, zmysły, cechy charakterystyczne, ocena) s. 108; definicja **opisu**; s. 109 akapity + słownictwo do opisu; zad. 1 rzecz za 10 zł - widzę, czuję, słyszę, 2 obraz „Grajek uliczny”; s. 110 zad. 3 opis rzeczy, na którą zbierasz, 4 gra imiona + przymiotniki | pisanie |
| 110-112 | 7. Szukam, sprzedam, kupię - jak napisać ogłoszenie? | ramka **ogłoszenie** (nagłówek, co / gdzie / kiedy, kontakt, inne informacje, podpis) s. 111 + dwa wzory (zguba, spotkanie z pisarką); zad. 1 ułóż fragmenty ogłoszenia o konkursie ortograficznym; s. 112 zad. 2 czego brakuje w trzech ogłoszeniach, 3 skróć rozgadane ogłoszenie Ani o rowerze, 4 własne ogłoszenie | pisanie |
| 113-114 | 8. Czy wyrazy mogą mieć rodzinę? | ramka **wyrazy pokrewne i rodzina wyrazów** (wspólna cząstka + powiązane znaczenie; malarz tak, malec nie) s. 113; zad. 1 wyrazy pokrewne do „dom” w tekście; s. 114 zad. 2 wybierz z rzędu (uczeń / klucz / uczucie), 3 jak najwięcej pokrewnych, 4 w parach: ręka, książka, ogród, sól, ramka **wymiana głosek** (ó-o, ł-l, ą-ę), 5 tekst z rodziną, 6 wymyśl nieistniejące słowo | słownictwo |
| 115-116 | 9. Tajniki polskiej ortografii: pisownia ó i u | „zacznijmy od”: końcówka, kółko, wróbel, ul, rysuję, brzuch, komputer, stołu; ramka zasad (obrazek, do odczytania z JPG); s. 116 zad. 1 kieszonki z wyrazami (słodziutki, sól, rachunek, bledziuchny, Kraków, temperówka, kopiują, synuś...), 2 pokrewne do król / góra / ogórek, 3 historyjka z wyrazami z u, 4 ortoobrazki | ortografia |
| 117-119 | 10. Wyturlajmy opis postaci! | wzór opisu przyjaciółki Helenki z opisanymi częściami (przedstawienie, wzrost i sylwetka, twarz, ubiór, opinia) s. 117; kolejność i bogate słownictwo (wzrost, twarz, oczy, nos, usta, włosy, ubiór, elementy charakterystyczne) s. 118; s. 119 zad. 2 opisz postać z ilustracji koledze, 3 rzuć kostką siedem razy i opisz wylosowaną postać, ramka **unikaj powtórzeń** | pisanie |
| 120-123 | 11. Co już wiesz? Co umiesz? | A.-C. Vestly „8 + 2 i domek w lesie” (dziewczynki bawią się w sklep, babcia sprzedaje gofry na niby, a przychodzą prawdziwi klienci i wszystko się wyprzedaje, ok. 2,5 strony, zabawne) + 12 zadań: pytania, P/F, cechy sprzedawcy, rola, szyld, brak gofrów, **ogłoszenie**, **opis gofrów zmysłami**, **przymiotniki**, **stopniowanie**, **ó i u**, **rodzina wyrazów** las i kuchnia | podsumowanie |
| 124 | Laboratorium projektów | biznesplan w grupach (produkt, budżet, promocja, trudności) | projekt |

## Podstawa programowa a rozdział

- przymiotnik: znaczenie, łączenie z rzeczownikiem, odmiana przez przypadki, liczby i rodzaje, stopniowanie (trzy sposoby) - fleksja
- nie z przymiotnikami, pisownia ó i u - ortografia
- rodzina wyrazów, wyrazy pokrewne, wymiana głosek - słowotwórstwo (na poziomie 4 klasy)
- opis przedmiotu, opis postaci, ogłoszenie - tworzenie wypowiedzi
- przysłowie - odbiór tekstów kultury, frazeologia
- przedsiębiorczość - podręcznik dokłada ją jako oś rozdziału (w podstawie to kontekst, nie wiedza)

## Teksty w rozdziale i co z nimi robimy

| Tekst | Strony | Propozycja |
|---|---|---|
| Korczak, „Bankructwo małego Dżeka” | 95-97 | **pomijamy** razem z całym dniem tematycznym (jak Dzień Kropki i Dzień Pisania Listów). Same fragmenty z dziurami („[…]”), stary język (kajety, podzelowanie, wydatki administracyjne), sporo przypisów. Dla 4 klasy ciężkie. |
| Grabarczyk, „I ty możesz zmienić świat” | 99-101 | **CZYTANKA 1.** Dwie prawdziwe historie dzieci (lemoniada, która ratuje pszczoły, i nauszniki wymyślone przez 15-latka). Krótkie, ciekawe, od razu pokazują, czym jest przedsiębiorczość, więc dzień tematyczny nie jest potrzebny. |
| Vestly, „8 + 2 i domek w lesie” | 120-122 | **CZYTANKA 2** na podsumowaniu. Najzabawniejszy tekst rozdziału (babcia na niby sprzedaje gofry, a przychodzą prawdziwi klienci), a zadania 7-12 sprawdzają całą wiedzę z rozdziału na tym tekście: ogłoszenie, opis zmysłami, przymiotniki, stopniowanie, ó i u, rodzina wyrazów. |

Inna możliwość: Korczak zamiast Vestly. Nie polecam: tekst Korczaka jest trudniejszy i nie łączy się z gramatyką
rozdziału, a Vestly łączy się z każdą lekcją.

## Proponowany plan (do zatwierdzenia przez Bartka)

Numeracja lekcji ciągnie się od rozdziału II (tam skończyło się na 29). Kolejność jak w podręczniku.
Przymiotnik (temat 3-4, dwie godziny) dzielimy na dwie lekcje z osobnymi filmami, tak jak rzeczownik
w rozdziale II.

| # | Lekcja | Format | Z podręcznika (po kolei) | Film |
|---|---|---|---|---|
| 30 | Przedsiębiorczy, czyli jaki? Przysłowia | czytanka (Grabarczyk) + film | s. 99 zacznijmy (cechy); s. 101 zad. 1, 2, 5; s. 102 ramka przysłowie, zad. 6 | `przedsiebiorczy` |
| 31 | Przymiotnik - król opisu | film | s. 102 zacznijmy, ramka, zad. 1; s. 103 zad. 2, ramka, zad. 3, 4; s. 104 zad. 5, 6 | `przymiotnik` |
| 32 | Odmiana przymiotnika | film | s. 104 zad. 7 + ramka odmiany; s. 105 zad. 8, 9, 10, podsumujmy | `przymiotnik-odmiana` |
| 33 | Stopniowanie przymiotników i „nie” z przymiotnikami | film | s. 106 zacznijmy (reklamy), ramka; s. 107 zad. 1, 2, 3, ramka nie, zad. 4 | `stopniowanie` |
| 34 | Opis przedmiotu | film | s. 108 wzór opisu (świnka-skarbonka); s. 109 słownictwo, zad. 1, 2; s. 110 zad. 3 (do domu), 4 | `opis-przedmiotu` |
| 35 | Ogłoszenie | film | s. 111 ramka + wzory, zad. 1; s. 112 zad. 2, 3, 4 (do domu) | `ogloszenie` |
| 36 | Rodzina wyrazów | film | s. 113 zacznijmy, ramka, zad. 1a; s. 114 zad. 2, 3, 4, ramka wymiany głosek, zad. 6 | `rodzina-wyrazow` |
| 37 | Pisownia ó i u | film | s. 115 zacznijmy, ramka zasad; s. 116 zad. 1, 2, 4 (do domu) | `o-u` |
| 38 | Opis postaci | film | s. 117 wzór opisu (Helenka); s. 118 słownictwo; s. 119 zad. 2, 3, ramka powtórzenia, podsumujmy (do domu) | `opis-postaci` |
| 39 | Co już wiesz? Co umiesz? | czytanka (Vestly) + film podsumowujący | s. 123 zad. 1, 2, 7, 8, 9, 10, 11, 12 | `podsumowanie4-dzial3` |
| 40 | Sprawdzian (grupy A-D) | - | - | - |

Pomijamy: dzień tematyczny z Korczakiem (s. 94-98), s. 101 zad. 3 (schemat) i 4 (pytania do bohaterów - jako zapas),
s. 114 zad. 1b i 5, s. 116 zad. 3 (historyjka w grupach - zapas), s. 123 zad. 3-6 (wokół tekstu, bez wiedzy),
Laboratorium s. 124 (dodatek dla chętnych).

Notatki (tylko wiedza): 30 - przysłowie (definicja + przykłady) i słowniczek cech osoby przedsiębiorczej;
31 - przymiotnik i pytania; 32 - odmiana przymiotnika; 33 - stopniowanie (trzy sposoby) + nie razem;
34 - plan opisu przedmiotu; 35 - części ogłoszenia; 36 - rodzina wyrazów, wymiana głosek; 37 - zasady ó i u;
38 - plan opisu postaci; 39 - sam temat.

## Scenariusze filmów - NOWY FORMAT (Bartek, 2026-10-17)

Każdy film ok. 8 minut: ok. 5 minut treści + **najwyżej 3 zadania**, każde z pauzą **60 s** (sufiks `+60`),
po każdym SPRAWDZAMY z wyjaśnieniem „dlaczego”, na końcu scena „Zapamiętaj!”. Lektor w naturalnym tempie,
bez przyspieszania. 4 klasa: wolniej, prościej, krótkie zdania, dużo powtórek.
Zadania na **mało pisania** (wybór, litera, jedno słowo, końcówka), do zrobienia w minutę.
Treść z dawnych zadań 4 zostaje w filmie jako przykład pokazany przez lektora, a „dużo przykładów
do uzupełniania” idzie do kart „Ćwiczymy razem” po filmie. Przykłady własne, nie z podręcznika.

Przebieg lekcji: przygotuj się → koło z poprzedniego tematu (3 pytania) → film → karty „Ćwiczymy razem”
(2-3, dużo przykładów) → krótka notatka do przepisania (ok. 2 zdania, tylko wiedza) na końcu.

### 1. `przedsiebiorczy` - Przedsiębiorczy, czyli jaki? Przysłowia
- Intro: Zuza świetnie piecze. Na kiermaszu sprzedaje muffinki, potem pisze kartkę z ceną, potem dokłada
  muffinki bez cukru, bo ktoś pytał. Przedsiębiorczość = pomysł + działanie. Nie trzeba mieć firmy:
  zbiórka karmy dla schroniska, naprawa roweru zamiast kupowania nowego.
- ZADANIE 1 (tak / nie): kto jest przedsiębiorczy? Olek ma pomysł, ale nic nie robi; Maja zbiera nakrętki
  i organizuje klasę; Kuba narzeka, że nudno; Ania pyta sąsiadów, czy wyprowadzić im psa. Sprawdzamy:
  Maja i Ania - bo zrobiły coś ze swoim pomysłem.
- Cechy osoby przedsiębiorczej na własnych przykładach: zaradny (agrafka w zepsutym zamku), kreatywny
  (domek dla kota z kartonu), wytrwały (pięćdziesiąty rzut do kosza), odważny, odpowiedzialny.
- ZADANIE 2 (jedno słowo z listy na ekranie): jaka to cecha? Cztery zachowania.
- Przysłowie: krótkie mądre zdanie, często z rymem, powtarzane od dawna, mówi o życiu wszystkich ludzi,
  nie o jednej sytuacji. Przykłady (inne niż w podręczniku): Kto pyta, nie błądzi. Co nagle, to po diable.
  Bez pracy nie ma kołaczy. Lepszy wróbel w garści niż gołąb na dachu. Przy każdym: co znaczy naprawdę.
- ZADANIE 3 (cyfra + litera): połącz trzy sytuacje z trzema przysłowiami (Tomek robi pracę domową
  w trzy minuty i ma dziesięć błędów - Co nagle, to po diable).
- Zapamiętaj!

### 2. `przymiotnik` - Przymiotnik - król opisu
- Intro: „Mam psa” i „Mam małego, rudego, wesołego psa”. Które zdanie widzicie w głowie?
- Przymiotnik nazywa cechy (wesoły, szybki) i właściwości (drewniany, czekoladowy). Pytania: jaki? jaka?
  jakie? Pytamy od rzeczownika: pies - jaki? rudy.
- ZADANIE 1 (wskaż): w krótkim tekście o lodziarni znajdź pięć przymiotników.
- Przymiotnik stoi przy rzeczowniku i do niego pasuje: zielone jabłko, zielony ogórek, zielona żaba.
  Grupy: kolor, kształt, wielkość, z czego coś jest, jaki ktoś jest - na jednym plecaku.
- ZADANIE 2 (cyfra + litera): dobierz przymiotnik do rzeczownika (zimowy, kolorowy, mokry, wesoła /
  kurtka, tęcza, parasol, piosenka).
- Pułapka: to nie przymiotnik, jeśli nie odpowiada na „jaki?”: szybko (jak?), biega (co robi?),
  szybkość (co?).
- ZADANIE 3 (tak / nie): przymiotnik czy nie? wesoły, wesoło, śmiać się, piękny, piękno, pięknie.
- Zapamiętaj!

### 3. `przymiotnik-odmiana` - Odmiana przymiotnika
- Intro: przymiotnik idzie krok w krok za rzeczownikiem, jak cień.
- Rodzaje: mądry chłopiec, mądra dziewczynka, mądre dziecko. Test ten / ta / to.
- ZADANIE 1 (wybór z trzech): nowy / nowa / nowe: rower, hulajnoga, auto, plecak, kurtka.
- Liczby: liczba mnoga, dwa rodzaje: mądrzy chłopcy (ci), mądre dziewczynki, dzieci, psy (te).
- ZADANIE 2 (wybór z dwóch): wesołe / weseli uczniowie, wysokie / wysocy wieże, dobrzy / dobre koledzy,
  głośne / głośni psy.
- Przypadki: przymiotnik zmienia się razem z rzeczownikiem: nie ma czerwonego autobusu, jadę czerwonym
  autobusem, myślę o czerwonym autobusie. Odmiana pary „mały kot” przez siedem przypadków.
  Najczęstsze błędy („ta zielony liść”, „z moim koleżanką”) - lektor pokazuje i poprawia.
- ZADANIE 3 (końcówka): zielon... w pięciu zdaniach (Nie mam zielon... kredki. Bawię się zielon... piłką...).
- Zapamiętaj!

### 4. `stopniowanie` - Stopniowanie przymiotników i „nie” z przymiotnikami
- Intro: trzy plecaki: ciężki, cięższy, najcięższy. Przymiotnik może pokazać, ile jest cechy.
- Trzy stopnie: równy, wyższy, najwyższy. Sposób regularny (szybki - szybszy - najszybszy).
- ZADANIE 1 (jedno słowo): uzupełnij brakujący stopień w tabeli: wysoki, młody, długi.
- Sposób nieregularny (dobry - lepszy, zły - gorszy, duży - większy, mały - mniejszy) i opisowy
  (bardziej kolorowy, najbardziej zmęczony). Nie wszystko się stopniuje: drewniany, papierowy, wczorajszy.
- ZADANIE 2 (litera R / N / O): który to sposób? Sześć przykładów.
- „Nie” z przymiotnikami razem: niemiły, niewysoki, także w stopniach. Z czasownikami osobno.
- ZADANIE 3 (razem / osobno): niegrzeczny, nie wiem, niebezpieczny, nie śpię, nieduży.
- Zapamiętaj!

### 5. `opis-przedmiotu` - Opis przedmiotu
- Intro: zagadka - opisujemy przedmiot bez nazwy (stary budzik dziadka), widz zgaduje. Opis to malowanie słowami.
- Plan: wstęp (co to, skąd go mam), rozwinięcie (wielkość, kształt, kolor, materiał, części, coś szczególnego),
  zakończenie (do czego służy, co o nim myślę). Na opisie pluszowego lisa.
- ZADANIE 1 (litera W / R / Z): do której części pasuje zdanie? Sześć zdań.
- Kolejność w rozwinięciu: od ogółu do szczegółu. Pokazujemy na opisie kubka.
  Zmysły: nie tylko „widzę”: gładki, chropowaty, puszysty, pachnie wanilią, skrzypi, szeleści.
- ZADANIE 2 (wybór zmysłu): wzrok, dotyk, słuch czy węch? gładki, skrzypi, pachnie, lśniący, puszysty, dzwoni.
- Akapity i powtórzenia: „Piórnik jest niebieski. Piórnik jest duży. Piórnik ma zamek.” - jak to połączyć.
- ZADANIE 3 (cyfry): ułóż w kolejności cztery zdania rozwinięcia opisu piłki (od ogółu do szczegółu).
- Zapamiętaj!

### 6. `ogloszenie` - Ogłoszenie
- Intro: kartka „Zgubiłem psa. Kuba”. Jakiego psa? Gdzie? Jak oddać? Ogłoszenie, w którym czegoś brakuje,
  nie zadziała.
- Ogłoszenie to krótka informacja dla wielu ludzi. Rodzaje: sprzedam, kupię, zgubiono, znaleziono, zapraszamy.
- ZADANIE 1 (litera): co to za ogłoszenie? Pięć nagłówków do dopasowania.
- Części: nagłówek, co, gdzie, kiedy, kontakt, podpis. Własne ogłoszenie o zgubionej czapce.
- ZADANIE 2 (wybór z listy): czego brakuje w ogłoszeniu o szkolnym kiermaszu? (kiedy i gdzie)
- Krótko i konkretnie: rozgadane ogłoszenie o hulajnodze i jego krótka wersja. Ogłoszenie o wydarzeniu
  (turniej planszówek): kto zaprasza, na co, kiedy, gdzie, co zabrać.
- ZADANIE 3 (numery zdań): które zdania wyrzucić z ogłoszenia o znalezionych kluczach?
- Zapamiętaj!

### 7. `rodzina-wyrazow` - Rodzina wyrazów
- Intro: rodzina „las”: las, lasek, leśny, leśniczy, zalesić. Wspólna cząstka i wspólne znaczenie.
- Wyrazy pokrewne: szkoła, szkolny, szkolić; ryba, rybak, rybka, rybny.
- ZADANIE 1 (jedno słowo): dopisz po jednym wyrazie pokrewnym do: kwiat, zima, pies.
- Pułapka: wspólne litery to za mało: kot i kotlet, morze i mors, lis i list.
- ZADANIE 2 (wskaż): który wyraz nie należy do rodziny? Trzy rzędy po cztery wyrazy.
- Wymiana głosek w rodzinie: ó - o (stół - stoły), ę - ą (ręka - rączka), rz - r (morze - morski).
  Wymiana podpowiada pisownię (most do lekcji o ó i u). Drzewo rodziny „mleko”.
- ZADANIE 3 (jedno słowo): podaj wyraz z rodziny, który podpowiada pisownię: róg, dąb, ząb.
- Zapamiętaj!

### 8. `o-u` - Pisownia ó i u
(w narracji „o z kreską” i „u zwykłe”, same litery tylko na ekranie; zasady zgodne z ramką s. 115)
- Intro: ten sam dźwięk, dwie litery. Są reguły i sprytne sztuczki.
- Ó wymienne na o, e, a (stół - stoły, wiózł - wiezie, skrócić - skracać). „Zamień, a zobaczysz o”.
- ZADANIE 1 (jedno słowo): uzasadnij: lód, kółko, mróz, dół, pióro - wyraz z o.
- Ó w zakończeniach -ów, -ówka, -ówna (Kraków, kotów, pocztówka). U w -uj-, -unek, -uszek, -utki, -uś, -usia
  (maluje, rysunek, malutki, synuś) i na początku wyrazu (ucho, ulica). Wyjątki na ekranie.
- ZADANIE 2 (litera): ó czy u? dom_w, ulic_wka, mal_tki, rys_nek, maluj_, kotk_w.
- Ó niewymienne trzeba zapamiętać (żółw, góra, król, ogórek, róża, wróbel, który): rysunek, rymowanka.
- ZADANIE 3 (litera, reguły mieszane): krótkie dyktando z sześcioma lukami.
- Zapamiętaj!

### 9. `opis-postaci` - Opis postaci
- Intro: „Mój tata jest normalny” - poznalibyście go na dworcu? Opis ma pomóc zobaczyć człowieka.
- Plan: wstęp (kto to, skąd go znam), wygląd (wzrost, sylwetka, twarz, włosy, ubiór, coś charakterystycznego),
  zakończenie (co o nim myślę i dlaczego). Na opisie wymyślonego dziadka Stefana.
- ZADANIE 1 (litera W / R / Z): rozsypane zdania z opisu - wstęp, wygląd czy zakończenie?
- Od góry do dołu. Słówka zamiast „ładny” i „normalny”: piegowaty, zadarty nos, kręcone włosy, sportowy styl.
  Unikamy powtórzeń „ma, ma, ma”.
- ZADANIE 2 (wybór z dwóch): które słowo mówi więcej? „ma (ładne / kręcone) włosy”, ... cztery zdania.
- Zgadywanka: opisujemy postać z bajki, klasa zgaduje.
- ZADANIE 3 (jedno słowo): kto to? Trzy krótkie opisy postaci z bajek (Czerwony Kapturek, Pinokio, Smerf).
  Zakończenie opisu zawsze z „dlaczego”.
- Zapamiętaj!

### 10. `podsumowanie4-dzial3` - Podsumowanie rozdziału III
- Przegląd po jednej scenie na temat: przedsiębiorczość i przysłowia, przymiotnik (co nazywa, odmiana,
  stopniowanie, nie razem), opis przedmiotu i postaci, ogłoszenie, rodzina wyrazów, ó i u.
- 3 zadania mieszane, inne niż w filmach tematycznych: ZADANIE 1 przymiotnik (forma i stopień, wybór),
  ZADANIE 2 ó / u i nie razem (litera / razem-osobno), ZADANIE 3 ogłoszenie i opis (czego brakuje, wybór).

## Stan (2026-10-17)

- Lekcje 30-39 w `src/data/textbook4rozdzial3.ts`, karty „Ćwiczymy razem” w `src/data/cwiczenia4rozdzial3.ts`
  (2-3 na lekcję, zmierzone przy 1280x720 - nic nie wchodzi na „Sprawdź”).
- Przebieg każdej lekcji: temat -> koło z poprzedniej lekcji (3 pytania) -> [czytanka] -> film -> karty -> notatka na końcu.
- 10 filmów (7-9 min, porty renderu 9410-9419) wyrenderowanych i wysłanych do bucketu `filmiki`.
- Czytanki z lektorem: `i-ty-mozesz-zmienic-swiat` (Grabarczyk, lekcja 30) i `8-plus-2-i-domek-w-lesie` (Vestly, lekcja 39),
  z podświetlaniem słów, w buckecie `czytanki`.
- Bez screenów z podręcznika: dostęp do multibooka „Między nami 4” zniknął z konta GWO (jest tylko „Moim zdaniem 2026”).
- Do zrobienia: zeszyt powtórzeniowy PDF, sprawdzian A-D, karta pracy i kahoot do rozdziału (`materialy/klasa4-rozdzial3/`),
  lekcja 40 - sprawdzian.
