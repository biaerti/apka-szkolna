// Wspólny typ ćwiczeń, osobne przykłady w domu, na karcie i w każdej grupie sprawdzianu.
// Cztery części mowy: 15 rozpoznań, 10 podpisów w zdaniach i 24 wyszukania.
export function czesciMowy(dane, sprawdzian = false) {
  const pytania = 'Rzeczownik: kto? co? (także w odmienionej formie). Czasownik: co robi? co się dzieje? Przymiotnik: jaki? jaka? jakie? - pytaj od rzeczownika. Przysłówek: jak? - pytaj od czasownika, np. czyta płynnie.';
  const szukaj = (tytul, polecenie, linie, info) => ({
    tytul,
    ...(!sprawdzian ? { wiedza: [info] } : {}),
    zadania: [{ polecenie, linie, info,
      ...(sprawdzian ? { punkty: 6, kryteria: 'Po 1 pkt za każdy właściwy wyraz (po trzy w zdaniu). Odejmij 1 pkt za każdy dodatkowo podkreślony wyraz; minimum 0 pkt w całym zadaniu.' } : {}),
    }],
  });
  const tematy = [
    {
      tytul: 'Części mowy - rozpoznaj wyraz',
      ...(!sprawdzian ? { wiedza: [pytania, '**RZ** - rzeczownik, **CZ** - czasownik, **P** - przymiotnik, **PRZ** - przysłówek. Nie wybieraj po samej końcówce: zadaj pytanie.'] } : {}),
      zadania: [{
        polecenie: 'Podpisz: RZ - rzeczownik, CZ - czasownik, P - przymiotnik, PRZ - przysłówek.',
        info: pytania,
        przyklad: !sprawdzian ? ['kto? co? ==śnieg== - RZ', 'co się dzieje? ==pada== - CZ', 'jaki śnieg? ==biały== - P'] : undefined,
        kolumny: 3,
        linie: dane.wyrazy.map(([w, o]) => `**${w}** [[${o}|14]]`),
        ...(sprawdzian ? { punkty: dane.wyrazy.length, kryteria: '1 pkt za każdy prawidłowy podpis. Akceptuj pełną nazwę części mowy zamiast skrótu.' } : {}),
      }],
    },
    {
      tytul: 'Nazwij wyrazy w zdaniu',
      ...(!sprawdzian ? { wiedza: ['Najpierw przeczytaj **całe zdanie**. Potem pytaj o każdy wyraz. Ten sam rzeczownik może mieć różne końcówki: kot, kota, kotem - nadal RZ.'] } : {}),
      zadania: [{ polecenie: 'Podpisz każdy wyraz w zdaniu: RZ, CZ, P lub PRZ (przysłówek - jak?).',
        info: pytania,
        linie: dane.zdania,
        ...(sprawdzian ? { punkty: dane.zdania.join('').match(/\[\[/g).length, kryteria: '1 pkt za każdy podpis. Akceptuj pełną nazwę.' } : {}),
      }],
    },
    szukaj('Wyszukaj rzeczowniki', 'Podkreśl po trzy rzeczowniki w każdym zdaniu. Szukaj też rzeczowników w odmienionych formach.', dane.rzeczowniki,
      '**Rzeczowniki** nazywają osoby, zwierzęta, rośliny, rzeczy, miejsca, zjawiska i uczucia. Kto? co? - także: kogo? czego?, z kim? z czym? Imię też jest rzeczownikiem. W „z kolegą” podkreśl sam wyraz „kolegą”.'),
    szukaj('Wyszukaj czasowniki', 'Podkreśl po trzy czasowniki w każdym zdaniu.', dane.czasowniki,
      '**Czasowniki** nazywają czynności i stany. Pytaj: co robi? co robił? co zrobi? co się dzieje? Wyrazy „czyta”, „spał”, „urośnie” to czasowniki, mimo różnych końcówek.'),
    szukaj('Wyszukaj przymiotniki', 'Podkreśl po trzy przymiotniki w każdym zdaniu.', dane.przymiotniki,
      '**Przymiotnik** nazywa cechę lub właściwość. Zapytaj od rzeczownika: jaki plecak? ciężki; z jaką torbą? zieloną. Podkreśl sam przymiotnik. „Szybko” odpowiada na „jak?” - nie jest przymiotnikiem.'),
    szukaj('Wyszukaj przysłówki', 'Podkreśl po trzy przysłówki odpowiadające na pytanie jak? w każdym zdaniu.', dane.przyslowki,
      '**Przysłówek** mówi, jak przebiega czynność. Pytaj od czasownika: jak czyta? płynnie. Odróżniaj: dokładny rysunek (jaki? - P) i rysuje dokładnie (jak? - PRZ).'),
  ];
  if (sprawdzian) return tematy;
  // Jedna krótka ramka dla całego treningu zamiast trzech wysokich ramek
  // przy zaledwie dwóch zdaniach do podkreślenia.
  return [{
    tytul: 'Cztery części mowy',
    wiedza: [
      '**RZ - rzeczownik:** kto? co? Nazywa osoby, rzeczy, rośliny, zwierzęta, zjawiska i uczucia.',
      '**CZ - czasownik:** co robi? co się dzieje? Nazywa czynności i stany.',
      '**P - przymiotnik:** jaki? jaka? jakie? Nazywa cechy. Pytaj od rzeczownika.',
      '**PRZ - przysłówek:** jak? Pytaj od czasownika: pisze starannie. Nie odmienia się.',
    ],
    zadania: tematy.flatMap(t => t.zadania).map((zad, i) => ({
      ...zad,
      ...(i === 2 ? { polecenie: 'Podkreśl po trzy rzeczowniki w każdym zdaniu.' } : {}),
    })),
  }];
}

export const DOM = {
  zdania: ['Miła [[P|10]] ciocia [[RZ|10]] smacznie [[PRZ|10]] piecze [[CZ|10]] ciasto [[RZ|10]].', 'Kuba [[RZ|10]] sprawnie [[PRZ|10]] naprawia [[CZ|10]] stary [[P|10]] rower [[RZ|10]].'],
  wyrazy: [['biega', 'CZ'], ['zielony', 'P'], ['powoli', 'PRZ'], ['ogród', 'RZ'], ['czytają', 'CZ'], ['wesoła', 'P'], ['radość', 'RZ'], ['dokładnie', 'PRZ'], ['pudełko', 'RZ'], ['rosną', 'CZ'], ['okrągłe', 'P'], ['głośno', 'PRZ'], ['zimny', 'P'], ['zasnął', 'CZ'], ['lekarz', 'RZ']],
  przyslowki: ['Wesoły pies ((radośnie)) szczeka, ((szybko)) biega i ((chętnie)) aportuje.', 'Mama ((starannie)) kroi warzywa, ((ostrożnie)) miesza zupę i ((spokojnie)) rozmawia.'],
  rzeczowniki: ['Na ((stole)) leżą ((kredki)) i ((zeszyt)).', '((Babcia)) czyta ((książkę)) przy ((oknie)).'],
  czasowniki: ['Ola ((otwiera)) okno, ((podlewa)) kwiaty i ((sprząta)) pokój.', 'Pies ((szczeka)), ((biega)) i ((pilnuje)) domu.'],
  przymiotniki: ['((Mała)) dziewczynka niesie ((ciężki)), ((niebieski)) plecak.', '((Wysoki)) chłopiec dostał ((nową)), ((czerwoną)) piłkę.'],
};

export const KLASA = {
  zdania: ['Głodny [[P|10]] bocian [[RZ|10]] uważnie [[PRZ|10]] wypatruje [[CZ|10]] żaby [[RZ|10]].', 'Dzieci [[RZ|10]] spokojnie [[PRZ|10]] oglądają [[CZ|10]] ciekawy [[P|10]] film [[RZ|10]].', 'Mały [[P|10]] chłopiec [[RZ|10]] głośno [[PRZ|10]] woła [[CZ|10]] mamę [[RZ|10]].', 'Ciepły [[P|10]] wiatr [[RZ|10]] delikatnie [[PRZ|10]] kołysze [[CZ|10]] gałęzie [[RZ|10]].'],
  wyrazy: [['pływa', 'CZ'], ['kwiat', 'RZ'], ['odważna', 'P'], ['cicho', 'PRZ'], ['padało', 'CZ'], ['drewniany', 'P'], ['przyjaźń', 'RZ'], ['wysoko', 'PRZ'], ['zagrają', 'CZ'], ['rzeka', 'RZ'], ['mokre', 'P'], ['pilnie', 'PRZ'], ['wysoki', 'P'], ['przybiegł', 'CZ'], ['nauczyciel', 'RZ']],
  przyslowki: ['Zwinny kot ((cicho)) miauczy, ((wysoko)) skacze i ((zwinnie)) biega.', 'Marek ((uważnie)) czyta, ((ładnie)) pisze i ((poprawnie)) liczy.'],
  rzeczowniki: ['((Dziadek)) postawił ((koszyk)) obok ((fotela)).', 'Nad ((rzeką)) rosną ((wierzby)) i ((trzciny)).'],
  czasowniki: ['Kot ((przeciąga się)), ((ziewa)) i ((zasypia)) na kanapie.', 'Marek ((wstał)), ((zjadł)) śniadanie i ((poszedł)) do szkoły.'],
  przymiotniki: ['((Dzielna)) podróżniczka ogląda ((starą)), ((papierową)) mapę.', '((Puszysty)) królik chrupie ((świeżą)), ((soczystą)) marchewkę.'],
};

