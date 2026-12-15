# Klasa 4, lekcja 49: Co juz wiesz? Co umiesz? Podsumowanie rozdzialu IV (GWO s. 159-161).
# Legenda o Kraku opowiedziana wlasnymi slowami (podanie Niewiadomskiej zostaje w podreczniku).
from zbuduj import *
from kl4r4 import *

TYTUL = 'Nasze korzenie - podsumowanie'
EMO = '🐉🏰🇵🇱'
KOLOR = '#7C2D12'
PORT = 9458

SCENY = [
    intro(
        'Cześć! To już koniec rozdziału Nasze korzenie. Poznaliście legendy, komiks, symbole Polski, hymn, prawa '
        'dziecka i pisownię ce ha i ha. Na koniec jeszcze jedna legenda: o smoku spod Wawelu. A potem trzy zadania z '
        'całego rozdziału.',
        'Nasze korzenie',
        [('📜 legendy', 'legendy'), ('🇵🇱 symbole', 'symbole'), ('🎵 hymn', 'hymn'), ('✍️ ch i h', 'pisownię')],
    ),
    teoria(
        'krak',
        'Dawno temu nad Wisłą, na wzgórzu Wawel, stał gród mądrego księcia Kraka. Ludzie żyli tam spokojnie. Aż '
        'pewnego dnia w jaskini pod wzgórzem zamieszkał smok. Porywał krowy i owce, a nawet ludzi. Jego skóra była tak '
        'twarda, że żadna broń jej nie przebiła. Krak wymyślił podstęp. Kazał wypchać barana siarką i podrzucić '
        'smokowi. Smok połknął barana, poczuł w brzuchu ogień i pił wodę z Wisły tak długo, aż pękł. Po śmierci Kraka '
        'ludzie usypali mu wielki kopiec. Stoi w Krakowie do dziś.',
        (1, 'LEGENDA O KRAKU'), 'Smok spod Wawelu 🐉',
        lista(
            linia('🏰 gród księcia Kraka na Wawelu', 'Wawel'),
            linia('🐉 smok w jaskini porywa krowy i owce', 'smok'),
            linia('🐑 podstęp: baran wypchany siarką', 'barana'),
            linia('💧 smok pije wodę z Wisły, aż pęka', 'pękł'),
            linia('⛰️ kopiec Krakusa stoi do dziś', 'kopiec'),
            szer=900,
        ),
    ),
]

Z1 = zadanie(
    1,
    'Zadanie pierwsze. Oto elementy legendy o Kraku. Jaki to element: realistyczny, fantastyczny czy historyczny? '
    'Powiedz przy każdym numerze. ' + MINUTA,
    (1, 'LEGENDA O KRAKU'), 'Jaki to element legendy?',
    [
        zad('Wzgórze Wawel nad Wisłą.', 'historyczny', kolor='var(--niebieski)'),
        zad('Smok, którego nie przebije żadna broń.', 'fantastyczny', kolor='var(--fiolet)'),
        zad('Baran wypchany siarką.', 'realistyczny', kolor='var(--zielony)'),
        zad('Kopiec Krakusa w Krakowie.', 'historyczny', kolor='var(--niebieski)'),
        zad('Smok pije wodę, aż pęka.', 'fantastyczny', kolor='var(--fiolet)'),
        zad('Pasterze pilnują krów na łące.', 'realistyczny', kolor='var(--zielony)'),
    ],
    pokaz='elementy', opcje=[REAL, FANT, HIST],
)
SCENY += [
    Z1,
    odp(1,
        'Sprawdzamy. Wawel to element historyczny, bo to prawdziwe wzgórze. Smok, którego nie przebije broń, to '
        'fantastyka. Baran wypchany siarką to element realistyczny, tak mogło być. Kopiec Krakusa naprawdę stoi w '
        'Krakowie, więc to element historyczny. Smok, który pęka od wody, to fantastyka. A pasterze i krowy to '
        'zwykłe, realistyczne życie.',
        Z1, ['wzgórze', 'broń', 'Baran', 'Kopiec', 'pęka', 'pasterze']),
    teoria(
        'przeglad',
        'Przypomnijmy najważniejsze rzeczy z rozdziału. W komiksie słowa są w dymkach, myśli w chmurkach, a narrator '
        'mówi w ramce. Przed słowami bo, ponieważ, więc i dlatego stawiamy przecinek. Symbole Polski to flaga, godło '
        'i hymn. A wiersz składa się z wersów i strof, ma rymy, a czasem refren.',
        (2, 'POWTÓRKA'), 'Co już wiemy? 🧭',
        surowe('<div class="siatka" style="width:1060px">'
               + karta('komiks', 'dymek · chmurka · ramka narratora', 'komiksie', 'var(--ak)', emo='💬')
               + karta('przyczyna i skutek', ', bo · , więc · , dlatego', 'przecinek', 'var(--ak)', emo='🔗')
               + karta('symbole', 'flaga · godło · hymn', 'Symbole', 'var(--ak)', emo='🇵🇱')
               + karta('wiersz', 'wers · strofa · rym · refren', 'wersów', 'var(--ak)', emo='🎶')
               + '</div>'),
    ),
]

Z2 = zadanie(
    2,
    'Zadanie drugie. Wybierz dobre słowo w każdym zdaniu i powiedz je na głos. ' + MINUTA,
    (2, 'POWTÓRKA'), 'Wybierz dobre słowo.',
    [
        zad('Smok pękł, {{*bo|więc}} wypił za dużo wody.'),
        zad('Ludzie kochali Kraka, {{bo|*więc}} usypali mu kopiec.'),
        zad('Jedna linijka wiersza to {{*wers|strofa|refren}}.'),
        zad('Zwrotka, która się powtarza, to {{wers|rym|*refren}}.'),
        zad('Biały orzeł w złotej koronie to {{flaga|*godło|hymn}}.'),
    ],
    pokaz='zdaniu',
)
SCENY += [
    Z2,
    odp(2,
        'Sprawdzamy. Smok pękł, bo wypił za dużo wody. Woda to przyczyna. Ludzie kochali Kraka, więc usypali mu '
        'kopiec. Kopiec to skutek. Jedna linijka to wers. Zwrotka, która się powtarza, to refren. A biały orzeł w '
        'złotej koronie to godło.',
        Z2, ['Woda', 'skutek', 'linijka', 'refren', 'godło']),
]

Z3 = zadanie(
    3,
    'Zadanie trzecie. Wyrazy z legendy o Kraku. Ce ha czy samo ha? Powiedz przy każdym numerze i spróbuj podać '
    'zasadę. ' + MINUTA,
    (3, 'CH I H'), 'ch czy h?',
    [
        zad('{{*ch|h}}łopi orali pole', 'do zapamiętania', kolor='var(--niebieski)'),
        zad('{{ch|*h}}ałas w grodzie', 'do zapamiętania', kolor='#EA580C'),
        zad('zapa{{*ch|h}} siarki', 'na końcu', kolor='var(--niebieski)'),
        zad('w jaskinia{{*ch|h}}', 'końcówka', kolor='var(--niebieski)'),
        zad('mu{{*ch|h}}a na kopcu', 'mucha - muszka', kolor='var(--niebieski)'),
        zad('s{{*ch|h}}ował się', 'po s', kolor='var(--niebieski)'),
    ],
    pokaz='numerze',
)
SCENY += [
    Z3,
    odp(3,
        'Sprawdzamy. Chłopi, ce ha, ten wyraz trzeba zapamiętać. Hałas, samo ha, też do zapamiętania. Zapach, ce ha '
        'na końcu wyrazu. W jaskiniach, ce ha w końcówce. Mucha, bo muszka. A schował się, ce ha po es.',
        Z3, ['Chłopi', 'Hałas', 'Zapach', 'jaskiniach', 'Mucha', 'schował']),
    zapamietaj(
        'Zapamiętaj! Legenda to dawna opowieść przekazywana z pokolenia na pokolenie, w której prawda miesza się z '
        'fantazją. Komiks opowiada obrazkami. Przed bo i więc stawiamy przecinek. Symbole Polski to flaga, godło i '
        'hymn. Wiersz ma wersy, strofy, rymy i czasem refren. A ce ha piszemy na końcu wyrazu i po es. Brawo!',
        [
            ('📜 legenda: z pokolenia na pokolenie · prawda + fantazja', 'pokolenia'),
            ('💬 komiks · 🔗 przecinek przed bo, więc', 'przecinek'),
            ('🇵🇱 flaga, godło, hymn · 🎶 wers, strofa, rym, refren', 'Wiersz'),
            ('✍️ ch: na końcu, w końcówkach, po s · h: zapamiętaj', 'końcu'),
        ],
    ),
]
