import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';
import { EmptyState } from '../ui/EmptyState';
import { Table, THead, TBody, TR, TH, TD } from '../ui/Table';
import { wczytajPraceKlasy } from '../../data/pracePisemne';
import { czySprawdzian, krotkiWynik, type PracaPisemna } from '../../lib/pracePisemne';
import type { Student } from '../../data/types';
import { ImportPracModal } from './ImportPracModal';
import { PracaKarta } from './PracaKarta';

const krotkaData = (iso: string) => iso.slice(8, 10) + '.' + iso.slice(5, 7);

/**
 * Zakladka "Sprawdziany" w klasie (dawniej "Pisanie"): sprawdziany ze sprawdzonymi
 * skanami i wypracowania kazdego ucznia (zdjecia, wynik, informacja zwrotna) - do opinii na koniec roku i rozmow z rodzicami.
 */
export function SprawdzianyKlasy({ classId, students }: { classId: string; students: Student[] }) {
  const [prace, setPrace] = useState<PracaPisemna[] | null>(null);
  const [blad, setBlad] = useState<string | null>(null);
  const [importOpen, setImportOpen] = useState(false);
  const [otwarta, setOtwarta] = useState<PracaPisemna | null>(null);

  const wczytaj = useCallback(() => {
    setBlad(null);
    wczytajPraceKlasy(classId).then(setPrace, (e: unknown) => setBlad(e instanceof Error ? e.message : String(e)));
  }, [classId]);

  useEffect(wczytaj, [wczytaj]);

  const aktywni = useMemo(() => students.filter((s) => s.active), [students]);
  const zadania = useMemo(() => {
    const m = new Map<string, PracaPisemna>();
    for (const p of prace ?? []) if (!m.has(p.zadanie)) m.set(p.zadanie, p);
    return [...m.values()];
  }, [prace]);
  const bezUcznia = (prace ?? []).filter((p) => !p.studentId || !students.some((s) => s.id === p.studentId));

  function chip(p: PracaPisemna) {
    return (
      <button
        key={p.id}
        type="button"
        onClick={() => setOtwarta(p)}
        className="mr-1.5 rounded border border-gray-200 px-2 py-0.5 text-sm hover:border-accent-400 hover:bg-accent-50"
        title={p.tytul}
      >
        <span className="font-semibold">{krotkiWynik(p.dane)}</span>
      </button>
    );
  }

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Button variant="secondary" onClick={() => setImportOpen(true)}>
          Importuj sprawdziany
        </Button>
      </div>

      {blad && <p className="mb-3 text-sm text-red-600">{blad}</p>}
      {prace === null && !blad && <p className="text-sm text-gray-500">Wczytuję sprawdziany...</p>}
      {prace !== null && prace.length === 0 && (
        <EmptyState title="Brak sprawdzianów" description="Zaimportuj paczkę przygotowaną z fotek." />
      )}

      {prace !== null && prace.length > 0 && (
        <>
          {bezUcznia.length > 0 && (
            <p className="mb-3 text-sm text-amber-700">
              Bez ucznia ({bezUcznia.length}): {bezUcznia.map((p) => (
                <span key={p.id}>
                  {p.dane.podpis || 'bez podpisu'} {chip(p)}
                </span>
              ))}
            </p>
          )}
          <Table>
            <THead>
              <TR>
                <TH>Nr</TH>
                <TH>Uczeń</TH>
                {zadania.map((z) => (
                  <TH key={z.zadanie}>
                    <span className="block">{z.tytul}</span>
                    <span className="font-normal normal-case">
                      {krotkaData(z.data)} ·{' '}
                      <Link
                        to={`/klasy/${classId}/pisanie/druk?zadanie=${encodeURIComponent(z.zadanie)}`}
                        target="_blank"
                        className="text-accent-700 hover:underline"
                      >
                        {czySprawdzian(z.dane) ? 'drukuj skany' : 'drukuj informacje zwrotne'}
                      </Link>
                    </span>
                  </TH>
                ))}
              </TR>
            </THead>
            <TBody>
              {aktywni.map((s) => {
                const jego = prace.filter((p) => p.studentId === s.id);
                return (
                  <TR key={s.id}>
                    <TD>{s.number}</TD>
                    <TD className="font-medium text-gray-900">
                      {s.lastName} {s.firstName}
                    </TD>
                    {zadania.map((z) => {
                      const praca = jego.filter((p) => p.zadanie === z.zadanie);
                      return (
                        <TD key={z.zadanie}>
                          {praca.length > 0 ? praca.map(chip) : <span className="text-gray-400">-</span>}
                        </TD>
                      );
                    })}
                  </TR>
                );
              })}
            </TBody>
          </Table>
        </>
      )}

      <ImportPracModal open={importOpen} onClose={() => setImportOpen(false)} onDone={wczytaj} />
      {otwarta && (
        <PracaKarta praca={otwarta} uczniowie={aktywni} onClose={() => setOtwarta(null)} onChanged={wczytaj} />
      )}
    </div>
  );
}
