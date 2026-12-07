// Kl. 4, lekcja 40 „Agencja reklamowa” (gra przed sprawdzianem z rozdzialu III).
// Dwa PDF-y do druku w public/materialy/:
// - klasa4-agencja-skrypt.pdf - skrypt dla nauczyciela: co mowic, odpowiedzi, ile placic,
// - klasa4-agencja-teczki.pdf - teczki 5 firm, po 3 kartki: umowa + identyfikatory,
//   ulotka do korekty, karta produktu z opisem i planem pitchu.
// Ta sama tresc co w public/prezentacje/agencja-reklamowa.html - zmieniasz tu, zmien i tam.
// Uruchom: node materialy/klasa4-rozdzial3/agencja.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { drukujPdf, ROOT, STYL_BAZOWY, znaczniki as z } from '../pdf.mjs';

const KOLORY = ['#d1495b', '#2f6fc4', '#2e8a46', '#d89a1a', '#7a45c2'];

const ULOTKA = [
  'Ówaga, łasuchy! Mamy najsmaczniejsze rogale w mieście, a nasz chleb jest bardziej lepszy niż w markecie.',
  'Spróbuj naszych pączkuw z różanym konfiturą. Ktury wybierzesz: z lukrem czy z cukrem?',
  'Nasi piekarze są bardzo miłe, a ceny są nie wysokie.',
  'W ogródku przed piekarnią stoi duży stuł, przy którym zjesz chrupiącą bułkę.',
  'Klienci codziennie kupóją u nas świeży chleb.',
  'Szukaj czerwonej daszku obok szkoły!',
];
const BLEDY = [
  ['Ówaga', 'Uwaga', 'Na początku wyrazu piszemy u: uwaga, ucho, ulica.'],
  ['bardziej lepszy', 'lepszy', '„Lepszy” to już stopień wyższy: dobry - lepszy - najlepszy. „Bardziej” mówi drugi raz to samo.'],
  ['pączkuw', 'pączków', 'Końcówka -ów zawsze przez ó: pączków, chlebów, sklepów.'],
  ['z różanym konfiturą', 'z różaną konfiturą', 'Ta konfitura - rodzaj żeński. Przymiotnik zgadza się z rzeczownikiem.'],
  ['Ktury', 'Który', 'Ó do zapamiętania, nie wymienia się na o.'],
  ['miłe', 'mili', 'Ci piekarze - więc mili. „Miłe” pasuje do: te panie, te psy.'],
  ['nie wysokie', 'niewysokie', 'Nie z przymiotnikiem piszemy razem.'],
  ['stuł', 'stół', 'Ó wymienia się na o: stół - stoły.'],
  ['kupóją', 'kupują', 'Końcówki -uje, -ują zawsze przez u.'],
  ['czerwonej daszku', 'czerwonego daszku', 'Ten daszek - rodzaj męski. Szukaj czego? czerwonego daszku.'],
];
const PULAPKI = 'najsmaczniejsze (stopień najwyższy), ogródku (ó, bo ogrody), którym (ó do zapamiętania), chrupiącą (ta bułka)';

const PRODUKTY = [
  { n: 'Budzik Uciekinier', co: 'Budzik na kółkach. Gdy dzwoni, ucieka po pokoju - żeby go wyłączyć, trzeba wstać z łóżka i go złapać.', p: 'Rano wyłączamy budzik i śpimy dalej.', nud: 'To jest budzik. Ma kółka. Dzwoni i jeździ. Jest okrągły.' },
  { n: 'Plecak Świetlik', co: 'Szkolny plecak z paskami, które po zmroku same zaczynają świecić.', p: 'Zimą po szkole jest ciemno i kierowcy słabo widzą dzieci.', nud: 'To jest plecak. Ma dwie kieszenie. Świeci w ciemności.' },
  { n: 'Bidon Przypominajka', co: 'Bidon, który cicho piszczy, gdy od godziny nic z niego nie piłeś.', p: 'Zapominamy pić wodę, a potem boli nas głowa.', nud: 'To jest bidon. Ma pokrywkę. Piszczy. Mieści pół litra.' },
  { n: 'Piórnik Strażnik', co: 'Piórnik zamykany na szyfr z trzech cyfr. Otworzy go tylko właściciel.', p: 'Z piórnika ciągle znikają długopisy i gumki.', nud: 'To jest piórnik. Ma zamek na szyfr. Jest zielony.' },
  { n: 'Kapcie Grzejki', co: 'Szkolne kapcie, które po wciśnięciu guzika grzeją stopy przez całą lekcję.', p: 'Zimą po przyjściu do szkoły marzną nam stopy.', nud: 'To są kapcie. Grzeją. Są szare. Mają podeszwę.' },
];

const ROLE = [
  ['Szef', 'Pilnujesz czasu. Gdy wspólnicy się kłócą, decydujesz. Dzielisz pitch tak, żeby każdy coś powiedział.'],
  ['Korektor', 'Łapiesz błędy: ó czy u, razem czy osobno, czy przymiotnik pasuje do rzeczownika.'],
  ['Copywriter', 'Piszesz opis produktu i hasło reklamowe. Wspólnicy podsuwają ci słowa.'],
  ['Księgowy', 'Liczysz pieniądze firmy, przymiotniki i przysłówki w opisie. Podajesz wynik nauczycielowi.'],
  ['Prezenter', 'Zaczynasz i kończysz pitch. Mówisz głośno, patrzysz na inwestorów, nie w kartkę.'],
];

const LISTA_ZLECENIA2 = [
  'Zaczynamy od problemu: „Czy znasz to...?”',
  'Co najmniej 6 przymiotników (jaki? jaka? jakie?) - podkreśl je linią',
  '2 przysłówki (jak? - szybko, cicho, wygodnie) - podkreśl je falką',
  '1 przymiotnik w stopniu najwyższym (najlżejszy, najsprytniejszy...)',
  'Od ogółu do szczegółu: najpierw cały produkt, potem jego części',
  'Cena i krótkie hasło reklamowe',
];

const STYL = `${STYL_BAZOWY}
@page { size: A4; margin: 0; }
.strona { width: 210mm; height: 297mm; padding: 13mm 15mm; position: relative; overflow: hidden; page-break-after: always; display: flex; flex-direction: column; }
.strona:last-child { page-break-after: auto; }
.pasek { position: absolute; left: 0; top: 0; bottom: 0; width: 6mm; }
.gora { display: flex; justify-content: space-between; align-items: baseline; border-bottom: 2px solid var(--ramka); padding-bottom: 2mm; margin-bottom: 5mm; }
.gora .co { font-family: 'Baloo 2'; font-weight: 800; font-size: 11pt; letter-spacing: .12em; text-transform: uppercase; color: var(--szary); }
.gora .firma { font-size: 10.5pt; color: var(--szary); }
h1 { font-size: 26pt; } h2 { font-size: 17pt; margin: 4mm 0 2mm; } h3 { font-size: 13pt; margin: 3mm 0 1.5mm; }
.linia { border-bottom: 1.2px solid #b9aa95; height: 9mm; }
.pole { display: inline-block; border-bottom: 1.2px solid #b9aa95; min-width: 60mm; height: 6mm; vertical-align: bottom; }
.ramka { border: 2px solid var(--ramka); border-radius: 4mm; padding: 4mm 5mm; }
.ulotka { border: 3px dashed #d89a1a; border-radius: 6mm; padding: 7mm 9mm; background: #fffdf5; font-size: 15pt; line-height: 2.05; }
.ulotka .tytul { font-family: 'Baloo 2'; font-weight: 800; font-size: 26pt; color: #8a4b12; text-align: center; line-height: 1.1; }
.ulotka .pod { text-align: center; font-size: 11pt; color: var(--szary); margin-bottom: 3mm; line-height: 1.3; }
.ulotka p { margin: 0 0 2mm; }
.kasa { display: flex; flex-wrap: wrap; gap: 1mm 6mm; font-size: 10.5pt; white-space: nowrap; font-weight: 800; margin-top: 3mm; }
.plus { color: var(--ziel); } .minus { color: var(--roz); }
.kratka { display: inline-block; width: 4.2mm; height: 4.2mm; border: 1.5px solid var(--ciemny); border-radius: 1mm; margin-right: 2.5mm; vertical-align: -0.6mm; }
.check li { list-style: none; margin: 1.3mm 0; }
.nudny { font-style: italic; background: #f4efe4; border-radius: 3mm; padding: 3mm 4mm; color: #6d6455; }
.role { display: grid; grid-template-columns: 1fr 1fr; gap: 4mm; margin-top: 4mm; }
.rola { border: 2px dashed #b9aa95; border-radius: 4mm; padding: 4mm 5mm; height: 52mm; display: flex; flex-direction: column; }
.rola .nazwa-roli { font-family: 'Baloo 2'; font-weight: 800; font-size: 20pt; line-height: 1; }
.rola .imie { margin-top: 2mm; font-size: 10pt; color: var(--szary); }
.rola .opis { font-size: 10.5pt; margin-top: auto; line-height: 1.3; }
.rola .logo { font-size: 9pt; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; }
table.pitch { width: 100%; border-collapse: collapse; font-size: 10.5pt; }
table.pitch td { border: 1.2px solid var(--ramka); padding: 2mm 3mm; vertical-align: top; }
table.pitch td:first-child { width: 62mm; font-weight: 800; }
/* skrypt */
.skrypt { font-size: 10.5pt; }
.mow { background: #fff6d6; border-left: 4px solid #d89a1a; border-radius: 2mm; padding: 2.5mm 4mm; margin: 2mm 0; }
.mow b.k { font-size: 8.5pt; letter-spacing: .12em; text-transform: uppercase; color: #a5720c; display: block; }
.klik { background: #e7f0fd; border-left: 4px solid var(--nieb); border-radius: 2mm; padding: 2mm 4mm; margin: 2mm 0; font-size: 10.5pt; }
.faza { display: flex; justify-content: space-between; align-items: baseline; border-bottom: 2px solid var(--ramka); margin: 4mm 0 1.5mm; }
.faza h2 { margin: 0; font-size: 15pt; }
.faza .min { font-weight: 800; color: var(--szary); }
.skrypt ul, .skrypt ol { margin: 1mm 0 1mm 5mm; }
.skrypt li { margin: .8mm 0; }
table.odp { width: 100%; border-collapse: collapse; font-size: 10pt; }
table.odp td { border-bottom: 1px solid var(--ramka); padding: 1.3mm 2mm; vertical-align: top; }
table.odp td.zle { color: var(--roz); text-decoration: line-through; white-space: nowrap; }
table.odp td.ok { color: var(--ziel); font-weight: 800; white-space: nowrap; }
`;

const strona = (kolor, co, prawa, tresc) => `<section class="strona">${kolor ? `<div class="pasek" style="background:${kolor}"></div>` : ''}
  <div class="gora"><span class="co">${co}</span><span class="firma">${prawa}</span></div>${tresc}</section>`;

// ===== TECZKI FIRM =====
function teczka(i) {
  const kol = KOLORY[i], p = PRODUKTY[i], nr = `Firma nr ${i + 1}`;
  const s1 = strona(kol, 'Agencja reklamowa · umowa spółki', nr, `
    <h1>Umowa spółki</h1>
    <p style="margin-top:3mm">My, niżej podpisani wspólnicy, zakładamy agencję reklamową. Obiecujemy pisać bez błędów, słuchać się nawzajem i uczciwie liczyć pieniądze.</p>
    <p style="margin-top:4mm">Nazwa firmy: <span class="pole" style="min-width:110mm"></span></p>
    <p style="margin-top:3mm">Kapitał startowy: <b>100 zł</b> &nbsp;&nbsp; Podpisy wspólników: <span class="pole" style="min-width:85mm"></span></p>
    <h3 style="margin-top:6mm">Identyfikatory - wytnijcie i rozdajcie</h3>
    <div class="role">${ROLE.map(([r, o]) => `<div class="rola" style="border-color:${kol}">
      <span class="logo" style="color:${kol}">Agencja reklamowa · ${nr}</span>
      <span class="nazwa-roli">${r}</span><span class="imie">Imię: ______________________</span>
      <span class="opis">${o}</span></div>`).join('')}
      <div class="rola" style="border-style:solid;border-color:var(--ramka)">
        <span class="logo" style="color:var(--szary)">Skąd biorą się pieniądze</span>
        <span class="opis" style="margin-top:2mm;font-size:11pt;line-height:1.45">
          <span class="plus">+10 zł</span> za błąd znaleziony w ulotce<br>
          <span class="minus">-10 zł</span> za „poprawienie” dobrego słowa<br>
          <span class="plus">+10 zł</span> za każdy punkt w opisie produktu<br>
          <span class="plus">+10 zł</span> za każdy głos inwestora</span></div>
    </div>`);
  const s2 = strona(kol, 'Zlecenie nr 1 · korekta ulotki', nr, `
    <p><b>Klient:</b> Piekarnia „Złoty Rogal”. Jutro drukuje 1000 takich ulotek. Znajdźcie błędy, zanim pójdą do druku!</p>
    <div class="ulotka" style="margin-top:4mm">
      <div class="tytul">Piekarnia „Złoty Rogal”</div>
      <div class="pod">ul. Słoneczna 7 · czynne codziennie od 6.00</div>
      ${ULOTKA.map((t) => `<p>${t}</p>`).join('')}
    </div>
    <div class="ramka" style="margin-top:5mm">
      <b>Jak pracujecie:</b> w ulotce jest <b>10 błędów</b>. Zakreślcie błąd i napiszcie nad nim poprawnie.
      Uwaga - <b>niektóre słowa wyglądają podejrzanie, a są dobrze</b>. Nie psujcie ich!
      <div class="kasa"><span class="plus">+10 zł za błąd</span><span class="minus">-10 zł za zepsute dobre słowo</span><span>wszystkie 10 bez pomyłki: premia +50 zł</span></div>
    </div>
    <p style="margin-top:5mm">Znalezione błędy: <span class="pole" style="min-width:20mm"></span> / 10 &nbsp;&nbsp;&nbsp; Zarobek firmy: <span class="pole" style="min-width:30mm"></span> zł &nbsp;&nbsp;&nbsp; <span style="color:var(--szary)">(liczy księgowy)</span></p>`);
  const s3 = strona(kol, 'Zlecenie nr 2 · opis, który sprzedaje', nr, `
    <div style="display:flex;gap:5mm">
      <div class="ramka" style="flex:1;border-color:${kol}">
        <span style="font-size:9pt;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:${kol}">Wasz klient</span>
        <h2 style="margin:0">${p.n}</h2>
        <p style="font-size:10.5pt">${p.co}</p>
        <p style="font-size:10.5pt;margin-top:1.5mm"><b>Problem klienta:</b> ${p.p}</p>
      </div>
      <div style="flex:.85"><b style="font-size:10pt">Opis od producenta (nudny!):</b><div class="nudny" style="margin-top:1.5mm">${p.nud}</div>
        <p style="font-size:9.5pt;color:var(--szary);margin-top:1.5mm">Nikt tego nie kupi. Napiszcie opis, który sprzedaje.</p></div>
    </div>
    <h3>Za co płaci klient - 10 zł za każdy punkt</h3>
    <ul class="check">${LISTA_ZLECENIA2.map((t) => `<li><span class="kratka"></span>${t}</li>`).join('')}</ul>
    <h3>Nasz opis</h3>
    ${'<div class="linia"></div>'.repeat(10)}
    <p style="margin-top:3mm">Cena: <span class="pole" style="min-width:30mm"></span> &nbsp;&nbsp; Hasło: <span class="pole" style="min-width:105mm"></span></p>
    <h3>Pitch - 3 minuty. Kto mówi?</h3>
    <table class="pitch">
      ${[['1. Problem', '„Czy znasz to...?”'], ['2. Produkt', 'nazwa i hasło'], ['3. Opis', 'od ogółu do szczegółu'], ['4. Dlaczego my?', 'najlepszy w...'], ['5. Cena', 'i hasło na koniec']]
        .map(([a, b]) => `<tr><td>${a} <span style="font-weight:500;color:var(--szary);font-size:9pt">${b}</span></td><td></td></tr>`).join('')}
    </table>`);
  return s1 + s2 + s3;
}

// ===== SKRYPT DLA NAUCZYCIELA =====
const mow = (...zdania) => `<div class="mow"><b class="k">Mówisz</b>${zdania.map((t) => z(t)).join('<br>')}</div>`;
const klik = (t) => `<div class="klik"><b>Na projektorze:</b> ${z(t)}</div>`;
const faza = (t, min) => `<div class="faza"><h2>${t}</h2><span class="min">${min}</span></div>`;

const skrypt = [
  strona('', 'Kl. 4 · lekcja 40 · skrypt dla nauczyciela', 'Agencja reklamowa', `<div class="skrypt">
    <h1 style="font-size:24pt">Agencja reklamowa</h1>
    <p>Gra przed sprawdzianem z rozdziału III. Pięć firm po pięć osób zarabia na słowach: poprawia ulotkę, pisze opis produktu i przekonuje inwestorów. Po drodze przerabiają wszystko, co będzie na sprawdzianie: ó/u, przymiotnik z rzeczownikiem, ci/te, nie z przymiotnikiem, stopniowanie, przysłówek i opis od ogółu do szczegółu.</p>
    ${faza('Przed lekcją', '')}
    <ul>
      <li>Wydrukuj <b>teczki</b> (15 kartek: po 3 na firmę - umowa z identyfikatorami, ulotka, karta produktu). Firma nr 1 dostaje produkt nr 1 itd.</li>
      <li>Zsuń ławki w <b>5 stanowisk</b>. Podziel klasę wcześniej - w każdej firmie ktoś mocny w ortografii i ktoś, kto lubi gadać.</li>
      <li>W apce: lekcja <b>40. Agencja reklamowa</b>, drugi slajd to gra. Strzałki przechodzą po krokach, pasek na dole skacze do części (Start, Zlecenie 1, Sprawdzamy...).</li>
      <li>Stoper: <b>kliknij Start</b> na slajdzie (potem S albo Enter = pauza). Po czasie są 3 sygnały - włącz głośnik.</li>
    </ul>
    ${faza('1. Temat i start', '5 min')}
    ${mow(
      '„Dziś nie jesteście klasą 4. Jesteście agencjami reklamowymi. Agencja to firma, która zarabia na słowach - pisze ulotki, opisy produktów, hasła. Ktoś, kto pisze reklamy, to **copywriter** - to prawdziwy zawód i dobrze płatny.”',
      '„Każda firma zaczyna ze 100 zł. To wasz **kapitał** - pieniądze na start. Kto skończy z największym kapitałem, wygrywa.”',
      '„Piekarnia drukuje 1000 ulotek po 50 groszy. Ile wyda? (500 zł). A jeśli w ulotce jest błąd? Klienci się śmieją, ulotki idą do kosza, 500 zł w błoto. Dlatego firmy płacą za korektę.”',
    )}
    ${klik('Start → slajd z rolami. Każdy bierze identyfikator. Potem tabela: firmy wymyślają nazwę (1 min), wpisujesz ją w tabelę (Enter = następna).')}
    <p>Podpowiedź: nazwa z przymiotnikiem (Sprytne Słowa, Złota Reklama) - to już mała powtórka.</p>
    ${faza('2. Zlecenie 1 - ulotka', '5 min pracy + 4 min sprawdzania')}
    ${mow(
      '„Pierwszy klient: piekarnia Złoty Rogal. Ulotka idzie jutro do druku. Jest w niej 10 błędów. Ale uwaga - niektóre słowa wyglądają podejrzanie, a są dobrze. Kto je „poprawi”, zepsuje ulotkę i płaci karę.”',
      '„Korektor zakreśla i pisze poprawnie nad błędem. Reszta szuka. Macie 5 minut.”',
    )}
    ${klik('Zlecenie 1 → kliknij Start na slajdzie z ulotką (5:00). Chodź między firmami, nie podpowiadaj.')}
    <p>Sprawdzanie: strzałką odkrywasz błąd po błędzie. Przy każdym pytasz <b>„Kto ma? Dlaczego tak?”</b> - niech uzasadnią regułą, potem pokazujesz wyjaśnienie. Księgowi liczą. Na końcu slajd z pułapkami.</p>
  </div>`),
  strona('', 'Kl. 4 · lekcja 40 · skrypt dla nauczyciela', 'Agencja reklamowa', `<div class="skrypt">
    <h3>Odpowiedzi - ulotka</h3>
    <table class="odp">${BLEDY.map(([a, b, d], i) => `<tr><td>${i + 1}.</td><td class="zle">${a}</td><td class="ok">${b}</td><td>${d}</td></tr>`).join('')}</table>
    <p style="margin-top:2mm"><b>Pułapki</b> (dobrze napisane, -10 zł za „poprawienie”): ${PULAPKI}.</p>
    ${klik('Tabela kapitału: każdej firmie klikasz +10 za błąd (-10 za zepsutą pułapkę). Wszystkie 10 bez pomyłki = +50 premii.')}
    ${faza('3. Zlecenie 2 - opis i przygotowanie pitchu', '9 min')}
    ${mow(
      '„Każda firma ma teraz innego klienta. Producent przysłał opis: „To jest budzik. Ma kółka.” Kupilibyście? No właśnie. Waszym zadaniem jest opis, który sprzedaje.”',
      '„Klient płaci 10 zł za każdy punkt z listy: problem na start, 6 przymiotników, 2 przysłówki, stopień najwyższy, od ogółu do szczegółu, cena i hasło.”',
      '„Pitch to krótkie wystąpienie przed inwestorami. Tak zaczynają prawdziwe firmy: mają kilka minut, żeby przekonać kogoś z pieniędzmi. Wy macie 3 minuty i każdy wspólnik mówi co najmniej jedno zdanie.”',
    )}
    <p><b>Wzór do przeczytania na głos</b> (inny produkt, żeby nikt nie zgapił):</p>
    <div class="mow" style="background:#f6f1e7;border-left-color:#b9aa95;font-style:italic">„Czy znasz to? Pada deszcz, a twój parasol wywraca się na wietrze. Przedstawiamy Parasol Pancernik! To lekki, składany parasol w żółte kropki. Ma mocną, metalową rączkę i podwójny, wodoodporny materiał. Otwiera się szybko, jednym kliknięciem, a wiatr go nie złamie. To najwytrzymalszy parasol w mieście! Tylko 39 zł. Parasol Pancernik - deszcz cię nie zaskoczy!”</div>
    <p style="font-size:10pt">Przymiotniki: lekki, składany, żółte, mocną, metalową, podwójny, wodoodporny. Przysłówki: szybko. Stopień najwyższy: najwytrzymalszy.</p>
    ${klik('Zlecenie 2 → produkty → lista punktów → slajd ze stoperem (9:00). W ostatnich minutach przejdź po firmach i zerknij na listy. Po stoperze tabela: księgowy każdej firmy mówi, ile punktów odhaczyli, a ty klikasz +10 za punkt (max 60 zł). Jak ktoś przesadza - „pokaż te przymiotniki”.')}
    <p>Gdy firma utknie: <b>„Jaki jest ten budzik? Jaki kolor, jaki rozmiar, jaki dźwięk? A jak jeździ - szybko, głośno?”</b></p>
  </div>`),
  strona('', 'Kl. 4 · lekcja 40 · skrypt dla nauczyciela', 'Agencja reklamowa', `<div class="skrypt">
    ${faza('4. Pitche', '5 × 3 min')}
    ${mow(
      '„Cała firma wychodzi na środek. Reszta to inwestorzy - słuchacie uważnie, bo na końcu każdy zainwestuje w dwie firmy. Na swoją głosować nie wolno.”',
    )}
    ${klik('Pitche → slajd każdej firmy, kliknij Start (3:00). Ostatnie 30 s robi się pomarańczowe, po czasie sygnał - firma kończy zdanie i siada.')}
    <p>Jeśli zostanie chwila, jedno pytanie inwestora: „Dlaczego mam kupić to, a nie zwykły budzik?”, „Co jest najlepsze w waszym produkcie?”</p>
    ${faza('5. Inwestorzy i wyniki', '5 min')}
    ${mow(
      '„Każdy z was ma 2 głosy po 10 zł. Pytam o każdą firmę po kolei, kto inwestuje - podnosi rękę. Najwyżej 2 razy i nigdy przy swojej firmie. Głosujecie na najlepszy pitch i opis, nie na kolegów - prawdziwy inwestor, który daje pieniądze kolegom zamiast dobrym pomysłom, szybko bankrutuje.”',
    )}
    ${klik('Inwestorzy → tabela z głosami: + i - przy każdej firmie (głos = 10 zł). Strzałka → podium. Ostatni slajd: „To samo będzie na sprawdzianie”.')}
    ${mow(
      '„Zobaczcie, na czym dziś zarabialiście: przymiotnik musi pasować do rzeczownika, ci piekarze - mili, nie razem z przymiotnikiem, stół bo stoły, uwaga z u na początku. Dokładnie to będzie w poniedziałek na sprawdzianie. Kto dziś znalazł te błędy w ulotce, znajdzie je i tam.”',
    )}
    ${faza('Gdy zabraknie czasu', '')}
    <ul>
      <li>Skróć zlecenie 2 do 7 minut - opis może być krótszy, ważne są przymiotniki.</li>
      <li>Ostatnie pitche i głosowanie przenieś na początek kolejnej lekcji. Kapitał firm i nazwy zostają zapisane w przeglądarce na tym komputerze.</li>
      <li>Nowa gra (inna klasa): na slajdzie z nazwami firm przycisk „Nowa gra” czyści nazwy i pieniądze.</li>
    </ul>
    ${faza('Słowniczek biznesu - do wtrącenia po drodze', '')}
    <ul>
      <li><b>Kapitał</b> - pieniądze, z którymi firma zaczyna.</li>
      <li><b>Klient</b> - ktoś, kto płaci firmie za pracę (tu: piekarnia, producent budzika).</li>
      <li><b>Copywriter</b> - zawód: pisze teksty reklamowe.</li>
      <li><b>Korekta</b> - sprawdzanie tekstu przed drukiem. Błąd w druku kosztuje.</li>
      <li><b>Pitch</b> - krótkie wystąpienie, które ma przekonać inwestorów.</li>
      <li><b>Inwestor</b> - daje firmie pieniądze, bo wierzy, że pomysł się uda i zarobi.</li>
      <li><b>Wspólnicy</b> - ludzie, którzy razem prowadzą firmę i dzielą się pracą.</li>
    </ul>
    ${faza('Jak płacić - ściąga', '')}
    <table class="odp">
      <tr><td>Start</td><td>100 zł dla każdej firmy</td></tr>
      <tr><td>Ulotka</td><td>+10 zł za błąd, -10 zł za zepsutą pułapkę, +50 zł za wszystkie 10 bez pomyłki (max 150 zł)</td></tr>
      <tr><td>Opis</td><td>+10 zł za każdy z 6 punktów listy (max 60 zł)</td></tr>
      <tr><td>Inwestorzy</td><td>+10 zł za każdy głos (każdy uczeń 2 głosy, nie na swoją firmę)</td></tr>
    </table>
  </div>`),
].join('');

const html = (tytul, tresc) => `<!doctype html><html lang="pl"><head><meta charset="utf-8"><title>${tytul}</title><style>${STYL}</style></head><body>${tresc}</body></html>`;
const tmp = join(ROOT, 'tmp', 'agencja');
mkdirSync(tmp, { recursive: true });
const out = join(ROOT, 'public', 'materialy');
const pliki = [
  ['klasa4-agencja-teczki', html('Agencja reklamowa - teczki firm', [0, 1, 2, 3, 4].map(teczka).join(''))],
  ['klasa4-agencja-skrypt', html('Agencja reklamowa - skrypt', skrypt)],
];
for (const [nazwa, tresc] of pliki) {
  const h = join(tmp, `${nazwa}.html`);
  writeFileSync(h, tresc);
  await drukujPdf(h, join(out, `${nazwa}.pdf`), 9374);
  console.log(`public/materialy/${nazwa}.pdf`);
}
