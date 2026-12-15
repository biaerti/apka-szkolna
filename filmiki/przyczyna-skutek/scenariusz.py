# Klasa 4, lekcja 43: Jak powstala stolica Polski? Przyczyna i skutek (GWO s. 139-141).
# Legende o Warsie i Sawie opowiada lektor wlasnymi slowami (bez czytania tekstu z podrecznika).
# Pary przyczyna-skutek z zad. 2 s. 141 zostaja na lekcje; film ma wlasne.
from zbuduj import *
from kl4r4 import *

TYTUL = 'Przyczyna i skutek'
EMO = '🧜‍♀️🎣➡️'
KOLOR = '#0E7490'
PORT = 9452

PRZ, SKU = ('przyczyna', 'var(--fiolet)'), ('skutek', 'var(--zielony)')

SCENY = [
    intro(
        'Cześć! Pamiętacie, skąd się wzięła nazwa Warszawy? Dziś opowiemy tę legendę jeszcze raz i poszukamy w niej, '
        'co z czego wynika. Poznacie przyczynę i skutek, a także słowa, które je łączą. Czekają na was trzy zadania.',
        'Przyczyna i skutek',
        [('🧜‍♀️ Wars i Sawa', 'Warszawy'), ('❓ przyczyna', 'przyczynę'), ('➡️ skutek', 'skutek')],
    ),
    teoria(
        'wars',
        'Dawno temu nad Wisłą mieszkał młody rybak Wars. Pewnego wieczoru usłyszał piękny śpiew. To śpiewała syrena '
        'Sawa. Wars i Sawa pokochali się, ale nie mogli być razem, bo syrena nie mogła wyjść z wody. Sawa popłynęła do '
        'morza i zapytała inne syreny o radę. Dowiedziała się, że jeśli pokocha człowieka, zamiast ogona dostanie '
        'nogi. I tak się stało. Wars i Sawa wzięli ślub i zamieszkali nad Wisłą. Ludzie mówili: idziemy do Warsa i '
        'Sawy. Tak powstała nazwa Warszawa.',
        (1, 'LEGENDA'), 'Wars i Sawa 🧜‍♀️',
        lista(
            linia('🎣 rybak Wars słyszy śpiew syreny Sawy', 'śpiew'),
            linia('💔 kochają się, ale syrena nie może wyjść z wody', 'wody'),
            linia('🌊 Sawa płynie po radę do morza ➜ dostaje nogi', 'morza'),
            linia('💍 ślub i dom nad Wisłą', 'ślub'),
            linia('🏙️ „idziemy do Warsa i Sawy” ➜ <b>Warszawa</b>', 'nazwa'),
            szer=1000,
        ),
    ),
    teoria(
        'domino',
        'Przyczyna to powód. Odpowiada na pytanie: dlaczego? Skutek to to, co się potem stało. To jak w dominie: '
        'pierwsza kostka przewraca drugą. Sawa pięknie śpiewała. To przyczyna. Wars ją usłyszał i podpłynął. To skutek. '
        'Albo z życia: Kuba zaspał. To przyczyna. Spóźnił się do szkoły. To skutek.',
        (1, 'PRZYCZYNA I SKUTEK'), 'Przyczyna ➜ skutek 🎲',
        rzad(
            karta('przyczyna', 'dlaczego? powód', 'powód', 'var(--fiolet)', emo='❓'),
            karta('skutek', 'co się potem stało?', 'potem', 'var(--zielony)', emo='➡️'),
        ),
        lista(
            linia('🎶 Sawa pięknie śpiewała. ➜ 🛶 Wars podpłynął.', 'podpłynął'),
            linia('😴 Kuba zaspał. ➜ ⏰ Spóźnił się do szkoły.', 'Spóźnił'),
            szer=900,
        ),
    ),
]

Z1 = zadanie(
    1,
    'Zadanie pierwsze. Na ekranie są przyczyny. Do każdej wybierz pasujący skutek. Powiedz, który skutek wybierasz. '
    + MINUTA,
    (1, 'PRZYCZYNA I SKUTEK'), 'Przyczyna ➜ który skutek pasuje?',
    [
        zad('Spadł gruby śnieg. ➜ {{*Dzieci ulepiły bałwana.|Dzieci poszły na plażę.}}'),
        zad('Tomek nie podlewał kwiatka. ➜ {{Kwiatek urósł.|*Kwiatek zwiędł.}}'),
        zad('Ola zgubiła klucze. ➜ {{*Czeka pod drzwiami.|Wchodzi do domu.}}'),
        zad('Pies zjadł kanapkę Kuby. ➜ {{*Kuba jest głodny.|Kuba je kanapkę.}}'),
    ],
    pokaz='przyczyny',
)
SCENY += [
    Z1,
    odp(1,
        'Sprawdzamy. Spadł śnieg, więc dzieci ulepiły bałwana. Tomek nie podlewał kwiatka, więc kwiatek zwiędł. Ola '
        'zgubiła klucze, więc czeka pod drzwiami. A pies zjadł kanapkę Kuby, więc Kuba jest głodny.',
        Z1, ['bałwana', 'zwiędł', 'drzwiami', 'głodny']),
    teoria(
        'spojniki',
        'Przyczynę i skutek łączymy w jedno zdanie specjalnymi słowami. Słowa bo i ponieważ stawiamy przed przyczyną. '
        'Wars posmutniał, bo Sawa zniknęła. Słowa więc i dlatego stawiamy przed skutkiem. Sawa zniknęła, więc Wars '
        'posmutniał. I najważniejsze: przed tymi słowami zawsze stawiamy przecinek.',
        (2, 'SŁOWA-ŁĄCZNIKI'), 'bo · ponieważ · więc · dlatego 🔗',
        rzad(
            karta('bo · ponieważ', '➜ przed <b>przyczyną</b>', 'ponieważ', 'var(--fiolet)', emo='❓'),
            karta('więc · dlatego', '➜ przed <b>skutkiem</b>', 'dlatego', 'var(--zielony)', emo='➡️'),
        ),
        lista(
            linia('Wars posmutniał<span class="hl">, bo</span> Sawa zniknęła.', 'posmutniał'),
            linia('Sawa zniknęła<span class="hl">, więc</span> Wars posmutniał.', 'więc', po=0.2),
            linia('✏️ przed nimi zawsze <b>przecinek</b>', 'przecinek'),
            szer=900,
        ),
    ),
]

Z2 = zadanie(
    2,
    'Zadanie drugie. Co pasuje: bo czy więc? Przeczytaj zdanie po cichu i powiedz, które słowo wybierasz. ' + MINUTA,
    (2, 'SŁOWA-ŁĄCZNIKI'), 'Wybierz: bo czy więc?',
    [
        zad('Wars nie łowił ryb, {{*bo|więc}} tęsknił za Sawą.'),
        zad('Sawa pokochała człowieka, {{bo|*więc}} dostała nogi.'),
        zad('Rybak podpłynął bliżej, {{*bo|więc}} usłyszał śpiew.'),
        zad('Na weselu grała muzyka, {{bo|*więc}} wszyscy tańczyli.'),
    ],
    pokaz='zdanie',
)
SCENY += [
    Z2,
    odp(2,
        'Sprawdzamy. Wars nie łowił ryb, bo tęsknił. Tęsknota to przyczyna, więc bo. Sawa pokochała człowieka, więc '
        'dostała nogi. Nogi to skutek. Rybak podpłynął, bo usłyszał śpiew. Śpiew to przyczyna. A muzyka grała, więc '
        'wszyscy tańczyli. Taniec to skutek.',
        Z2, ['tęsknił', 'nogi', 'Rybak', 'tańczyli']),
]

Z3 = zadanie(
    3,
    'Zadanie trzecie. W tych zdaniach brakuje przecinka. Powiedz, przed którym słowem trzeba go postawić. ' + MINUTA,
    (2, 'SŁOWA-ŁĄCZNIKI'), 'Gdzie brakuje przecinka?',
    [
        zad('Było zimno więc założyłam czapkę.', 'przed „więc”', 'zimno, więc'),
        zad('Zostałem w domu ponieważ byłem chory.', 'przed „ponieważ”', 'w domu, ponieważ'),
        zad('Mama się uśmiechnęła bo dostała kwiaty.', 'przed „bo”', 'uśmiechnęła, bo'),
        zad('Padał deszcz dlatego mecz przełożono.', 'przed „dlatego”', 'deszcz, dlatego'),
    ],
    pokaz='zdaniach',
)
SCENY += [
    Z3,
    odp(3,
        'Sprawdzamy. Było zimno, przecinek, więc założyłam czapkę. Zostałem w domu, przecinek, ponieważ byłem chory. '
        'Mama się uśmiechnęła, przecinek, bo dostała kwiaty. Padał deszcz, przecinek, dlatego mecz przełożono. Zawsze '
        'przecinek stoi tuż przed słowem-łącznikiem.',
        Z3, ['zimno', 'chory', 'kwiaty', 'deszcz']),
    zapamietaj(
        'Zapamiętaj! Przyczyna to powód, odpowiada na pytanie dlaczego. Skutek to to, co się potem stało. Słowa bo i '
        'ponieważ stawiamy przed przyczyną, a więc i dlatego przed skutkiem. Przed tymi słowami zawsze stawiamy '
        'przecinek. Brawo!',
        [
            ('❓ przyczyna: dlaczego? powód', 'powód'),
            ('➡️ skutek: co się potem stało?', 'potem'),
            ('🔗 bo, ponieważ ➜ przyczyna · więc, dlatego ➜ skutek', 'ponieważ'),
            ('✏️ przed bo, ponieważ, więc, dlatego - przecinek!', 'przecinek'),
        ],
    ),
]
