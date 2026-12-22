import { describe, expect, it } from 'vitest';
import { bezWyjasnien, poWynikach, poprawnaOdpowiedz, zCzasem, czasPytania, ocenZamkniete, normalizuj, pasujeKrotka, podzielNaTematy, publiczne, punktyZaOtwarta, ranking, wybierzPytania, zaliczKrotka, nowyKod, type PytanieGry } from './gra';
import { ZESTAWY_GIER } from '../data/gry';
import { przypomnienieById } from '../data/przypomnienia';

const jeden: PytanieGry = { typ: 'jeden', t: 'x', o: ['a', 'b', 'c', 'd'], ok: 2 };
const wiele: PytanieGry = { typ: 'wiele', t: 'x', o: ['a', 'b', 'c', 'd'], ok: [0, 2] };
const krotka: PytanieGry = { typ: 'krotka', t: 'x', ok: ['król'] };

describe('punkty', () => {
  it('jednokrotny: dobrze z premią za czas, źle = 0', () => {
    expect(ocenZamkniete(jeden, { wybor: 2 }, 0).punkty).toBe(1000);
    expect(ocenZamkniete(jeden, { wybor: 2 }, 20000).punkty).toBe(500);
    expect(ocenZamkniete(jeden, { wybor: 2 }, 10000).punkty).toBe(750);
    expect(ocenZamkniete(jeden, { wybor: 1 }, 0)).toEqual({ punkty: 0, ocena: { stan: 'zle' } });
  });

  it('wielokrotny: części za trafienia, minus za błędne', () => {
    expect(ocenZamkniete(wiele, { wybor: [0, 2] }, 0)).toEqual({ punkty: 1000, ocena: { stan: 'dobrze' } });
    expect(ocenZamkniete(wiele, { wybor: [0] }, 0)).toEqual({ punkty: 500, ocena: { stan: 'czesciowo' } });
    expect(ocenZamkniete(wiele, { wybor: [0, 1] }, 0).ocena.stan).toBe('zle');
    expect(ocenZamkniete(wiele, { wybor: [0, 1, 2, 3] }, 0).punkty).toBe(0);
  });

  it('krótka: wielkość liter i kropka bez znaczenia, ogonki tak', () => {
    expect(ocenZamkniete(krotka, { tekst: ' Król. ' }, 0).ocena.stan).toBe('dobrze');
    expect(ocenZamkniete(krotka, { tekst: 'krul' }, 0).ocena.stan).toBe('zle');
    expect(ocenZamkniete(krotka, { tekst: 'krol' }, 0).ocena.stan).toBe('zle');
    expect(normalizuj('„Najlepszy”!')).toBe('najlepszy');
  });

  it('krótka: słowa powtórzone z pytania nie psują dobrej odpowiedzi (z gry 4C, 22.12)', () => {
    const kon = 'Jakiego koloru był święty koń w osadzie braci?';
    for (const o of ['był biały', 'koloru białego', 'był kolor białego', 'Biały.']) expect(pasujeKrotka(kon, ['biały', 'białego'], o), o).toBe(true);
    expect(pasujeKrotka('Co robił kołodziej? Dokończ: robił … do wozów.', ['koła'], 'koła do wozów')).toBe(true);
    expect(pasujeKrotka('Według legendy nazwa Gniezno pochodzi od słowa…', ['gniazdo'], 'pochodzi od słowa gniazdo')).toBe(true);
    for (const o of ['nie biały', 'biały albo czarny', 'brązowy', 'był', 'bialy', '']) expect(pasujeKrotka(kon, ['biały'], o), o).toBe(false);
    const data = 'Zapisz datę cyframi arabskimi: 9 listopada 2026 r.';
    expect(pasujeKrotka(data, ['9.11.2026'], '9 11 2026')).toBe(false);
    expect(pasujeKrotka(data, ['9.11.2026'], '9.11.2026 r.')).toBe(true);
    expect(pasujeKrotka('Gniezno założył Lech czy Czech?', ['Lech'], 'Lech Czech')).toBe(false);
  });

  it('nauczyciel zalicza wpisaną odpowiedź: tyle punktów co za dobrą, da się cofnąć', () => {
    if (krotka.typ !== 'krotka') throw new Error();
    expect(zaliczKrotka(krotka, 15000, true)).toEqual({ punkty: ocenZamkniete(krotka, { tekst: 'król' }, 15000).punkty, ocena: { stan: 'dobrze', dlaczego: 'Zaliczył nauczyciel.' } });
    expect(zaliczKrotka(krotka, 15000, false)).toEqual({ punkty: 0, ocena: { stan: 'zle' } });
  });

  it('otwarta: punkty AI na punkty gry', () => {
    expect(punktyZaOtwarta(2, 2).punkty).toBe(1000);
    expect(punktyZaOtwarta(1, 2)).toMatchObject({ punkty: 500, ocena: { stan: 'czesciowo', ai: 1 } });
    expect(punktyZaOtwarta(5, 2).punkty).toBe(1000);
    expect(punktyZaOtwarta(-1, 2).ocena.stan).toBe('zle');
  });
});

describe('telefon nie dostaje odpowiedzi', () => {
  it('pytania zamknięte: tylko liczba kafelków', () => {
    expect(publiczne(jeden)).toEqual({ typ: 'jeden', czas: 20, n: 4 });
    expect(JSON.stringify(publiczne(krotka))).not.toContain('król');
  });
});

describe('poprawna odpowiedź po pytaniu', () => {
  it('litera i tekst, przy wielu wszystkie, przy otwartej wzór', () => {
    expect(poprawnaOdpowiedz(jeden)).toBe('C: c');
    expect(poprawnaOdpowiedz(wiele)).toBe('A: a · C: c');
    expect(poprawnaOdpowiedz(krotka)).toBe('król');
    expect(poprawnaOdpowiedz({ typ: 'otwarta', t: 'x', wzor: 'Wzór.', kryteria: 'k', maks: 2 })).toBe('Wzór.');
  });
});

describe('wyjaśnienie po pytaniu', () => {
  it('idzie na telefon razem z poprawną odpowiedzią, chyba że nauczyciel je wyłączył', () => {
    const zW: PytanieGry = { ...jeden, dlaczego: 'Bo tak.' };
    expect(publiczne(zW)).not.toHaveProperty('dlaczego');
    expect(poWynikach(zW)).toEqual({ typ: 'jeden', czas: 20, n: 4, poprawna: 'C: c', dlaczego: 'Bo tak.' });
    expect(poWynikach(bezWyjasnien(zW))).not.toHaveProperty('dlaczego');
    expect(poWynikach(jeden)).not.toHaveProperty('dlaczego');
  });
});

describe('gra', () => {
  it('wybór pytań zachowuje kolejność zestawu', () => {
    const lista = Array.from({ length: 20 }, (_, i) => i);
    const w = wybierzPytania(lista, 8);
    expect(w).toHaveLength(8);
    expect([...w].sort((a, b) => a - b)).toEqual(w);
    expect(wybierzPytania(lista, 50)).toEqual(lista);
  });

  it('ranking: suma punktów, remis po kolejności dołączenia', () => {
    const r = ranking(
      [{ id: 'a', nick: 'A' }, { id: 'b', nick: 'B' }, { id: 'c', nick: 'C' }],
      [{ gracz: 'b', punkty: 500 }, { gracz: 'c', punkty: 300 }, { gracz: 'c', punkty: 200 }, { gracz: 'a', punkty: null }],
    );
    expect(r.map((g) => `${g.nick}${g.punkty}`)).toEqual(['B500', 'C500', 'A0']);
  });

  it('czas z ustawień: osobno zamknięte i otwarte, 0 = jak w zestawie', () => {
    const otw: PytanieGry = { typ: 'otwarta', t: 'x', wzor: 'w', kryteria: 'k', maks: 2 };
    expect(czasPytania(zCzasem(jeden, { czasZamkniete: 10, czasOtwarte: 0 }))).toBe(10);
    expect(czasPytania(zCzasem(otw, { czasZamkniete: 10, czasOtwarte: 0 }))).toBe(90);
    expect(czasPytania(zCzasem(otw, { czasZamkniete: 0, czasOtwarte: 120 }))).toBe(120);
    expect(publiczne(zCzasem(wiele, { czasZamkniete: 45, czasOtwarte: 0 })).czas).toBe(45);
  });

  it('PIN ma 6 cyfr', () => {
    expect(nowyKod(() => 0)).toBe('100000');
    expect(nowyKod(() => 0.9999999)).toMatch(/^\d{6}$/);
  });
});

describe('powtórka z wyjaśnieniem', () => {
  it('dzieli zestaw na tematy, zwykły zestaw nie ma tematów, telefon nie dostaje id tematu', () => {
    const zT: PytanieGry = { ...jeden, temat: 'a' };
    expect(podzielNaTematy([zT, krotka, { ...wiele, temat: 'b' }]).map((t) => [t.temat, t.pytania.length])).toEqual([['a', 2], ['b', 1]]);
    expect(podzielNaTematy([jeden, krotka])).toEqual([]);
    expect(publiczne(zT)).not.toHaveProperty('temat');
  });

  for (const [folder, z] of Object.entries(ZESTAWY_GIER).filter(([f]) => f.endsWith('-powtorka'))) {
    it(`${folder}: każdy temat ma slajd, 2 pytania A-D i 1 pisane`, () => {
      const tematy = podzielNaTematy(z.pytania);
      expect(tematy.flatMap((t) => t.pytania)).toHaveLength(z.pytania.length);
      expect(new Set(tematy.map((t) => t.temat)).size).toBe(tematy.length);
      for (const t of tematy) {
        expect(przypomnienieById(t.temat), t.temat).toBeTruthy();
        expect(t.pytania.map((p) => (p.typ === 'otwarta' || p.typ === 'krotka' ? 'pisane' : 'A-D')), t.temat).toEqual(['A-D', 'A-D', 'pisane']);
      }
    });
  }
});

describe('zestawy', () => {
  for (const [folder, z] of Object.entries(ZESTAWY_GIER)) {
    it(`${folder}: poprawne pytania`, () => {
      for (const p of z.pytania) {
        expect(p.t.length, p.t).toBeLessThanOrEqual(140);
        if (p.typ === 'jeden') {
          expect(p.o.length).toBeGreaterThanOrEqual(2);
          expect(p.o.length).toBeLessThanOrEqual(4);
          expect(p.ok).toBeLessThan(p.o.length);
        }
        if (p.typ === 'wiele') {
          expect(p.o.length).toBeLessThanOrEqual(4);
          expect(p.ok.length).toBeGreaterThan(0);
          expect(p.ok.every((i) => i < p.o.length)).toBe(true);
        }
        if (p.typ === 'krotka') expect(p.ok.length).toBeGreaterThan(0);
        if (p.typ === 'otwarta') expect(p.maks).toBeGreaterThan(0);
        else if (p.dlaczego) expect(p.dlaczego.length, p.dlaczego).toBeLessThanOrEqual(160);
      }
    });
  }
});
