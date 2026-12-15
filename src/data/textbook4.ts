// Pierwsze dziesiec tematow z podrecznika "Miedzy nami 4" jako pelne prezentacje.
// Podrecznik jest etapem lekcji, a nie zewnetrznym celem przycisku "Pokaz".

import type { Lesson, Question, QuestionSet, Slide, SlideArt, StudentAction } from './types';
import type { FreshMaterialsBundle } from '../components/lessons/refreshMaterials';
import { newId } from './id';
import { ROZDZIAL2_TOPICS } from './textbook4rozdzial2';
import { ROZDZIAL3_TOPICS } from './textbook4rozdzial3';
import { ROZDZIAL4_TOPICS } from './textbook4rozdzial4';
import { LEKTURA_CHLOPCY_TOPICS } from './lekturaChlopcy';
import { WYCHOWAWCZE, WYCHOWAWCZE4_TOPICS } from './wychowawcze4';
import { plan, zKoloDlaKlas, type Topic as TopicWspolny } from './textbook5slides';

interface Topic {
  title: string;
  /** Naglowek grupy na liscie lekcji - domyslnie rozdzial I. */
  dzial?: string;
  /** Plan dla nauczyciela (rozdzial II, jak w klasie 5). */
  teacherPlan?: string;
  topic: string;
  textbookPage: number;
  notebookNote?: string;
  questions: Array<{ text: string; answer: string }>;
  koloDlaKlas?: TopicWspolny['koloDlaKlas'];
  /** ownQuestionSetId - zestaw pytan tej lekcji (kolo po filmie z jej wlasnymi pytaniami). */
  makeSlides: (previousQuestionSetId?: string, ownQuestionSetId?: string) => Slide[];
}

const ROZDZIAL_1 = 'Rozdział I. Poznajemy siebie i innych';

const TOPICS: Topic[] = [
  {
    title: '1-2. Krok po kroku tworzymy pierwszą wspólną opowieść',
    topic: 'Świat przedstawiony i narrator',
    textbookPage: 12,
    notebookNote: [
      '## Świat przedstawiony',
      'To wszystko, co autor umieścił w historii:',
      '- **czas** - kiedy dzieją się wydarzenia,',
      '- **miejsce** - gdzie się dzieją,',
      '- **bohaterowie** - kto bierze w nich udział,',
      '- **wydarzenia** - co się dzieje.', '',
      '## Autor i narrator',
      '**Autor** tworzy tekst. **Narrator** opowiada historię. Nie są tą samą osobą.', '',
      '## Jak rozpoznać narratora?',
      '- **narrator-bohater** uczestniczy w wydarzeniach: „Wszedłem do kopalni”,',
      '- **narrator-obserwator** opowiada o innych: „Antek wszedł do kopalni”.', '',
      '## Przykład',
      '„Wieczorem Lena zbudowała bazę w lesie”.',
      '**Czas:** wieczór. **Miejsce:** las. **Bohaterka:** Lena. **Wydarzenie:** budowa bazy. **Narrator:** obserwator.',
    ].join('\n'),
    questions: [
      { text: 'Wymień pięć elementów świata przedstawionego.', answer: 'Czas, miejsce, bohaterowie, wydarzenia i narrator.' },
      { text: 'Kto opowiada historię w „Moim lecie z szablozębnym”?', answer: 'Antek, starszy brat Ulki.' },
      { text: 'Czy autor i narrator to zawsze ta sama osoba?', answer: 'Nie. Autor tworzy tekst, a narrator jest osobą opowiadającą w utworze.' },
      { text: 'Po czym poznasz narratora-bohatera?', answer: 'Mówi o sobie w pierwszej osobie, np. zrobiłem, widziałam, poszliśmy.' },
      { text: 'Co zmieniło się w nastawieniu Antka i Ulki do cioci Larysy?', answer: 'Najpierw bali się wspólnych wakacji, a później chcieli, żeby ciocia znów się nimi opiekowała.' },
    ],
    makeSlides: () => [
      slideTopic('Świat przedstawiony i narrator'),
      slideRead('Otwieramy podręcznik', 12, 15, 'Czytamy „Moje lato z szablozębnym” razem z listem i fragmentem „9 września”. Potem rozmawiamy o tekście i wykonujemy zadania 1-3. Nie przepisuj poleceń.', 20 * 60),
      slideText('Pięć pytań otwiera każdą historię', '**Kiedy? Gdzie? Kto? Co się wydarzyło? Kto to opowiada?**\n\nOdpowiedzi tworzą **świat przedstawiony**: czas, miejsce, bohaterów, wydarzenia i narratora.\n\n**Autor** wymyśla tekst. **Narrator** opowiada historię.', 'swiatPrzedstawiony'),
      slideTask('Z1', 'Przeczytaj dwa początki historii:\n\n**A.** „O 19.30 Maja weszła na serwer Minecraft. W opuszczonej kopalni znalazła skrzynię.”\n\n**B.** „Kuba uruchomił grę i zobaczył wiadomość.”\n\nW zeszycie wypisz elementy świata przedstawionego w tekście A. Potem napisz, jakich **dwóch informacji** brakuje w tekście B, i uzupełnij go własnym pomysłem.', 6 * 60, 'swiatPrzedstawiony', '**A:** czas - 19.30; miejsce - serwer i opuszczona kopalnia; bohaterka - Maja; wydarzenie - znalezienie skrzyni.\n\n**B:** brakuje czasu i dokładnego miejsca. Np. „Wieczorem Kuba uruchomił grę w swoim pokoju i zobaczył wiadomość.”'),
      slideTask('Z2', 'Kto tu opowiada? Przy każdym fragmencie zapisz: **narrator-bohater** albo **narrator-obserwator**. Podkreśl słowo, które było wskazówką.\n\n1. „Zbudowałam schron, zanim zapadła noc.”\n2. „Olek zobaczył na mapie migający punkt.”\n3. „Nie wiedzieliśmy, kto zostawił znak przy portalu.”\n\nNa koniec przepisz zdanie 2 tak, aby opowiadał je Olek.', 5 * 60, 'narrator', '1. narrator-bohater - „zbudowałam”\n2. narrator-obserwator - „Olek”\n3. narrator-bohater - „wiedzieliśmy”\n\nZmiana: „Zobaczyłem na mapie migający punkt.”'),
      slideTask('Z3', 'Stwórz **mikroopowieść w 4 zdaniach**. Muszą się w niej pojawić:\n\n- dokładny czas i miejsce,\n- bohater z konkretnym celem,\n- niespodziewane wydarzenie,\n- narrator-bohater mówiący „ja”.\n\nMożesz wybrać świat gry, szkoły, komiksu albo własny.', 7 * 60, 'opowiadanie', 'Np. „W sobotę o 18.00 wszedłem do opuszczonej kopalni. Chciałem znaleźć ostatni diament. Nagle za mną zatrzasnęły się kamienne drzwi. Zamiast skarbu zobaczyłem świecący portal.”'),
      slideNote('Świat przedstawiony i narrator', '- Świat przedstawiony: czas, miejsce, bohaterowie, wydarzenia.\n- Autor tworzy tekst, a narrator opowiada historię.\n- Narrator-bohater mówi „ja”, narrator-obserwator opowiada o innych.'),
    ],
  },
  {
    title: '3. Być sobą, czyli kim?',
    topic: 'Podmiot liryczny - kto mówi w wierszu?',
    textbookPage: 16,
    notebookNote: [
      '## Kto mówi w wierszu?',
      '**Podmiot liryczny** to osoba mówiąca w wierszu. Poznajemy ją po jej słowach, uczuciach i myślach.', '',
      '## Autor to nie osoba mówiąca',
      '**Poeta** jest autorem wiersza, ale nie musi być podmiotem lirycznym.',
      '- w opowiadaniu historię przedstawia **narrator**,',
      '- w wierszu wypowiada się **podmiot liryczny**.', '',
      '## Jak go rozpoznać?',
      'Szukaj słów: **ja, czuję, myślę, marzę, jesteśmy**. Zwróć uwagę na uczucia, opinie i pragnienia.', '',
      '## Przykład',
      '„Stoję w lobby całkiem cicho, lecz mam swój własny styl”. Podmiotem lirycznym może być **gracz**. Wskazówki: **stoję, mam**. Nie wiemy, kto jest poetą.',
      '**Być sobą** to znać swoje mocne strony i nie udawać kogoś dla cudzej aprobaty.',
    ].join('\n'),
    questions: [
      { text: 'Kim jest podmiot liryczny?', answer: 'Osobą mówiącą w wierszu.' },
      { text: 'Czy podmiot liryczny i poeta to zawsze ta sama osoba?', answer: 'Nie. Poeta jest autorem, a podmiot liryczny to osoba mówiąca stworzona w wierszu.' },
      { text: 'Jakie słowa mogą zdradzić podmiot liryczny?', answer: 'Np. ja, czuję, myślę, marzę, jestem, robimy.' },
      { text: 'Kto mówi w prozie, a kto w wierszu?', answer: 'W prozie narrator, w wierszu podmiot liryczny.' },
      { text: 'Co według wiersza „Ja” znaczy być sobą?', answer: 'Nie czekać, aż dopiero kiedyś się kimś zostanie, lecz uznać własną wartość już teraz.' },
    ],
    makeSlides: (previousSetId) => [
      slideTopic('Podmiot liryczny - kto mówi w wierszu?'),
      ...recap(previousSetId),
      slideRead('Otwieramy podręcznik', 16, 17, 'Czytamy wiersz „Ja”, rozmawiamy o osobie mówiącej i wspólnie wykonujemy zadania 1-3.', 15 * 60),
      slideText('Autor to nie osoba mówiąca', '**Poeta** napisał wiersz. **Podmiot liryczny** mówi w wierszu.\n\nO osobie mówiącej dowiadujemy się z jej słów, myśli i uczuć. Szukamy form: **ja, czuję, jestem, marzę, robimy**.\n\nW opowiadaniu szukaliśmy narratora. W wierszu szukamy podmiotu lirycznego.', 'narrator'),
      slideTask('Z1', 'Przeczytaj:\n\n„W lobby stoję całkiem cicho,\nchoć w słuchawkach dudni bit.\nNie mam skina jak bohater,\nale mam swój własny styl.”\n\nZapisz: kto może być podmiotem lirycznym? Wypisz **dwie wskazówki** z tekstu. Czy wiemy, kto jest autorem? Uzasadnij.', 5 * 60, 'narrator', 'Podmiotem lirycznym może być gracz lub graczka. Wskazówki: „stoję” i „mam swój własny styl”. Nie znamy autora - osoba mówiąca w wierszu nie musi nim być.'),
      slideTask('Z2', 'Porównaj dwa teksty:\n\n**A.** „Nina zamknęła grę. Była dumna z wyniku.”\n\n**B.** „Zamykam grę. Jestem dumna z wyniku.”\n\nZapisz, kto mówi w każdym tekście: **narrator-obserwator**, **narrator-bohater** czy **podmiot liryczny**. Uwaga: jeden opis nie wystarcza - ważne jest także to, czy tekst jest prozą, czy wierszem.', 5 * 60, 'wiersz', '**A:** narrator-obserwator, bo mówi o Ninie.\n**B:** narrator-bohater, bo mówi o sobie.\n\nOba fragmenty są prozą, więc nie nazywamy osoby mówiącej podmiotem lirycznym.'),
      slideTask('Z3', 'Napisz czterowersowy tekst pod tytułem **„Ja online i ja offline”**.\n\n- mów w pierwszej osobie,\n- pokaż jedną rzecz, którą lubisz, i jedną, która jest dla ciebie ważna,\n- użyj jednego rzeczownika, czasownika i przymiotnika - podkreśl je i podpisz: **R, CZ, P**.', 8 * 60, 'wiersz', 'Np. „W sieci buduję **wysoki** (P) dom,\npo szkole **gram** (CZ), gdy chwilę mam.\nLecz ważny jest dla mnie **przyjaciel** (R),\nz nim nawet zwykły dzień nabiera barw.”'),
      slideNote('Podmiot liryczny', '- Podmiot liryczny to osoba mówiąca w wierszu.\n- Poeta jest autorem, ale nie musi być podmiotem lirycznym.\n- W prozie opowiada narrator, w wierszu mówi podmiot liryczny.'),
    ],
  },
  {
    title: '4. Notatka kluczem do sukcesu',
    topic: 'Jak zrobić notatkę, która naprawdę pomaga?',
    textbookPage: 18,
    notebookNote: [
      '## Dobra notatka',
      'Wybiera **najważniejsze informacje** - nie kopiuje wszystkiego. Stosuje zasadę **3K: krótko, konkretnie, czytelnie**.', '',
      '## Dobierz właściwą formę',
      '- **punkty** - fakty albo kolejne kroki,',
      '- **tabela** - porównanie co najmniej dwóch rzeczy,',
      '- **mapa myśli** - związki i skojarzenia,',
      '- **sketchnotka** - słowa połączone z prostymi symbolami.', '',
      '## Trzy kroki',
      '1. Przeczytaj cały fragment.',
      '2. Wybierz słowa-klucze.',
      '3. Ułóż je w najlepiej dobranej formie.', '',
      '## Przykład',
      'Wiadomość: „Jutro polski na drugiej lekcji. Przynieście podręcznik i zeszyt”.',
      '**POLSKI - JUTRO**',
      '- druga lekcja,',
      '- przynieść podręcznik i zeszyt.',
    ].join('\n'),
    questions: [
      { text: 'Po co robimy notatki?', answer: 'Żeby wybrać i zapamiętać najważniejsze informacje oraz łatwo do nich wrócić.' },
      { text: 'Kiedy warto użyć tabeli?', answer: 'Gdy porównujemy dwie lub więcej rzeczy według tych samych cech.' },
      { text: 'Kiedy przydadzą się punkty?', answer: 'Gdy wyliczamy fakty albo pokazujemy kolejne kroki.' },
      { text: 'Czym różni się mapa myśli od tradycyjnej notatki?', answer: 'Mapa myśli pokazuje związki i skojarzenia od hasła głównego, a tradycyjna notatka jest zapisana pełnymi zdaniami.' },
      { text: 'Co oznacza zasada 3K?', answer: 'Krótko, konkretnie, czytelnie.' },
    ],
    makeSlides: (previousSetId) => [
      slideTopic('Jak zrobić notatkę, która naprawdę pomaga?'),
      ...recap(previousSetId),
      slideRead('Otwieramy podręcznik', 18, 21, 'Poznajemy sposoby notowania, porównujemy przykłady i wspólnie wykonujemy zadania 1-3.', 18 * 60),
      slideText('Najpierw cel, potem forma', 'Dobra notatka odpowiada na pytanie: **do czego jej użyję?**\n\n- lista kroków - **punkty**\n- porównanie - **tabela**\n- związki i skojarzenia - **mapa myśli**\n- szybkie zapamiętanie - **sketchnotka**\n\nZasada **3K**: krótko, konkretnie, czytelnie.', 'zeszyt'),
      slideTask('Z1', 'Oto chaotyczna wiadomość z klasowego czatu:\n\n„Ej pamiętajcie że jutro polski na drugiej lekcji, trzeba mieć podręcznik i zeszyt, czytamy strony 22-24, a grupa Oli przynosi też flamastry, prezentacje pokazujemy w piątek.”\n\nZamień ją w czytelną notatkę **punkt po punkcie**. Nadaj jej krótki tytuł i zostaw tylko informacje potrzebne uczniowi.', 6 * 60, 'wiadomosc', '**Polski - jutro**\n- druga lekcja\n- przynieść podręcznik i zeszyt\n- czytamy strony 22-24\n- grupa Oli przynosi flamastry\n- prezentacje w piątek'),
      slideTask('Z2', 'Dwaj twórcy pokazali poradniki do budowania domu w Minecraft:\n\n**Film A:** 45 sekund, 3 kroki, same napisy, łatwy.\n**Film B:** 6 minut, 8 kroków, komentarz głosowy, trudniejszy.\n\nZrób tabelę porównującą oba filmy. Sam wybierz **cztery nagłówki wierszy**. Pod tabelą napisz, który poradnik wybierasz i dlaczego.', 7 * 60, undefined, 'Np. nagłówki: **czas, liczba kroków, sposób objaśnienia, poziom trudności**.\n\n„Wybieram film A, bo chcę szybko poznać podstawy i łatwo powtórzyć trzy kroki.”'),
      slideTask('Z3', 'Dwie osoby zrobiły notatki z tego samego tematu przyrody:\n\n**Notatka A:** pół strony, 5 krótkich punktów, same słowa-klucze, bez rysunków.\n**Notatka B:** cała strona, mapa myśli z 5 gałęziami, słowa-klucze i proste symbole.\n\nZrób tabelę porównującą obie notatki. Sam wybierz **cztery nagłówki wierszy**. Pod tabelą napisz, z której notatki wolisz się uczyć i dlaczego.', 7 * 60, undefined, 'Np. nagłówki: **długość, forma, sposób zapisu, ilustracje**.\n\n„Wybieram notatkę B, bo symbole i gałęzie mapy myśli pomagają mi zapamiętać związki między informacjami.”'),
      slideTask('Z4', 'Zrób małą mapę myśli pod hasłem **„Dobra opowieść”**.\n\nWykorzystaj wiedzę z pierwszej lekcji: czas, miejsce, bohaterowie, wydarzenia, narrator. Do każdej gałęzi dopisz po jednym własnym przykładzie. Jedną informację zastąp prostym symbolem lub rysunkiem.', 7 * 60, 'swiatPrzedstawiony', 'Np. **Dobra opowieść** → czas: noc; miejsce: opuszczony zamek; bohater: odważna Maja; wydarzenie: odkrycie przejścia; narrator: bohater mówiący „ja”.'),
      slideNote('Dobra notatka', '- Notatka wybiera najważniejsze informacje.\n- Formy: punkty, tabela, mapa myśli, sketchnotka.\n- Zasada 3K: krótko, konkretnie, czytelnie.'),
    ],
  },
  {
    title: '5-6. Sekrety wyrazów - głoski, litery i sylaby',
    topic: 'Głoski, litery i sylaby - kod języka',
    textbookPage: 22,
    notebookNote: [
      '## Głoska, litera, sylaba',
      '- **głoskę** słyszymy i wymawiamy,',
      '- **literę** widzimy i piszemy,',
      '- **sylaba** to część wyrazu wymawiana jednym otwarciem ust.', '',
      '## Samogłoski i dwuznaki',
      'Samogłoski: **a, ą, e, ę, i, o, u (ó), y**. Każda sylaba ma samogłoskę.',
      'Jedną głoskę mogą zapisywać dwie litery: **sz, cz, rz, ch, dz, dż, dź**.', '',
      '## Policzmy',
      '- **mapa** - 4 litery, 4 głoski, 2 sylaby: ma-pa,',
      '- **szafa** - 5 liter, 4 głoski, 2 sylaby: sza-fa,',
      '- **chmura** - 6 liter, 5 głosek, 2 sylaby: chmu-ra,',
      '- **dżem** - 4 litery, 3 głoski, 1 sylaba.', '',
      '## Przenoszenie wyrazów',
      'Wyrazy przenosimy tylko **między sylabami**, np. chmu-ra. Wyrazów jednosylabowych nie dzielimy.',
    ].join('\n'),
    questions: [
      { text: 'Czym różni się głoska od litery?', answer: 'Głoskę słyszymy i wymawiamy, a literę widzimy i piszemy.' },
      { text: 'Ile liter ma polski alfabet?', answer: '32.' },
      { text: 'Podaj trzy przykłady jednej głoski zapisanej dwiema literami.', answer: 'Np. sz, cz, rz, ch, dz, dż, dź.' },
      { text: 'Wymień polskie samogłoski.', answer: 'a, ą, e, ę, i, o, u (ó), y.' },
      { text: 'Ile liter, głosek i sylab ma wyraz „chmura”?', answer: '6 liter, 5 głosek i 2 sylaby.' },
      { text: 'Gdzie wolno przenieść wyraz do następnej linii?', answer: 'Między sylabami.' },
    ],
    makeSlides: (previousSetId) => [
      slideTopic('Głoski, litery i sylaby - kod języka'),
      ...recap(previousSetId),
      slideRead('Otwieramy podręcznik', 22, 24, 'Czytamy reguły, wspólnie sprawdzamy przykłady i wykonujemy zadania 5, 7 i 8.', 18 * 60),
      slideText('Ucho, oko i rytm', '**Głoskę** słyszymy i wymawiamy. **Literę** widzimy i piszemy.\n\nJedna głoska może mieć dwie litery: **sz, cz, rz, ch, dz, dż, dź**.\n\nKażda sylaba ma samogłoskę. Wyraz przenosimy do nowej linii tylko **między sylabami**.', 'dwuznak'),
      slideTask('Z1', 'Posortuj wyrazy do dwóch skrzyń:\n\n**A - tyle samo liter i głosek**\n**B - więcej liter niż głosek**\n\nchata, gracz, mapa, chmura, dom, miecz, rower, dżem\n\nPrzepisz wyrazy w dwóch grupach. W grupie B podkreśl dwuznaki.', 6 * 60, 'dwuznak', '**A:** mapa, dom, rower\n\n**B:** chata, gracz, chmura, miecz, dżem. W tych wyrazach dwie litery zapisują jedną głoskę.'),
      slideTask('Z2', 'Rozszyfruj ekwipunek gracza. Przy każdym wyrazie zapisz liczbę **liter, głosek i sylab**:\n\n1. mapa\n2. szafa\n3. dżem\n4. chmura\n\nWzór: **mapa - 4 litery, 4 głoski, 2 sylaby: ma-pa**.', 7 * 60, 'sylaby', 'mapa - 4 litery, 4 głoski, 2 sylaby: ma-pa\nszafa - 5 liter, 4 głoski, 2 sylaby: sza-fa\ndżem - 4 litery, 3 głoski, 1 sylaba\nchmura - 6 liter, 5 głosek, 2 sylaby: chmu-ra'),
      slideTask('Z3', 'Administrator serwera może użyć tylko nicku, który ma **dokładnie 6 liter i 5 głosek**.\n\nSprawdź nicki: **Chmura, Rzeka, Gracz, Szyfr**. Zapisz ten, który spełnia warunek, i uzasadnij liczbami.\n\nPotem wymyśl własny wyraz z dwuznakiem i podziel go na sylaby.', 6 * 60, 'dwuznak', '**Chmura** spełnia warunek: ma 6 liter i 5 głosek, ponieważ „ch” zapisuje jedną głoskę. Dzielimy: chmu-ra.\n\nWłasny przykład: szafa - sza-fa.'),
      slideNote('Głoski, litery i sylaby', '- Głoskę słyszymy, literę widzimy i piszemy.\n- Dwuznaki: sz, cz, rz, ch, dz, dż, dź - dwie litery, jedna głoska.\n- Każda sylaba ma samogłoskę. Wyrazy przenosimy między sylabami.'),
    ],
  },
  {
    title: '7. Malujemy pędzlem i słowem',
    topic: 'Epitet - słowo, które uruchamia wyobraźnię',
    textbookPage: 25,
    notebookNote: [
      '## Epitet',
      '**Epitet** to określenie rzeczownika. Najczęściej jest przymiotnikiem. Odpowiada na pytania: **jaki? jaka? jakie? czyj? czyja? czyje?**', '',
      '## Po co go używamy?',
      'Epitet pomaga zobaczyć, usłyszeć albo poczuć opisywany świat i buduje nastrój.',
      '„Las” przekazuje informację. „**Ciemny, wilgotny las**” uruchamia wyobraźnię.', '',
      '## Przykład',
      '„**Samotny** awatar wszedł do **opuszczonego** zamku. Zobaczył **mroczny** korytarz i **żelazne** drzwi”.',
      'Epitety budują **tajemniczy i niebezpieczny nastrój**.', '',
      '## Precyzyjny opis i autoportret',
      'Zamiast „fajny skin” napisz: „**neonowy skin z pękniętą maską**”.',
      '**Autoportret** to portret samego siebie wykonany obrazem, zdjęciem albo słowami. Pokazuje wygląd, charakter i zainteresowania.',
    ].join('\n'),
    questions: [
      { text: 'Co to jest epitet?', answer: 'Określenie rzeczownika, najczęściej przymiotnik.' },
      { text: 'Na jakie pytania odpowiada epitet?', answer: 'Jaki? jaka? jakie? czyj? czyja? czyje?' },
      { text: 'Po co stosujemy epitety?', answer: 'Żeby opis był dokładniejszy, działał na wyobraźnię i budował nastrój.' },
      { text: 'Co to jest autoportret?', answer: 'Portret samego siebie wykonany obrazem, zdjęciem albo słowami.' },
      { text: 'Wskaż epitet w wyrażeniu „opuszczony zamek”.', answer: 'Opuszczony.' },
    ],
    makeSlides: (previousSetId) => [
      slideTopic('Epitet - słowo, które uruchamia wyobraźnię'),
      ...recap(previousSetId),
      slideRead('Otwieramy podręcznik', 25, 28, 'Czytamy wiersz „Autoportret”, oglądamy przykłady opisu i wykonujemy zadania wskazane przez nauczyciela.', 18 * 60),
      slideText('Epitet dodaje obraz i nastrój', '**Epitet** określa rzeczownik i odpowiada na pytania: **jaki? jaka? jakie? czyj?**\n\n„Las” to informacja. **„Ciemny, wilgotny las”** to obraz i nastrój.\n\nNajlepszy epitet jest dokładny. Zamiast „fajny” wybierz słowo, po którym inni zobaczą to samo co ty.', 'opis'),
      slideTask('Z1', 'Dwa opisy tej samej sceny:\n\n**A.** „Awatar wszedł do zamku. Zobaczył korytarz i drzwi.”\n\n**B.** „Samotny awatar wszedł do opuszczonego zamku. Zobaczył mroczny korytarz i żelazne drzwi.”\n\nWypisz epitety z tekstu B. Następnie jednym zdaniem wyjaśnij, jak zmieniły obraz lub nastrój sceny.', 5 * 60, 'opis', 'Epitety: **samotny** awatar, **opuszczony** zamek, **mroczny** korytarz, **żelazne** drzwi. Dzięki nim scena wydaje się niebezpieczna i tajemnicza.'),
      slideTask('Z2', 'Ulepsz opis, ale nie używaj słów **fajny, super, ładny**:\n\n„W Robloxie zobaczyłem parkour. Były tam platformy, światła i tunel.”\n\nPrzepisz tekst, dodając co najmniej **5 trafnych epitetów**. Podkreśl epitety, a rzeczowniki, które określają, otocz kółkiem.', 7 * 60, 'opis', 'Np. „W Robloxie zobaczyłem **podniebny** parkour. Były tam **wąskie, ruchome** platformy, **pulsujące** światła i **ciemny, kręty** tunel.”'),
      slideTask('Z3', 'Zaprojektuj słowny kadr komiksu zatytułowany **„Sekundę przed katastrofą”**.\n\nNapisz 3-4 zdania. Podaj czas, miejsce, bohatera i wydarzenie. Użyj minimum **4 epitetów**, które budują napięcie. Na końcu dopisz, kto jest narratorem.', 8 * 60, 'swiatPrzedstawiony', 'Np. „O północy wszedłem do **pustego** laboratorium. Nad **szklanym** stołem wisiała **czerwona** lampka. Nagle usłyszałem **metaliczny** trzask i podłoga zadrżała. Narrator-bohater: uczestniczę w wydarzeniach i mówię „ja”.”'),
      slideNote('Epitet', '- Epitet to określenie rzeczownika, najczęściej przymiotnik.\n- Odpowiada na pytania: jaki? jaka? jakie? czyj?\n- Epitety tworzą obraz i budują nastrój.'),
    ],
  },
  {
    title: '8. Dlaczego warto być sobą?',
    topic: 'Być sobą mimo opinii innych',
    textbookPage: 29,
    notebookNote: [
      '## Najważniejsze',
      '- Nie da się zadowolić wszystkich - każdy ma inne zdanie.',
      '- **Fakt** można sprawdzić, **opinia** to czyjeś zdanie.',
      '- Pomocna uwaga jest konkretna i życzliwa.', '',
      '## Morał „Nauk mędrca”',
      'Mędrzec i syn po każdej krytyce zmieniali sposób podróży - i zawsze ktoś ich wyśmiał. **Rób to, co uważasz za słuszne, i idź własną drogą.**',
    ].join('\n'),
    questions: [
      { text: 'Dlaczego mędrzec kilka razy zmieniał sposób podróży na bazar?', answer: 'Ponieważ za każdym razem słuchał krytycznych opinii napotkanych ludzi.' },
      { text: 'Co wydarzyło się, gdy mędrzec i syn próbowali zadowolić wszystkich?', answer: 'Każda kolejna grupa i tak ich krytykowała, choć postępowali inaczej.' },
      { text: 'Jaką naukę ojciec przekazał synowi?', answer: 'Nie da się zadowolić wszystkich, więc trzeba rozważać rady i postępować zgodnie z własnym rozsądkiem.' },
      { text: 'Czym różni się opinia od faktu?', answer: 'Fakt można sprawdzić, a opinia jest czyimś zdaniem lub oceną.' },
      { text: 'Co warto zrobić przed przyjęciem cudzej oceny?', answer: 'Sprawdzić, czy jest konkretna, oparta na faktach i wypowiedziana z dobrą intencją.' },
    ],
    makeSlides: (previousSetId) => [
      slideTopic('Dlaczego warto być sobą?'),
      ...recap(previousSetId),
      slideRead('Otwieramy podręcznik', 29, 32, 'Czytamy „Nauki mędrca”, uzupełniamy tabelę wydarzeń i rozmawiamy o tym, dlaczego nie da się spełnić wszystkich cudzych oczekiwań.', 20 * 60),
      slideText('Przypomnienie: fakt, opinia i bohater', 'Z tekstu potrafisz już wydobyć **fakty** i oddzielić je od **opinii**. Bohatera poznajesz po jego czynach, słowach i decyzjach.\n\nW „Naukach mędrca” sprawdź: **co się wydarzyło**, **co oceniali przechodnie** i **jak ich słowa wpływały na bohaterów**.', 'cechyBohatera'),
      slideTask('Z1', 'Na klasowym czacie pojawiły się trzy komentarze o prezentacji Mai:\n\n1. „Słabo”.\n2. „Za szybko mówiłaś, dlatego nie usłyszałem dwóch przykładów”.\n3. „Zmień temat, bo ja go nie lubię”.\n\nPodziel komentarze na **pomocne** i **niepomocne**. Przy każdym zapisz krótki powód. Potem przeredaguj jeden niepomocny komentarz tak, aby naprawdę pomagał.', 7 * 60, undefined, '**Pomocny:** 2, bo wskazuje konkretny problem i jego skutek.\n**Niepomocne:** 1, bo nie podaje powodu; 3, bo opiera się wyłącznie na upodobaniu autora.\n\nNp. „Temat jest ciekawy, ale dodaj przykład, który wyjaśni najtrudniejsze pojęcie”.'),
      slideTask('Z2', 'Dopisz do opowiadania krótkie zakończenie z punktu widzenia **syna**, czyli narratora-bohatera. Napisz **3 zdania**.\n\nUżyj dwóch epitetów opisujących bazar albo przechodniów oraz zdania zaczynającego się od **„Zrozumiałem, że...”**.', 7 * 60, 'narrator', 'Np. „Patrzyłem na gwarny bazar i surowe twarze przechodniów. Zrozumiałem, że nie zadowolimy wszystkich. Od tej pory chciałem słuchać rad, ale decyzje podejmować po namyśle.”'),
      slideNote('Warto być sobą', '- Nie da się zadowolić wszystkich - każdy ma inne zdanie.\n- Fakt można sprawdzić, opinia to czyjeś zdanie.\n- Pomocna uwaga jest konkretna i życzliwa.'),
    ],
  },
  {
    title: '9-10. Dzień tematyczny: Międzynarodowy Dzień Kropki',
    topic: 'Kreatywność rośnie od pierwszej próby',
    textbookPage: 33,
    notebookNote: [
      '## Najważniejsze',
      '- Międzynarodowy Dzień Kropki obchodzimy **15 września**.',
      '- **Kreatywność** to tworzenie nowych pomysłów.', '',
      '## O czym były teksty',
      'Vashti zaczęła od jednej kropki, uwierzyła w siebie, a potem tak samo zachęciła chłopca. **Wielkie rzeczy zaczynają się od małej próby.**',
    ].join('\n'),
    questions: [
      { text: 'Kiedy obchodzimy Międzynarodowy Dzień Kropki?', answer: '15 września.' },
      { text: 'Dlaczego Vashti narysowała pierwszą kropkę?', answer: 'Nie wierzyła, że potrafi rysować, a nauczycielka zachęciła ją, by postawiła znak i sprawdziła, co się stanie.' },
      { text: 'Co zmieniło nastawienie Vashti?', answer: 'Nauczycielka oprawiła i powiesiła jej podpisaną pracę, dzięki czemu Vashti poczuła, że warto próbować dalej.' },
      { text: 'Jak Vashti pomogła chłopcu na wystawie?', answer: 'Poprosiła go, by narysował kreskę, a potem podpisał swoją pracę.' },
      { text: 'Co to jest kreatywność?', answer: 'Tworzenie nowych pomysłów albo nowych sposobów wykorzystania znanych rzeczy.' },
    ],
    makeSlides: (previousSetId) => [
      slideTopic('Międzynarodowy Dzień Kropki'),
      ...recap(previousSetId),
      slideRead('Otwieramy podręcznik', 33, 36, 'Czytamy teksty o Dniu Kropki, historię Vashti oraz krótkie utwory o kresce i pomyśle. Zwracamy uwagę na moment, w którym bohaterowie zaczynają wierzyć we własne możliwości.', 24 * 60),
      slideText('Przypomnienie: pomysł potrzebuje kolejnej próby', 'Z wcześniejszych lekcji pamiętasz **świat przedstawiony**, **narratora** i **epitet**. Teraz użyjesz ich, by rozwinąć prosty znak w krótki tekst.\n\nPodczas czytania sprawdź, co uruchomiło zmianę u Vashti i jak dziewczynka przekazała tę samą zachętę dalej.', 'opowiadanie'),
      slideTask('Z1', 'Jedna kropka staje się początkiem historii. Napisz **4 zdania** jako narrator-bohater.\n\nW tekście muszą pojawić się: miejsce, niespodziewane wydarzenie i dwa epitety. Ostatnie zdanie ma pokazać, w co zmieniła się kropka.', 8 * 60, 'opowiadanie', 'Np. „Na ciemnym ekranie zobaczyłem małą czerwoną kropkę. Dotknąłem jej i usłyszałem trzask. Nagle cały pokój zniknął. Kropka zmieniła się w planetę, na której właśnie wylądowałem.”'),
      slideTask('Z2', 'Dwie osoby komentują rysunek kolegi:\n\n**A.** „Ładne”.\n**B.** „Podoba mi się, jak z jednej kreski zrobiłeś ruch smoka. Co narysujesz w następnej scenie?”\n\nNapisz, który komentarz lepiej rozwija kreatywność i dlaczego. Potem ułóż własny komentarz, który zawiera **konkretne spostrzeżenie** i **pytanie otwierające następny krok**.', 6 * 60, undefined, 'Komentarz B pomaga bardziej, bo wskazuje konkretny element pracy i zachęca do dalszego tworzenia. Np. „Ciekawie połączyłaś dwa kolory w tle. Jak zmieni się obraz, jeśli dodasz trzeci?”'),
      slideNote('Dzień Kropki', '- Międzynarodowy Dzień Kropki obchodzimy 15 września.\n- Kreatywność to tworzenie nowych pomysłów.\n- Zaczynamy od małego znaku i próbujemy dalej.'),
    ],
  },
  {
    // Tematy 11 i 12-13 z podrecznika scalone w jedna prezentacje na dwie
    // godziny (Bartek 2026-09-24): kolo z poprzedniej lekcji -> ramka z s. 37 -> filmik z 4 zadaniami ->
    // kolo fortuny z odpowiedziami z filmu -> notatka w 4 punktach -> zadania
    // ze screenow podrecznika, kazde podpiete pod punkt notatki.
    title: '11-13. Czas na czasownik',
    topic: 'Czasownik - czynności, stany, odmiana i formy nieosobowe',
    textbookPage: 37,
    notebookNote: [
      '## Czasownik',
      '1. **Czasownik** nazywa **czynności** (co robi? - czyta) i **stany** (co się z nim dzieje? - śpi).',
      '2. **„Nie”** z czasownikami piszemy **oddzielnie**: nie wiem, nie umiem.',
      '3. Czasownik odmienia się przez **osoby, liczby, czasy i rodzaje**: zrobiłam - 1. osoba, liczba pojedyncza, czas przeszły, rodzaj żeński.',
      '4. **Formy nieosobowe** - bezokolicznik (czytać, piec) i formy na **-no, -to** (zrobiono, umyto). Nie określamy w nich osoby, liczby ani rodzaju.',
    ].join('\n'),
    // Pytania do kola po filmie = cztery zadania z filmiku (czasownik-film3).
    questions: [
      { text: 'Które słowo to czasownik: wysoki, skacze, kot, wesoło?', answer: 'B - skacze.' },
      { text: 'Dopisz „nie” do słowa „biegnę”.', answer: 'nie biegnę - osobno.' },
      { text: '„Gramy” - która osoba i liczba?', answer: 'A - 1. osoba, liczba mnoga.' },
      { text: '„Czytam” w czasie przeszłym i przyszłym?', answer: 'czytałem / czytałam; będę czytać / przeczytam.' },
    ],
    makeSlides: (previousSetId, ownSetId) => [
      slideTopic('Czas na czasownik'),
      // Pierwsze kolo (pokaz przenosi je na start) powtarza POPRZEDNIA lekcje;
      // drugie, po filmiku, pyta o zadania z filmu.
      ...recap(previousSetId),
      slideTextbookImage('czytanki:czasownik-ramka-s37.webp', 37, 'Czasownik - przypomnienie'),
      slideVideo('czasownik-film3'),
      // Kolo po filmiku: cztery zadania z filmu, kazde dla jednej wylosowanej osoby.
      ...(ownSetId ? [{ ...slideRecap(ownSetId), questionCount: 4, afterVideo: true }] : []),
      slideNote('Czasownik', '1. Czasownik nazywa czynności (co robi?) i stany (co się z nim dzieje?).\n2. „Nie” z czasownikami piszemy oddzielnie: nie wiem.\n3. Czasownik odmienia się przez osoby, liczby, czasy i rodzaje.\n4. Formy nieosobowe: bezokolicznik (czytać) i formy na -no, -to (zrobiono). Nie mają osoby, liczby ani rodzaju.', 4 * 60),
      // Cwiczymy razem: odmiana przez osoby i liczby, potem czas przeszly z rodzajami.
      { id: newId(), kind: 'cwiczenie', cwiczenieId: 'k4-czasownik-terazniejszy' },
      { id: newId(), kind: 'cwiczenie', cwiczenieId: 'k4-czasownik-przeszly' },
      slideDoZadan('Otwórzcie podręczniki'),
      slideTextbookTask('czytanki:czasownik-s39-zad4.webp', 39, 's.39 zad.4', 'Zadanie 4', 'textbook'),
      slideTextbookTask('czytanki:czasownik-s39-zad5.webp', 39, 's.39 zad.5', 'Zadanie 5', 'textbook', 'Podkreśl w podręczniku'),
      slideTextbookTask('czytanki:czasownik-s41-zad2.webp', 41, 's.41 zad.2', 'Zadanie 2', 'textbook'),
      slideTextbookTask('czytanki:czasownik-s42-zad3.webp', 42, 's.42 zad.3', 'Zadanie 3', 'write-answer', 'Do zeszytu'),
      slideTextbookTask('czytanki:czasownik-s42-zad4.webp', 42, 's.42 zad.4', 'Zadanie 4', 'write-answer', 'Do zeszytu'),
    ],
  },
  {
    title: '14. Czy każda nasza wypowiedź jest zdaniem?',
    topic: 'Zdanie i równoważnik zdania',
    textbookPage: 43,
    notebookNote: [
      '## Wypowiedzenia',
      '**Wypowiedzenie**',
      '- **zdanie** - ma czasownik w formie osobowej: „**Pracujemy** w ogrodzie”,',
      '- **równoważnik zdania** - nie ma czasownika w formie osobowej: „Praca w ogrodzie”.',
    ].join('\n'),
    questions: [
      { text: 'W wypowiedzeniu „Jutro odwiedzimy bibliotekę” wskaż czasownik w formie osobowej. Określ osobę i liczbę.', answer: 'odwiedzimy - 1. osoba liczby mnogiej.' },
      { text: 'Rozpoznaj: „Na boisku cisza” i „Drużyny czekają na gwizdek”. Które to zdanie, a które równoważnik?', answer: '„Na boisku cisza” - równoważnik zdania. „Drużyny czekają na gwizdek” - zdanie, bo zawiera osobową formę „czekają”.' },
      { text: 'Czy wypowiedzenie „Nie otwierać okna!” jest zdaniem? Uzasadnij.', answer: 'Nie. To równoważnik zdania, ponieważ „otwierać” jest bezokolicznikiem, a nie osobową formą czasownika.' },
      { text: 'Zamień równoważnik „Powrót ze szkoły” w zdanie. Wskaż czasownik w formie osobowej.', answer: 'Np. „Wrócę ze szkoły o piętnastej” - czasownik: wrócę.' },
    ],
    makeSlides: (previousSetId, ownSetId) => [
      slideTopic('Czy każda nasza wypowiedź jest zdaniem?'),
      ...recap(previousSetId),
      slideVideo('wypowiedzenia-film1'),
      ...(ownSetId ? [{ ...slideRecap(ownSetId), questionCount: 4, afterVideoPractice: true }] : []),
      {
        ...slideNote('Zdanie i równoważnik zdania', '- Zdanie ma czasownik w formie osobowej: Pracujemy w ogrodzie.\n- Równoważnik zdania go nie ma: Praca w ogrodzie.', 4 * 60),
        diagram: 'wypowiedzenia',
      },
      slideDoZadan('Otwórzcie podręczniki na stronie 45'),
      slideTextbookTask('czytanki:wypowiedzenia-s45-zad2.webp', 45, 's.45 zad.2', 'Zadanie 2', 'textbook'),
      slideTextbookTask('czytanki:wypowiedzenia-s45-zad3.webp', 45, 's.45 zad.3', 'Zadanie 3', 'oral', 'Ustnie'),
      slideTextbookTask('czytanki:wypowiedzenia-s45-zad4.webp', 45, 's.45 zad.4', 'Zadanie 4', 'write-answer', 'Do zeszytu'),
    ],
  },
  {
    title: '15. Tworzymy plan ramowy',
    topic: 'Plan ramowy - najważniejsze wydarzenia po kolei',
    textbookPage: 46,
    notebookNote: [
      '## Plan ramowy',
      '- **najważniejsze wydarzenia** zapisane w punktach, **bez szczegółów**,',
      '- wydarzenia **po kolei**, od początku do końca (kolejność chronologiczna),',
      '- wszystkie punkty w **tej samej formie**, najczęściej **równoważniki zdań**.', '',
      '## Równoważnik zdania',
      'Nie ma czasownika w formie osobowej: „Znalezienie klucza”. Może mieć bezokolicznik (formę nieosobową): „Kupić chleb”.',
      'Zdanie ma czasownik w formie osobowej: „Tomek **znalazł** klucz”.',
    ].join('\n'),
    // Kolo po filmie (plan-ramowy-film1): nowe, podobne zadania - inne niz w filmie.
    questions: [
      { text: 'Plan: 1. Wyjście do kina. 2. Duży kubek popcornu. 3. Oglądanie filmu. 4. Powrót do domu. Który punkt nie pasuje do planu ramowego? Dlaczego?', answer: '2. Duży kubek popcornu - to szczegół (wygląd), a nie wydarzenie.' },
      { text: '„Rozpoczęcie meczu” i „Piłkarze wybiegli na boisko”. Które to zdanie, a które równoważnik zdania?', answer: '„Rozpoczęcie meczu” - równoważnik zdania. „Piłkarze wybiegli na boisko” - zdanie, bo ma czasownik w formie osobowej: wybiegli.' },
      { text: 'Czy „Wrócić do domu przed obiadem” to zdanie? Uzasadnij.', answer: 'Nie, to równoważnik zdania. „Wrócić” to bezokolicznik - forma nieosobowa, nie wiemy, kto ma wrócić.' },
      { text: 'Zamień na punkty planu: „Janek zgubił plecak”. „Woźna oddała mu zgubę”.', answer: 'Np. Zgubienie plecaka. Oddanie zguby przez woźną.' },
      { text: 'Popraw plan: 1. Przyjazd na obóz. 2. Harcerze rozbili namioty. 3. Wieczorne ognisko.', answer: 'Punkt 2 jest zdaniem, a reszta to równoważniki. Poprawka: Rozbicie namiotów.' },
    ],
    // Czytanka -> rozmowa o tekscie -> filmik (plan ramowy + przypomnienie
    // rownowaznika i formy nieosobowej) -> kolo z nowymi zadaniami -> notatka
    // -> zadania 5-6 z podrecznika jako zapas.
    makeSlides: (previousSetId, ownSetId) => [
      slideTopic('Tworzymy plan ramowy'),
      ...recap(previousSetId),
      slideCzytanka('historia-o-akceptacji'),
      slideOralTask(
        'PYT. 1-3',
        'Odpowiadamy wspólnie:\n\n1. Które pojęcie chciał wyjaśnić Bartek?\n2. Jaką definicję podał?\n3. Dlaczego klasa zaczęła się z niego śmiać?',
        '1. Pojęcie „akceptować”.\n2. Według Bartka: wypłacać pieniądze z bankomatu.\n3. Pomylił znaczenie słowa i nieświadomie powiedział coś zabawnego.',
      ),
      slideOralTask(
        'PYT. 4-6',
        'Odpowiadamy wspólnie:\n\n**4.** Jakie uczucia wywołał u Bartka śmiech klasy?\n\n**5.** Jakie było stanowisko pani Temperówki w sprawie zachowania chłopca? Dlaczego?\n\n**6.** Co chciał osiągnąć Miłosz?',
        '4. Bartek poczuł się zawstydzony, upokorzony i zraniony.\n5. Nauczycielka uznała, że celowo przeszkadza i postanowiła wpisać mu uwagę.\n6. Miłosz chciał obronić kolegę i wyjaśnić, że Bartek po prostu się pomylił.',
      ),
      slideVideo('plan-ramowy-film1'),
      ...(ownSetId ? [{ ...slideRecap(ownSetId), questionCount: 5, afterVideoPractice: true }] : []),
      {
        ...slideNote('Plan ramowy', '- Najważniejsze wydarzenia w punktach, bez szczegółów.\n- Po kolei - od początku do końca.\n- Wszystkie punkty w tej samej formie, najczęściej równoważniki zdań.\n- Równoważnik nie ma czasownika w formie osobowej.', 4 * 60),
        diagram: 'planRamowy',
      },
      slideDoZadan('Otwórzcie podręczniki na stronie 49'),
      slideTask('Z5', 'Ułóż wydarzenia we właściwej kolejności. Zapisz w zeszycie same litery.\n\n- **A.** Wsparcie Miłosza przez rodziców i wyrażenie dumy z jego postawy.\n- **B.** Wyjaśnienie przez Bartka znaczenia słowa „akceptacja”.\n- **C.** Próba obrony Bartka przed panią Temperówką.\n- **D.** Decyzja o wpisaniu Bartkowi uwagi za rzekome przeszkadzanie.\n- **E.** Śmiech klasy.\n- **F.** Upór pani Temperówki.\n- **G.** Pytanie o znaczenie słowa „akceptować”.', 5 * 60, undefined, '1. G - pytanie o słowo „akceptować”\n2. B - wyjaśnienie Bartka\n3. E - śmiech klasy\n4. D - decyzja o uwadze\n5. C - próba obrony Bartka\n6. F - upór pani Temperówki\n7. A - wsparcie Miłosza przez rodziców'),
      slideOralTask(
        'Z6',
        'Ustnie przekształć punkty planu z zadania 5 w **zdania**.\n\nDo każdego punktu dodaj czasownik w formie osobowej.\n\nWzór: „Wyjaśnienie Bartka.” → „Bartek **wyjaśnił**, co miał na myśli.”',
        'Np. 1. Pani Temperówka zapytała o znaczenie słowa „akceptować”.\n2. Bartek wyjaśnił to pojęcie.\n3. Klasa zaczęła się śmiać.\n4. Nauczycielka postanowiła wpisać Bartkowi uwagę.\n5. Miłosz próbował obronić kolegę.\n6. Pani Temperówka nie zmieniła zdania.\n7. Rodzice wsparli Miłosza.',
      ),
    ],
  },
  {
    // Podsumowanie rozdzialu jak lekcja 29 w rozdziale II: film ze wszystkiego,
    // kolo z nowymi pytaniami, notatka. Tekst ze s. 50-52 (basn) pomijamy -
    // dzial ma juz swoje czytanki. Do domu zeszyt PDF, potem sprawdzian A-D.
    title: '16. Co już wiesz? Co umiesz?',
    topic: 'Poznajemy siebie i innych - podsumowanie',
    textbookPage: 50,
    teacherPlan: plan(
      ['Co dziś', 'Podsumowanie rozdziału I przed sprawdzianem. Film powtarza wszystkie pojęcia działu: świat przedstawiony i osobę mówiącą, notatkę, głoski i sylaby, epitet, czasownik, zdanie i równoważnik, plan ramowy. Baśń „Książę, który chciał być żabą” (s. 50-52) pomijamy.'],
      ['Przebieg (45 min)', [
        '1. **Temat + koło powtórzeniowe** (5 min) - plan ramowy.',
        '2. **Film „Podsumowanie rozdziału I”** (10 min, 5 zadań do zeszytu).',
        '3. **Koło z nowymi pytaniami** (10 min).',
        '4. **Notatka** (5 min).',
        '5. Do domu: zeszyt powtórzeniowy PDF (link w VULCANIE): https://szkola.klippi.pl/materialy/klasa4-rozdzial1-powtorka.pdf',
        '6. Następna lekcja: sprawdzian (grupy A-D, `node materialy/sprawdzian.mjs klasa4-rozdzial1`).',
      ].join('\n')],
    ),
    notebookNote: [
      '## Tekst',
      '- **Świat przedstawiony**: czas, miejsce, bohaterowie, wydarzenia.',
      '- W opowiadaniu mówi **narrator** (bohater albo obserwator), w wierszu **podmiot liryczny**. **Autor** napisał tekst.', '',
      '## Notatki i wyrazy',
      '- Notatkę dobieramy do celu: **punkty**, **tabela**, **mapa myśli**.',
      '- **Literę** widzimy, **głoskę** słyszymy (sz, cz, ch - dwie litery, jedna głoska). W każdej sylabie jest samogłoska.', '',
      '## Język',
      '- **Epitet** określa rzeczownik: jaki? jaka? jakie? - ciemny las.',
      '- **Czasownik** nazywa czynności i stany, odmienia się przez osoby, liczby, czasy i rodzaje. **„Nie”** z czasownikami piszemy osobno.',
      '- **Zdanie** ma czasownik w formie osobowej, **równoważnik zdania** nie ma.',
      '- **Plan ramowy**: najważniejsze wydarzenia, po kolei, w tej samej formie (równoważniki zdań).',
    ].join('\n'),
    // Kolo po filmie (podsumowanie4-dzial1-film1): nowe pytania, inne niz w filmie.
    questions: [
      { text: 'Wskaż czas, miejsce i bohatera: „W poniedziałek Ola spotkała w parku jeża”.', answer: 'Czas - poniedziałek, miejsce - park, bohaterka - Ola (i jeż).' },
      { text: 'Kto mówi: „Weszliśmy do starego zamku”?', answer: 'Narrator-bohater - mówi o sobie (weszliśmy).' },
      { text: 'Jaką notatkę wybierzesz do porównania kota i psa?', answer: 'Tabelę - porównujemy dwie rzeczy według tych samych cech.' },
      { text: 'Ile liter i ile głosek ma wyraz „szczur”?', answer: '7 liter, 5 głosek (sz, cz to po jednej głosce).' },
      { text: 'Wskaż epitety: „Mały, szary kot spał na miękkiej poduszce”.', answer: 'mały, szary (kot), miękkiej (poduszce).' },
      { text: 'Określ osobę, liczbę, czas i rodzaj: „pobiegł”.', answer: '3. osoba, liczba pojedyncza, czas przeszły, rodzaj męski.' },
      { text: 'Zdanie czy równoważnik: „Nie dotykać eksponatów!”?', answer: 'Równoważnik - dotykać to bezokolicznik, nie forma osobowa.' },
      { text: 'Zamień na punkt planu: „Kuba wygrał konkurs”.', answer: 'np. Wygrana Kuby w konkursie / Zwycięstwo Kuby w konkursie.' },
    ],
    makeSlides: (previousSetId, ownSetId) => [
      slideTopic('Poznajemy siebie i innych - podsumowanie'),
      ...recap(previousSetId),
      slideVideo('podsumowanie4-dzial1-film1'),
      ...(ownSetId ? [{ ...slideRecap(ownSetId), questionCount: 6 }] : []),
      slideNote('Poznajemy siebie i innych - podsumowanie', '**TEKST:** świat przedstawiony - czas, miejsce, bohaterowie, wydarzenia. Opowiadanie - narrator (bohater / obserwator), wiersz - podmiot liryczny.\n**NOTATKI I WYRAZY:** punkty, tabela, mapa myśli. Literę widzimy, głoskę słyszymy; w każdej sylabie samogłoska.\n**JĘZYK:** epitet określa rzeczownik. Czasownik: osoba, liczba, czas, rodzaj; „nie” osobno. Zdanie ma czasownik w formie osobowej, równoważnik nie.\n**PLAN RAMOWY:** najważniejsze wydarzenia, po kolei, w tej samej formie.'),
    ],
  },
];

// Rozdzial II ma wlasny plik (textbook4rozdzial2.ts) w formacie klasy 5,
// lektura „Chłopcy z Placu Broni” tez (lekturaChlopcy.ts, bez stron podrecznika).
// Lekcje wychowawcze (wychowawcze4.ts) to osobna zakladka bez kola - nie wchodza
// w lancuch "kolo z poprzedniej lekcji" (patrz previousSetId nizej), wiec rozdzial IV
// moze stac za nimi i i tak dostaje kolo z lekcji 40.
const ALL_TOPICS: Topic[] = [...TOPICS.map((t) => ({ ...t, dzial: t.dzial ?? ROZDZIAL_1 })), ...ROZDZIAL2_TOPICS, ...LEKTURA_CHLOPCY_TOPICS, ...ROZDZIAL3_TOPICS, ...WYCHOWAWCZE4_TOPICS, ...ROZDZIAL4_TOPICS];

/** Zestaw pytan poprzedniej lekcji polskiego (pomija lekcje wychowawcze). */
function previousSetId(questionSets: QuestionSet[], index: number): string | undefined {
  for (let i = index - 1; i >= 0; i--) if (ALL_TOPICS[i].dzial !== WYCHOWAWCZE) return questionSets[i].id;
  return undefined;
}

export function buildTextbook4(grade: string, classIds: string[]): FreshMaterialsBundle {
  if (grade.toUpperCase() !== 'IV') throw new Error('Podręcznik jest przygotowany dla klasy IV.');
  const questionSets: QuestionSet[] = ALL_TOPICS.map((topic) => ({ id: newId(), name: topic.title, topic: topic.title, classIds, createdAt: new Date().toISOString() }));
  const questions: Question[] = [];
  const lessons: Array<Omit<Lesson, 'id' | 'order'>> = ALL_TOPICS.map((topic, index) => {
    const setId = questionSets[index].id;
    topic.questions.forEach((question, order) => questions.push({ id: newId(), setId, ...question, order }));
    return { grade, title: topic.title, topic: topic.topic, registerTopic: topic.title.replace(/^[\d-]+\.\s*/, ''), materialType: 'textbook', textbookPage: topic.textbookPage || undefined, notebookNote: topic.notebookNote, questionSetId: setId, reviewQuestionSetId: setId, dzial: topic.dzial, teacherPlan: topic.teacherPlan, progress: {}, slides: sameTopicInNote(topic.makeSlides(previousSetId(questionSets, index), setId)) };
  });
  // Klasy, ktore szly w innej kolejnosci (Topic.koloDlaKlas), dostaja w kole pytania z innej lekcji.
  const setIdTematu = (title: string) => questionSets[ALL_TOPICS.findIndex((t) => t.title === title)]?.id;
  const zWyjatkami = lessons.map((l, i) => ({ ...l, slides: zKoloDlaKlas(l.slides, ALL_TOPICS[i], setIdTematu) }));
  return { lessons: zWyjatkami, questionSets, questions };
}

export const TEXTBOOK4_TOPIC_COUNT = ALL_TOPICS.length;

/**
 * Tematy z dawnego, zbyt szerokiego pakietu usuwane przy jego odswiezeniu.
 * Dawniej siedzialy tu tematy 15-16 - dzis sa pelnoprawnymi pozycjami TOPICS,
 * wiec refresh dopasowuje je po tytule zamiast kasowac.
 */
export const RETIRED_TEXTBOOK4_TITLES = new Set<string>([
  // wchloniete przez '11-13. Czas na czasownik' (dawna lekcja 11 aktualizuje
  // sie w miejscu - alias w refreshMaterials.ts)
  '12-13. Misja odmiana! Tajemnice czasownika',
]);

/**
 * Temat w notatce ma byc DOKLADNIE taki jak na slajdzie tematu (kod lekcji
 * dokleja NoteSlideView) - dzieci zapisuja go raz, a nie dwie rozne wersje.
 */
function sameTopicInNote(slides: Slide[]): Slide[] {
  const topicSlide = slides.find((s): s is Extract<Slide, { kind: 'topic' }> => s.kind === 'topic');
  if (!topicSlide?.topic) return slides;
  return slides.map((s) =>
    s.kind === 'note' && s.body.startsWith('**Temat:** ')
      ? { ...s, body: `**Temat:** ${topicSlide.topic}${s.body.slice(s.body.indexOf('\n'))}` }
      : s,
  );
}

function slideTopic(topic: string): Slide {
  return { id: newId(), kind: 'topic', topic, variant: 'write' };
}

function slideRead(title: string, page: number, pageTo: number, body: string, timerSec: number): Slide { return { id: newId(), kind: 'read', title, source: 'Podręcznik', page, pageTo, body, timerSec }; }
function slideText(title: string, body: string, art?: SlideArt): Slide { return { id: newId(), kind: 'text', title, body, art }; }
function slideTask(code: string, body: string, timerSec: number, art?: SlideArt, answerExample?: string): Slide {
  return { id: newId(), kind: 'task', code, body, timerSec, art, answerExample, studentAction: 'write-answer' };
}
function slideOralTask(code: string, body: string, answerExample: string): Slide {
  return { id: newId(), kind: 'task', code, body, answerExample, studentAction: 'oral' };
}
function slideRecap(questionSetId: string): Slide { return { id: newId(), kind: 'recap', questionSetId, mode: 'powtorzeniowe' }; }
/** Notatka zamykajaca lekcje: "Temat: <krotka nazwa>" + kilka linijek do przepisania. */
function slideVideo(videoId: string): Slide { return { id: newId(), kind: 'video', videoId }; }
function slideCzytanka(czytankaId: string): Slide { return { id: newId(), kind: 'czytanka', czytankaId }; }
/** Screen z podrecznika (ramka teorii) z numerem strony nad obrazem. */
function slideTextbookImage(url: string, page: number, title: string): Slide {
  return { id: newId(), kind: 'image', url, page, title, studentAction: 'look' };
}
/** Screen zadania z podrecznika - z kodem, wiec dziala na nim kolo na lekcji (K). */
function slideTextbookTask(url: string, page: number, code: string, title: string, studentAction: StudentAction, studentActionText?: string): Slide {
  return { id: newId(), kind: 'image', url, page, code, title, studentAction, studentActionText };
}
function slideNote(temat: string, body: string, timerSec?: number): Slide {
  return { id: newId(), kind: 'note', title: 'Notatka do zeszytu', body: `**Temat:** ${temat}\n${body}`, timerSec };
}
/** Przejscie do zadan po notatce (lekcje z filmikiem i czytanka). */
function slideDoZadan(subtitle?: string): Slide {
  return { id: newId(), kind: 'title', title: 'Przechodzimy do zadań', subtitle };
}
function recap(questionSetId?: string): Slide[] { return questionSetId ? [slideRecap(questionSetId)] : []; }
