// Zakladka "Gra": wszystkie zestawy quizu na zywo w jednym miejscu, zeby nie szukac
// ich w pasku "Po dziale". Pod /gry, bo /gra to telefon ucznia (osobny bundle).

import { Link } from 'react-router-dom';
import { PageHeader } from '../components/ui/PageHeader';
import { ZESTAWY_GIER } from '../data/gry';
import { NAZWY_TYPOW, type TypPytania } from '../lib/gra';

const KOLEJNOSC_TYPOW: TypPytania[] = ['jeden', 'wiele', 'krotka', 'otwarta'];

export function Gry() {
  const zestawy = Object.entries(ZESTAWY_GIER);
  return (
    <div>
      <PageHeader title="Gra" description="Quiz na żywo: uczniowie wchodzą na szkola.klippi.pl/gra i wpisują PIN z tablicy." />
      <ul className="divide-y divide-gray-200 rounded-lg border border-gray-200 bg-white">
        {zestawy.map(([folder, z]) => {
          const ile = (typ: TypPytania) => z.pytania.filter((p) => p.typ === typ).length;
          return (
            <li key={folder} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
              <div className="min-w-0">
                <p className="font-medium text-gray-900">{z.tytul}</p>
                <p className="mt-0.5 text-sm text-gray-500">
                  Pytania: {z.pytania.length}, w tym{' '}
                  {KOLEJNOSC_TYPOW.filter((t) => ile(t) > 0)
                    .map((t) => `${NAZWY_TYPOW[t]} ${ile(t)}`)
                    .join(', ')}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
              {z.prezentacja && (
                <a
                  href={z.prezentacja}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-md border border-gray-300 px-3.5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Lekcja
                </a>
              )}
              <Link
                to={`/quiz/${folder}`}
                className="shrink-0 rounded-md bg-accent-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-accent-700"
              >
                Zacznij quiz
              </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
