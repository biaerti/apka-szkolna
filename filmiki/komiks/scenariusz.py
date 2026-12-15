# Klasa 4, lekcja 42: Polska goscinnosc w domu Piasta - komiks i plan wydarzen (GWO s. 132-138).
# Legende opowiada lektor (podanie ludowe, wlasne slowa). Bez zadan z podrecznika: plan legendy o Piascie
# (zad. 2) i przyslowie "Gosc w dom" (zad. 3) robia na lekcji, film cwiczy na innych historiach.
from zbuduj import *
from kl4r4 import *
from zbuduj import _at

TYTUL = 'Komiks i plan wydarzeń'
EMO = '💬🖼️📝'
KOLOR = '#BE185D'
PORT = 9451


def kadr(wersja=1, slowa=None):
    """Kadr komiksu z czterema czesciami (numery w kolkach).
    wersja 1 - teoria (chata Piasta, numery po kolei, podpisy pod kadrem na slowa narracji),
    wersja 2 - zadanie (Popiel wygania wedrowcow, numery pomieszane)."""
    n = lambda i: f'<span class="kn">{i}</span>'
    if wersja == 1:
        html = ('<div class="kadr">'
                f'<div class="knarr" style="top:10px;left:12px">{n(1)}Tymczasem w chacie Piasta...</div>'
                '<div class="kpost" style="left:60px">🧔</div><div class="kpost" style="left:600px">🧙</div>'
                f'<div class="kdymek" style="top:80px;left:140px">{n(2)}Witajcie, goście!</div>'
                f'<div class="kmysl" style="top:30px;right:16px">{n(3)}Czy starczy jedzenia?</div>'
                f'<div class="kdzwiek" style="top:150px;left:330px">{n(4)}PUK! PUK!</div></div>')
        nazwy = ['ramka narratora', 'dymek', 'chmurka myśli', 'wyraz dźwiękowy']
        kol = ['var(--ak)', 'var(--niebieski)', 'var(--fiolet)', 'var(--roz)']
        html += chipy(*[chip(f'{i} · {nazwy[i - 1]}', sl, kol[i - 1]) for i, sl in enumerate(slowa, 1)])
        return html
    return ('<div class="kadr maly">'
            f'<div class="kdymek" style="top:24px;left:30px">{n(1)}Wynoście się z grodu!</div>'
            '<div class="kpost" style="left:50px">🤴</div><div class="kpost" style="left:560px">🧙</div>'
            f'<div class="kdzwiek" style="top:130px;left:300px">{n(2)}TRZASK!</div>'
            f'<div class="knarr" style="top:12px;right:12px">{n(3)}Tego dnia w Kruszwicy...</div>'
            f'<div class="kmysl" style="top:70px;right:16px">{n(4)}Dokąd teraz pójdziemy?</div></div>')


CSS = """
.kadr { position: relative; width: 780px; height: 330px; margin: 14px auto 0; background: #FFF8EC; border: 6px solid #222; border-radius: 6px; text-align: left; }
.knarr { position: absolute; background: #FFE9A8; border: 3px solid #222; padding: 4px 14px; font-size: 24px; font-weight: 800; }
.kpost { position: absolute; bottom: 8px; font-size: 120px; line-height: 1; }
.maly { height: 290px; } .maly .kpost { font-size: 100px; }
.kdymek { position: absolute; background: #fff; border: 3px solid #222; border-radius: 40px; padding: 8px 20px; font-size: 26px; font-weight: 800; }
.kdymek::after { content: ''; position: absolute; bottom: -24px; left: 30px; border: 12px solid transparent; border-top: 16px solid #222; }
.kmysl { position: absolute; background: #fff; border: 3px dashed #222; border-radius: 50%; padding: 18px 22px; font-size: 21px; font-weight: 800; width: 170px; text-align: center; }
.kdzwiek { position: absolute; font-family: 'Baloo 2'; font-size: 40px; font-weight: 800; color: #DC2626; transform: rotate(-12deg); }
.kn { display: inline-block; background: var(--ak); color: #fff; border-radius: 50%; width: 36px; height: 36px; line-height: 36px; text-align: center; font-size: 24px; margin-right: 8px; }
.kadry { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; width: 1100px; margin: 14px auto 0; }
.kadry .karta { border-color: #222; border-radius: 6px; padding: 8px 12px; }
.kadry .karta .nazwa { font-size: 25px; }
.kadry .karta .emo { font-size: 46px; }
.dwa { display: flex; gap: 18px; justify-content: center; margin-top: 14px; }
.dwa .karta { width: 520px; text-align: left; }
.dwa .karta .opis { font-size: 24px; line-height: 1.45; }
"""

SCENY = [
    intro(
        'Cześć! Dziś legenda o Piaście, ale opowiedziana trochę inaczej: w obrazkach, tak jak w komiksie. Poznacie '
        'części komiksu i nauczycie się układać plan wydarzeń. Czekają na was trzy zadania.',
        'Komiks i plan wydarzeń',
        [('🏠 legenda o Piaście', 'Piaście'), ('💬 komiks', 'komiksie'), ('📝 plan wydarzeń', 'plan')],
    ),
    teoria(
        'piast',
        'Dawno temu w Kruszwicy rządził zły książę Popiel. Pewnego dnia do grodu przyszli dwaj wędrowcy. Popiel kazał '
        'ich wygnać. Wędrowcy trafili do chaty biednego kołodzieja Piasta i jego żony Rzepichy. Trwała tam uczta. Syn '
        'Piasta skończył siedem lat i pierwszy raz obcinano mu włosy. Takie święto nazywano postrzyżynami. Piast '
        'przyjął gości, choć jedzenia było mało. Wędrowcy nadali chłopcu imię Ziemowit. A jedzenia na stole wcale nie '
        'ubywało! Później dobry Piast został księciem.',
        (1, 'LEGENDA O PIAŚCIE'), 'Legenda o Piaście 🏠',
        surowe('<div class="kadry">'
               + karta('zły Popiel wygania wędrowców', '', 'wygnać', emo='🤴🚫')
               + karta('chata Piasta i Rzepichy', '', 'chaty', emo='🏠')
               + karta('postrzyżyny syna', '', 'postrzyżynami', emo='✂️👦')
               + karta('Piast przyjmuje gości', '', 'przyjął', emo='🤝')
               + karta('imię: Ziemowit', '', 'Ziemowit', emo='👦✨')
               + karta('Piast księciem', '', 'księciem', emo='👑')
               + '</div>'),
    ),
    teoria(
        'czesci',
        'Komiks to historia opowiedziana obrazkami i krótkimi tekstami. Każdy obrazek w ramce to kadr. Na górze kadru '
        'bywa prostokątna ramka z tekstem narratora, na przykład: Tymczasem w chacie Piasta. To, co mówi postać, jest '
        'w dymku. Dymek ma ogonek, który pokazuje, kto mówi. To, co postać myśli, jest w chmurce. A wyrazy dźwiękowe, '
        'na przykład puk, puk albo bum, pokazują, co słychać.',
        (2, 'KOMIKS'), 'Z czego składa się komiks? 💬',
        surowe(kadr(1, slowa=['narratora', 'dymku', 'chmurce', 'dźwiękowe'])),
    ),
]

Z1 = zadanie(
    1,
    'Zadanie pierwsze. Oto inny kadr z tej legendy. Są na nim cztery numery. Powiedz, co to jest: ramka narratora, dymek, chmurka myśli czy '
    'wyraz dźwiękowy. ' + MINUTA,
    (2, 'KOMIKS'), 'Co jest pod każdym numerem? ' + kadr(2),
    [
        zad('[[dymek]]'),
        zad('[[wyraz dźwiękowy]]'),
        zad('[[ramka narratora]]'),
        zad('[[chmurka myśli]]'),
    ],
    pokaz='numery', kolumny=2, szer=900,
)
SCENY += [
    Z1,
    odp(1,
        'Sprawdzamy. Numer jeden to dymek z ogonkiem: Popiel krzyczy na wędrowców. Numer dwa to wyraz dźwiękowy: '
        'trzask zamykanej bramy. Numer trzy to ramka narratora, bo mówi, kiedy i gdzie dzieje się akcja. A numer '
        'cztery to chmurka, bo wędrowiec tylko myśli, dokąd pójść.',
        Z1, ['ogonkiem', 'trzask', 'narratora', 'chmurka']),
    teoria(
        'plan',
        'Komiks pokazuje wydarzenia po kolei. Tak samo plan wydarzeń: to krótkie punkty w kolejności, w jakiej coś się '
        'działo. Jest jedna ważna zasada. Wszystkie punkty zapisujemy tak samo. Albo same zdania, z czasownikiem, na '
        'przykład: Ola gubi kota. Albo same równoważniki zdań, bez czasownika, na przykład: Zguba kota. Nie mieszamy!',
        (3, 'PLAN WYDARZEŃ'), 'Plan wydarzeń 📝',
        surowe('<div class="dwa">'
               + karta('same zdania ✅', '1. Ola gubi kota.<br>2. Dzieci szukają w ogrodzie.<br>3. Kot wraca na kolację.',
                       'zdania', 'var(--zielony)')
               + karta('same równoważniki ✅', '1. Zguba kota.<br>2. Poszukiwania w ogrodzie.<br>3. Powrót kota na kolację.',
                       'równoważniki', 'var(--niebieski)')
               + '</div>'),
        lista(linia('❌ <b>nie mieszamy</b> zdań z równoważnikami!', 'mieszamy'), szer=700),
    ),
]

Z2 = zadanie(
    2,
    'Zadanie drugie. Oto plan wydarzeń z wycieczki. Jeden punkt jest zapisany inaczej niż reszta i psuje plan. '
    'Powiedz, który to punkt. ' + MINUTA,
    (3, 'PLAN WYDARZEŃ'), 'Który punkt psuje plan?',
    [
        zad('Zbiórka przed szkołą.'),
        zad('Podróż autokarem nad jezioro.'),
        zad('((Dzieci budują zamek z piasku.))', 'zdanie!', 'ma czasownik: budują', kolor='var(--roz)'),
        zad('Obiad w schronisku.'),
        zad('Powrót do domu.'),
    ],
    pokaz='plan',
)
SCENY += [
    Z2,
    odp(2,
        'Sprawdzamy. Plan psuje punkt trzeci: Dzieci budują zamek z piasku. Jest w nim czasownik budują, więc to '
        'zdanie. Pozostałe punkty to równoważniki, bez czasownika. Poprawiamy: Budowa zamku z piasku. Teraz wszystkie '
        'punkty są takie same.',
        Z2, [None, None, 'trzeci', None, None],
        extra=lista(linia('✏️ poprawka: <b>Budowa zamku z piasku.</b>', 'Poprawiamy'), szer=700)),
    teoria(
        'kadr-po-kadrze',
        'Plan wydarzeń bardzo pomaga, gdy chcemy narysować komiks. Każdy punkt planu to jeden kadr. Najpierw piszemy '
        'plan, potem rysujemy kadr po kadrze. Wtedy historia ma sens, a czytelnik wie, co było najpierw, a co potem.',
        (3, 'PLAN WYDARZEŃ'), 'Od planu do komiksu 🖍️',
        rzad(
            karta('1. punkt planu', '', 'punkt', 'var(--ak)', emo='📝'),
            karta('➜ 1. kadr', '', 'kadr', 'var(--ak)', emo='🖼️'),
            karta('➜ cały komiks', '', 'historia', 'var(--ak)', emo='📖'),
        ),
    ),
]

Z3 = zadanie(
    3,
    'Zadanie trzecie. Te kadry pomieszały się. Ułóż je w dobrej kolejności. Przy każdym powiedz jego numer: który '
    'jest pierwszy, który drugi i tak dalej. ' + MINUTA,
    (3, 'PLAN WYDARZEŃ'), 'Ułóż kadry w kolejności. Który jest pierwszy?',
    [
        zad('[[3]] 🏠 Wszyscy chowają się w schronisku.'),
        zad('[[1]] 🥾 Klasa rusza szlakiem w góry.'),
        zad('[[4]] ☕ Pani zamawia dla wszystkich gorącą herbatę.'),
        zad('[[2]] ⛈️ Nad szczytem zbierają się czarne chmury.'),
        zad('[[5]] 🌈 Po burzy nad górami widać tęczę.'),
    ],
    pokaz='kolejności', numery=False,
)
SCENY += [
    Z3,
    odp(3,
        'Sprawdzamy. Najpierw klasa rusza szlakiem w góry. Potem nad szczytem zbierają się chmury. Trzeci kadr: '
        'wszyscy chowają się w schronisku. Czwarty: pani zamawia herbatę. A na końcu, po burzy, widać tęczę.',
        Z3, ['schronisku', 'szlakiem', 'herbatę', 'chmury', 'tęczę']),
    zapamietaj(
        'Zapamiętaj! Komiks to historia opowiedziana obrazkami i krótkimi tekstami. Jeden obrazek to kadr. Słowa '
        'postaci są w dymkach, myśli w chmurkach, a tekst narratora w ramce. Plan wydarzeń to punkty po kolei. '
        'Zapisujemy je tak samo: same zdania albo same równoważniki. Brawo!',
        [
            ('🖼️ komiks: obrazki + krótkie teksty · kadr = jeden obrazek', 'kadr'),
            ('💬 dymek: słowa · 💭 chmurka: myśli · 📦 ramka: narrator', 'dymkach'),
            ('📝 plan wydarzeń: punkty po kolei', 'punkty'),
            ('✅ same zdania albo same równoważniki - nie mieszamy', 'równoważniki'),
        ],
    ),
]
