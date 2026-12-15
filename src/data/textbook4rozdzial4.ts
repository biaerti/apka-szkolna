// Klasa 4, rozdzial IV "Nasze korzenie" (GWO "Między nami 4", s. 125-162).
// Mapa stron, plan i scenariusze filmow: docs/klasa4-rozdzial4-nasze-korzenie.md.
//
// Format jak w rozdziale III: temat -> kolo z poprzedniej lekcji -> [zacznijmy,
// czytanka, pytania po czytance] -> film ok. 7-8 min (3 zadania z minuta) ->
// karty "Ćwiczymy razem" -> notatka. Dwa teksty na rozdzial: Chotomska (41)
// i hymn (46), z lektorka (audio-czytanki/, czytanki.ts). Screeny r4-* leza w
// prywatnym buckecie "czytanki" (wyciete z JPG stron multibooka, tmp/gwo/strony), obrazki do pogadanek (ChatGPT,
// docs/klasa4-rozdzial4-obrazki.md) w public/obrazki/klasa4-rozdzial4/.

import { newId } from './id';
import type { Slide, StudentAction } from './types';
import { plan, slideCzytanka, slideNote, slideTextbookImage, slideTextbookTask, slideTopic, slideVideo, type Topic } from './textbook5slides';

export const ROZDZIAL_4 = 'Rozdział IV. Nasze korzenie';

/** Kolo z poprzedniego tematu na start: 3 pytania, 3 osoby. */
function kolo(questionSetId?: string): Slide[] {
  return questionSetId ? [{ id: newId(), kind: 'recap', questionSetId, mode: 'powtorzeniowe', questionCount: 3 }] : [];
}

/** "Ćwiczymy razem" (src/data/cwiczenia4rozdzial4.ts): 2-3 karty po filmie. */
function razem(...ids: string[]): Slide[] {
  return ids.map((cwiczenieId) => ({ id: newId(), kind: 'cwiczenie', cwiczenieId }));
}

/** Screen z podrecznika z prywatnego bucketu. */
function screen(plik: string, page: number, title: string, action: StudentAction = 'look', text?: string): Slide {
  return action === 'look'
    ? slideTextbookImage(`czytanki:${plik}.webp`, page, title)
    : slideTextbookTask(`czytanki:${plik}.webp`, page, `s. ${page} ${title.toLowerCase()}`, title, action, text);
}

/** Model „Mapa legend” (public/prezentacje/mapa-legend.html) - tylko kroki tej lekcji. */
function mapa(od: number, ile: number, title: string): Slide {
  return { id: newId(), kind: 'embed', url: `/prezentacje/mapa-legend.html?od=${od}&do=${od + ile - 1}`, title };
}

/** Plansza do pogadanki (obrazek z ChatGPT, bez napisow): pytanie w tytule. */
function plansza(plik: string, title: string, caption?: string): Slide {
  return { id: newId(), kind: 'image', url: `/obrazki/klasa4-rozdzial4/${plik}.webp`, title, caption, studentAction: 'oral' };
}

/** Pytania do klasy zaraz po czytance - wchodza po kolei strzalka. */
function poCzytance(title: string, pytania: string[]): Slide {
  return { id: newId(), kind: 'text', title, body: pytania.map((p) => `- ${p}`).join('\n'), studentAction: 'oral', krokowo: true };
}

function przebieg(kroki: string[]): string {
  return kroki.map((k, i) => `${i + 1}. ${k}`).join('\n');
}

export const ROZDZIAL4_TOPICS: Topic[] = [
  {
    title: '41. Legendarne początki naszego państwa',
    dzial: ROZDZIAL_4,
    topic: 'Legenda',
    textbookPage: 126,
    teacherPlan: plan(
      ['Co dziś', 'Pierwsza lekcja rozdziału IV i pierwsza z dwóch z tekstem: Wanda Chotomska, „Legenda o Lechu, Czechu i Rusie” (s. 127-129). Czytanka z lektorką (6:14) i podświetlaniem tekstu. Potem film: czym jest legenda, elementy realistyczne, fantastyczne i historyczne, legenda a baśń, znaczenia słowa „legenda”.'],
      ['Po lekcji uczeń', [
        '- wyjaśnia, czym jest legenda,',
        '- odróżnia w legendzie elementy realistyczne, fantastyczne i historyczne,',
        '- odróżnia legendę od baśni,',
        '- zna kilka znaczeń słowa „legenda”.',
      ].join('\n')],
      ['Przebieg (45 min)', przebieg([
        '**Temat + koło** (5 min) - 3 pytania z poprzedniej lekcji, 3 osoby.',
        '**Gród** (3 min) - plansza: co widzicie? Jak mieszkali dawni Słowianie, czym się zajmowali, jak się bronili?',
        '**Zacznijmy od... s. 126** (3 min) - wierzenia: Perun, Weles. Potem **model „Mapa legend”** (3 kroki strzałką: plemiona, Polanie, Gniezno; mapą można obracać myszą, „Z góry” pokazuje całość). Które plemię mieszkało koło Gniezna?',
        '**Czytanka „Legenda o Lechu, Czechu i Rusie”** (6 min z lektorką, s. 127-129) - trudne słowa z przypisów wyjaśniamy po drodze (knieja, gniady, gród, kniaź, kronika).',
        '**Pytania po czytance** (4 min) - ustnie, pytania wchodzą strzałką. Na koniec plansza z orlim gniazdem.',
        '**Film** „Legenda” (7:10) - przy zadaniu jest minuta, w razie potrzeby zatrzymaj film.',
        '**Ćwiczymy razem** (reszta lekcji): „Jaki to element legendy?”, „Legenda czy baśń?”, „Które znaczenie słowa legenda?”. Koło (K) losuje osobę do każdego przykładu.',
        '**Notatka** (4 min) na sam koniec.',
      ])],
      ['Jak wyjaśnić', [
        '- Legenda przechodziła z ust do ust, z pokolenia na pokolenie - każdy coś dodał, dlatego są różne wersje.',
        '- Legenda miesza prawdę z fantazją: prawdziwe miejsca i postacie (Gniezno, Mieszko) obok cudów (koń, który nie myli drogi, krzewy, które się kłaniają).',
        '- Często tłumaczy, skąd coś się wzięło: nazwa miasta (Gniezno - gniazdo), godło (biały orzeł).',
        '- Legenda dzieje się w prawdziwym miejscu, baśń „za górami, za lasami”.',
      ].join('\n')],
      ['Odpowiedzi', [
        '- **Pytania po czytance:** 1. W słowiańskiej osadzie w wielkiej puszczy; święte były dąb, źródło spod dębu i biały koń. 2. Topory (do walki i pracy) i skórzane sakiewki z tajnym znakiem. 3. Białe pióro; na polanie znalazł takie samo pióro, a na wielkim dębie gniazdo, nad którym krążył biały orzeł. 4. Od gniazda orła albo od słowa kniaź (książę): Gniezno - kniezno - gród kniazia.',
        '- **Zacznijmy od:** Polanie mieszkali w okolicach Gniezna i Poznania, z czasem zaczęli przewodzić innym plemionom.',
      ].join('\n')],
    ),
    questions: [
      { text: 'Czym jest legenda?', answer: 'Dawna opowieść przekazywana z pokolenia na pokolenie o ważnych miejscach, bohaterach i wydarzeniach; prawda miesza się w niej z fantazją.' },
      { text: 'Jaki to element legendy: „smok zieje ogniem”?', answer: 'fantastyczny - nie mógł się zdarzyć naprawdę' },
      { text: 'Jaki to element legendy: „akcja dzieje się w Gdańsku”?', answer: 'historyczny - prawdziwe miejsce' },
      { text: 'Jaki to element legendy: „pasterz pasie owce”?', answer: 'realistyczny - mogło się zdarzyć' },
      { text: 'Czym legenda różni się od baśni?', answer: 'Legenda dzieje się w prawdziwym miejscu i często wyjaśnia, skąd coś się wzięło; baśń dzieje się „za górami, za lasami”.' },
      { text: 'Co znaczy „legenda” w zdaniu: „Sprawdź w legendzie, co oznacza ten znak na mapie”?', answer: 'objaśnienie znaków na mapie' },
      { text: 'Skąd według legendy wzięła się nazwa Gniezna?', answer: 'Od gniazda białego orła (albo od słowa kniaź).' },
    ],
    makeSlides: (previousSetId) => [
      slideTopic('Legendarne początki naszego państwa'),
      ...kolo(previousSetId),
      plansza('41a-grod', 'Jak żyli dawni Słowianie?', 'Co widzicie? Jak mieszkali, czym się zajmowali, jak się bronili?'),
      screen('r4-s126-zacznij', 126, 'Zacznijmy od...', 'oral', 'Ustnie'),
      mapa(1, 3, 'Mapa legend: plemiona, Polanie, Gniezno'),
      slideCzytanka('legenda-o-lechu'),
      poCzytance('Porozmawiajmy o legendzie', [
        'Gdzie mieszkali bracia? Co w ich osadzie było święte?',
        'Co dostali od kapłanów, zanim ruszyli w drogę?',
        'Jaki znak był w sakiewce Lecha? Gdzie go znalazł?',
        'Skąd mogła się wziąć nazwa Gniezno?',
      ]),
      plansza('41b-orle-gniazdo', 'Tu zostanę!', 'Lech i orle gniazdo. Skąd się wziął biały orzeł w godle?'),
      slideVideo('legenda-film1'),
      ...razem('k4-legenda-elementy', 'k4-legenda-czy-basn', 'k4-legenda-znaczenia'),
      slideNote('Legenda', '**Legenda** to dawna opowieść przekazywana z pokolenia na pokolenie. Opowiada o ważnych miejscach, bohaterach i wydarzeniach, a prawda miesza się w niej z fantazją.\nElementy legendy: **realistyczne** (mogły się zdarzyć), **fantastyczne** (nie mogły się zdarzyć), **historyczne** (prawdziwe miejsca, osoby, wydarzenia).'),
    ],
  },
  {
    title: '42. Polska gościnność w domu Piasta',
    dzial: ROZDZIAL_4,
    topic: 'Komiks i plan wydarzeń',
    textbookPage: 132,
    teacherPlan: plan(
      ['Co dziś', '„Legenda o Piaście” jako komiks (s. 132-136): czytamy go razem z projektora, kadr po kadrze. Potem film: części komiksu (kadr, dymek, chmurka, ramka narratora, wyrazy dźwiękowe) i plan wydarzeń jednolity - same zdania albo same równoważniki.'],
      ['Po lekcji uczeń', [
        '- wymienia elementy komiksu i wie, do czego służą,',
        '- odróżnia zdanie od równoważnika zdania w planie,',
        '- układa plan wydarzeń w jednolity sposób,',
        '- wyjaśnia przysłowie „Gość w dom, Bóg w dom”.',
      ].join('\n')],
      ['Przebieg (45 min)', przebieg([
        '**Temat + koło** (5 min) - 3 pytania z lekcji 41.',
        '**Zacznijmy od... s. 132** (3 min) - cechy dobrego władcy, zapisz kilka na tablicy, wrócimy do nich po komiksie.',
        '**Mapa legend** (2 min) - krok „Kruszwica”: gdzie leży gród Popiela.',
        '**Komiks s. 132-136** (8 min) - kadry na projektorze, czytają chętni z podziałem na role (narrator, Popiel, Piast, wędrowcy).',
        '**Pytania po komiksie** (4 min) - ustnie, strzałką.',
        '**Ramka „komiks” s. 137** (2 min) - tekst narratora, słowa i myśli bohatera, dźwięki, ruch.',
        '**Film** „Komiks i plan wydarzeń” (6:53) - przy zadaniu jest minuta, w razie potrzeby zatrzymaj film.',
        '**Ćwiczymy razem**: „Co to jest w komiksie?”, „Zdanie czy równoważnik?”.',
        '**Notatka** (4 min) na koniec.',
      ])],
      ['Jak wyjaśnić', [
        '- Komiks opowiada obrazkami, a tekstu jest mało: to, co w opowiadaniu robi narrator, w komiksie robi rysunek.',
        '- Dymek ma ogonek do tego, kto mówi. Chmurka z kółeczkami - bohater tylko myśli. Ramka narratora (prostokąt) mówi, gdzie i kiedy.',
        '- Plan jednolity: wszystkie punkty tak samo. Zdanie ma czasownik (Piast przyjmuje gości), równoważnik nie ma (Przyjęcie gości).',
      ].join('\n')],
      ['Odpowiedzi', [
        '- **Pytania po komiksie:** 1. Popiel ich przegonił, kazał wyrzucić z grodu. 2. Przyjęli ich na postrzyżyny syna, choć sami mieli niewiele. 3. Jedzenia i picia nie ubywało, choć wszyscy jedli. 4. Bo był dobry i gościnny, a goście okazali się niezwykli; po śmierci Popiela ludzie wybrali Piasta.',
        '- **Zacznijmy od:** sprawiedliwy, mądry, dba o ludzi, gościnny, odważny.',
      ].join('\n')],
    ),
    questions: [
      { text: 'Czym jest komiks?', answer: 'Historia opowiedziana obrazkami i krótkimi tekstami w dymkach.' },
      { text: 'Co pokazuje w komiksie chmurka z kółeczkami?', answer: 'myśli bohatera' },
      { text: 'Do czego służy ramka narratora w komiksie?', answer: 'Mówi, gdzie i kiedy dzieje się akcja, opisuje to, czego nie widać na obrazku.' },
      { text: 'Zdanie czy równoważnik: „Ucieczka psa ze schroniska.”?', answer: 'równoważnik zdania - nie ma czasownika' },
      { text: 'Zamień na równoważnik: „Tomek wygrywa konkurs.”', answer: 'Wygrana Tomka w konkursie.' },
      { text: 'Co znaczy przysłowie „Gość w dom, Bóg w dom”?', answer: 'Gościa trzeba przyjąć z szacunkiem i serdecznie, jak kogoś bardzo ważnego.' },
      { text: 'Kto według legendy został władcą po Popielu?', answer: 'Piast, ubogi i gościnny kołodziej' },
    ],
    makeSlides: (previousSetId) => [
      slideTopic('Polska gościnność w domu Piasta'),
      ...kolo(previousSetId),
      screen('r4-s132-zacznij', 132, 'Zacznijmy od...', 'oral', 'Ustnie'),
      mapa(4, 1, 'Mapa legend: Kruszwica'),
      screen('r4-s132-komiks', 132, '„Legenda o Piaście” - komiks'),
      screen('r4-s133-komiks-1', 133, '„Legenda o Piaście”'),
      screen('r4-s133-komiks-2', 133, '„Legenda o Piaście”'),
      screen('r4-s134-komiks-1', 134, '„Legenda o Piaście”'),
      screen('r4-s134-komiks-2', 134, '„Legenda o Piaście”'),
      screen('r4-s135-komiks-1', 135, '„Legenda o Piaście”'),
      screen('r4-s135-komiks-2', 135, '„Legenda o Piaście”'),
      screen('r4-s136-komiks-1', 136, '„Legenda o Piaście”'),
      screen('r4-s136-komiks-2', 136, '„Legenda o Piaście” (koniec)'),
      poCzytance('Porozmawiajmy o komiksie', [
        'Jak Popiel potraktował wędrowców?',
        'Co zrobili Piast i Rzepicha, gdy wędrowcy przyszli do ich chaty?',
        'Co niezwykłego stało się podczas uczty?',
        'Dlaczego to Piast został nowym władcą? Czy miał cechy, które wypisaliśmy na początku?',
      ]),
      screen('r4-s137-ramka', 137, 'Komiks'),
      slideVideo('komiks-film1'),
      ...razem('k4-komiks-co-to', 'k4-plan-zdanie-rownowaznik'),
      slideNote('Komiks i plan wydarzeń', '**Komiks** to historia opowiedziana obrazkami i krótkimi tekstami. Jeden obrazek to **kadr**. Słowa bohatera są w **dymku**, myśli w **chmurce**, a **ramka narratora** mówi, gdzie i kiedy dzieje się akcja. Są też **wyrazy dźwiękowe** (BUM!).\n**Plan wydarzeń** zapisujemy jednolicie: same **zdania** (Piast przyjmuje gości.) albo same **równoważniki** (Przyjęcie gości.).'),
    ],
  },
  {
    title: '43. Jak powstała stolica Polski?',
    dzial: ROZDZIAL_4,
    topic: 'Przyczyna i skutek',
    textbookPage: 139,
    teacherPlan: plan(
      ['Co dziś', 'Legenda o Warsie i Sawie (opowiada ją film, w podręczniku s. 139-140 dla chętnych do domu). Z legendy wyciągamy język: przyczyna i skutek, łączniki bo, ponieważ, więc, dlatego i przecinek przed nimi.'],
      ['Po lekcji uczeń', [
        '- odróżnia przyczynę od skutku,',
        '- łączy je słowami bo, ponieważ, więc, dlatego,',
        '- stawia przecinek przed tymi słowami,',
        '- opowiada, skąd według legendy wzięła się nazwa Warszawy.',
      ].join('\n')],
      ['Przebieg (45 min)', przebieg([
        '**Temat + koło** (5 min) - 3 pytania z lekcji 42.',
        '**Osada nad Wisłą** (3 min) - plansza: kto tu mieszka, czym się zajmuje? Czy z takiej osady może wyrosnąć stolica?',
        '**Zacznijmy od... s. 139** (4 min) - chętni opowiadają w pięciu zdaniach legendę o Lechu albo o Piaście.',
        '**Mapa legend** (2 min) - krok „Warszawa”, przeczytaj opis.',
        '**Waga Sawy s. 141** (3 min) - co zyskała, co straciła? Krótko, w parach.',
        '**Film** „Przyczyna i skutek” (6:27) - przy zadaniu jest minuta.',
        '**Ćwiczymy razem**: „Bo czy więc?”, „Co jest na początku zdania?”.',
        '**Notatka** (4 min) na koniec.',
      ])],
      ['Jak wyjaśnić', [
        '- Przyczyna odpowiada na pytanie „dlaczego?”, skutek na „co z tego wynikło?”. Jak domino: pierwsza kostka przewraca drugą.',
        '- **bo, ponieważ** - najpierw skutek, potem przyczyna (Płaczę, bo boli mnie ząb).',
        '- **więc, dlatego** - najpierw przyczyna, potem skutek (Boli mnie ząb, więc płaczę).',
        '- Przed wszystkimi czterema stawiamy przecinek.',
      ].join('\n')],
      ['Odpowiedzi', '- **Waga Sawy:** zyskała miłość, rodzinę, życie na lądzie; straciła ogon, siostry syreny, morze.'],
    ),
    questions: [
      { text: 'Na jakie pytanie odpowiada przyczyna?', answer: 'dlaczego? (dlaczego coś się stało)' },
      { text: 'Wskaż skutek: „Zaspałem, więc spóźniłem się na autobus.”', answer: 'spóźniłem się na autobus' },
      { text: 'Bo czy więc: „Było ślisko, ... Ania upadła.”?', answer: 'więc - po nim jest skutek' },
      { text: 'Bo czy więc: „Ania upadła, ... było ślisko.”?', answer: 'bo - po nim jest przyczyna' },
      { text: 'Gdzie postawisz przecinek: „Zostałem w domu ponieważ padało.”?', answer: 'przed „ponieważ”: Zostałem w domu, ponieważ padało.' },
      { text: 'Skąd według legendy wzięła się nazwa Warszawy?', answer: 'Od imion rybaka Warsa i syreny Sawy.' },
    ],
    makeSlides: (previousSetId) => [
      slideTopic('Jak powstała stolica Polski?'),
      ...kolo(previousSetId),
      plansza('43a-osada-nad-wisla', 'Osada nad Wisłą', 'Kto tu mieszka? Czym się zajmuje? Czy z takiej osady może wyrosnąć stolica?'),
      screen('r4-s139-zacznij', 139, 'Zacznijmy od...', 'oral', 'Ustnie'),
      mapa(5, 1, 'Mapa legend: Warszawa'),
      screen('r4-s141-waga', 141, 'Co zyskała, a co straciła Sawa?', 'oral', 'W parach'),
      slideVideo('przyczyna-skutek-film1'),
      ...razem('k4-bo-czy-wiec', 'k4-przyczyna-czy-skutek'),
      slideNote('Przyczyna i skutek', '**Przyczyna** - dlaczego coś się stało. **Skutek** - co z tego wynikło.\n**bo, ponieważ** - najpierw skutek, potem przyczyna: Płaczę, bo boli mnie ząb.\n**więc, dlatego** - najpierw przyczyna, potem skutek: Boli mnie ząb, więc płaczę.\nPrzed **bo, ponieważ, więc, dlatego** stawiamy **przecinek**.'),
    ],
  },
  {
    title: '44. Skąd się wzięły nazwy? Dawne słowa',
    dzial: ROZDZIAL_4,
    topic: 'Nazwy miast i dawne słowa',
    // Lekcja spoza podrecznika - strona miedzy 43 a 45, zeby lista trzymala kolejnosc stron.
    textbookPage: 141,
    teacherPlan: plan(
      ['Co dziś', 'Lekcja językowa bez tekstu: skąd się biorą nazwy miast (z legend i od zwykłych słów) i co znaczą dawne słowa z legend. Wracamy do zdania Chotomskiej, że w słowach kryją się tajemnice przeszłości (s. 129).'],
      ['Po lekcji uczeń', [
        '- wyjaśnia, skąd według legend wzięły się nazwy Gniezna, Warszawy i Krakowa,',
        '- odnajduje zwykłe słowo w nazwie miejscowości,',
        '- rozumie kilka dawnych słów (gród, kniaź, puszcza, bartnik, kołodziej, kmieć, jeno, pono),',
        '- szuka znaczenia dawnego słowa w rodzinie wyrazów.',
      ].join('\n')],
      ['Przebieg (45 min)', przebieg([
        '**Temat + koło** (5 min) - 3 pytania z lekcji 43.',
        '**Kto to jest?** (4 min) - plansza z czterema dawnymi zawodami. Co robią? Jak ich nazwiemy dziś?',
        '**Mapa legend** (3 min) - kroki „Legendy na mapie” i „Dziś”: które nazwy miast wzięły się z legend?',
        '**Nasza okolica** (3 min) - skąd może pochodzić nazwa naszej dzielnicy albo ulicy?',
        '**Film** „Skąd się wzięły nazwy?” (6:09) - przy zadaniu jest minuta.',
        '**Ćwiczymy razem**: „Jak to powiemy dzisiaj?”, „Jakie słowo kryje się w nazwie?”.',
        '**Notatka** (4 min) na koniec.',
      ])],
      ['Jak wyjaśnić', [
        '- Nazwy miast biorą się z imion (Kraków - gród Kraka), ze słów opisujących miejsce (Białystok - biały stok) albo z zajęć ludzi (Rybnik - ryby).',
        '- Gdy mówimy o nazwie z legendy, dodajemy „według legendy” - uczeni często mają inne wyjaśnienie.',
        '- Dawne słowo zgadniemy po rodzinie wyrazów: bartnik - barć, kołodziej - koło, gród - ogrodzenie.',
      ].join('\n')],
      ['Odpowiedzi', '- **Plansza:** 1. bartnik (zbiera miód dzikich pszczół w barci), 2. kołodziej (robi koła do wozów), 3. rybak, 4. kmieć (rolnik orze pole radłem).'],
    ),
    questions: [
      { text: 'Od czego według legendy pochodzi nazwa Krakowa?', answer: 'od imienia księcia Kraka (gród Kraka)' },
      { text: 'Kim był bartnik?', answer: 'Zbierał miód dzikich pszczół z barci, czyli dziupli w drzewach.' },
      { text: 'Co to jest gród?', answer: 'dawna osada otoczona wałem i drewnianym ogrodzeniem' },
      { text: 'Jak powiemy dziś: „jeno”?', answer: 'tylko' },
      { text: 'Jakie słowo kryje się w nazwie Lipno?', answer: 'lipa (drzewo)' },
      { text: 'Kim był kołodziej?', answer: 'rzemieślnikiem, który robił koła do wozów' },
    ],
    makeSlides: (previousSetId) => [
      slideTopic('Skąd się wzięły nazwy? Dawne słowa'),
      ...kolo(previousSetId),
      plansza('44a-dawne-zawody', 'Kto to jest?', 'Co robią ci ludzie? Jak dziś nazwiemy ich zawody?'),
      mapa(7, 2, 'Mapa legend: legendy i miasta dziś'),
      slideVideo('nazwy-film1'),
      ...razem('k4-dawne-slowa', 'k4-nazwa-ukryte-slowo'),
      slideNote('Nazwy miast i dawne słowa', 'Nazwy miast biorą się z **imion** (według legendy: Kraków - Krak, Warszawa - Wars i Sawa), ze **słów opisujących miejsce** (Białystok - biały stok) albo z **zajęć ludzi** (Rybnik - ryby).\nDawne słowa: **gród** - osada z wałem, **kniaź** - książę, **puszcza** - wielki las, **bartnik** - zbierał miód, **kołodziej** - robił koła, **kmieć** - rolnik, **jeno** - tylko, **pono** - podobno.'),
    ],
  },
  {
    title: '45. Polska - mój dom, moja ojczyzna',
    dzial: ROZDZIAL_4,
    topic: 'Symbole narodowe i patriota',
    textbookPage: 142,
    teacherPlan: plan(
      ['Co dziś', 'Symbole narodowe (flaga, godło, hymn) i kim jest patriota - dawniej i dziś. Łączymy dwa tematy z podręcznika (s. 142-144 i 148-149). Wierszy Słonimskiego i Rusinka nie czytamy.'],
      ['Po lekcji uczeń', [
        '- wymienia trzy symbole narodowe i opisuje je,',
        '- wie, co oznaczają biel i czerwień,',
        '- wie, jak zachować się wobec symboli narodowych,',
        '- wyjaśnia, kim jest patriota i jak może nim być dziś.',
      ].join('\n')],
      ['Przebieg (45 min)', przebieg([
        '**Temat + koło** (5 min) - 3 pytania z lekcji 44.',
        '**Święto w szkole** (3 min) - plansza: co to za uroczystość, jakie symbole widać, jak zachowują się uczniowie?',
        '**Zacznijmy od... s. 142** (3 min) - co zachęci turystów do przyjazdu do Polski? Schemat na tablicy.',
        '**Symbole narodowe s. 142-143** (5 min) - ramka i „Czy wiesz, że...”: symbole innych krajów.',
        '**Zacznijmy od... s. 148** (3 min) - pytania Bełzy: kto ty jesteś, jaki znak twój... Kto zna odpowiedzi?',
        '**Patriota s. 144** (1 min) - ramka.',
        '**Film** „Symbole narodowe i patriota” (6:40) - przy zadaniu jest minuta.',
        '**Ćwiczymy razem**: „Flaga, godło czy hymn?”, „Prawda czy fałsz?”.',
        '**Notatka** (4 min) na koniec.',
      ])],
      ['Jak wyjaśnić', [
        '- Flaga: biały pas na górze, czerwony na dole. Biel - czystość i dobro, czerwień - odwaga i krew przelana za ojczyznę.',
        '- Godło: biały orzeł w złotej koronie na czerwonym tle (nawiązanie do legendy o Lechu).',
        '- Hymn: „Mazurek Dąbrowskiego”, śpiewamy na stojąco, w ciszy, nic nie jemy.',
        '- Patriota dawniej walczył o wolność, dziś dba o kraj na co dzień: o przyrodę, język, pamięć, innych ludzi.',
      ].join('\n')],
      ['Odpowiedzi', '- **Bełza:** Kto ty jesteś? Polak mały. Jaki znak twój? Orzeł biały. Gdzie ty mieszkasz? Między swemi. W jakim kraju? W polskiej ziemi.'],
    ),
    questions: [
      { text: 'Wymień trzy symbole narodowe Polski.', answer: 'flaga, godło, hymn' },
      { text: 'Jak wygląda godło Polski?', answer: 'biały orzeł w złotej koronie na czerwonym tle' },
      { text: 'Co oznacza kolor biały na fladze?', answer: 'czystość, dobro, uczciwość' },
      { text: 'Jak zachowujemy się, gdy gra hymn?', answer: 'Stoimy prosto, w ciszy, nie jemy, nie rozmawiamy, zdejmujemy czapkę.' },
      { text: 'Kim jest patriota?', answer: 'Kimś, kto kocha ojczyznę i jest gotów wiele dla niej zrobić.' },
      { text: 'Podaj jeden sposób na bycie patriotą dziś.', answer: 'np. dbam o przyrodę, mówię poprawnie po polsku, znam historię swojej okolicy, pomagam innym' },
    ],
    makeSlides: (previousSetId) => [
      slideTopic('Polska - mój dom, moja ojczyzna'),
      ...kolo(previousSetId),
      plansza('45a-swieto-w-szkole', 'Kiedy widzimy symbole narodowe?', 'Co to za uroczystość? Jakie symbole widzicie? Jak zachowują się uczniowie?'),
      screen('r4-s142-zacznij', 142, 'Zacznijmy od...', 'oral', 'Ustnie'),
      screen('r4-s142-symbole', 142, 'Symbole narodowe'),
      screen('r4-s143-czy-wiesz', 143, 'Czy wiesz, że...'),
      screen('r4-s148-zacznij', 148, 'Kto ty jesteś?', 'oral', 'Ustnie'),
      screen('r4-s144-patriota', 144, 'Patriota'),
      slideVideo('symbole-patriota-film1'),
      ...razem('k4-symbole-ktory', 'k4-symbole-pf'),
      slideNote('Symbole narodowe i patriota', 'Symbole narodowe Polski: **flaga** (biały pas na górze, czerwony na dole), **godło** (biały orzeł w złotej koronie na czerwonym tle), **hymn** („Mazurek Dąbrowskiego”).\nBiel oznacza czystość i dobro, czerwień - odwagę i krew przelaną za ojczyznę.\n**Patriota** to ktoś, kto kocha swoją ojczyznę i jest gotów wiele dla niej zrobić. Dziś patriota dba o kraj na co dzień.'),
    ],
  },
  {
    title: '46. Do hymnu! O czym pisał Józef Wybicki?',
    dzial: ROZDZIAL_4,
    topic: 'Wers, strofa, rym, refren',
    textbookPage: 145,
    teacherPlan: plan(
      ['Co dziś', 'Druga lekcja rozdziału z tekstem: „Mazurek Dąbrowskiego” (s. 146) z lektorką (0:45) i podświetlaniem. Historia hymnu i jak się wtedy zachować, potem film: wers, strofa, rym, refren.'],
      ['Po lekcji uczeń', [
        '- wie, kto i kiedy napisał słowa hymnu,',
        '- wie, jak zachować się podczas hymnu,',
        '- wskazuje w wierszu wers, strofę, rym i refren,',
        '- rozumie dawne formy z hymnu (złączym, przejdziem, jeno, pono).',
      ].join('\n')],
      ['Przebieg (45 min)', przebieg([
        '**Temat + koło** (5 min) - 3 pytania z lekcji 45.',
        '**Zacznijmy od... s. 145** (3 min) - zdjęcia: kiedy śpiewamy hymn, trzy zasady zachowania.',
        '**Legioniści we Włoszech** (3 min) - plansza: kim są, gdzie są, co czują daleko od domu?',
        '**Jak powstał hymn** (2 min) - s. 145.',
        '**Czytanka „Mazurek Dąbrowskiego”** (1 min z lektorką) - potem można zaśpiewać pierwszą zwrotkę i refren na stojąco.',
        '**Pytania po czytance** (4 min) - ustnie, strzałką.',
        '**Ramki s. 147** (2 min) - wers, strofa, rym, refren.',
        '**Film** „Wers, strofa, rym, refren” (6:51) - przy zadaniu jest minuta.',
        '**Ćwiczymy razem**: „Czy to rym?”, „Jak to powiemy dzisiaj?”.',
        '**Notatka** (4 min) na koniec.',
      ])],
      ['Jak wyjaśnić', [
        '- 1797: Polski nie ma na mapie, polscy żołnierze walczą we Włoszech pod dowództwem Dąbrowskiego. Wybicki pisze pieśń, żeby dodać im otuchy. Hymnem jest od 1927 roku.',
        '- Wers - jedna linijka. Strofa (zwrotka) - kilka wersów oddzielonych odstępem. Refren - zwrotka, która się powtarza.',
        '- Rym - podobne końcówki wyrazów, zwykle na końcu wersów (zginęła - wzięła). Gdy zgadza się tylko samogłoska, to też rym, niedokładny (kot - nos).',
      ].join('\n')],
      ['Odpowiedzi', [
        '- **Pytania po czytance:** 1. We Włoszech („z ziemi włoskiej do Polski”). 2. Wisła, Warta, Poznań. 3. Dodaje otuchy: „Jeszcze Polska nie zginęła”, „Szablą odbierzemy”. 4. „Marsz, marsz, Dąbrowski...” - to refren.',
        '- **Hymn:** 4 strofy (zwrotki) po 4 wersy + refren. Rymy: zginęła - wzięła, żyjemy - odbierzemy, Wartę - Bonaparte, Polakami - mamy.',
      ].join('\n')],
    ),
    questions: [
      { text: 'Kto napisał słowa hymnu Polski?', answer: 'Józef Wybicki (w 1797 roku)' },
      { text: 'Od którego roku „Mazurek Dąbrowskiego” jest hymnem Polski?', answer: 'od 1927 roku' },
      { text: 'Co to jest wers?', answer: 'jedna linijka wiersza' },
      { text: 'Co to jest strofa?', answer: 'kilka wersów, które tworzą całość i są oddzielone odstępem (zwrotka)' },
      { text: 'Co to jest refren?', answer: 'zwrotka, która powtarza się w wierszu albo piosence' },
      { text: 'Czy to rym: „morze - może”?', answer: 'tak, podobnie brzmiące końcówki' },
      { text: 'Jak powiemy dziś: „przejdziem”?', answer: 'przejdziemy' },
    ],
    makeSlides: (previousSetId) => [
      slideTopic('Do hymnu! O czym pisał Józef Wybicki?'),
      ...kolo(previousSetId),
      screen('r4-s145-zacznij', 145, 'Zacznijmy od...', 'oral', 'Ustnie'),
      plansza('46a-legionisci-we-wloszech', 'Polscy żołnierze we Włoszech, 1797', 'Kim są ci ludzie? Gdzie są? Co czują daleko od domu?'),
      screen('r4-s145-historia', 145, 'Jak powstał hymn?'),
      slideCzytanka('mazurek-dabrowskiego'),
      poCzytance('Porozmawiajmy o hymnie', [
        'Gdzie byli żołnierze, dla których powstała pieśń? Po czym to poznać w tekście?',
        'Jakie polskie rzeki i miasta pojawiają się w hymnie?',
        'Czy hymn jest smutny, czy dodaje otuchy? Które słowa o tym mówią?',
        'Który fragment powtarza się po każdej zwrotce?',
      ]),
      screen('r4-s147-ramka', 147, 'Wers, strofa, rym'),
      screen('r4-s147-refren', 147, 'Refren'),
      slideVideo('hymn-film1'),
      ...razem('k4-rym-czy-nie', 'k4-hymn-dzis'),
      slideNote('Wers, strofa, rym, refren', 'Słowa hymnu Polski - „Mazurka Dąbrowskiego” - napisał **Józef Wybicki** w 1797 roku. Hymnem jest od 1927 roku.\n**Wers** - jedna linijka wiersza. **Strofa (zwrotka)** - kilka wersów oddzielonych odstępem.\n**Rym** - podobnie brzmiące końcówki wyrazów, zwykle na końcu wersów (zginęła - wzięła).\n**Refren** - zwrotka, która się powtarza.'),
    ],
  },
  {
    title: '47. Nie ma dzieci, są ludzie',
    dzial: ROZDZIAL_4,
    topic: 'Prawa dziecka i Janusz Korczak',
    textbookPage: 150,
    teacherPlan: plan(
      ['Co dziś', 'Prawa dziecka (Konwencja o prawach dziecka, 1989) i Janusz Korczak, który traktował dzieci jak ważnych ludzi. Łączymy dwa tematy z podręcznika (s. 150-156); tekstów Olech i Czerwińskiej-Rydel nie czytamy. W filmie nie ma mowy o śmierci Korczaka - powiedz o tym, jeśli uznasz za stosowne.'],
      ['Po lekcji uczeń', [
        '- wymienia kilka praw dziecka,',
        '- odróżnia prawo od obowiązku,',
        '- wie, kim był Janusz Korczak,',
        '- rozumie słowa empatia, cierpliwość, altruizm.',
      ].join('\n')],
      ['Przebieg (45 min)', przebieg([
        '**Temat + koło** (5 min) - 3 pytania z lekcji 46.',
        '**Zacznijmy od... s. 150** (4 min) - po co chodzimy do szkoły? Trzy słowa, „szkoła jest jak...”.',
        '**Dom dla dzieci** (3 min) - plansza: co robią dzieci, kim jest pan przy oknie, dlaczego tylko słucha?',
        '**Prawa dziecka s. 156** (3 min) - ramka: które prawo jest dla ciebie najważniejsze?',
        '**Film** „Prawa dziecka i Janusz Korczak” (6:40) - przy zadaniu jest minuta.',
        '**Ćwiczymy razem**: „Czy to prawo dziecka?”, „Jaka to cecha?”.',
        '**Notatka** (4 min) na koniec.',
      ])],
      ['Jak wyjaśnić', [
        '- Konwencja o prawach dziecka (ONZ, 20 listopada 1989): każde dziecko ma prawo do zdrowia, nauki, zabawy i odpoczynku, własnego zdania, równego traktowania i ochrony przed przemocą.',
        '- Prawo to nie „robię, co chcę”: moje prawa kończą się tam, gdzie zaczynają się prawa innych. Do praw są też obowiązki (nauka - chodzę do szkoły).',
        '- Janusz Korczak: lekarz i pisarz, prowadził w Warszawie dom dla dzieci, w którym dzieci miały swój sąd, gazetkę i głos. „Nie ma dzieci, są ludzie”.',
        '- W Polsce jest Rzecznik Praw Dziecka - dzieci mogą zadzwonić na jego bezpłatny telefon (800 12 12 12).',
      ].join('\n')],
      ['Odpowiedzi', '- **Plansza:** dzieci głosują i decydują o sprawach swojego domu; przy oknie Janusz Korczak - słucha, bo dzieci same podejmują decyzje.'],
    ),
    questions: [
      { text: 'Wymień trzy prawa dziecka.', answer: 'np. do nauki, do zdrowia, do zabawy i odpoczynku, do własnego zdania, do ochrony przed przemocą' },
      { text: 'W którym roku uchwalono Konwencję o prawach dziecka?', answer: 'w 1989 roku' },
      { text: 'Kim był Janusz Korczak?', answer: 'lekarzem, pisarzem i wychowawcą, prowadził dom dla dzieci w Warszawie' },
      { text: 'Prawo czy obowiązek: „Odrabiam lekcje.”?', answer: 'obowiązek' },
      { text: 'Co to jest altruizm?', answer: 'bezinteresowne pomaganie innym, za darmo' },
      { text: 'Co znaczą słowa Korczaka „Nie ma dzieci, są ludzie”?', answer: 'Dziecko to taki sam ważny człowiek jak dorosły, należy mu się szacunek.' },
    ],
    makeSlides: (previousSetId) => [
      slideTopic('Nie ma dzieci, są ludzie'),
      ...kolo(previousSetId),
      screen('r4-s150-zacznij', 150, 'Zacznijmy od...', 'oral', 'Ustnie'),
      plansza('47a-dom-dla-dzieci', 'Czy dzieci mogą decydować?', 'Co robią dzieci? Kim może być pan przy oknie? Dlaczego tylko słucha?'),
      screen('r4-s156-prawa', 156, 'Prawa dziecka'),
      slideVideo('prawa-dziecka-film1'),
      ...razem('k4-czy-to-prawo', 'k4-jaka-cecha'),
      slideNote('Prawa dziecka i Janusz Korczak', 'W 1989 roku ONZ uchwaliła **Konwencję o prawach dziecka**. Każde dziecko ma prawo do: zdrowia, nauki, zabawy i odpoczynku, własnego zdania, równego traktowania, ochrony przed przemocą.\nPrawa idą w parze z **obowiązkami**.\n**Janusz Korczak** - lekarz, pisarz i wychowawca. Uważał, że dziecko jest pełnoprawnym człowiekiem: „Nie ma dzieci, są ludzie”.'),
    ],
  },
  {
    title: '48. Tajniki polskiej ortografii: pisownia ch i h',
    dzial: ROZDZIAL_4,
    topic: 'Pisownia ch i h',
    textbookPage: 157,
    teacherPlan: plan(
      ['Co dziś', 'Zasady pisowni ch i h: wymiany (ch - sz, h - g, ż), ch na końcu wyrazu, po s i w końcówkach, h po z, wyrazy do zapamiętania. Ramka z podręcznika (s. 157) i film.'],
      ['Po lekcji uczeń', [
        '- uzasadnia pisownię ch wymianą na sz,',
        '- uzasadnia pisownię h wymianą na g albo ż,',
        '- zna miejsca, gdzie zawsze piszemy ch (koniec wyrazu, po s, końcówki -ach, -ych),',
        '- zapamiętuje najczęstsze wyrazy z h i ch niewymiennym.',
      ].join('\n')],
      ['Przebieg (45 min)', przebieg([
        '**Temat + koło** (5 min) - 3 pytania z lekcji 47.',
        '**Szukamy ch i h** (4 min) - plansza: nazwij jak najwięcej rzeczy. Zapisuj nazwy na tablicy w dwóch kolumnach.',
        '**Zacznijmy od... s. 157** (3 min) - uzasadnij pisownię wyrazów.',
        '**Ramka s. 157** (3 min) - zasady ch i h.',
        '**Film** „Pisownia ch i h” (6:11) - przy zadaniu jest minuta.',
        '**Ćwiczymy razem**: „Dlaczego piszemy ch?”, „Ch czy h?”.',
        '**Notatka** (4 min) na koniec.',
      ])],
      ['Jak wyjaśnić', [
        '- ch: wymienia się na sz (mucha - muszka), na końcu wyrazu (dach; wyjątek: druh), po s (schody), w końcówkach (w lasach, dobrych).',
        '- h: wymienia się na g albo ż (wahać się - waga, druh - drużyna), po z (zhańbić).',
        '- Reszta do zapamiętania: herbata, hałas, hulajnoga; chleb, chmura, chętnie.',
      ].join('\n')],
      ['Odpowiedzi', [
        '- **Zacznijmy od:** schłodzić (po s), zhańbić (po z), sucho (suszyć), harcerz (do zapamiętania), dach (koniec wyrazu), druh (drużyna), chustka (do zapamiętania).',
        '- **Plansza:** chomik, hełm, dach, dym z komina, chmury, helikopter, hamak, herbata, chałwa, chłopiec, chustka, hokej, schody, chorągiewka, groch, harcerz, huśtawka, mucha, chleb.',
      ].join('\n')],
    ),
    questions: [
      { text: 'Dlaczego „ucho” piszemy przez ch?', answer: 'bo uszko - ch wymienia się na sz' },
      { text: 'Dlaczego „waha się” piszemy przez h?', answer: 'bo waga - h wymienia się na g' },
      { text: 'Ch czy h: stra…?', answer: 'strach - ch na końcu wyrazu (i straszyć)' },
      { text: 'Ch czy h: …ałas?', answer: 'hałas - do zapamiętania' },
      { text: 'Ch czy h: s…ody?', answer: 'schody - po s piszemy ch' },
      { text: 'Który wyraz kończy się na h, choć zwykle na końcu piszemy ch?', answer: 'druh (bo drużyna)' },
    ],
    makeSlides: (previousSetId) => [
      slideTopic('Tajniki polskiej ortografii: pisownia ch i h'),
      ...kolo(previousSetId),
      plansza('48a-szukamy-ch-i-h', 'Nazwij jak najwięcej rzeczy', 'Co widzicie na obrazku? Które nazwy piszemy przez ch, a które przez h?'),
      screen('r4-s157-zacznij', 157, 'Zacznijmy od...', 'oral', 'Ustnie'),
      screen('r4-s157-ramka', 157, 'Ch czy h?'),
      slideVideo('ch-h-film1'),
      ...razem('k4-ch-regula', 'k4-ch-czy-h'),
      slideNote('Pisownia ch i h', '**ch** piszemy: gdy wymienia się na **sz** (mucha - muszka), **na końcu wyrazu** (dach), **po s** (schody), w końcówkach **-ach, -ych** (w lasach, dobrych).\n**h** piszemy: gdy wymienia się na **g** albo **ż** (waha się - waga, druh - drużyna), **po z** (zhańbić).\nPozostałe wyrazy zapamiętujemy: herbata, hałas, hulajnoga; chleb, chmura, chętnie.'),
    ],
  },
  {
    title: '49. Co już wiesz? Co umiesz? Podsumowanie rozdziału IV',
    dzial: ROZDZIAL_4,
    topic: 'Nasze korzenie - podsumowanie',
    textbookPage: 159,
    teacherPlan: plan(
      ['Co dziś', 'Powtórka rozdziału IV przed sprawdzianem: legenda (elementy realistyczne, fantastyczne, historyczne), komiks i plan, przyczyna i skutek, symbole narodowe i patriota, wers, strofa, rym, refren, ch i h. Film opowiada legendę o smoku wawelskim i ma zadania z całego rozdziału.'],
      ['Po lekcji uczeń', [
        '- przypomina sobie najważniejsze pojęcia z rozdziału,',
        '- wskazuje elementy realistyczne, fantastyczne i historyczne w legendzie,',
        '- stosuje zasady pisowni ch i h,',
        '- wie, co będzie na sprawdzianie.',
      ].join('\n')],
      ['Przebieg (45 min)', przebieg([
        '**Temat + koło** (5 min) - 3 pytania z lekcji 48.',
        '**Mapa rozdziału s. 159** (3 min) - co pamiętacie z każdej chmurki?',
        '**Smok pod Wawelem** (3 min) - plansza: jaką legendę przypomina? Co zaraz się stanie?',
        '**Mapa legend** (3 min) - kroki „Kraków”, „Legendy na mapie” i „Dziś”.',
        '**Film** „Podsumowanie rozdziału IV” (6:28) - przy zadaniu jest minuta.',
        '**Ćwiczymy razem**: „O czym mowa?”, „Prawda czy fałsz?”.',
        '**Notatka** - sam temat.',
      ])],
      ['Jak wyjaśnić', '- Na sprawdzianie: legenda i jej elementy, komiks, plan wydarzeń, przyczyna i skutek z przecinkiem, symbole narodowe, wers, strofa, rym, refren, ch i h.'],
      ['Odpowiedzi', '- **Plansza:** legenda o smoku wawelskim - smokowi podrzucono barana wypchanego siarką.'],
    ),
    questions: [
      { text: 'Jaki to element legendy: „Wawel w Krakowie”?', answer: 'historyczny - prawdziwe miejsce' },
      { text: 'Jak według legendy pokonano smoka wawelskiego?', answer: 'Podrzucono mu barana wypchanego siarką; smok pił wodę z Wisły, aż pękł.' },
      { text: 'Czym różni się dymek od chmurki w komiksie?', answer: 'W dymku są słowa bohatera, w chmurce jego myśli.' },
      { text: 'Gdzie postawisz przecinek: „Smok pił wodę bo piekło go w brzuchu.”?', answer: 'przed „bo”: Smok pił wodę, bo piekło go w brzuchu.' },
      { text: 'Co to jest refren?', answer: 'zwrotka, która się powtarza' },
      { text: 'Ch czy h: „Smok narobił …ałasu”?', answer: 'hałasu - h do zapamiętania' },
      { text: 'Wymień symbole narodowe Polski.', answer: 'flaga, godło, hymn' },
    ],
    makeSlides: (previousSetId) => [
      slideTopic('Co już wiesz? Co umiesz? Podsumowanie rozdziału IV'),
      ...kolo(previousSetId),
      screen('r4-s159-mapa', 159, 'Nasze korzenie - co już wiesz?'),
      plansza('49a-smok-pod-wawelem', 'Smok pod Wawelem', 'Jaką legendę przypomina ten obrazek? Co zaraz się stanie?'),
      mapa(6, 3, 'Mapa legend: Kraków i wszystkie legendy'),
      slideVideo('podsumowanie4-dzial4-film1'),
      ...razem('k4-r4-pojecia', 'k4-r4-prawda-falsz'),
      slideNote('Nasze korzenie - podsumowanie', ''),
    ],
  },
];
