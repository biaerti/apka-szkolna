// Quiz na zywo - klasa 6B (zastepstwo 16.12.2026), tematy z dziennika [54]-[63]:
// zaimki, ludzie telewizji, programy telewizyjne i ich rodzaje, korzystanie z telefonu, bajki Krasickiego.
// Fabul tekstow, ktorych nie znamy (Kozioł, Szczygielski, Dębski), nie pytamy - tylko wiedza i wlasne zdanie.
// Przyklady wlasne. Zle odpowiedzi to typowe pomylki, nie bzdury.

import type { PytanieGry } from '../../lib/gra';

export const PYTANIA: PytanieGry[] = [
  // Zaimki
  { typ: 'jeden', t: 'Który wyraz jest zaimkiem?', o: ['szybko', 'tamten', 'piąty', 'chodzić'], ok: 1, dlaczego: 'Tamten zastępuje przymiotnik (który? tamten). Szybko to przysłówek, piąty - liczebnik.' },
  { typ: 'jeden', t: 'Jaki to zaimek: „kto”, „nikt”, „coś”?', o: ['przymiotny', 'liczebny', 'rzeczowny', 'przysłowny'], ok: 2, dlaczego: 'Zastępują rzeczownik (kto? co?) - to zaimki rzeczowne.' },
  { typ: 'jeden', t: 'Jaki to zaimek: „mój”, „taki”, „który”?', o: ['przymiotny', 'rzeczowny', 'przysłowny', 'liczebny'], ok: 0, dlaczego: 'Zastępują przymiotnik, odpowiadają na pytania jaki? który? czyj? - zaimki przymiotne.' },
  { typ: 'jeden', t: 'Jaki to zaimek: „tam”, „wtedy”, „dlaczego”?', o: ['rzeczowny', 'liczebny', 'przymiotny', 'przysłowny'], ok: 3, dlaczego: 'Zastępują przysłówek: gdzie? kiedy? dlaczego? - zaimki przysłowne.' },
  { typ: 'wiele', t: 'Zaznacz WSZYSTKIE zaimki liczebne.', o: ['ile', 'kilka', 'kilkanaście', 'sto'], ok: [0, 1, 2], dlaczego: 'Ile, kilka, kilkanaście zastępują liczebnik i nie podają dokładnej liczby. Sto to zwykły liczebnik.' },
  { typ: 'jeden', t: 'Które zdanie jest POPRAWNE?', o: ['Idę do jego.', 'Idę do niego.', 'Idę do go.', 'Idę do jemu.'], ok: 1, dlaczego: 'Po przyimku (do, dla, bez, z) mówimy niego, niej, nich: do niego, dla niej.' },
  { typ: 'jeden', t: 'Które zdanie jest POPRAWNE?', o: ['Mi się to nie podoba.', 'Mnie się to nie podoba.', 'Ciebie dam jutro.', 'Kupię ciebie lody.'], ok: 1, dlaczego: 'Na początku zdania stawiamy dłuższą formę: Mnie się nie podoba. Krótkie formy: dam ci, kupię ci.' },
  { typ: 'jeden', t: 'Kiedy w liście piszemy „Ty”, „Twój” wielką literą?', o: ['zawsze w każdym tekście', 'nigdy', 'tylko na początku zdania', 'z grzeczności, zwracając się do adresata'], ok: 3, dlaczego: 'W liście, mailu, kartce z życzeniami wielka litera to wyraz szacunku dla adresata.' },
  { typ: 'krotka', t: 'Wpisz zaimek: „Ola zgubiła klucze. Szukała … cały dzień.” (zastąp „kluczy”)', ok: ['ich'], dlaczego: 'Szukała czego? kluczy - zaimek: ich.' },
  // Ludzie telewizji
  { typ: 'jeden', t: 'Kto mówi na żywo z miejsca wydarzenia, np. sprzed stadionu?', o: ['montażysta', 'scenograf', 'reporter', 'charakteryzator'], ok: 2, dlaczego: 'Reporter relacjonuje z miejsca, w którym coś się dzieje.' },
  { typ: 'jeden', t: 'Kto w studiu czyta wiadomości i zapowiada kolejne materiały?', o: ['prezenter', 'operator kamery', 'kaskader', 'sufler'], ok: 0, dlaczego: 'Prezenter (spiker) prowadzi program w studiu i zapowiada materiały.' },
  { typ: 'jeden', t: 'Dziennikarz, który stale przekazuje informacje z innego kraju, to…', o: ['realizator', 'korespondent', 'lektor', 'producent'], ok: 1, dlaczego: 'Korespondent mieszka za granicą i stamtąd przekazuje wiadomości.' },
  { typ: 'jeden', t: 'Kto w czasie programu na żywo wybiera, obraz z której kamery zobaczą widzowie?', o: ['prezenter', 'reporter', 'charakteryzator', 'realizator'], ok: 3, dlaczego: 'Realizator siedzi w reżyserce i przełącza obraz między kamerami.' },
  { typ: 'krotka', t: 'Jak nazywa się osoba, która filmuje program kamerą? (dwa wyrazy)', ok: ['operator kamery', 'operatorka kamery', 'kamerzysta', 'operator'], dlaczego: 'Operator kamery (kamerzysta) odpowiada za obraz: kadr, ostrość, ruch kamery.' },
  // Programy telewizyjne
  { typ: 'jeden', t: 'Uczestnicy odpowiadają na pytania i wygrywają nagrody. Jaki to program?', o: ['talk-show', 'teleturniej', 'serwis informacyjny', 'reality show'], ok: 1, dlaczego: 'Teleturniej to gra z pytaniami i nagrodami dla uczestników.' },
  { typ: 'jeden', t: 'Kamery 24 godziny na dobę nagrywają zwykłych ludzi w jednym domu. Jaki to program?', o: ['reality show', 'program publicystyczny', 'dokumentalny', 'teleturniej'], ok: 0, dlaczego: 'Reality show pokazuje „prawdziwe” życie uczestników, ale sytuacje są często wyreżyserowane.' },
  { typ: 'jeden', t: 'Prowadzący rozmawia ze znanymi gośćmi przed publicznością w studiu. To…', o: ['serial', 'reportaż', 'transmisja', 'talk-show'], ok: 3, dlaczego: 'Talk-show to rozmowa z gośćmi, zwykle z publicznością w studiu.' },
  { typ: 'jeden', t: 'Dziennikarz i politycy dyskutują o ważnej sprawie w kraju. To program…', o: ['rozrywkowy', 'publicystyczny', 'kulinarny', 'animowany'], ok: 1, dlaczego: 'Publicystyka to rozmowa i opinie o ważnych sprawach społecznych.' },
  { typ: 'jeden', t: 'Jak nazywa się plan programów stacji na cały dzień albo tydzień?', o: ['scenariusz', 'reklama', 'ramówka', 'czołówka'], ok: 2, dlaczego: 'Ramówka mówi, co i o której będzie w telewizji.' },
  { typ: 'wiele', t: 'Zaznacz WSZYSTKIE programy, których głównym celem jest INFORMOWANIE.', o: ['serwis informacyjny', 'teleturniej', 'prognoza pogody', 'sitcom'], ok: [0, 2], dlaczego: 'Wiadomości i pogoda informują. Teleturniej i sitcom (serial komediowy) służą rozrywce.' },
  { typ: 'jeden', t: 'Mecz pokazywany w telewizji w chwili, gdy się odbywa, to…', o: ['powtórka', 'zwiastun', 'film dokumentalny', 'transmisja na żywo'], ok: 3, dlaczego: 'Transmisja na żywo pokazuje wydarzenie w tym samym czasie, w którym się dzieje.' },
  // Telefon
  { typ: 'jeden', t: 'Kolega przy stole ciągle patrzy w telefon i nie słucha rozmówców. Jak nazywa się takie zachowanie?', o: ['phubbing', 'hejt', 'spam', 'streaming'], ok: 0, dlaczego: 'Phubbing to lekceważenie ludzi obok, bo telefon jest ważniejszy.' },
  { typ: 'jeden', t: 'Lęk przed tym, że coś ciekawego dzieje się bez nas w sieci, to…', o: ['trema', 'FOMO', 'nostalgia', 'hejt'], ok: 1, dlaczego: 'FOMO (ang. fear of missing out) - strach, że coś nas omija. Każe co chwilę sprawdzać telefon.' },
  { typ: 'wiele', t: 'Zaznacz WSZYSTKIE dobre sposoby na mniej czasu z telefonem.', o: ['telefon poza sypialnią w nocy', 'wyłączone powiadomienia z gier', 'telefon pod poduszką „na wszelki wypadek”', 'limit czasu w aplikacjach'], ok: [0, 1, 3], dlaczego: 'Telefon pod poduszką zaburza sen. Pomagają: noc bez telefonu, mniej powiadomień, limity w aplikacjach.' },
  { typ: 'jeden', t: 'Dlaczego nie warto korzystać z telefonu tuż przed snem?', o: ['bo telefon się przegrzewa', 'bo jest za ciemno na czytanie', 'bo światło ekranu i bodźce utrudniają zaśnięcie', 'bo wtedy jest drożej'], ok: 2, dlaczego: 'Jasne światło ekranu i emocje z gier czy filmików oszukują mózg, że to jeszcze dzień.' },
  // Bajki Krasickiego
  { typ: 'jeden', t: 'Kim był Ignacy Krasicki?', o: ['królem Polski', 'romantycznym poetą', 'autorem baśni o krasnoludkach', 'biskupem i poetą, „księciem poetów”'], ok: 3, dlaczego: 'Krasicki był biskupem warmińskim i najsłynniejszym bajkopisarzem polskiego oświecenia.' },
  { typ: 'jeden', t: 'Jak nazywa się pouczenie, które wynika z bajki?', o: ['morał', 'puenta dowcipu', 'tytuł', 'refren'], ok: 0, dlaczego: 'Morał to nauka płynąca z bajki. Bywa podany wprost albo trzeba go odgadnąć.' },
  { typ: 'wiele', t: 'Zaznacz WSZYSTKIE cechy bajki.', o: ['krótki utwór', 'bohaterami są często zwierzęta', 'zawiera morał', 'ma wiele wątków i rozdziałów'], ok: [0, 1, 2], dlaczego: 'Bajka jest krótka, ma uosobione zwierzęta i morał. Wiele wątków i rozdziałów ma powieść.' },
  { typ: 'jeden', t: 'Zwierzęta w bajkach przedstawiają ludzkie cechy, np. lis - spryt. To…', o: ['wyraz dźwiękonaśladowczy', 'porównanie', 'alegoria', 'rym'], ok: 2, dlaczego: 'Alegoria: lis oznacza spryt, osioł głupotę, wilk siłę i okrucieństwo, baranek bezbronność.' },
  { typ: 'jeden', t: 'Krótka bajka (kilka wersów), w której zamiast akcji liczy się zaskakująca puenta, to bajka…', o: ['narracyjna', 'magiczna', 'ludowa', 'epigramatyczna'], ok: 3, czas: 25, dlaczego: 'Bajka epigramatyczna jest bardzo krótka, zakończona puentą. Narracyjna jest dłuższa i ma akcję.' },
  { typ: 'jeden', t: 'Lis chwali głos kruka, kruk kracze i gubi ser. Czego uczy ta bajka?', o: ['Warto zawsze śpiewać.', 'Nie ufaj pochlebcom.', 'Lisy nie lubią sera.', 'Trzeba dzielić się jedzeniem.'], ok: 1, dlaczego: 'Pochlebca chwali po to, żeby coś zyskać. Kruk dał się nabrać na komplementy.' },
  { typ: 'jeden', t: 'Wilki szukają pretekstu, by zjeść bezbronne jagnię. Czego dotyczy ta bajka?', o: ['przyjaźni', 'pracowitości', 'prawa silniejszego', 'skromności'], ok: 2, dlaczego: 'Silniejszy zawsze znajdzie „powód”, żeby skrzywdzić słabszego. To prawo silniejszego.' },
  { typ: 'krotka', t: 'Uosobienie to nadanie zwierzętom lub rzeczom cech… (wpisz jeden wyraz)', ok: ['ludzkich', 'człowieka', 'ludzi'], dlaczego: 'W bajkach zwierzęta mówią, myślą i czują jak ludzie - to uosobienie.' },
  // Wlasne slowa
  { typ: 'otwarta', t: 'Wymyśl morał do bajki o mrówce, która pracowała całe lato, i koniku polnym, który tylko grał.', wzor: 'Np. Kto dziś pracuje, ten jutro nie zazna biedy. / Najpierw obowiązki, potem zabawa.', kryteria: '1 pkt: morał pasuje do historii (praca, przezorność, myślenie o przyszłości). 1 pkt: jest ogólny, brzmi jak nauka dla każdego, a nie tylko opis zwierząt.', maks: 2, czas: 90 },
  { typ: 'otwarta', t: 'Jaki program telewizyjny lub internetowy lubisz? Nazwij jego rodzaj i napisz, czemu go oglądasz.', wzor: 'Np. Lubię teleturnieje, bo mogę sprawdzić swoją wiedzę i kibicować uczestnikom.', kryteria: '1 pkt: podany rodzaj programu (teleturniej, serial, talk-show, program przyrodniczy, transmisja sportowa...). 1 pkt: uzasadnienie (bo..., ponieważ...).', maks: 2, czas: 90 },
  { typ: 'otwarta', t: 'Podaj dwie rzeczy, które możesz robić w dniu bez telefonu.', wzor: 'Np. Zagrać z kolegami w piłkę i przeczytać książkę.', kryteria: '1 pkt za każdą z dwóch różnych aktywności bez telefonu i ekranu (sport, książka, gra planszowa, spotkanie, pomoc w domu...).', maks: 2, czas: 60 },
];
