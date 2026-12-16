// Quiz na zywo - klasa 5B (zastepstwo 16.12.2026): powtorka dzialow 1-3 NEON 5 do tego, co klasa miala
// (do tematu o pracy filmowcow) + lektura „Lew, czarownica i stara szafa”.
// Dzial 1 i 2 - wybrane pytania z naszych kahootow (materialy/klasa5-dzial*/kahoot.mjs), dzial 3 - z quizu
// klasa5-dzial3 bez sprawozdania i liczebnikow (5B jeszcze ich nie miala). Narnia - pytania wlasne.

import type { PytanieGry } from '../../lib/gra';
import { PYTANIA as D3 } from './klasa5-dzial3';

// epitet, autorytet / idol, dedykacja, odmiana i stopniowanie przymiotnika, ludzie filmu
const Z_DZIALU_3 = [0, 4, 6, 8, 9, 17, 23, 24, 27, 29, 30, 32].map((i) => D3[i]);

export const PYTANIA: PytanieGry[] = [
  // Dzial 1 (z kahoota klasa5-dzial1)
  { typ: 'jeden', t: 'Który zapis dialogu jest poprawny?', o: ['– Idę już. – powiedziała Ola.', '– Idę już – Powiedziała Ola.', '– Idę już – powiedziała Ola.', '– Idę już, powiedziała Ola.'], ok: 2, czas: 30 },
  { typ: 'jeden', t: 'Słowa narratora po wypowiedzi bohatera („– Pomóż mi – … Kuba”) zaczynamy…', o: ['wielką literą', 'małą literą', 'od kropki', 'od dwukropka'], ok: 1 },
  { typ: 'jeden', t: 'Na jakie pytania odpowiada wstęp opowiadania?', o: ['Jak to się skończyło?', 'Co się nagle stało?', 'Kto? Gdzie? Kiedy?', 'Czego mnie to nauczyło?'], ok: 2 },
  { typ: 'jeden', t: 'Która część opowiadania jest najdłuższa?', o: ['Wstęp', 'Rozwinięcie', 'Zakończenie', 'Wszystkie są równe'], ok: 1 },
  { typ: 'jeden', t: 'Ile liter i ile głosek ma wyraz „czapka”?', o: ['6 liter, 6 głosek', '5 liter, 5 głosek', '6 liter, 5 głosek', '5 liter, 6 głosek'], ok: 2 },
  { typ: 'jeden', t: 'Które spółgłoski są miękkie?', o: ['sz, ż, cz, dż', 'ć, ś, ź, ń, dź', 's, z, c, dz', 'b, d, g, w'], ok: 1 },
  { typ: 'jeden', t: 'Kasa, kasza, Kasia. W którym wyrazie jest głoska cisząca?', o: ['kasa', 'kasza', 'Kasia', 'w żadnym'], ok: 2 },
  { typ: 'jeden', t: 'Która forma czasownika jest nieosobowa?', o: ['sprzątano', 'sprzątam', 'sprzątasz', 'sprzątali'], ok: 0 },
  { typ: 'jeden', t: '„Ktoś zamknął drzwi.” Jak to powiedzieć formą nieosobową?', o: ['Zamknąłem drzwi.', 'Zamknięto drzwi.', 'Zamknij drzwi.', 'Zamknęli drzwi.'], ok: 1 },
  { typ: 'jeden', t: '„Posprzątaj swój pokój!” - w jakim trybie jest czasownik?', o: ['oznajmującym', 'rozkazującym', 'przypuszczającym', 'nieosobowym'], ok: 1 },
  { typ: 'jeden', t: '„Pojechałabym nad morze.” - w jakim trybie jest czasownik?', o: ['przypuszczającym', 'oznajmującym', 'rozkazującym', 'bezokolicznik'], ok: 0 },
  { typ: 'jeden', t: 'Który zapis jest poprawny?', o: ['zagrał bym', 'zagrałbym', 'zagrał-bym', 'zagrałby m'], ok: 1 },
  { typ: 'jeden', t: 'Rymy w schemacie ABAB to rymy…', o: ['krzyżowe', 'parzyste', 'okalające', 'niedokładne'], ok: 0 },
  // Dzial 2 (z kahoota klasa5-dzial2)
  { typ: 'jeden', t: 'W którym wyrażeniu jest porównanie?', o: ['srebrny księżyc', 'głodny jak wilk', 'fala śmiechu', 'stalowe nerwy'], ok: 1 },
  { typ: 'jeden', t: 'Które wyrażenie to przenośnia?', o: ['drewniany stół', 'szybki jak rakieta', 'rzeka ludzi', 'czerwone jabłko'], ok: 2 },
  { typ: 'jeden', t: '„Mieć głowę w chmurach” znaczy…', o: ['być bardzo wysokim', 'latać samolotem', 'marzyć i nie uważać', 'mieć gorączkę'], ok: 2 },
  { typ: 'jeden', t: '„Wziąć nogi za pas” znaczy…', o: ['uciec', 'zawiązać buty', 'zatańczyć', 'zasnąć'], ok: 0 },
  { typ: 'jeden', t: 'Które słowo jest zdrobnieniem?', o: ['ptaszysko', 'ptak', 'ptaszek', 'ptactwo'], ok: 2 },
  { typ: 'jeden', t: 'Które słowo jest zgrubieniem?', o: ['wilczek', 'wilczysko', 'wilk', 'wilczyca'], ok: 1 },
  { typ: 'jeden', t: 'Które zdanie to dobre zdanie od „ja”?', o: ['Ty zawsze wszystko psujesz!', 'Jestem smutna, bo nikt mnie nie zaprosił.', 'Jesteś okropny!', 'Nigdy więcej z tobą nie gadam!'], ok: 1, czas: 30 },
  { typ: 'jeden', t: '„Przyglądam się kotu.” W jakim przypadku jest „kotu”?', o: ['dopełniacz', 'celownik', 'biernik', 'miejscownik'], ok: 1 },
  { typ: 'jeden', t: 'Na jakie pytania odpowiada dopełniacz?', o: ['kto? co?', 'kogo? czego?', 'komu? czemu?', 'o kim? o czym?'], ok: 1 },
  { typ: 'jeden', t: 'Który rzeczownik ma TYLKO liczbę mnogą?', o: ['spodnie', 'powietrze', 'młodzież', 'krzesło'], ok: 0 },
  { typ: 'jeden', t: 'Dlaczego „mróz” piszemy przez ó?', o: ['bo mrozy', 'bo mrużyć', 'bo to wyjątek', 'bo jest zima'], ok: 0 },
  { typ: 'jeden', t: 'Na jakie pytania odpowiada wstęp sprawozdania?', o: ['kto? co? kiedy? gdzie?', 'jak się czułem?', 'co było na końcu?', 'czego się nauczyłem?'], ok: 0 },
  { typ: 'jeden', t: 'Które zdanie to reklama, a nie informacja?', o: ['Basen jest otwarty od 7.00.', 'Pociąg odjeżdża o 9.15.', 'Najlepsza pizza w mieście! Druga GRATIS!', 'Sklep jest zamknięty w niedzielę.'], ok: 2, czas: 30 },
  // Dzial 3
  ...Z_DZIALU_3,
  // Lektura: C.S. Lewis, „Lew, czarownica i stara szafa”
  { typ: 'jeden', t: 'Dlaczego rodzeństwo Pevensie zamieszkało w domu starego profesora?', o: ['bo rodzice wyjechali na urlop', 'wyjechali z Londynu przed nalotami w czasie wojny', 'bo wygrali konkurs', 'bo profesor był ich nauczycielem'], ok: 1, dlaczego: 'Trwała wojna, Londyn był bombardowany, więc dzieci wysłano na wieś do domu profesora.' },
  { typ: 'krotka', t: 'Jak ma na imię najmłodsza z rodzeństwa, która pierwsza trafia do Narnii?', ok: ['Łucja', 'Łusia'], dlaczego: 'Łucja pierwsza weszła do szafy. Rodzeństwo: Piotr, Zuzanna, Edmund i Łucja.' },
  { typ: 'jeden', t: 'Kogo Łucja spotyka w Narnii jako pierwszego?', o: ['Aslana', 'Białą Czarownicę', 'fauna, pana Tumnusa', 'bobra'], ok: 2, dlaczego: 'Pierwszy jest faun Tumnus. Zaprasza Łucję na herbatę.' },
  { typ: 'jeden', t: 'Jak wygląda Narnia rządzona przez Białą Czarownicę?', o: ['zawsze jest lato', 'zawsze jest zima, ale nigdy Boże Narodzenie', 'zawsze jest noc', 'wszystko jest z kamienia'], ok: 1, dlaczego: 'Czary Białej Czarownicy sprawiły, że w Narnii trwa wieczna zima bez świąt.' },
  { typ: 'jeden', t: 'Czym Biała Czarownica kusi Edmunda?', o: ['złotą koroną i mieczem', 'nowym rowerem', 'magiczną różdżką', 'słodyczami i obietnicą władzy'], ok: 3, dlaczego: 'Edmund dostaje słodkie rachatłukum i obietnicę, że zostanie księciem, a potem królem.' },
  { typ: 'jeden', t: 'Kim jest Aslan?', o: ['wielkim lwem, prawdziwym królem Narnii', 'bratem Czarownicy', 'starym profesorem', 'gadającym bobrem'], ok: 0, dlaczego: 'Aslan to lew - prawowity władca Narnii. Uosabia dobro.' },
  { typ: 'jeden', t: 'Co robi Aslan, żeby ocalić Edmunda?', o: ['ucieka z Narnii', 'oddaje za niego życie na Kamiennym Stole', 'zamienia go w kamień', 'płaci Czarownicy złotem'], ok: 1, dlaczego: 'Aslan oddaje życie za zdrajcę, a potem ożywa - dobro okazuje się silniejsze od zła.' },
  { typ: 'wiele', t: 'Zaznacz WSZYSTKIE postacie, które stoją po stronie DOBRA.', o: ['Aslan', 'państwo Bobrowie', 'Biała Czarownica', 'pan Tumnus'], ok: [0, 1, 3], dlaczego: 'Aslan, Bobrowie i Tumnus pomagają dzieciom. Biała Czarownica to zło.' },
  { typ: 'jeden', t: 'Do jakiego gatunku należy „Lew, czarownica i stara szafa”?', o: ['powieść fantasy', 'baśń ludowa', 'bajka z morałem', 'reportaż'], ok: 0, dlaczego: 'To powieść fantasy: obok naszego świata istnieje świat magiczny, z czarami i gadającymi zwierzętami.' },
  { typ: 'jeden', t: 'Co dzieje się na końcu, gdy dzieci wracają przez szafę?', o: ['minęło wiele lat', 'nie mogą już wrócić do domu', 'w ich świecie nie minął prawie żaden czas', 'profesor gniewa się na nie'], ok: 2, dlaczego: 'W Narnii dzieci dorosły i rządziły jako królowie, a po powrocie znów były dziećmi - jak tuż po wejściu.' },
  { typ: 'otwarta', t: 'Jak zmienia się Edmund w powieści? Napisz, jaki był na początku, a jaki na końcu.', wzor: 'Na początku Edmund był złośliwy, zazdrosny i zdradził rodzeństwo dla słodyczy i władzy. Na końcu żałuje, walczy po stronie Aslana i staje się dzielnym, sprawiedliwym królem.', kryteria: '1 pkt: jaki był na początku (złośliwy, kłamał, zdradził, dał się skusić Czarownicy). 1 pkt: jaki jest na końcu (żałuje, walczy dzielnie, poprawia się, zostaje królem).', maks: 2, czas: 90 },
  { typ: 'otwarta', t: 'Gdybyś mógł / mogła wejść do Narnii, co chciałbyś / chciałabyś tam zobaczyć? Dlaczego?', wzor: 'Np. Chciałabym poznać Aslana, bo jest mądry i dobry. / Chciałbym zobaczyć zamek Ker-Paravel.', kryteria: '1 pkt: coś z Narnii z lektury (postać, miejsce, zdarzenie). 1 pkt: uzasadnienie (bo..., ponieważ...).', maks: 2, czas: 60 },
];
