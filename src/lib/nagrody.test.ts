import { describe, expect, it } from 'vitest';
import { CIEKAWOSTKI } from '../data/ciekawostki';
import { mapa, zrobTeraz, type LekcjaPortalu } from './mapaLekcji';
import { doOtwarcia, gwiazdki, ileCiekawostek, pasekSkrzynki, plecak, poziom, xpZaProbe, xpZaWynik, type PostepUcznia } from './nagrody';
import { stanWyzwania } from './wyzwanie';

describe('punkty i poziomy (te same reguly co portal_xp w 0049)', () => {
  it('lekcja daje do 30 punktow, za 100% premia 10', () => {
    expect(xpZaWynik(0)).toBe(0);
    expect(xpZaWynik(0.6)).toBe(18);
    expect(xpZaWynik(0.95)).toBe(29);
    expect(xpZaWynik(1)).toBe(40);
  });

  it('powtorka liczy tylko poprawe najlepszego wyniku', () => {
    expect(xpZaProbe(0.8, null)).toBe(24);
    expect(xpZaProbe(0.5, 0.8)).toBe(0);
    expect(xpZaProbe(1, 0.8)).toBe(16);
  });

  it('gwiazdki: 3 za 100%, 2 od 70%, 1 za zrobione', () => {
    expect([gwiazdki(null), gwiazdki(0.2), gwiazdki(0.7), gwiazdki(0.99), gwiazdki(1)]).toEqual([0, 1, 2, 2, 3]);
  });

  it('poziom co 150, pasek skrzynki co 100', () => {
    expect(poziom(0)).toMatchObject({ nr: 1, nazwa: 'Kropka', w: 0 });
    expect(poziom(160)).toMatchObject({ nr: 2, nazwa: 'Przecinek', w: 10, nastepny: 'Średnik' });
    expect(poziom(150 * 20).nazwa).toBe('Mistrz pióra 8');
    expect(pasekSkrzynki(272)).toEqual({ w: 72, do: 100 });
  });

  it('skrzynki do otwarcia, ciekawostki i plecak', () => {
    const p: PostepUcznia = {
      xp: 320, tygodnie: 1, skrzynki_zdobyte: 4, skrzynki_otwarte: 3, ciekawostki_ze_skrzynek: 2, wlaczone: true,
      nagrody: [
        { id: '1', rodzaj: 'joker', zdobyta_at: '2027-02-10T10:00:00Z', uzyta_at: null },
        { id: '2', rodzaj: 'joker', zdobyta_at: '2027-02-03T10:00:00Z', uzyta_at: null },
        { id: '3', rodzaj: 'notatka', zdobyta_at: '2027-02-01T10:00:00Z', uzyta_at: '2027-02-05T10:00:00Z' },
      ],
    };
    expect(doOtwarcia(p)).toBe(1);
    expect(ileCiekawostek(p)).toBe(2 + 2);
    expect(plecak(p)).toEqual([{ rodzaj: 'joker', ile: 2, od: '2027-02-03T10:00:00Z' }]);
  });

  it('obejrzany film nie liczy sie do wyzwania tygodnia', () => {
    const dzis = new Date(2027, 1, 12);
    const wpisy = ['zd:a', 'zd:b', 'film:a', 'film:b', 'film:c'].map((lekcja) => ({ lekcja, created_at: new Date(2027, 1, 10).toISOString() }));
    expect(stanWyzwania(wpisy, dzis).teraz).toBe(2);
  });
});

describe('ciekawostki', () => {
  it('jest ich 40, krotkie i z wypelnionymi polami', () => {
    expect(CIEKAWOSTKI).toHaveLength(40);
    for (const c of CIEKAWOSTKI) {
      expect(c.znak.length).toBeGreaterThan(0);
      expect([...c.znak].length).toBeLessThanOrEqual(4);
      expect(c.tresc.length).toBeLessThan(220);
      expect(c.tresc).not.toMatch(/—/);
    }
  });
});

describe('mapa lekcji', () => {
  const lekcja = (id: string, o: Partial<LekcjaPortalu>): LekcjaPortalu => ({
    lekcja_id: id, tytul: id, kod: null, data: null, dzial: null, kolejnosc: 0, nieobecny: false, slajdy: [], ...o,
  });
  const cw = [{ kind: 'note', body: 'Notatka' }, { kind: 'cwiczenie', cwiczenieId: 'k4-czasownik-terazniejszy' }];
  const film = [{ kind: 'video', videoId: 'czasownik-film1' }, { kind: 'note', body: 'Notatka' }];
  const lekcje = [
    lekcja('a', { dzial: 'Rozdział I', kolejnosc: 1, data: '2026-10-01', slajdy: cw }),
    lekcja('b', { dzial: 'Rozdział I', kolejnosc: 2, data: '2026-10-03', slajdy: film }),
    lekcja('tylko-notatka', { dzial: 'Rozdział I', kolejnosc: 3, data: '2026-10-04', slajdy: [{ kind: 'note', body: 'x' }] }),
    lekcja('c', { dzial: 'Rozdział II', kolejnosc: 10, data: '2026-11-02', slajdy: cw }),
    lekcja('d', { dzial: 'Rozdział II', kolejnosc: 11, data: '2026-11-02', slajdy: cw, nieobecny: true }),
  ];

  it('najnowszy dzial na gorze, bez lekcji z sama notatka', () => {
    const m = mapa(lekcje, [{ lekcja: 'zd:a', punkty: 5, maks: 5 }, { lekcja: 'film:b', punkty: 1, maks: 1 }]);
    expect(m.map((d) => d.nazwa)).toEqual(['Rozdział II', 'Rozdział I']);
    expect(m[1].lekcje.map((s) => s.lekcja.lekcja_id)).toEqual(['a', 'b']);
    expect(m[1].zrobione).toBe(2);
    expect(m[1].lekcje[0].najlepszy).toBe(1);
  });

  it('zrob teraz: najnowsza niezrobiona, przy tej samej dacie najpierw nieobecnosc', () => {
    expect(zrobTeraz(lekcje, [])?.lekcja.lekcja_id).toBe('d');
    const wszystko = ['a', 'c', 'd'].map((id) => ({ lekcja: `zd:${id}`, punkty: id === 'c' ? 2 : 5, maks: 5 }));
    expect(zrobTeraz(lekcje, [...wszystko, { lekcja: 'film:b', punkty: 1, maks: 1 }])?.lekcja.lekcja_id).toBe('c');
  });
});
