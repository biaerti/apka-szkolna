// Klasa 4, rozdzial IV "Nasze korzenie" (GWO "Między nami 4", s. 125-162).
// Mapa stron, plan i scenariusze filmow: docs/klasa4-rozdzial4-nasze-korzenie.md.
//
// Format jak w rozdziale III: temat -> kolo z poprzedniej lekcji -> [zacznijmy,
// czytanka, pytania po czytance] -> film ok. 7-8 min (3 zadania z minuta) ->
// karty "Ćwiczymy razem" -> notatka. Dwa teksty na rozdzial: Chotomska (41)
// i hymn (46). Screeny r4-* leza w prywatnym buckecie "czytanki" (wyciete
// z JPG stron multibooka, tmp/gwo/strony), obrazki do pogadanek (ChatGPT,
// docs/klasa4-rozdzial4-obrazki.md) w public/obrazki/klasa4-rozdzial4/.

import { newId } from './id';
import type { Slide, StudentAction } from './types';
import { plan, slideNote, slideTextbookImage, slideTextbookTask, slideTopic, slideVideo, type Topic } from './textbook5slides';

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
      ['Co dziś', 'Pierwsza lekcja rozdziału IV i pierwsza z dwóch z tekstem: Wanda Chotomska, „Legenda o Lechu, Czechu i Rusie” (s. 127-129). Nagrania lektora jeszcze nie ma (kredyty ElevenLabs od 19.12), więc czytamy ze slajdów: Ty na głos albo dzieci po akapicie. Potem film: czym jest legenda, elementy realistyczne, fantastyczne i historyczne, legenda a baśń, znaczenia słowa „legenda”.'],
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
        '**Czytanie s. 127-129** (10 min) - na głos, przypisy wyjaśniamy po drodze (knieja, gniady, gród, kniaź, kronika).',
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
      screen('r4-s127-tekst-1', 127, 'Wanda Chotomska, „Legenda o Lechu, Czechu i Rusie”'),
      screen('r4-s127-tekst-2', 127, 'Legenda o Lechu, Czechu i Rusie'),
      screen('r4-s128-tekst-1', 128, 'Legenda o Lechu, Czechu i Rusie'),
      screen('r4-s128-tekst-2', 128, 'Legenda o Lechu, Czechu i Rusie'),
      screen('r4-s129-tekst', 129, 'Legenda o Lechu, Czechu i Rusie (zakończenie)'),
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
];
