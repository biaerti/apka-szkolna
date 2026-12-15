# Klasa 4, lekcja 47: Nie ma dzieci, sa ludzie. Prawa dziecka i Janusz Korczak (GWO s. 150-156).
# Tematy 8 i 9 razem, bez tekstow Olech i Czerwinskiej-Rydel. O smierci Korczaka film nie mowi.
from zbuduj import *
from kl4r4 import *

TYTUL = 'Prawa dziecka i Janusz Korczak'
EMO = '👧📜⚖️'
KOLOR = '#047857'
PORT = 9456

SCENY = [
    intro(
        'Cześć! Sto lat temu wiele dzieci nie chodziło do szkoły. Ciężko pracowały w fabrykach i na polach. Nikt nie '
        'pytał ich o zdanie. Dziś każde dziecko ma swoje prawa. Opowiemy wam o człowieku, który o nie walczył, i o '
        'tym, jakie prawa macie wy. Czekają na was trzy zadania.',
        'Prawa dziecka',
        [('👨‍⚕️ Janusz Korczak', 'człowieku'), ('📜 prawa dziecka', 'prawa'), ('⚖️ prawo i obowiązek', 'macie')],
    ),
    teoria(
        'korczak',
        'Janusz Korczak był lekarzem i pisarzem. Napisał książkę Król Maciuś Pierwszy. Leczył biedne dzieci, często za '
        'darmo. Prowadził w Warszawie dom dla dzieci, które nie miały rodziców. Tam dzieci same decydowały o wielu '
        'sprawach. Miały swój sąd koleżeński i swoją gazetkę. Korczak mówił: nie ma dzieci, są ludzie. Znaczy to, że '
        'dziecko jest tak samo ważnym człowiekiem jak dorosły.',
        (1, 'JANUSZ KORCZAK'), 'Janusz Korczak 👨‍⚕️',
        rzad(
            karta('lekarz', 'leczył biedne dzieci za darmo', 'lekarzem', 'var(--ak)', emo='🩺'),
            karta('pisarz', '„Król Maciuś Pierwszy”', 'pisarzem', 'var(--ak)', emo='📖'),
            karta('dom dla dzieci', 'sąd koleżeński, gazetka', 'Prowadził', 'var(--ak)', emo='🏠'),
        ),
        karta('„Nie ma dzieci, są ludzie.”', 'dziecko jest tak samo ważnym człowiekiem jak dorosły', 'ludzie',
              'var(--ak)', emo='💬', styl='width:960px;margin:18px auto 0'),
    ),
    teoria(
        'cechy',
        'Jaki był Korczak? Miał empatię, czyli umiał wczuć się w uczucia innych. Był cierpliwy, czyli spokojnie znosił '
        'trudności. I był altruistą: pomagał innym za darmo, bez nagrody.',
        (1, 'JANUSZ KORCZAK'), 'Jaki był Korczak? 💚',
        rzad(
            karta('empatia', 'wczuwam się w uczucia innych', 'empatię', 'var(--fiolet)', emo='🫶'),
            karta('cierpliwość', 'spokój mimo trudności', 'cierpliwy', 'var(--niebieski)', emo='⏳'),
            karta('altruizm', 'pomagam za darmo', 'altruistą', 'var(--zielony)', emo='🎁'),
        ),
    ),
]

EMP, CIER, ALT = ('🫶 empatia', 'var(--fiolet)'), ('⏳ cierpliwość', 'var(--niebieski)'), ('🎁 altruizm', 'var(--zielony)')
Z1 = zadanie(
    1,
    'Zadanie pierwsze. Jaka cecha pasuje do zachowania: empatia, cierpliwość czy altruizm? Powiedz przy każdym '
    'zdaniu. ' + MINUTA,
    (1, 'JANUSZ KORCZAK'), 'Empatia, cierpliwość czy altruizm?',
    [
        zad('Maja widzi, że koleżanka jest smutna, i rozumie, co ona czuje.', 'empatia', kolor='var(--fiolet)'),
        zad('Tata tłumaczy Kubie zadanie piąty raz i wciąż jest spokojny.', 'cierpliwość', kolor='var(--niebieski)'),
        zad('Pan Adam w każdą sobotę za darmo uczy dzieci gry w szachy.', 'altruizm', kolor='var(--zielony)'),
        zad('Pani Ewa spokojnie czeka, aż Staś dokończy zdanie.', 'cierpliwość', kolor='var(--niebieski)'),
    ],
    pokaz='zachowania', opcje=[EMP, CIER, ALT],
)
SCENY += [
    Z1,
    odp(1,
        'Sprawdzamy. Maja rozumie uczucia koleżanki, to empatia. Tata tłumaczy piąty raz i się nie złości, to '
        'cierpliwość. Pan Adam pomaga za darmo, to altruizm. A pani Ewa spokojnie czeka na Stasia, to też '
        'cierpliwość.',
        Z1, ['Maja', 'piąty', 'Adam', 'Ewa']),
    teoria(
        'konwencja',
        'Korczak marzył, żeby wszystkie dzieci miały swoje prawa. To marzenie spełniło się po latach. W tysiąc '
        'dziewięćset osiemdziesiątym dziewiątym roku, dwudziestego listopada, Organizacja Narodów Zjednoczonych '
        'przyjęła Konwencję o prawach dziecka. Pomysł takiego dokumentu zgłosiła Polska! Dziecko ma prawo do opieki '
        'zdrowotnej, do nauki, do odpoczynku i zabawy, do równego traktowania, do własnego zdania i do ochrony przed '
        'przemocą. W Polsce o prawa dzieci dba Rzecznik Praw Dziecka.',
        (2, 'PRAWA DZIECKA'), 'Konwencja o prawach dziecka 📜',
        chipy(chip('📅 20 listopada 1989', 'listopada', 'var(--ak)'), chip('🇵🇱 pomysł Polski', 'Polska', 'var(--ak)')),
        surowe('<div class="siatka" style="width:1080px;grid-template-columns:1fr 1fr 1fr">'
               + karta('zdrowie', '', 'zdrowotnej', 'var(--zielony)', emo='🩺')
               + karta('nauka', '', 'nauki', 'var(--zielony)', emo='📚')
               + karta('odpoczynek i zabawa', '', 'zabawy', 'var(--zielony)', emo='⚽')
               + karta('równe traktowanie', '', 'równego', 'var(--zielony)', emo='🤝')
               + karta('własne zdanie', '', 'zdania', 'var(--zielony)', emo='💬')
               + karta('ochrona przed przemocą', '', 'przemocą', 'var(--zielony)', emo='🛡️')
               + '</div>'),
    ),
]

PRAWA = [('🩺 zdrowie', None), ('📚 nauka', None), ('⚽ zabawa', None), ('🤝 równe traktowanie', None),
         ('💬 własne zdanie', None), ('🛡️ ochrona', None)]
Z2 = zadanie(
    2,
    'Zadanie drugie. Które prawo dziecka widzisz w każdej sytuacji? Powiedz przy każdym numerze. ' + MINUTA,
    (2, 'PRAWA DZIECKA'), 'Które prawo dziecka?',
    [
        zad('Lekarz bada chorego Antka.', 'zdrowie'),
        zad('Rodzice pytają Zuzię, na jakie zajęcia chce chodzić.', 'własne zdanie'),
        zad('W drużynie grają razem dzieci z różnych krajów.', 'równe traktowanie'),
        zad('Po lekcjach Kacper ma czas, żeby pograć w piłkę.', 'zabawa i odpoczynek'),
        zad('Nauczyciel broni ucznia, którego biją starsi.', 'ochrona przed przemocą'),
    ],
    pokaz='sytuacji', opcje=PRAWA,
)
SCENY += [
    Z2,
    odp(2,
        'Sprawdzamy. Lekarz bada Antka, to prawo do zdrowia. Zuzia mówi, czego chce, to prawo do własnego zdania. '
        'Dzieci z różnych krajów grają razem, to równe traktowanie. Kacper gra w piłkę, to prawo do zabawy i '
        'odpoczynku. A nauczyciel broni ucznia, to ochrona przed przemocą.',
        Z2, ['Antka', 'Zuzia', 'krajów', 'Kacper', 'broni']),
    teoria(
        'obowiazki',
        'Prawa idą w parze z obowiązkami. Mam prawo do nauki, a chodzenie do szkoły to mój obowiązek. Mam prawo do '
        'własnego zdania, ale mam też obowiązek szanować zdanie innych. Prawo nie znaczy: robię, co chcę. Moje prawa '
        'kończą się tam, gdzie zaczynają się prawa innych ludzi.',
        (3, 'PRAWO I OBOWIĄZEK'), 'Prawo i obowiązek ⚖️',
        tabela(['prawo', 'obowiązek'], [
            ['📚 do nauki', '🎒 chodzę do szkoły'],
            ['💬 do własnego zdania', '👂 szanuję zdanie innych'],
        ], slowa=['nauki', 'szanować'], szer=900),
        karta('Moje prawa kończą się tam, gdzie zaczynają się prawa innych.', '', 'kończą', 'var(--ak)', emo='🚧',
              styl='width:960px;margin:18px auto 0'),
    ),
]

PR, OB = ('✅ prawo', 'var(--zielony)'), ('📌 obowiązek', 'var(--niebieski)')
Z3 = zadanie(
    3,
    'Zadanie trzecie. Prawo czy obowiązek? Przy każdym zdaniu powiedz, co to jest. ' + MINUTA,
    (3, 'PRAWO I OBOWIĄZEK'), 'Prawo czy obowiązek?',
    [
        zad('Mówię, co myślę o planie wycieczki.', 'prawo', kolor='var(--zielony)'),
        zad('Odrabiam zadanie domowe.', 'obowiązek', kolor='var(--niebieski)'),
        zad('W wakacje odpoczywam.', 'prawo', kolor='var(--zielony)'),
        zad('Szanuję kolegów i koleżanki.', 'obowiązek', kolor='var(--niebieski)'),
        zad('Gdy jestem chory, idę do lekarza.', 'prawo', kolor='var(--zielony)'),
        zad('Codziennie chodzę do szkoły.', 'obowiązek', kolor='var(--niebieski)'),
    ],
    pokaz='zdaniu', opcje=[PR, OB],
)
SCENY += [
    Z3,
    odp(3,
        'Sprawdzamy. Mówię, co myślę, to prawo do własnego zdania. Zadanie domowe to obowiązek. Odpoczynek w wakacje '
        'to prawo. Szacunek dla kolegów to obowiązek. Leczenie u lekarza to prawo. A chodzenie do szkoły to '
        'obowiązek.',
        Z3, ['myślę', 'domowe', 'wakacje', 'Szacunek', 'lekarza', 'chodzenie']),
    zapamietaj(
        'Zapamiętaj! Janusz Korczak był lekarzem i pisarzem. Mówił: nie ma dzieci, są ludzie. W tysiąc dziewięćset '
        'osiemdziesiątym dziewiątym roku powstała Konwencja o prawach dziecka. Dziecko ma prawo do zdrowia, nauki, '
        'zabawy, równego traktowania, własnego zdania i ochrony przed przemocą. Prawa idą w parze z obowiązkami. '
        'Brawo!',
        [
            ('👨‍⚕️ Janusz Korczak: lekarz i pisarz · „Nie ma dzieci, są ludzie”', 'Korczak'),
            ('📜 Konwencja o prawach dziecka: 20 listopada 1989', 'Konwencja'),
            ('🩺 📚 ⚽ 🤝 💬 🛡️ zdrowie, nauka, zabawa, równość, zdanie, ochrona', 'zdrowia'),
            ('⚖️ prawa idą w parze z obowiązkami', 'obowiązkami'),
        ],
    ),
]
