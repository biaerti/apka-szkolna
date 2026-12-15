# Klasa 4, lekcja 45: Polska - moj dom. Symbole narodowe i patriota (GWO s. 142-144 i 148-149).
# Tematy 5 i 7 razem. Bez wierszy Slonimskiego i Rusinka; przyklady codziennego patriotyzmu wlasne
# (inne niz w "Cos jej winien?").
from zbuduj import *
from kl4r4 import *

TYTUL = 'Symbole narodowe i patriota'
EMO = '🇵🇱🦅🎵'
KOLOR = '#B91C1C'
PORT = 9454

FLAGA = ('<div style="width:150px;height:96px;margin:4px auto;border:3px solid #ccc;border-radius:4px;overflow:hidden">'
         '<div style="height:50%;background:#fff"></div><div style="height:50%;background:#DC143C"></div></div>')

SCENY = [
    intro(
        'Cześć! Wyobraźcie sobie stadion. Gra reprezentacja Polski. Na trybunach morze biało-czerwonych flag. Wszyscy '
        'wstają i śpiewają hymn. Dziś o symbolach naszego kraju i o tym, kim jest patriota. Czekają na was trzy '
        'zadania.',
        'Symbole narodowe i patriota',
        [('🇵🇱 symbole', 'symbolach'), ('❤️ patriota', 'patriota')],
    ),
    teoria(
        'symbole',
        'Polska ma trzy symbole narodowe. Pierwszy to flaga: dwa poziome pasy, biały na górze i czerwony na dole. '
        'Biel oznacza czystość i dobro, a czerwień odwagę. Drugi symbol to godło: biały orzeł w złotej koronie na '
        'czerwonym tle. Pamiętacie orła z legendy o Lechu? Trzeci symbol to hymn, czyli Mazurek Dąbrowskiego.',
        (1, 'SYMBOLE'), 'Trzy symbole Polski',
        rzad(
            karta('flaga', FLAGA + 'biały na górze, czerwony na dole', 'flaga', 'var(--ak)'),
            karta('godło', '<div style="font-size:70px;line-height:1.2">🦅👑</div>biały orzeł w złotej koronie, '
                  'czerwone tło', 'godło', 'var(--ak)'),
            karta('hymn', '<div style="font-size:70px;line-height:1.2">🎵</div>Mazurek Dąbrowskiego', 'hymn',
                  'var(--ak)'),
        ),
    ),
    teoria(
        'szacunek',
        'Symbole widzimy na co dzień, na przykład w szkole. Ale najwięcej flag jest w święta. Drugi maja to Dzień '
        'Flagi. Trzeci maja to Święto Konstytucji. A jedenasty listopada to Narodowe Święto Niepodległości. Do symboli '
        'odnosimy się z szacunkiem. Flaga nie leży na ziemi i nie wisi do góry nogami. Podczas hymnu stoimy prosto i '
        'nie rozmawiamy.',
        (1, 'SYMBOLE'), 'Święta i szacunek 📅',
        rzad(
            karta('2 maja', 'Dzień Flagi', 'Flagi', 'var(--ak)', emo='🇵🇱'),
            karta('3 maja', 'Święto Konstytucji', 'Konstytucji', 'var(--ak)', emo='📜'),
            karta('11 listopada', 'Święto Niepodległości', 'Niepodległości', 'var(--ak)', emo='🎉'),
        ),
        lista(
            linia('🚫 flaga nie leży na ziemi, nie wisi do góry nogami', 'nogami'),
            linia('🧍 przy hymnie stoimy prosto i nie rozmawiamy', 'stoimy'),
            szer=960,
        ),
    ),
]

Z1 = zadanie(
    1,
    'Zadanie pierwsze. Czy to dobre zachowanie wobec symboli narodowych? Przy każdym zdaniu powiedz: tak albo nie. '
    + MINUTA,
    (1, 'SYMBOLE'), 'Czy to dobre zachowanie wobec symboli?',
    [
        zad('Kuba wiesza flagę czerwonym pasem do góry.', 'nie', 'biały na górze!', kolor='var(--roz)'),
        zad('Podczas hymnu Ola stoi prosto i nie rozmawia.', 'tak'),
        zad('Po meczu ktoś zostawia flagę w błocie.', 'nie', 'brak szacunku', kolor='var(--roz)'),
        zad('Jedenastego listopada rodzina wiesza flagę na balkonie.', 'tak'),
        zad('Podczas hymnu Szymek je chipsy.', 'nie', 'przy hymnie stoimy', kolor='var(--roz)'),
    ],
    pokaz='zdaniu', opcje=[TAK, NIE],
)
SCENY += [
    Z1,
    odp(1,
        'Sprawdzamy. Kuba źle powiesił flagę, bo biały pas musi być na górze. Ola zachowuje się dobrze. Flaga w '
        'błocie to brak szacunku. Flaga na balkonie w święto to dobry pomysł. A chipsy podczas hymnu? Nie, wtedy '
        'stoimy spokojnie.',
        Z1, ['Kuba', 'Ola', 'błocie', 'balkonie', 'chipsy']),
    teoria(
        'patriota',
        'Patriota to ktoś, kto kocha swoją ojczyznę i jest gotów wiele dla niej zrobić. Dawniej, gdy Polska walczyła '
        'o wolność, patrioci szli na wojnę, a nawet oddawali życie. Dziś Polska jest wolna. Jak więc być patriotą '
        'dzisiaj? Na co dzień. Dbać o przyrodę. Mówić piękną polszczyzną. Pomagać innym. Znać historię swojej okolicy. '
        'I szanować symbole.',
        (2, 'PATRIOTA'), 'Kim jest patriota? ❤️',
        karta('kocha ojczyznę i jest gotów wiele dla niej zrobić', '', 'kocha', 'var(--ak)', emo='❤️🇵🇱',
              styl='width:1000px;margin:16px auto 0'),
        rzad(
            karta('dawniej', 'walka o wolność', 'Dawniej', 'var(--szary)', emo='⚔️'),
            karta('dziś', 'codzienne sprawy', 'dzisiaj', 'var(--zielony)', emo='🌱'),
        ),
        chipy(chip('🌳 przyroda', 'przyrodę', 'var(--zielony)'), chip('🗣️ piękny język', 'polszczyzną', 'var(--zielony)'),
              chip('🤝 pomoc', 'Pomagać', 'var(--zielony)'), chip('🏛️ historia okolicy', 'okolicy', 'var(--zielony)'),
              chip('🇵🇱 symbole', 'symbole', 'var(--zielony)')),
    ),
]

Z2 = zadanie(
    2,
    'Zadanie drugie. Czy tak zachowuje się patriota? Przy każdym zdaniu powiedz: tak albo nie. ' + MINUTA,
    (2, 'PATRIOTA'), 'Czy tak zachowuje się patriota?',
    [
        zad('Zosia sadzi z klasą drzewa w parku.', 'tak'),
        zad('Michał niszczy ławkę na placu zabaw.', 'nie', kolor='var(--roz)'),
        zad('Hania uczy kolegę z Ukrainy polskich słów.', 'tak'),
        zad('Igor zapala znicz na grobie żołnierzy.', 'tak'),
        zad('Ktoś przedrzeźnia kolegę, bo mówi z akcentem.', 'nie', kolor='var(--roz)'),
        zad('Natalia poznaje w muzeum historię swojego miasta.', 'tak'),
    ],
    pokaz='zdaniu', opcje=[TAK, NIE],
)
SCENY += [
    Z2,
    odp(2,
        'Sprawdzamy. Zosia dba o przyrodę, więc tak. Michał niszczy wspólną ławkę, więc nie. Hania pomaga koledze '
        'poznać nasz język, tak. Igor pamięta o bohaterach, tak. Przedrzeźnianie kogoś to nie patriotyzm, to '
        'dokuczanie. A Natalia poznaje historię swojego miasta, więc tak.',
        Z2, ['Zosia', 'Michał', 'Hania', 'Igor', 'Przedrzeźnianie', 'Natalia']),
    teoria(
        'haslo',
        'Patriotyzm można też promować, na przykład plakatem z hasłem. Dobre hasło jest krótkie, łatwo je zapamiętać i '
        'do czegoś zachęca. Często ma rym albo wykrzyknik. Na przykład: Mów pięknie po polsku, nie tylko od święta!',
        (3, 'HASŁO'), 'Dobre hasło na plakat 📣',
        chipy(chip('✂️ krótkie', 'krótkie', 'var(--ak)'), chip('🧠 łatwe do zapamiętania', 'zapamiętać', 'var(--ak)'),
              chip('👉 zachęca', 'zachęca', 'var(--ak)'), chip('🎶 rym, wykrzyknik', 'wykrzyknik', 'var(--ak)')),
        karta('„Mów pięknie po polsku, nie tylko od święta!”', '', 'Mów', 'var(--ak)', emo='📣',
              styl='width:900px;margin:22px auto 0'),
    ),
]

Z3 = zadanie(
    3,
    'Zadanie trzecie. Które hasło najlepiej nadaje się na plakat? Wybierz jedno i powiedz, dlaczego. ' + MINUTA,
    (3, 'HASŁO'), 'Które hasło jest najlepsze na plakat?',
    [
        zad('Las trzeba sprzątać, bo śmieci szkodzą zwierzętom.',
            'za długie', kolor='var(--roz)'),
        zad('((Czysty las - szczęśliwy kraj!))', 'najlepsze ✅', 'krótkie, z wykrzyknikiem'),
        zad('Las.', 'nie zachęca', kolor='var(--roz)'),
        zad('Śmieci w lesie? Nie mój problem.', 'zniechęca', kolor='var(--roz)'),
    ],
    pokaz='hasło',
)
SCENY += [
    Z3,
    odp(3,
        'Sprawdzamy. Pierwsze hasło jest za długie, nikt go nie przeczyta w biegu. Najlepsze jest drugie: Czysty las, '
        'szczęśliwy kraj! Jest krótkie, łatwe do zapamiętania i ma wykrzyknik. Trzecie, samo słowo las, do niczego nie '
        'zachęca. A czwarte wręcz zniechęca do dbania o las.',
        Z3, ['długie', 'Czysty', 'trzecie', 'czwarte']),
    zapamietaj(
        'Zapamiętaj! Symbole narodowe Polski to flaga, godło i hymn. Flaga ma biały pas na górze i czerwony na dole. '
        'Godło to biały orzeł w złotej koronie na czerwonym tle. Hymn to Mazurek Dąbrowskiego. Patriota kocha '
        'ojczyznę i dba o nią na co dzień. Brawo!',
        [
            ('🇵🇱 flaga: biały na górze, czerwony na dole', 'flaga'),
            ('🦅 godło: biały orzeł w złotej koronie, czerwone tło', 'Godło'),
            ('🎵 hymn: Mazurek Dąbrowskiego', 'Mazurek'),
            ('❤️ patriota kocha ojczyznę i dba o nią na co dzień', 'Patriota'),
        ],
    ),
]
