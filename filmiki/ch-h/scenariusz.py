# Klasa 4, lekcja 48: Tajniki polskiej ortografii - pisownia ch i h (GWO s. 157-158).
# Zasady jak w ramce s. 157. W narracji litery slownie ("ce ha", "ha", "es zet", "gie", "zet"), same
# litery tylko na ekranie. Wyrazy w zadaniach inne niz w zadaniach podrecznika.
from zbuduj import *
from kl4r4 import *

TYTUL = 'Pisownia ch i h'
EMO = '🐹🏖️✍️'
KOLOR = '#C2410C'
PORT = 9457

CH = '<span style="color:var(--niebieski)">ch</span>'
H = '<span style="color:#EA580C">h</span>'

SCENY = [
    intro(
        'Cześć! Chomik i hamak. Słychać ten sam dźwięk, a piszemy go inaczej. W chomiku jest ce ha, a w hamaku samo '
        'ha. Skąd wiadomo, co wybrać? Dziś poznacie zasady i kilka sprytnych sposobów. Czekają na was trzy zadania.',
        'Pisownia ch i h',
        [('🐹 chomik', 'chomiku'), ('🏖️ hamak', 'hamaku'), ('🧠 zasady', 'zasady')],
    ),
    teoria(
        'wymiana',
        'Najlepszy sposób to wymiana. Ce ha piszemy, gdy w wyrazie z tej samej rodziny zamienia się na es zet. Mucha i '
        'muszka. Cichy i ciszej. A samo ha piszemy, gdy zamienia się na gie albo na żet. Wahać się i waga. Druh i '
        'drużyna.',
        (1, 'WYMIANA'), 'Sprawdź w rodzinie! 🔄',
        rzad(
            karta(f'{CH} ➜ sz', f'mu{CH}a ➜ mu<b>sz</b>ka<br>ci{CH}y ➜ ci<b>sz</b>ej', 'muszka', 'var(--niebieski)'),
            karta(f'{H} ➜ g, ż', f'wa{H}ać ➜ wa<b>g</b>a<br>dru{H} ➜ dru<b>ż</b>yna', 'waga', '#EA580C'),
        ),
    ),
]

Z1 = zadanie(
    1,
    'Zadanie pierwsze. Do każdego wyrazu podaj wyraz z tej samej rodziny, który sprawdza pisownię. ' + MINUTA,
    (1, 'WYMIANA'), 'Podaj wyraz, który sprawdza pisownię.',
    [
        zad(f'u{CH}o ➜ [[uszko]]'),
        zad(f'pastu{CH} ➜ [[pastuszek]]'),
        zad(f'kożu{CH} ➜ [[kożuszek]]'),
        zad(f'ci{CH}utko ➜ [[ciszej|cisza]]'),
    ],
    pokaz='wyrazu',
)
SCENY += [
    Z1,
    odp(1,
        'Sprawdzamy. Ucho, bo uszko. Pastuch, bo pastuszek. Kożuch, bo kożuszek. Cichutko, bo ciszej albo cisza. Za '
        'każdym razem pojawia się es zet, więc piszemy ce ha.',
        Z1, ['uszko', 'pastuszek', 'kożuszek', 'ciszej']),
    teoria(
        'miejsca',
        'Są miejsca, w których prawie zawsze piszemy ce ha. Na końcu wyrazu: dach, ruch, orzech. Wyjątkiem jest druh. '
        'W końcówkach: o kotach, w domach, tych, moich. I po literze es: schody, schab, schronisko. A samo ha piszemy '
        'po literze zet, na przykład zhańbić, bo hańba ma samo ha.',
        (2, 'GDZIE CE HA?'), 'Gdzie zawsze ' + CH + '? 📍',
        lista(
            linia(f'🔚 na końcu wyrazu: da{CH}, ru{CH}, orze{CH} · wyjątek: dru{H}', 'końcu'),
            linia(f'📚 w końcówkach: o kota{CH}, w doma{CH}, ty{CH}, moi{CH}', 'końcówkach'),
            linia(f'🪜 po s: s{CH}ody, s{CH}ab, s{CH}ronisko', 'schody'),
            linia(f'⚡ po z: z{H}ańbić (bo {H}ańba)', 'zhańbić'),
            szer=1000,
        ),
    ),
]

Z2 = zadanie(
    2,
    'Zadanie drugie. Ce ha czy samo ha? Przy każdym wyrazie powiedz, co wybierasz i dlaczego. ' + MINUTA,
    (2, 'GDZIE CE HA?'), 'ch czy h?',
    [
        zad('zapa{{*ch|h}}', 'na końcu', kolor='var(--niebieski)'),
        zad('s{{*ch|h}}ronisko', 'po s', kolor='var(--niebieski)'),
        zad('w lasa{{*ch|h}}', 'końcówka', kolor='var(--niebieski)'),
        zad('mu{{*ch|h}}omor', 'mucha - muszka', kolor='var(--niebieski)'),
        zad('ru{{*ch|h}}', 'na końcu', kolor='var(--niebieski)'),
        zad('dru{{ch|*h}}', 'wyjątek!', kolor='#EA580C'),
    ],
    pokaz='wyrazie',
)
SCENY += [
    Z2,
    odp(2,
        'Sprawdzamy. Zapach, ce ha na końcu wyrazu. Schronisko, ce ha po es. W lasach, ce ha w końcówce. Muchomor, bo '
        'mucha i muszka. Ruch, znowu koniec wyrazu. A druh to wyjątek, samo ha.',
        Z2, ['Zapach', 'Schronisko', 'lasach', 'Muchomor', 'Ruch', 'druh']),
    teoria(
        'zapamietac',
        'Są też wyrazy, których nie sprawdzi żadna zasada. Trzeba je zapamiętać. Z ce ha: chleb, chmura, chłopiec, '
        'chory. Z samym ha: herbata, hałas, hulajnoga, hokej. Pomoże wierszyk: Hipopotam w hamaku herbatkę pije, a '
        'chomik w chmurach chlebem się myje.',
        (3, 'DO ZAPAMIĘTANIA'), 'Wyrazy do zapamiętania 🧠',
        rzad(
            karta(CH, f'{CH}leb · {CH}mura · {CH}łopiec · {CH}ory', 'chleb', 'var(--niebieski)', emo='🍞'),
            karta(H, f'{H}erbata · {H}ałas · {H}ulajnoga · {H}okej', 'herbata', '#EA580C', emo='🍵'),
        ),
        karta('🦛 <i>Hipopotam w hamaku herbatkę pije,<br>a chomik w chmurach chlebem się myje.</i>', '', 'Hipopotam',
              'var(--ak)', styl='width:900px;margin:18px auto 0'),
    ),
]

Z3 = zadanie(
    3,
    'Zadanie trzecie. Przeczytaj historyjkę po cichu. W każdej luce wybierz: ce ha albo samo ha. Powiedz przy każdym '
    'numerze. ' + MINUTA,
    (3, 'DO ZAPAMIĘTANIA'), 'ch czy h? Uzupełnij historyjkę.',
    [
        zad('Zuzia jechała na {{ch|*h}}ulajnodze.'),
        zad('Nagle zebrały się {{*ch|h}}mury.'),
        zad('Schowała się w s{{*ch|h}}ronisku.'),
        zad('Dostała tam gorącą {{ch|*h}}erbatę.'),
        zad('Po burzy w lasa{{*ch|h}} pachniało grzybami.'),
        zad('Na da{{*ch|h}}u schroniska siedział kot.'),
    ],
    pokaz='historyjkę',
)
SCENY += [
    Z3,
    odp(3,
        'Sprawdzamy. Hulajnoga i herbata to wyrazy z samym ha, trzeba je zapamiętać. Chmury też zapamiętujemy, ale z '
        'ce ha. Schronisko, bo po es. W lasach, bo końcówka. A na dachu, bo dach ma ce ha na końcu.',
        Z3, ['Hulajnoga', 'Chmury', 'Schronisko', 'herbata', 'lasach', 'dachu']),
    zapamietaj(
        'Zapamiętaj! Ce ha piszemy, gdy wymienia się na es zet, na końcu wyrazu, w końcówkach i po es. Samo ha '
        'piszemy, gdy wymienia się na gie albo żet, i po zet. Pozostałe wyrazy trzeba zapamiętać. Brawo!',
        [
            (f'{CH}: wymiana na sz · na końcu · w końcówkach · po s', 'końcówkach'),
            (f'{H}: wymiana na g, ż · po z', 'żet'),
            ('🧠 inne wyrazy zapamiętujemy: chleb, herbata', 'zapamiętać'),
        ],
    ),
]
