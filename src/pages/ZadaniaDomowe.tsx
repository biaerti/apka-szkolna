// Zakladka "Zadania domowe": portal ucznia szkola.klippi.pl/uczen. Konta klasy
// (login + haslo, kartki i wiadomosci do rodzicow), zadania robia sie same z
// lekcji klasy, a modul "Polski krok po kroku" to kurs pisowni dla uczniow
// z innym jezykiem ojczystym. Filtr klas na gorze dotyczy wszystkich sekcji.

import { Link } from 'react-router-dom';
import { useState } from 'react';
import clsx from 'clsx';
import { PageHeader } from '../components/ui/PageHeader';
import { DyktandaPanel } from '../components/dyktanda/DyktandaPanel';
import { KontaPanel } from '../components/portal/KontaPanel';
import { NagrodyPanel } from '../components/portal/NagrodyPanel';
import { OdZeraPanel } from '../components/odzera/OdZeraPanel';
import { useStore } from '../data/store';

export function ZadaniaDomowe() {
  const classes = useStore((s) => s.classes);
  const [klasaId, setKlasaId] = useState<string | null>(null);
  const posortowane = [...classes].sort((a, b) => a.order - b.order);

  const chip = (aktywny: boolean) =>
    clsx(
      'rounded-full border px-3 py-1.5 text-sm font-medium transition-colors',
      aktywny ? 'border-accent-500 bg-accent-50 text-accent-800' : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50',
    );

  return (
    <div>
      <PageHeader
        title="Zadania domowe"
        description="Uczniowie robią je w domu na szkola.klippi.pl/uczen. Zadania robią się same z lekcji klasy, wyniki wracają tutaj."
      />
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Klasa">
        <button type="button" className={chip(klasaId === null)} onClick={() => setKlasaId(null)} aria-pressed={klasaId === null}>
          Wszystkie klasy
        </button>
        {posortowane.map((c) => (
          <button key={c.id} type="button" className={chip(klasaId === c.id)} onClick={() => setKlasaId(c.id)} aria-pressed={klasaId === c.id}>
            {c.name}
          </button>
        ))}
      </div>


      <section aria-labelledby="modul-obcokrajowcy" className="max-w-4xl">
        <h2 id="modul-obcokrajowcy" className="text-lg font-semibold text-gray-900">
          Polski krok po kroku
        </h2>
        <p className="mt-1 max-w-2xl text-sm leading-6 text-gray-600">
          Kurs pisowni dla uczniów, dla których polski nie jest pierwszym językiem: 10 lekcji, co poniedziałek nowa, do zrobienia do niedzieli. Przy wyniku możesz
          wpisać uczniowi uwagę - zobaczy ją w portalu. Uczeń wchodzi na szkola.klippi.pl/uczen loginem
          i hasłem z kartki (przycisk „Kartki dla kursu”). Na lekcji pracują z zeszytem{' '}
          <Link to="/lekcje?widok=polski-od-zera" className="font-medium text-accent-700 underline">
            „Mój polski od zera”
          </Link>
          .
        </p>
        <div className="mt-5">
          <DyktandaPanel klasaId={klasaId} />
        </div>
      </section>

      <section aria-labelledby="modul-od-zera" className="mt-12 max-w-5xl">
        <h2 id="modul-od-zera" className="text-lg font-semibold text-gray-900">
          Polski od zera
        </h2>
        <p className="mt-1 max-w-2xl text-sm leading-6 text-gray-600">
          Cały kurs polskiego od zera na telefon (szkola.klippi.pl/od-zera), na rok szkolny. Tryb „na lekcjach”: nowa lekcja kursu otwiera się
          na każdej godzinie polskiego klasy, uczeń pracuje w słuchawkach. Tryb „w domu”: lekcja po lekcji, bez zegara. Gdy lekcji polskiego nie było
          albo uczeń ma nadrobić, przesuń licznik przyciskami − / +.
        </p>
        <div className="mt-5">
          <OdZeraPanel klasaId={klasaId} />
        </div>
      </section>

      <section aria-labelledby="modul-z-lekcji" className="mt-12 max-w-5xl">
        <h2 id="modul-z-lekcji" className="text-lg font-semibold text-gray-900">
          Zadania z lekcji
        </h2>
        <p className="mt-1 max-w-2xl text-sm leading-6 text-gray-600">
          Uczeń widzi mapę lekcji, które klasa już miała (film, notatka, ćwiczenia z kart „Ćwiczymy razem”). Za ćwiczenia ładuje się pasek do skrzynki, a ze
          skrzynek rzadko wypadają nagrody: joker na kole, notatka do wklejenia, podwójny plus, podpowiedź na sprawdzianie, poprowadzenie lekcji. Uczeń mówi
          na lekcji, czego chce użyć, a Ty odznaczasz to w asystencie (Ctrl+K albo „Nagrody” u góry).
        </p>
        <div className="mt-5">
          <NagrodyPanel klasaId={klasaId} />
        </div>
        <details className="mt-6 rounded-xl border border-gray-200 bg-white p-4">
          <summary className="cursor-pointer text-base font-semibold text-gray-900">Konta i kartki dla rodziców</summary>
          <div className="mt-4">
            <KontaPanel klasaId={klasaId} />
          </div>
        </details>
      </section>
    </div>
  );
}
