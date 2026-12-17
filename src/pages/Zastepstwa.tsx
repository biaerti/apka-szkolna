// Zakladka "Zastępstwa": lekcje przygotowane na zastepstwa, z linkami do prezentacji,
// skryptu dla prowadzacego i quizu na zywo. Dane w src/data/zastepstwa.ts.

import { Link } from 'react-router-dom';
import { PageHeader } from '../components/ui/PageHeader';
import { ZESTAWY_GIER } from '../data/gry';
import { ZASTEPSTWA } from '../data/zastepstwa';

function dataPl(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString('pl-PL', { weekday: 'long', day: 'numeric', month: 'long' });
}

const PRZYCISK = 'rounded-md border border-gray-300 px-3.5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50';

export function Zastepstwa() {
  return (
    <div>
      <PageHeader title="Zastępstwa" description="Lekcje przygotowane za innych nauczycieli. Uczniowie grają na szkola.klippi.pl/gra." />
      <div className="space-y-6">
        {ZASTEPSTWA.map((dzien) => (
          <section key={dzien.data}>
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-500">{dataPl(dzien.data)}</h2>
            <ul className="divide-y divide-gray-200 rounded-lg border border-gray-200 bg-white">
              {dzien.lekcje.map((l) => {
                const zestaw = l.quiz ? ZESTAWY_GIER[l.quiz] : undefined;
                return (
                  <li key={`${l.nr ?? ''}-${l.klasa}`} className="flex flex-wrap items-start justify-between gap-3 px-4 py-4">
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-gray-500">
                        {l.nr && <>{l.nr}. lekcja · </>}
                        <span className="font-semibold text-gray-900">{l.klasa}</span>
                        {l.sala && <> · sala {l.sala}</>}
                        {l.za && <> · za {l.za}</>}
                      </p>
                      <p className="mt-1 font-medium text-gray-900">{l.temat}</p>
                      {l.opis && <p className="mt-1 text-sm text-gray-600">{l.opis}</p>}
                    </div>
                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                      {l.skrypt && (
                        <a href={l.skrypt} target="_blank" rel="noreferrer" className={PRZYCISK}>
                          Skrypt
                        </a>
                      )}
                      {l.prezentacja && (
                        <a href={l.prezentacja} target="_blank" rel="noreferrer" className={PRZYCISK}>
                          Lekcja na rzutnik
                        </a>
                      )}
                      {zestaw && (
                        <Link
                          to={`/quiz/${l.quiz}`}
                          className="rounded-md bg-accent-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-accent-700"
                        >
                          Quiz ({zestaw.pytania.length} pytań)
                        </Link>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
