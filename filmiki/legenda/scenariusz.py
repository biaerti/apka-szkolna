# Klasa 4, lekcja 41: Legendarne poczatki naszego panstwa - legenda (GWO s. 126-131).
# Po czytance "Legenda o Lechu, Czechu i Rusie". Zadania na wlasnych przykladach (legenda o Toruniu
# wymyslona na potrzeby filmu), bez zadan z podrecznika (s. 129-131 zad. 1-7).
from zbuduj import *
from kl4r4 import *

TYTUL = 'Legenda'
EMO = '📜🦅🌳'
KOLOR = '#9A3412'
PORT = 9450

SCENY = [
    intro(
        'Cześć! Wyobraźcie sobie babcię, która opowiada wnukom pewną historię. Usłyszała ją od swojej babci, a tamta '
        'od swojej. Każda opowiadała ją trochę inaczej. Tak przez setki lat wędrowały z ust do ust legendy. Dziś '
        'dowiecie się, czym jest legenda i jak odróżnić w niej prawdę od fantazji. Czekają na was trzy zadania.',
        'Legenda',
        [('👵 z ust do ust', 'ust'), ('📜 legendy', 'legendy'), ('✨ prawda i fantazja', 'fantazji')],
    ),
    teoria(
        'czym',
        'Legenda to opowieść, którą ludzie przez wieki przekazywali sobie ustnie, z pokolenia na pokolenie. Dopiero '
        'po wielu latach ktoś ją zapisał. Legenda opowiada o ważnych miejscach, bohaterach i wydarzeniach. Często '
        'miesza prawdę z fantazją. I bardzo często tłumaczy, skąd coś się wzięło: nazwa miasta, herb albo zwyczaj.',
        (1, 'LEGENDA'), 'Co to jest legenda? 📜',
        karta('opowieść przekazywana ustnie z pokolenia na pokolenie', 'dopiero później zapisana', 'ustnie',
              'var(--ak)', emo='👵👩👧', styl='width:1000px;margin:18px auto 0'),
        rzad(
            karta('ważne miejsca', '', 'miejscach', 'var(--niebieski)', emo='🏰'),
            karta('bohaterowie', '', 'bohaterach', 'var(--niebieski)', emo='🛡️'),
            karta('wydarzenia', '', 'wydarzeniach', 'var(--niebieski)', emo='⚔️'),
        ),
        lista(
            linia('🤝 prawda + fantazja', 'miesza'),
            linia('❓ skąd się wzięło? nazwa · herb · zwyczaj', 'tłumaczy'),
            szer=820,
        ),
    ),
    teoria(
        'elementy',
        'Przypomnijcie sobie legendę o Lechu. Bracia jadą konno przez las. To mogło zdarzyć się naprawdę, więc to '
        'element realistyczny. Biały koń, który nigdy nie myli drogi, i głos boga w świątyni to elementy '
        'fantastyczne, bo w prawdziwym świecie są niemożliwe. A Gniezno to element historyczny. Wiemy, że to miasto '
        'istnieje naprawdę i było pierwszą stolicą Polski.',
        (1, 'LEGENDA'), 'Trzy rodzaje elementów 🔎',
        rzad(
            karta('realistyczny', 'mogło zdarzyć się naprawdę<br>🐴 konie, las, topór', 'realistyczny',
                  'var(--zielony)', emo='🌲'),
            karta('fantastyczny', 'niemożliwy w prawdziwym świecie<br>🐎 koń, który zna drogę, głos boga',
                  'fantastyczne', 'var(--fiolet)', emo='✨'),
            karta('historyczny', 'istniał naprawdę<br>🏰 Gniezno - pierwsza stolica', 'historyczny',
                  'var(--niebieski)', emo='📅'),
        ),
    ),
]

Z1 = zadanie(
    1,
    'Zadanie pierwsze. Wymyśliliśmy krótką legendę o Toruniu i piernikach. Na ekranie są jej elementy. Przy każdym '
    'powiedz, jaki to element: realistyczny, fantastyczny czy historyczny. ' + MINUTA,
    (1, 'LEGENDA'), 'Jaki to element legendy?',
    [
        zad('Młody czeladnik miesza ciasto w piekarni.', 'realistyczny', kolor='var(--zielony)'),
        zad('Królowa pszczół mówi ludzkim głosem.', 'fantastyczny', kolor='var(--fiolet)'),
        zad('Miasto Toruń nad Wisłą.', 'historyczny', kolor='var(--niebieski)'),
        zad('Pierniki z miodem i przyprawami.', 'realistyczny', kolor='var(--zielony)'),
        zad('Pierniki próbuje król Kazimierz Wielki.', 'historyczny', kolor='var(--niebieski)'),
        zad('Ciasto samo układa się w kształt serca.', 'fantastyczny', kolor='var(--fiolet)'),
    ],
    pokaz='elementy', opcje=[REAL, FANT, HIST],
)
SCENY += [
    Z1,
    odp(1,
        'Sprawdzamy. Czeladnik, który miesza ciasto, to element realistyczny, bo tak mogło być naprawdę. Mówiąca '
        'królowa pszczół to element fantastyczny, bo pszczoły nie mówią. Toruń to element historyczny, bo to '
        'prawdziwe miasto. Pierniki z miodem są realistyczne, takie pieczemy i dziś. Król Kazimierz Wielki to element '
        'historyczny, bo naprawdę żył i rządził Polską. A ciasto, które samo układa się w serce, to fantastyka.',
        Z1, ['czeladnik', 'królowa', 'Toruń', 'pierniki', 'Kazimierz', 'serce']),
    teoria(
        'basn',
        'Legenda jest podobna do baśni. W jednej i w drugiej zdarzają się cuda. Ale baśń dzieje się za górami, za '
        'lasami, nie wiadomo gdzie i kiedy. A legenda dzieje się w prawdziwym miejscu: w Gnieźnie, w Krakowie, nad '
        'Wisłą. Dlatego wielu ludzi wierzyło, że legendy zdarzyły się naprawdę.',
        (2, 'LEGENDA CZY BAŚŃ?'), 'Legenda a baśń 🏰',
        rzad(
            karta('baśń', 'za górami, za lasami<br>nie wiadomo gdzie i kiedy', 'baśń', 'var(--fiolet)', emo='🧚'),
            karta('legenda', 'prawdziwe miejsce<br>Gniezno · Kraków · Wisła', 'prawdziwym', 'var(--ak)', emo='🗺️'),
        ),
    ),
]

Z2 = zadanie(
    2,
    'Zadanie drugie. Na ekranie jest pięć opowieści. Która z nich może być legendą? Przy każdej powiedz: tak albo '
    'nie. ' + MINUTA,
    (2, 'LEGENDA CZY BAŚŃ?'), 'O czym jest opowieść? Czy to może być legenda?',
    [
        zad('Jak powstała nazwa jeziora Gopło.', 'tak', 'prawdziwe miejsce'),
        zad('Robot, który w 2080 roku leci na Marsa.', 'nie', 'przyszłość', kolor='var(--roz)'),
        zad('Rycerze, którzy śpią pod Giewontem.', 'tak', 'prawdziwa góra'),
        zad('Co wczoraj zjadłem na obiad.', 'nie', 'nic dawnego', kolor='var(--roz)'),
        zad('Królewna za siedmioma górami całuje żabę.', 'nie', 'to baśń', kolor='var(--roz)'),
    ],
    pokaz='opowieści', opcje=[TAK, NIE],
)
SCENY += [
    Z2,
    odp(2,
        'Sprawdzamy. Opowieść o nazwie jeziora Gopło może być legendą: prawdziwe miejsce i wyjaśnienie nazwy. Robot na '
        'Marsie to nie legenda, bo to przyszłość, a nie dawna opowieść. Śpiący rycerze pod Giewontem to tak, to '
        'prawdziwa legenda z gór. Wczorajszy obiad to nie, nikt nie przekazuje go z pokolenia na pokolenie. A '
        'królewna za siedmioma górami to baśń, bo nie wiadomo, gdzie to było.',
        Z2, ['Gopło', 'Marsie', 'rycerze', 'obiad', 'królewna']),
    teoria(
        'znaczenia',
        'Słowo legenda ma kilka znaczeń. Pierwsze już znacie: dawna opowieść. Drugie znajdziecie na mapie. Legenda '
        'mapy to ramka, która wyjaśnia znaki, na przykład że niebieska linia to rzeka. I trzecie: o kimś bardzo '
        'sławnym mówimy, że jest legendą. Ten bramkarz to legenda naszego klubu.',
        (3, 'SŁOWO LEGENDA'), 'Słowo „legenda” 🗺️',
        rzad(
            karta('dawna opowieść', 'o Lechu, o Piaście', 'opowieść', 'var(--ak)', emo='📜'),
            karta('objaśnienie mapy', '〰️ rzeka · ● miasto', 'mapie', 'var(--niebieski)', emo='🗺️'),
            karta('ktoś bardzo sławny', '„legenda klubu”', 'sławnym', 'var(--zielony)', emo='⭐'),
        ),
    ),
]

OPOW, MAPA, SLAW = ('📜 opowieść', 'var(--ak)'), ('🗺️ mapa', 'var(--niebieski)'), ('⭐ sławna osoba', 'var(--zielony)')
Z3 = zadanie(
    3,
    'Zadanie trzecie. W każdym zdaniu jest słowo legenda. Powiedz, co ono znaczy: opowieść, objaśnienie mapy czy '
    'sławną osobę. ' + MINUTA,
    (3, 'SŁOWO LEGENDA'), 'Co znaczy słowo „legenda” w zdaniu?',
    [
        zad('Sprawdź w <b>legendzie</b>, co oznacza zielony trójkąt.', 'mapa', kolor='var(--niebieski)'),
        zad('Dziadek opowiedział mi <b>legendę</b> o Smoku Wawelskim.', 'opowieść', kolor='var(--ak)'),
        zad('Ta piosenkarka to <b>legenda</b> polskiej muzyki.', 'sławna osoba', kolor='var(--zielony)'),
        zad('Według <b>legendy</b> w tej studni mieszkał bazyliszek.', 'opowieść', kolor='var(--ak)'),
    ],
    pokaz='zdaniu', opcje=[OPOW, MAPA, SLAW],
)
SCENY += [
    Z3,
    odp(3,
        'Sprawdzamy. Zielony trójkąt sprawdzamy w legendzie mapy. Dziadek opowiadał legendę, czyli dawną opowieść. '
        'Piosenkarka to legenda, bo jest bardzo sławna. A bazyliszek w studni to znowu dawna opowieść.',
        Z3, ['trójkąt', 'dziadek', 'piosenkarka', 'bazyliszek']),
    zapamietaj(
        'Zapamiętaj! Legenda to dawna opowieść przekazywana ustnie z pokolenia na pokolenie. Opowiada o ważnych '
        'miejscach, bohaterach i wydarzeniach i miesza prawdę z fantazją. Elementy realistyczne mogły zdarzyć się '
        'naprawdę, fantastyczne są niemożliwe, a historyczne istniały naprawdę. Legenda dzieje się w prawdziwym '
        'miejscu, baśń nie wiadomo gdzie. Brawo!',
        [
            ('📜 legenda: dawna opowieść, ustnie z pokolenia na pokolenie', 'ustnie'),
            ('🏰 ważne miejsca, bohaterowie, wydarzenia · prawda + fantazja', 'fantazją'),
            ('🌲 realistyczne · ✨ fantastyczne · 📅 historyczne', 'fantastyczne'),
            ('🗺️ legenda: prawdziwe miejsce · baśń: nie wiadomo gdzie', 'baśń'),
        ],
    ),
]
