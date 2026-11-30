import { describe, expect, it } from 'vitest';
import { DYKTANDA } from '../data/dyktanda';
import { terminLekcji } from './dyktandoPostepy';
import { DO_PIATKI, terminowosc } from './dyktandoTerminowosc';

const proba = (nr: number, dzien: string) => ({ lekcja: DYKTANDA[nr - 1].id, created_at: `${dzien}T16:00:00` });

describe('terminowosc kursu', () => {
  it('lekcja zrobiona przed terminem jest na czas, rowniez przed jej tygodniem', () => {
    const t = terminowosc([proba(1, '2026-11-25')], '2026-12-02');
    expect(t.lekcje[0].stan).toBe('naCzas');
    expect(t.naCzas).toBe(1);
    expect(t.lekcje[1].stan).toBe('przyszla');
  });

  it('w terminie trwa, po terminie bez proby to spoznienie', () => {
    expect(terminowosc([], '2026-12-06').lekcje[0].stan).toBe('trwa');
    const po = terminowosc([], '2026-12-07');
    expect(po.lekcje[0].stan).toBe('brak');
    expect(po.spoznienia).toBe(1);
    expect(po.doMinusa).toBe(2);
  });

  it('zrobiona po terminie to spozniona, 3 spoznienia = minus', () => {
    const t = terminowosc([proba(1, '2026-12-08'), proba(2, '2026-12-20')], '2026-12-22');
    expect(t.lekcje[0].stan).toBe('spozniona');
    expect(t.lekcje[1].stan).toBe('spozniona');
    expect(t.lekcje[2].stan).toBe('brak');
    expect(t.spoznienia).toBe(3);
    expect(t.minusy).toBe(1);
  });

  it(`piatka za ${DO_PIATKI} lekcji w terminie`, () => {
    const proby = DYKTANDA.slice(0, DO_PIATKI).map((l) => ({ lekcja: l.id, created_at: `${terminLekcji(l)}T10:00:00` }));
    const t = terminowosc(proby, '2027-03-10');
    expect(t.naCzas).toBe(DO_PIATKI);
    expect(t.piatka).toBe(true);
  });

  it('piatka przestaje byc mozliwa, gdy za duzo lekcji przepadlo', () => {
    const lekcja4 = DYKTANDA[3];
    expect(terminowosc([], lekcja4.od).piatkaMozliwa).toBe(false);
    expect(terminowosc([], DYKTANDA[0].od).piatkaMozliwa).toBe(true);
  });
});
