# Zadania domowe od II semestru - projekt modułu

Stan: projekt do akceptacji (2026-12-15). Nic z tego jeszcze nie jest zbudowane poza tym, co już stoi w portalu (`/uczen`).

## Po co

Uczeń po lekcji ma jedno miejsce, gdzie może **przećwiczyć to, co było, i nadrobić to, czego nie było**. Bez oceniania (w kl. 4-8 zadań domowych nie oceniamy), za to z paskiem, poziomami i skrzynkami, które czasem dają coś, co działa na lekcji (joker na kole, notatka do wklejenia...).

Sukces pilota: po 3 tygodniach połowa klasy robi coś w portalu co tydzień, a nieobecni nadrabiają z filmu i ćwiczeń bez pytania „co było?”.

## Co już mamy (i zostaje)

- Konta z kartki (`lis27` + hasło), w bazie bez imion. Wiadomość do rodziców z loginem generuje `KontaPanel` (VULCAN).
- `portal_zadania`: lekcje klasy ze statusem done/in_progress z ostatnich 28 dni, notatka + karty „Ćwiczymy razem”.
- Zadanie: do 12 ekranów, jeden przykład na ekran, „Sprawdź” i arkusz „Dobrze!/Prawie”. Wynik w `dyktando_wyniki` jako `zd:<lekcja>`.
- Wyzwanie tygodnia: 5 różnych zadań w tygodniu = tydzień zaliczony (`src/lib/wyzwanie.ts`).
- Wszystko schowane za flagą `ZADANIA_Z_LEKCJI = false`.

## Start: pilot w klasie wychowawczej

1. Konta dla całej klasy (KontaPanel), wiadomość do rodziców w VULCANIE: link `szkola.klippi.pl/uczen`, login, hasło, dwa zdania „po co to jest” i że to nieobowiązkowe.
2. Na pierwszej lekcji po feriach 5 minut na projektorze: logowanie, gdzie jest mapa, co daje pasek.
3. Po 2-3 tygodniach patrzymy w panel: kto wchodzi, co robią, czy skrzynki nie rozwalają lekcji. Potem reszta klas.

Flaga `ZADANIA_Z_LEKCJI` przechodzi z „wszystko albo nic” na listę klas (`klasy_z_zadaniami` w ustawieniach), żeby pilot nie włączał zadań u wszystkich.

## Mapa lekcji (serce panelu)

Zamiast listy „ostatnie 4 tygodnie” - **cały semestr klasy jako ścieżka**, podzielona na działy (te same zakładki co na liście lekcji: „Dział 3 - Ideały”, „Lektura”...).

- Lekcja, która już była (status done/in_progress dla klasy) = **otwarta**. Lekcja, której jeszcze nie było = szara kłódka, bez tytułu („Kolejna lekcja”). Nie pokazujemy przyszłych tematów.
- Lekcja na mapie ma 0-3 gwiazdki z najlepszego wyniku (3 = 100%, 2 = od 70%, 1 = zrobione).
- Na górze zawsze jedna karta „Zrób teraz”: najnowsza lekcja bez gwiazdek, a jak wszystko zrobione - najsłabsza gwiazdka do poprawy.
- Nieobecny (frekwencja jest w apce) widzi przy lekcji etykietę „Nie było cię - nadrób”. To jedyna informacja z dziennika, jaka idzie do portalu.

### Ekran lekcji

Kolejno, każde da się pominąć:

1. **Film** (jeśli lekcja ma `slideVideo`) - ten sam mp4 co na lekcji. Dla nieobecnych to cała lekcja w 5 minut.
2. **Przypomnij sobie** - notatka z lekcji (to co w zeszycie).
3. **Ćwiczenia** - jak teraz: do 12 ekranów z kart „Ćwiczymy razem”, za każdym razem inne przykłady.
4. **Wynik** - gwiazdki, ile pasek się naładował, ewentualnie skrzynka.

Powtórka tej samej lekcji jest dozwolona i dobija pasek tylko o tyle, o ile poprawiłeś najlepszy wynik (nie da się „farmić” jednej łatwej lekcji).

### Przed sprawdzianem (po dziale)

Gdy dział ma wpis w `materialyDzialow.ts`, na końcu działu na mapie stoi „Powtórka działu”: link do zeszytu powtórzeniowego PDF + quiz z zestawu gry (`src/data/gry/`) w trybie solo. Etap 2, nie na start pilota.

## Pasek, poziomy, skrzynki

### Punkty (XP)

- Zadanie z lekcji: **do 30 XP**, proporcjonalnie do wyniku (60% = 18 XP). Za 100% premia +10. Im lepiej, tym bardziej pasek się ładuje.
- Powtórka: tylko różnica do najlepszego wyniku.
- Wyzwanie tygodnia (5 różnych zadań w tygodniu): +1 skrzynka od razu.
- Film obejrzany do końca: +5 XP (raz na lekcję).

### Pasek do skrzynki

- **100 XP = skrzynka** (około 3 dobrze zrobione lekcje). Pasek widać na starcie: „Do skrzynki: 72/100”.
- Uczeń wie, **kiedy** dostanie skrzynkę. Losowe jest tylko to, co w środku.

### Poziom

- Poziom co 150 XP (rośnie wolniej niż skrzynki). Nazwy poziomów po polsku z humorem, np. „Kropka”, „Przecinek”, „Wykrzyknik”, „Akapit”, „Rozdział”, „Bestseller”...
- **Awans = ciekawostka**: karta z jedną ciekawostką o języku („Najdłuższe polskie słowo w słowniku ma 31 liter...”), zbierana w „Kolekcji ciekawostek”. Lista w `src/data/ciekawostki.ts`, ok. 40 sztuk na semestr.

### Co jest w skrzynce

Losuje **baza** (funkcja RPC), nie telefon, żeby nie dało się powtarzać losowania w przeglądarce. Proporcje w ustawieniach, start:

| Zawartość | Szansa | Limit |
|---|---|---|
| Pusta (z żartem: „Tylko kurz i jeden spinacz.”) | 62% | - |
| Ciekawostka / naklejka do profilu | 20% | - |
| **Joker na kole** - raz nie odpowiadasz, koło losuje dalej | 10% | max 2 w plecaku |
| **Notatka do wklejenia** - zamiast przepisywać, dostajesz wydruk | 5% | max 2 w plecaku |
| **Podwójny plus** - następny plus z koła liczy się podwójnie | 2% | 1 na miesiąc |
| **Podpowiedź na sprawdzianie** - całe jedno zadanie | 0,8% | 1 na semestr |
| **Poprowadź lekcję** z dowolnego tematu | 0,2% | 1 na klasę na semestr |

Gdy limit pełny, losowanie przechodzi na „pustą” albo ciekawostkę. Przy 10 skrzynkach na semestr typowy uczeń zdobędzie 1 jokera i może jedną notatkę - nagrody zostają rzadkie, tak jak chce Bartek.

### Plecak

Zakładka „Plecak” w portalu: nagrody z datą zdobycia, ciekawostki, naklejki. Przy nagrodzie tylko opis „Powiedz panu na lekcji, że chcesz użyć”. Uczeń **niczego nie aktywuje w telefonie**.

## Jak nagroda działa na lekcji (strona nauczyciela)

Uczeń pamięta, co ma, i mówi. Bartek mówi albo pisze do asystenta w apce:

> „Maks z 4c, joker”

**Asystent nagród** (okno pod skrótem, np. `Ctrl+K` i w pływającym panelu, z mikrofonem):

1. Rozpoznaje ucznia (imię + klasa, apka ma odszyfrowane imiona) i nagrodę.
2. Pokazuje: „Maks K., IV C - Joker na kole: **ma (1)**” albo „**nie ma** - ostatni użył 12.01”.
3. Jeden klik / „tak” = **użyte**. Nagroda znika z plecaka, w historii zostaje data i lekcja.

Do tego:
- **Notatka do wklejenia**: druk notatek już jest (`/lekcje/notatki/druk`). Dochodzi przycisk „Kartki do wklejenia” przy lekcji: tyle kopii notatki, ile osób użyło nagrody dziś (najlepiej z wyprzedzeniem - asystent zbiera, kto zgłosił na następną lekcję).
- **Podwójny plus**: asystent odznacza, a w bilansie miesiąca przy uczniu pojawia się „+1 plus z nagrody” do kliknięcia.
- Pozostałe (podpowiedź, poprowadź lekcję) tylko odznaczenie.

Mikrofon: Web Speech API (`pl-PL`) działa w Chrome, także 109 na szkolnym komputerze (potrzebny internet). Gdy nie zadziała - to samo okno przyjmuje tekst.

## Panel nauczyciela (zakładka Zadania domowe)

Jedna tabela klasy, bez nowych zakładek:
- uczeń, ostatnio aktywny, ten tydzień (pasek 0-5), gwiazdki z ostatnich lekcji, poziom, plecak (ikonki),
- „Co sprawia kłopot klasie” - jak w kursie: najczęściej źle robione karty z ostatniego tygodnia (to jest wartość dla Bartka: wie, co powtórzyć na kole),
- historia użytych nagród,
- ustawienia: klasy z zadaniami, szanse w skrzynkach, limity.

## Telefon ucznia - ekrany

1. **Start**: login + poziom, pasek do skrzynki, „Zrób teraz”, tydzień (5 kropek wyzwania), skrót do mapy i plecaka.
2. **Mapa**: ścieżka lekcji po działach, gwiazdki, kłódki.
3. **Lekcja**: film → przypomnij sobie → ćwiczenia (istniejący `ZadanieDomowe.tsx`).
4. **Wynik**: gwiazdki + animacja paska, przy pełnym pasku - skrzynka.
5. **Otwieranie skrzynki**: stuknij 3 razy, skrzynka się trzęsie i otwiera (pusta też ma swój moment i żart).
6. **Awans**: nowy poziom + karta ciekawostki.
7. **Plecak**: nagrody, ciekawostki, naklejki.

Kierunek wyglądu: zostajemy w świecie portalu (jasne tło `#f6f5f1`, białe karty, zielona akcja z „grubym” dołem, kolorowe kafle). Nagrody dostają **jeden ciepły kolor** (bursztyn/złoto) - tylko skrzynka, pasek i plecak. Ilustracje skrzynek i nagród z ChatGPT w jednym stylu (prompty niżej). Telefon od 360 px, duże cele dotykowe, bez trybu ciemnego.

## Baza (migracja 0049)

- `portal_nagrody` - plecak: `id`, `uczen` (→ `dyktando_uczniowie`), `rodzaj`, `zdobyta_at`, `uzyta_at`, `uzyta_lekcja`.
- `portal_skrzynki` - `id`, `uczen`, `zdobyta_at`, `otwarta_at`, `zawartosc`, `powod` (pasek / tydzień).
- `portal_ustawienia` - szanse i limity (jeden wiersz).
- RPC dla ucznia (anon + hasło): `portal_postep` (XP, poziom, pasek, skrzynki do otwarcia - liczone w bazie z `dyktando_wyniki`), `portal_otworz_skrzynke`, `portal_plecak`.
- RPC dla nauczyciela: `portal_nagrody_klasy`, `portal_uzyj_nagrody`.
- `portal_zadania`: zamiast 28 dni - od początku semestru, plus flaga nieobecności ucznia na lekcji.

XP liczy baza z zapisanych wyników, więc reguły (np. „tylko poprawa najlepszego”) są w jednym miejscu.

## Etapy

1. **Pilot (do startu semestru)**: mapa lekcji + ekran lekcji z filmem, XP i pasek, skrzynki z losowaniem w bazie, plecak, asystent nagród (tekst), panel klasy. Włączone dla jednej klasy.
2. **Po pilocie**: mikrofon w asystencie, „Co sprawia kłopot klasie”, kartki do wklejenia, naklejki do profilu.
3. **Później**: powtórka działu (zeszyt + quiz solo), reszta klas, ewentualnie kursy dla pojedynczych uczniów na tej samej mapie (jak „Polski krok po kroku”).

## Do decyzji Bartka

- **Podwójny plus i podpowiedź na sprawdzianie dotykają ocen.** Od 2024 r. zadań domowych w kl. 4-8 nie wolno oceniać; nagroda za zadania domowe, która podnosi ocenę z kół albo sprawdzianu, może być odebrana jako ocenianie ich „bokiem” (rodzic, dyrekcja). Bezpieczniejsza wersja: obie nagrody tylko za zaliczone tygodnie wyzwania (aktywność, nie wynik), albo zamiana na coś bez wpływu na ocenę. Do ustalenia przed pilotem.
- Nazwa modułu dla dzieci: „Zadania domowe” / „Po lekcji” / coś własnego.
- Czy rodzic ma osobny widok (tylko podgląd postępów) czy wystarczy, że loguje się tym samym loginem.

## Obrazki (prompty do ChatGPT)

Wspólny początek każdego promptu:

> Flat 2D game icon for a children's learning app (age 10-12), warm cream background #f6f5f1, soft rounded shapes, thick dark-brown outline, limited palette: amber #f39a2d, green #22a95b, cream, white, one accent color. No text, no letters, centered, 1024x1024, transparent background.

Potem jeden z dopisków:
- skrzynka zamknięta: „a wooden treasure chest with amber metal corners, slightly glowing keyhole”
- skrzynka otwarta pusta: „the same chest open and empty, a small dust cloud and a single paperclip inside, funny”
- skrzynka otwarta z nagrodą: „the same chest open with golden light coming out”
- joker na kole: „a playing card with a jester hat over a colorful spinning prize wheel”
- notatka do wklejenia: „a printed note sheet with a glue stick next to an open notebook”
- podwójny plus: „two big green plus signs stacked, sparkles”
- podpowiedź na sprawdzianie: „a lightbulb peeking out from behind a test sheet”
- poprowadź lekcję: „a pointer stick and a small chalkboard with a golden crown on top”
- awans: „a ribbon badge with a star, confetti”
- ciekawostka: „an open book with a small owl reading it”

Pliki do `public/portal/` (webp, 512 px).
