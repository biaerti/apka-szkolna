# Klasa 4, lekcja 46: Do hymnu! Wers, strofa, rym, refren (GWO s. 145-147).
# Po czytance "Mazurek Dabrowskiego" (domena publiczna). Wiersze w zadaniach wlasne. Rym wg Bartka:
# zgodna samogloska = rym (kot - kos to rym niedokladny); uklady parzyste (AABB) i krzyzowe (ABAB).
from zbuduj import *
from kl4r4 import *

TYTUL = 'Wers, strofa, rym, refren'
EMO = '🎵📜🎶'
KOLOR = '#1D4ED8'
PORT = 9455


def wiersz(*strofy, nr=False):
    """Strofy obok siebie (kazda w ramce), wersy jeden pod drugim."""
    bloki = []
    for i, s in enumerate(strofy, 1):
        n = f'<div class="snr">strofa {i}</div>' if nr else ''
        bloki.append(f'<div class="strofa">{n}' + ''.join(f'<div>{w}</div>' for w in s) + '</div>')
    return f'<div class="wiersz">{"".join(bloki)}</div>'


CSS = """
.wiersz { display: flex; gap: 16px; justify-content: center; margin: 12px auto 0; }
.strofa { background: var(--bialy); border: 4px solid var(--ramka); border-radius: 16px; padding: 8px 18px; text-align: left; font-size: 25px; font-weight: 800; line-height: 1.35; }
.snr { font-family: 'Baloo 2'; font-size: 20px; color: var(--ak); }
.polecenie .strofa { font-size: 22px; line-height: 1.3; }
"""

BOISKO = wiersz(
    ['Biały śnieg przykrył <span class="hl">boisko</span>,', 'zasnęło pod nim <span class="hl">wszystko</span>.',
     'Bramka stoi samotnie,', 'wiatr w jej siatce gwiżdże psotnie.'],
    ['Lecz gdy wiosna przyjdzie,', 'słońce zza chmur wyjdzie,', 'na boisko wrócimy', 'i gola strzelimy!'],
    nr=True,
)
KOT = wiersz(
    ['Mój kot śpi na kaloryferze,', 'śni o myszy i o serze.'],
    ['Rano budzi mnie mruczeniem,', 'wieczór kończy ziewnięciem.'],
    ['Kiedy wracam ze szkoły,', 'jest jak ja - bardzo wesoły.'],
)

SCENY = [
    intro(
        'Cześć! Jest rok tysiąc siedemset dziewięćdziesiąty siódmy. Polski nie ma na mapie. Polscy żołnierze walczą '
        'daleko, we Włoszech, i tęsknią za domem. Wtedy Józef Wybicki pisze dla nich pieśń, która ma dodać im otuchy. '
        'Dziś to nasz hymn. Na jego przykładzie poznacie wers, strofę, rym i refren. Czekają na was trzy zadania.',
        'Wers, strofa, rym, refren',
        [('📏 wers', 'wers'), ('📦 strofa', 'strofę'), ('🎶 rym', 'rym'), ('🔁 refren', 'refren')],
    ),
    teoria(
        'historia',
        'Żołnierzami we Włoszech dowodził generał Jan Henryk Dąbrowski. Pieśń miała rytm tańca, który nazywa się '
        'mazurek, dlatego dziś mówimy na nią Mazurek Dąbrowskiego. Żołnierze wierzyli, że Polska nie zginęła, dopóki '
        'żyją ludzie, którzy ją kochają. W roku tysiąc dziewięćset dwudziestym siódmym ta pieśń została hymnem Polski.',
        (1, 'HYMN'), 'Jak powstał hymn? 🎵',
        lista(
            linia('📅 <b>1797</b> · Józef Wybicki pisze pieśń dla żołnierzy we Włoszech', 'Żołnierzami'),
            linia('🎖️ dowódca: generał <b>Jan Henryk Dąbrowski</b>', 'generał'),
            linia('💃 rytm tańca <b>mazurek</b> ➜ Mazurek Dąbrowskiego', 'mazurek'),
            linia('🇵🇱 <b>1927</b> · hymn Polski', 'hymnem'),
            szer=1060,
        ),
    ),
    teoria(
        'wers',
        'Wiersz składa się z linijek. Jedna linijka wiersza to wers. Kilka wersów razem tworzy strofę, czyli zwrotkę. '
        'Strofy oddziela odstęp. Spójrzcie na wierszyk o zimowym boisku. Ma dwie strofy. W każdej są cztery wersy.',
        (2, 'WERS I STROFA'), 'Wers i strofa 📏',
        chipy(chip('📏 wers = jedna linijka', 'linijka', 'var(--ak)'),
              chip('📦 strofa (zwrotka) = kilka wersów', 'zwrotkę', 'var(--fiolet)')),
        BOISKO,
    ),
]

Z1 = zadanie(
    1,
    'Zadanie pierwsze. Na ekranie jest wierszyk o kocie. Policz i powiedz: ile ma wersów, ile strof i ile wersów jest '
    'w jednej strofie. ' + MINUTA,
    (2, 'WERS I STROFA'), 'Policz wersy i strofy. ' + KOT,
    [
        zad('Ile wersów ma cały wiersz? ➜ [[6]]'),
        zad('Ile jest strof? ➜ [[3]]'),
        zad('Ile wersów ma jedna strofa? ➜ [[2]]'),
    ],
    pokaz='policz', szer=900,
)
SCENY += [
    Z1,
    odp(1,
        'Sprawdzamy. Wiersz ma sześć wersów, bo ma sześć linijek. Strofy są trzy, oddzielone odstępem. A w każdej '
        'strofie są dwa wersy.',
        Z1, ['sześć', 'trzy', 'dwa']),
    teoria(
        'rym',
        'Rymy to podobnie brzmiące końcówki wyrazów. Najczęściej są na końcu wersów. Rzeka i czeka. Mama i tama. Gdy '
        'końcówki brzmią tak samo, to rym dokładny. Ale rym jest także wtedy, gdy zgadza się samogłoska, na przykład '
        'kot i kos. To rym niedokładny. Gdy rymują się dwa wersy obok siebie, to rymy parzyste. A w hymnie rymuje się '
        'co drugi wers: zginęła i wzięła, żyjemy i odbierzemy. To rymy krzyżowe.',
        (3, 'RYM'), 'Rym 🎶',
        rzad(
            karta('rym dokładny', 'rzeka - czeka · mama - tama', 'dokładny', 'var(--zielony)', emo='🎯'),
            karta('rym niedokładny', 'kot - kos · zgadza się samogłoska', 'niedokładny', 'var(--fiolet)', emo='〰️'),
        ),
        rzad(
            karta('parzyste', 'A A B B', 'parzyste', 'var(--niebieski)'),
            karta('krzyżowe', 'A B A B · zginęła - wzięła, żyjemy - odbierzemy', 'krzyżowe', 'var(--niebieski)'),
        ),
    ),
]

DOK, NDOK, BRAK = ('🎯 dokładny', 'var(--zielony)'), ('〰️ niedokładny', 'var(--fiolet)'), ('❌ brak rymu', 'var(--roz)')
Z2 = zadanie(
    2,
    'Zadanie drugie. Czy te wyrazy się rymują? Przy każdej parze powiedz: rym dokładny, rym niedokładny albo brak '
    'rymu. ' + MINUTA,
    (3, 'RYM'), 'Jaki to rym?',
    [
        zad('las - pas', 'dokładny', kolor='var(--zielony)'),
        zad('dom - las', 'brak rymu', 'inna samogłoska', kolor='var(--roz)'),
        zad('góra - chmura', 'dokładny', kolor='var(--zielony)'),
        zad('noc - kot', 'niedokładny', 'zgadza się samogłoska', kolor='var(--fiolet)'),
        zad('kwiat - stół', 'brak rymu', kolor='var(--roz)'),
        zad('lato - tato', 'dokładny', kolor='var(--zielony)'),
    ],
    pokaz='parze', opcje=[DOK, NDOK, BRAK],
)
SCENY += [
    Z2,
    odp(2,
        'Sprawdzamy. Las i pas to rym dokładny. Dom i las się nie rymują, bo mają inne samogłoski. Góra i chmura, rym '
        'dokładny. Noc i kot, zgadza się samogłoska, więc to rym niedokładny. Kwiat i stół, brak rymu. A lato i tato, '
        'rym dokładny.',
        Z2, ['pas', 'Dom', 'chmura', 'Noc', 'Kwiat', 'tato']),
    teoria(
        'refren',
        'Refren to zwrotka, która powtarza się kilka razy. W hymnie refren zaczyna się od słów: Marsz, marsz, '
        'Dąbrowski. Śpiewamy go po każdej zwrotce. Refren zapisujemy w całości tylko raz, a potem piszemy sam początek '
        'i trzy kropki. Refren nadaje pieśni rytm i pomaga ją zapamiętać. W hymnie są też dawne formy słów: złączym '
        'znaczy złączymy, a przejdziem znaczy przejdziemy.',
        (4, 'REFREN'), 'Refren 🔁',
        karta('refren = zwrotka, która się powtarza', 'w hymnie: „Marsz, marsz, Dąbrowski...”', 'powtarza',
              'var(--ak)', emo='🔁', styl='width:900px;margin:16px auto 0'),
        lista(
            linia('✍️ zapisujemy raz w całości, potem: <b>Marsz, marsz...</b>', 'kropki'),
            linia('🕰️ dawne formy: złączym = złączymy · przejdziem = przejdziemy', 'złączym'),
            szer=1000,
        ),
    ),
]

WERS, STROFA, RYM, REFREN = (('📏 wers', 'var(--ak)'), ('📦 strofa', 'var(--fiolet)'), ('🎶 rym', 'var(--zielony)'),
                             ('🔁 refren', 'var(--niebieski)'))
Z3 = zadanie(
    3,
    'Zadanie trzecie. Co to jest: wers, strofa, rym czy refren? Powiedz przy każdym numerze. ' + MINUTA,
    (4, 'REFREN'), 'Co to jest: wers, strofa, rym czy refren?',
    [
        zad('„Biały śnieg przykrył boisko” - jedna linijka', 'wers', kolor='var(--ak)'),
        zad('cztery linijki oddzielone odstępem', 'strofa', kolor='var(--fiolet)'),
        zad('boisko - wszystko', 'rym', kolor='var(--zielony)'),
        zad('zwrotka śpiewana po każdej strofie', 'refren', kolor='var(--niebieski)'),
    ],
    pokaz='numerze', opcje=[WERS, STROFA, RYM, REFREN],
)
SCENY += [
    Z3,
    odp(3,
        'Sprawdzamy. Jedna linijka to wers. Cztery linijki oddzielone odstępem to strofa. Boisko i wszystko to rym. A '
        'zwrotka, którą śpiewamy po każdej strofie, to refren.',
        Z3, ['wers', 'strofa', 'rym', 'refren']),
    zapamietaj(
        'Zapamiętaj! Hymn Polski to Mazurek Dąbrowskiego. Słowa napisał Józef Wybicki w tysiąc siedemset '
        'dziewięćdziesiątym siódmym roku. Wers to jedna linijka wiersza. Strofa, czyli zwrotka, to kilka wersów '
        'oddzielonych odstępem. Rym to podobne końcówki wyrazów. Refren to zwrotka, która się powtarza. Brawo!',
        [
            ('🎵 hymn: Mazurek Dąbrowskiego · Józef Wybicki, 1797', 'Wybicki'),
            ('📏 wers: jedna linijka · 📦 strofa (zwrotka): kilka wersów', 'Strofa'),
            ('🎶 rym: podobne końcówki · dokładny i niedokładny', 'Rym'),
            ('🔁 refren: zwrotka, która się powtarza', 'Refren'),
        ],
    ),
]
