# Klasa 4, lekcja 44 (dodatkowa, jezykowa): Skad sie wziely nazwy? Dawne slowa w legendach.
# Nie ma jej w podreczniku; slowa z przypisow GWO s. 127-129, 139, 146, 159-160. Rodzina wyrazow z rozdz. III.
from zbuduj import *
from kl4r4 import *

TYTUL = 'Skąd się wzięły nazwy?'
EMO = '🔍🏰📜'
KOLOR = '#6D28D9'
PORT = 9453

SCENY = [
    intro(
        'Cześć! Czy wiecie, że w nazwach miast ukrywają się dawne historie? Dziś będziecie detektywami słów. '
        'Sprawdzimy, skąd się wzięły nazwy niektórych miast i co znaczą dawne słowa z legend. Czekają na was trzy '
        'zadania.',
        'Skąd się wzięły nazwy?',
        [('🔍 detektywi słów', 'detektywami'), ('🏙️ nazwy miast', 'miast'), ('📜 dawne słowa', 'dawne')],
    ),
    teoria(
        'miasta',
        'Zacznijmy od legend. Według legendy Lech założył gród tam, gdzie orzeł miał gniazdo. Gniazdo, Gniezno. '
        'Warszawa to według legendy miasto Warsa i Sawy. Kraków to gród księcia Kraka. A sama Polska? Jej nazwa '
        'pochodzi od plemienia Polan, czyli ludzi, którzy mieszkali na polach.',
        (1, 'NAZWY MIAST'), 'Skąd te nazwy? 🔍',
        tabela(['miasto', 'skąd nazwa?'], [
            ['🦅 Gniezno', 'gniazdo orła'],
            ['🧜‍♀️ Warszawa', 'Wars + Sawa'],
            ['🐉 Kraków', 'gród Kraka'],
            ['🌾 Polska', 'Polanie, ludzie z pól'],
        ], slowa=['Gniezno', 'Warszawa', 'Kraków', 'Polska'], szer=760),
    ),
]

Z1 = zadanie(
    1,
    'Zadanie pierwsze. W nazwach tych miast też ukryły się zwykłe słowa. Powiedz, jakie słowo widzisz w każdej '
    'nazwie. ' + MINUTA,
    (1, 'NAZWY MIAST'), 'Jakie słowo ukryło się w nazwie miasta?',
    [
        zad('Jelenia Góra ➜ [[jeleń]]'),
        zad('Białystok ➜ [[biały stok]]'),
        zad('Nowy Targ ➜ [[targ]]'),
        zad('Kamienna Góra ➜ [[kamień]]'),
        zad('Rybnik ➜ [[ryba|ryby]]'),
    ],
    pokaz='nazwie',
)
SCENY += [
    Z1,
    odp(1,
        'Sprawdzamy. W Jeleniej Górze ukrył się jeleń. W Białymstoku biały stok, czyli zbocze. Nowy Targ to miejsce, '
        'gdzie był targ. W Kamiennej Górze jest kamień. A w Rybniku ryba, bo dawniej było tam dużo stawów z rybami.',
        Z1, ['jeleń', 'zbocze', 'targ', 'kamień', 'ryba']),
    teoria(
        'dawne',
        'W legendach jest dużo dawnych słów. Gród to dawna osada otoczona wałem. Kniaź to książę. Puszcza to ogromny, '
        'dziki las. Bartnik zbierał miód dzikich pszczół w lesie. Kołodziej robił drewniane koła do wozów. Takim '
        'kołodziejem był Piast! A kmieć to rolnik. W hymnie też są dawne słowa: jeno znaczy tylko, a pono znaczy '
        'podobno.',
        (2, 'DAWNE SŁOWA'), 'Dawne słowa z legend 📜',
        surowe('<div class="siatka" style="width:1100px;grid-template-columns:1fr 1fr 1fr 1fr">'
               + karta('gród', 'osada z wałem', 'gród', 'var(--ak)', emo='🏰')
               + karta('kniaź', 'książę', 'kniaź', 'var(--ak)', emo='🤴')
               + karta('puszcza', 'dziki las', 'puszcza', 'var(--ak)', emo='🌲')
               + karta('bartnik', 'miód z lasu', 'bartnik', 'var(--ak)', emo='🐝')
               + karta('kołodziej', 'robi koła', 'kołodziej', 'var(--ak)', emo='☸️')
               + karta('kmieć', 'rolnik', 'kmieć', 'var(--ak)', emo='🌾')
               + karta('jeno', 'tylko', 'jeno', 'var(--fiolet)', emo='☝️')
               + karta('pono', 'podobno', 'pono', 'var(--fiolet)', emo='🤷')
               + '</div>'),
    ),
]

Z2 = zadanie(
    2,
    'Zadanie drugie. W każdym zdaniu jest jedno dawne słowo. Powiedz, jak to powiedzieć dzisiaj. ' + MINUTA,
    (2, 'DAWNE SŁOWA'), 'Jak powiedzieć to dzisiaj?',
    [
        zad('<b>Kmieć</b> orał pole. ➜ [[rolnik]]'),
        zad('<b>Kniaź</b> siedział na tronie. ➜ [[książę]]'),
        zad('<b>Jeno</b> jeden kawałek chleba został. ➜ [[tylko]]'),
        zad('<b>Pono</b> w lesie mieszka niedźwiedź. ➜ [[podobno]]'),
    ],
    pokaz='zdaniu',
)
SCENY += [
    Z2,
    odp(2,
        'Sprawdzamy. Rolnik orał pole. Książę siedział na tronie. Tylko jeden kawałek chleba został. Podobno w lesie '
        'mieszka niedźwiedź.',
        Z2, ['rolnik', 'książę', 'tylko', 'podobno']),
    teoria(
        'rodzina',
        'Jak zgadnąć, co znaczy dawne słowo? Pomaga rodzina wyrazów. Kołodziej. Słyszycie koło? Więc robił koła. '
        'Bartnik. Barć to dziupla w drzewie, w której mieszkały pszczoły. A gród? Z tej samej rodziny są dzisiejsze '
        'słowa ogród i ogrodzenie. Gród był ogrodzony.',
        (3, 'RODZINA WYRAZÓW'), 'Rodzina wyrazów podpowiada 👨‍👩‍👧',
        lista(
            linia('☸️ <span class="hl">koło</span>dziej ➜ koło', 'koło'),
            linia('🐝 <span class="hl">bart</span>nik ➜ barć, dziupla z pszczołami', 'dziupla'),
            linia('🏰 <span class="hl">gród</span> ➜ o<span class="hl">gród</span>, o<span class="hl">grodz</span>enie',
                  'ogrodzenie'),
            szer=900,
        ),
    ),
]

Z3 = zadanie(
    3,
    'Zadanie trzecie. Który dzisiejszy wyraz jest z rodziny dawnego słowa? Powiedz, który wybierasz. ' + MINUTA,
    (3, 'RODZINA WYRAZÓW'), 'Który wyraz jest z tej samej rodziny?',
    [
        zad('gród ➜ {{*ogrodzenie|grudzień|groch}}'),
        zad('kołodziej ➜ {{kołdra|*kółko|kolano}}'),
        zad('puszcza ➜ {{*puszczyk|pusty|puszka}}'),
        zad('bartnik ➜ {{bark|*barć|barwa}}'),
    ],
    pokaz='wyraz',
)
SCENY += [
    Z3,
    odp(3,
        'Sprawdzamy. Gród i ogrodzenie, bo gród był ogrodzony. Grudzień to zupełnie inne słowo. Kołodziej i kółko, '
        'bo robił koła. Puszcza i puszczyk, czyli sowa, która mieszka w puszczy. A bartnik i barć, czyli dziupla z '
        'pszczołami. Same podobne litery to za mało, liczy się znaczenie.',
        Z3, ['ogrodzenie', 'kółko', 'sowa', 'barć']),
    zapamietaj(
        'Zapamiętaj! W nazwach miast kryją się dawne historie: Gniezno to gniazdo, Warszawa to Wars i Sawa, Kraków to '
        'gród Kraka. W legendach są dawne słowa: gród to osada, kniaź to książę, kmieć to rolnik. Co znaczy dawne '
        'słowo, podpowiada rodzina wyrazów. Brawo!',
        [
            ('🏙️ Gniezno: gniazdo · Warszawa: Wars i Sawa · Kraków: Krak', 'gniazdo'),
            ('📜 gród: osada · kniaź: książę · kmieć: rolnik', 'kmieć'),
            ('🐝 bartnik: miód z lasu · ☸️ kołodziej: koła', 'słowa'),
            ('👨‍👩‍👧 dawne słowo? sprawdź w rodzinie wyrazów', 'podpowiada'),
        ],
    ),
]
