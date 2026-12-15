import { describe, expect, it } from 'vitest';
import { dopasuj, kluczKlasy, rozbierz, toPotwierdzenie } from './asystentNagrod';

const uczniowie = [
  { id: '1', firstName: 'Maks', lastName: 'Kowalski', klasa: 'IV C' },
  { id: '2', firstName: 'Maksymilian', lastName: 'Wiśniewski', klasa: 'IV C' },
  { id: '3', firstName: 'Maks', lastName: 'Nowak', klasa: 'IV A' },
  { id: '4', firstName: 'Łucja', lastName: 'Żak', klasa: 'V A' },
];

describe('asystent nagrod', () => {
  it('klucz klasy z nazwy', () => {
    expect(kluczKlasy('IV C')).toBe('4c');
    expect(kluczKlasy('V A')).toBe('5a');
  });

  it('rozbiera "Maks z 4c, joker"', () => {
    expect(rozbierz('Maks z 4c, joker')).toEqual({ klasa: '4c', nagroda: 'joker', slowa: ['maks'] });
    expect(rozbierz('Łucja z piątej A chce notatkę')).toEqual({ klasa: '5a', nagroda: 'notatka', slowa: ['lucja'] });
    expect(rozbierz('Maks IV C podwójny plus')).toMatchObject({ klasa: '4c', nagroda: 'plus' });
    expect(rozbierz('Kowalski 4 c podpowiedź na sprawdzianie')).toMatchObject({ klasa: '4c', nagroda: 'podpowiedz', slowa: ['kowalski'] });
  });

  it('dopasowuje ucznia w klasie, dokladne imie przed podobnym', () => {
    expect(dopasuj(rozbierz('Maks z 4c, joker'), uczniowie).map((u) => u.id)).toEqual(['1', '2']);
    expect(dopasuj(rozbierz('Maks joker'), uczniowie).map((u) => u.id)).toEqual(['1', '3', '2']);
    expect(dopasuj(rozbierz('Kowalski joker'), uczniowie).map((u) => u.id)).toEqual(['1']);
    expect(dopasuj(rozbierz('Łucja notatka'), uczniowie).map((u) => u.id)).toEqual(['4']);
    expect(dopasuj(rozbierz('joker'), uczniowie)).toEqual([]);
  });

  it('potwierdzenie glosem', () => {
    expect(toPotwierdzenie('Tak')).toBe(true);
    expect(toPotwierdzenie('użyj')).toBe(true);
    expect(toPotwierdzenie('Maks joker')).toBe(false);
  });
});
