// Quiz na zywo - klasa 7 (zastepstwo w 7A, 16.12.2026): „Opowieść wigilijna” Ch. Dickensa.
// Dokladnie to, co bylo na lekcji (public/materialy/zastepstwa/7a-opowiesc-wigilijna.html):
// gatunek (opowiadanie, realizm + fantastyka, cechy przypowiesci), bohater dynamiczny,
// alegoria, problematyka i motywy. Zle odpowiedzi to typowe pomylki, nie bzdury.

import type { PytanieGry } from '../../lib/gra';

export const PYTANIA: PytanieGry[] = [
  // Rozgrzewka - fabula
  { typ: 'jeden', t: 'Kto jako pierwszy odwiedza Scrooge’a w wigilijną noc?', o: ['Duch Obecnych Świąt', 'duch Jakuba Marleya', 'Duch Przyszłych Świąt', 'Bob Cratchit'], ok: 1, dlaczego: 'Najpierw przychodzi duch dawnego wspólnika, Marleya. To on zapowiada wizyty trzech duchów.' },
  { typ: 'jeden', t: 'Ilu duchów świąt zapowiada Marley?', o: ['jednego', 'dwóch', 'czterech', 'trzech'], ok: 3, dlaczego: 'Duch Wigilijnej Przeszłości, Duch Obecnych Świąt i Duch Przyszłych Świąt - trzech.' },
  { typ: 'jeden', t: 'Co pokazuje Scrooge’owi Duch Przyszłych Świąt?', o: ['jego samotną śmierć i opuszczony grób', 'jego dzieciństwo w szkole', 'wigilię u siostrzeńca', 'pierwszą miłość'], ok: 0, dlaczego: 'Przyszłość: nikt nie płacze po Scrooge’u, ludzie rozkradają jego rzeczy, zostaje zaniedbany grób.' },
  { typ: 'jeden', t: 'Kim jest Bob Cratchit?', o: ['siostrzeńcem Scrooge’a', 'dawnym wspólnikiem', 'biednym urzędnikiem w kantorze Scrooge’a', 'jednym z duchów'], ok: 2, dlaczego: 'Bob pracuje u Scrooge’a za marną pensję. Jego syn to chory Tiny Tim (Maleństwo).' },
  // Gatunek
  { typ: 'jeden', t: 'Do jakiego gatunku literackiego zaliczamy „Opowieść wigilijną”?', o: ['powieść', 'opowiadanie', 'baśń', 'nowela'], ok: 1, czas: 25, dlaczego: 'To krótki utwór prozą z jednym głównym wątkiem i niewielu bohaterami - opowiadanie.' },
  { typ: 'wiele', t: 'Zaznacz WSZYSTKIE cechy opowiadania, które ma „Opowieść wigilijna”.', o: ['jest pisana prozą', 'ma jeden główny wątek', 'jest pisana wierszem', 'ma narratora, który opowiada historię'], ok: [0, 1, 3], czas: 30, dlaczego: 'Opowiadanie to proza (nie wiersz), z narratorem i jednym głównym wątkiem: przemianą Scrooge’a.' },
  { typ: 'jeden', t: 'Jak Dickens nazwał części swojej opowieści?', o: ['aktami', 'pieśniami', 'strofami, jak w kolędzie', 'tomami'], ok: 2, dlaczego: 'W oryginale to „kolęda prozą” (A Christmas Carol), a pięć części nazywa się strofami, jak w kolędzie.' },
  { typ: 'jeden', t: 'Który element świata przedstawionego jest FANTASTYCZNY?', o: ['zimowy Londyn', 'kantor Scrooge’a', 'bieda rodziny Cratchitów', 'wędrówka z duchem w czasie'], ok: 3, dlaczego: 'Londyn, kantor i bieda mogły istnieć naprawdę - to realizm. Duchy i wędrówki w czasie to fantastyka.' },
  { typ: 'wiele', t: 'Zaznacz WSZYSTKIE elementy REALISTYCZNE.', o: ['ulice Londynu w XIX wieku', 'duch Marleya w łańcuchach', 'praca urzędnika za marną pensję', 'choroba biednego dziecka'], ok: [0, 2, 3], dlaczego: 'Londyn, praca za grosze i choroba Tima to prawdziwe obrazy z czasów Dickensa. Duch to fantastyka.' },
  { typ: 'jeden', t: 'Co „Opowieść wigilijna” ma wspólnego z przypowieścią?', o: ['zawiera uniwersalną naukę dla każdego czytelnika', 'jest bardzo krótka i pisana wierszem', 'występują w niej tylko zwierzęta', 'kończy się źle'], ok: 0, czas: 25, dlaczego: 'Przypowieść (parabola) uczy, jak żyć. Historia Scrooge’a mówi każdemu: nigdy nie jest za późno, by się zmienić.' },
  { typ: 'krotka', t: 'Wpisz drugą nazwę przypowieści (zaczyna się na „p”, ma 8 liter).', ok: ['parabola'], dlaczego: 'Przypowieść to inaczej parabola: prosta historia, pod którą kryje się ogólna nauka.' },
  // Bohater dynamiczny
  { typ: 'jeden', t: 'Dlaczego Scrooge to bohater dynamiczny?', o: ['bo dużo podróżuje', 'bo zmienia się w trakcie utworu', 'bo jest bogaty', 'bo jest głównym bohaterem'], ok: 1, dlaczego: 'Bohater dynamiczny przechodzi przemianę. Scrooge ze skąpca staje się hojny i życzliwy.' },
  { typ: 'jeden', t: 'Jak Scrooge mówił o świętach PRZED przemianą?', o: ['„Wesołych świąt wszystkim!”', '„Święta to czas dla rodziny.”', '„Bzdura!” (ang. Humbug!)', '„Czekam na nie cały rok.”'], ok: 2, dlaczego: 'Na początku Scrooge kwituje święta słowem „Bzdura!” i odmawia datku na biednych.' },
  { typ: 'wiele', t: 'Zaznacz WSZYSTKO, co Scrooge robi PO przemianie.', o: ['posyła indyka Cratchitom', 'podnosi Bobowi pensję', 'odmawia datku na biednych', 'idzie na obiad do siostrzeńca'], ok: [0, 1, 3], dlaczego: 'Po przemianie Scrooge pomaga Cratchitom, daje datek, odwiedza Freda. Odmawiał datku przed przemianą.' },
  // Alegoria
  { typ: 'jeden', t: 'Łańcuch Marleya z kasetek i kluczy to alegoria. Co oznacza?', o: ['bogactwo, które daje szczęście', 'więzienie w Londynie', 'zło i chciwość, które Marley „wykuł” za życia', 'przyjaźń wspólników'], ok: 2, czas: 25, dlaczego: 'Alegoria to obraz z ukrytym znaczeniem. Łańcuch to kara za chciwość - Marley sam go wykuł za życia.' },
  { typ: 'jeden', t: 'Dwoje dzieci pod płaszczem Ducha Obecnych Świąt to…', o: ['Niewiedza i Nędza', 'dzieci Boba Cratchita', 'siostrzeńcy Scrooge’a', 'Przeszłość i Przyszłość'], ok: 0, dlaczego: 'To alegoria: Niewiedza i Nędza - zło, które rośnie, gdy ludzie odwracają się od biednych.' },
  // Problematyka i motywy
  { typ: 'wiele', t: 'Zaznacz WSZYSTKIE problemy, o których mówi „Opowieść wigilijna”.', o: ['chciwość i skąpstwo', 'samotność', 'bieda i obojętność bogatych', 'wyścig w kosmos'], ok: [0, 1, 2], dlaczego: 'Utwór mówi o chciwości, samotności, biedzie i obojętności. Kosmosu tam nie ma.' },
  { typ: 'jeden', t: 'Który motyw jest NAJWAŻNIEJSZY w „Opowieści wigilijnej”?', o: ['motyw podróży morskiej', 'motyw przemiany człowieka', 'motyw wojny', 'motyw zemsty'], ok: 1, dlaczego: 'Cała historia prowadzi do przemiany Scrooge’a. Duchy są po to, żeby go zmienić.' },
  { typ: 'jeden', t: 'Tiny Tim (Maleństwo) to przykład motywu…', o: ['skąpca', 'ducha', 'zemsty', 'dziecka, które budzi współczucie'], ok: 3, dlaczego: 'Chory, ale pogodny Tim budzi w Scrooge’u współczucie. To jeden z powodów jego przemiany.' },
  { typ: 'jeden', t: 'Skąpiec, który kocha pieniądze bardziej niż ludzi, to motyw…', o: ['skąpca', 'wędrowca', 'rycerza', 'sieroty'], ok: 0, dlaczego: 'Scrooge to klasyczny skąpiec. Jego nazwisko po angielsku stało się nawet określeniem sknery.' },
  { typ: 'krotka', t: 'Jak nazywa się dobroduszny siostrzeniec Scrooge’a, który co roku zaprasza go na święta?', ok: ['Fred'], dlaczego: 'Fred co roku zaprasza wuja i nie obraża się, choć Scrooge mu odmawia.' },
  // Wlasne slowa
  { typ: 'otwarta', t: 'Czym jest bohater dynamiczny? Wyjaśnij i podaj przykład z „Opowieści wigilijnej”.', wzor: 'Bohater dynamiczny to postać, która zmienia się w trakcie utworu (charakter, poglądy, zachowanie). Przykład: Scrooge - ze skąpca i samotnika staje się hojny i życzliwy.', kryteria: '1 pkt: bohater dynamiczny zmienia się w trakcie utworu (własne słowa wystarczą). 1 pkt: przykład Scrooge’a z kierunkiem zmiany (np. skąpy -> hojny). Błędy ortograficzne nie odbierają punktów.', maks: 2, czas: 90 },
  { typ: 'otwarta', t: 'Jaką naukę daje nam dziś „Opowieść wigilijna”? Napisz jedno-dwa zdania.', wzor: 'Np. Nigdy nie jest za późno, żeby się zmienić i zacząć dbać o innych. Ludzie są ważniejsi niż pieniądze.', kryteria: '1 pkt: nauka pasuje do utworu (przemiana, życzliwość, pomoc biednym, ludzie ważniejsi niż pieniądze, nigdy nie jest za późno). 1 pkt: myśl jest ogólna, dotyczy każdego, a nie tylko Scrooge’a.', maks: 2, czas: 90 },
];
