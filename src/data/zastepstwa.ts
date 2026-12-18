// Zastepstwa: co przygotowane na lekcje za innych nauczycieli (zakladka "Zastępstwa", /zastepstwa).
// Najnowsze na gorze. `quiz` = klucz zestawu z src/data/gry/index.ts, linki do prezentacji z public/.

export type LekcjaZastepstwa = {
  nr?: number;
  klasa: string;
  sala?: string;
  za?: string;
  temat: string;
  opis?: string;
  prezentacja?: string;
  skrypt?: string;
  quiz?: string;
};

export type DzienZastepstw = { data: string; lekcje: LekcjaZastepstwa[] };

export const ZASTEPSTWA: DzienZastepstw[] = [
  {
    data: '2026-12-18',
    lekcje: [
      {
        klasa: '6A',
        temat: 'Powtórka w formie quizu: dział 2, charakterystyka, „Felix, Net i Nika”, bajki, słownik terminów literackich.',
        opis: 'Podręcznik „NOWE Słowa na start! 6”. Od początku roku: dział 1, dział 2 i dział 3 do „Kompleksów” (tematy [55]-[64]), w tym bajki z ich podręcznika (Krasicki: „Kałamarz i pióro”, „Potok i rzeka”, „Syn i ojciec”; Fredro: „Dwa koguty”). 63 pytania, połowa pisanych.',
        quiz: 'klasa6a-grudzien',
      },
    ],
  },
  {
    data: '2026-12-17',
    lekcje: [
      {
        klasa: '7B',
        temat: 'Historia: powtórka w formie quizu - XIX wiek (rozdziały I-IV).',
        opis: 'Podręcznik Nowa Era „Wczoraj i dziś 7”. Ostatni temat w dzienniku: powtórzenie działów II i III (zjednoczenie Włoch i Niemiec, kolonializm, przemiany, postęp, powstanie styczniowe, po powstaniu, działalność polityczna). 49 pytań, połowa pisanych (wpisz albo własnymi słowami).',
        quiz: 'klasa7b-historia',
      },
    ],
  },
  {
    data: '2026-12-16',
    lekcje: [
      {
        nr: 3,
        klasa: '7A',
        sala: '34',
        za: 'EB',
        temat: '„Opowieść wigilijna” jako gatunek literacki. Problematyka i motywy utworu.',
        opis: 'Ok. 25 min rozmowy ze slajdami, notatka do zeszytu, potem quiz na telefonach z tego, co było na lekcji (23 pytania). W piątek mają wypracowanie z lektury.',
        prezentacja: '/materialy/zastepstwa/7a-opowiesc-wigilijna.html',
        skrypt: '/materialy/zastepstwa/7a-opowiesc-wigilijna.html?skrypt',
        quiz: 'klasa7-opowiesc-wigilijna',
      },
      {
        nr: 4,
        klasa: '6B',
        sala: '34',
        za: 'EB',
        temat: 'Powtórka w formie quizu: zaimki, telewizja, telefon, dział 2, bajki Krasickiego.',
        opis: 'Podręcznik „NOWE Słowa na start! 6”. Quiz z tematów [54]-[63] z dziennika, 67 pytań (ok. 35-40 min).',
        quiz: 'klasa6b-grudzien',
      },
      {
        nr: 6,
        klasa: '5B',
        sala: '31',
        za: 'EA',
        temat: 'Powtórka w formie quizu: działy 1-3 i „Lew, czarownica i stara szafa”.',
        opis: 'NEON 5, jak nasze piątki. Dział 3 do ludzi filmu (bez sprawozdania i liczebników), 50 pytań.',
        quiz: 'klasa5-dzialy1-3',
      },
    ],
  },
];
