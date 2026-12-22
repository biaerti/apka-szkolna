// Pasek nad lista lekcji zakladki dzialu: tablica dzialu (mapa wiedzy na projektor)
// i materialy po dziale - zeszyt powtorzeniowy (link do VULCANA), sprawdzian
// z grupami A-D + klucz i karta pracy (z prywatnego bucketu).

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ZESTAWY_GIER } from '../../data/gry';
import { domoweUrl, kartaNaProjektorUrl, materialyDzialu, prywatnyUrl, sprawdzianNaProjektorUrl, zeszytUrl, type PrywatnyPlik } from '../../data/materialyDzialow';

export function DzialMaterialsBar({ grade, dzial }: { grade: string; dzial?: string }) {
  const [info, setInfo] = useState<string | null>(null);
  const materialy = materialyDzialu(grade, dzial);
  if (!dzial) return null;
  const tablica = `/tablica?${new URLSearchParams({ klasa: grade, dzial })}`;

  async function kopiuj(zeszyt: string) {
    try {
      await navigator.clipboard.writeText(zeszyt);
      setInfo('Skopiowano link - wklej go w VULCANIE.');
    } catch {
      setInfo(zeszyt);
    }
  }

  async function otworz(rodzaj: PrywatnyPlik | 'sprawdzian-projektor') {
    if (!materialy) return;
    // Okno otwieramy od razu (w kliknieciu), bo po await przegladarka blokuje popup.
    const okno = window.open('', '_blank');
    try {
      const url = rodzaj === 'sprawdzian-projektor'
        ? await sprawdzianNaProjektorUrl(materialy.folder)
        : await prywatnyUrl(rodzaj === 'karta' || rodzaj === 'karta-rozwiazania' ? (materialy.kartaFolder ?? materialy.folder) : materialy.folder, rodzaj);
      if (okno) okno.location.href = url;
      else window.location.href = url;
      setInfo(null);
    } catch (e) {
      okno?.close();
      setInfo(e instanceof Error ? e.message : 'Nie udało się otworzyć pliku.');
    }
  }

  const btn = 'rounded-md border border-gray-200 bg-white px-2.5 py-1 font-medium text-gray-700 hover:border-accent-300 hover:text-accent-700';
  return (
    <div className="mb-4 flex flex-wrap items-center gap-x-2 gap-y-2 rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm">
      <Link to={tablica} className={btn}>Tablica działu</Link>
      {materialy && ZESTAWY_GIER[materialy.folder] && (
        <Link to={`/quiz/${materialy.folder}`} className={btn}>Quiz na żywo</Link>
      )}
      {materialy && ZESTAWY_GIER[`${materialy.folder}-powtorka`] && (
        <Link to={`/quiz/${materialy.folder}-powtorka`} className={btn}>Powtórka z quizem</Link>
      )}
      {materialy && (
        <>
          <span className="mx-1 h-4 w-px bg-gray-300" aria-hidden="true" />
          <span className="mr-1 text-gray-500">Po dziale</span>
          {materialy.zeszyt !== false && (
            <>
              <a href={zeszytUrl(materialy.folder)} target="_blank" rel="noreferrer" className={btn}>Zeszyt powtórzeniowy</a>
              <button type="button" onClick={() => kopiuj(zeszytUrl(materialy.folder))} className={btn}>Kopiuj link do VULCANA</button>
              <span className="mx-1 h-4 w-px bg-gray-300" aria-hidden="true" />
            </>
          )}
          {materialy.domowe && (
            <>
              <a href={domoweUrl(materialy.folder)} target="_blank" rel="noreferrer" className={btn}>Ćwiczenia do domu</a>
              <button type="button" onClick={() => kopiuj(domoweUrl(materialy.folder))} className={btn}>Kopiuj link do ćwiczeń</button>
              <span className="mx-1 h-4 w-px bg-gray-300" aria-hidden="true" />
            </>
          )}
          {materialy.karta && (
            <>
              <a href={kartaNaProjektorUrl(materialy.kartaFolder ?? materialy.folder)} target="_blank" rel="noreferrer" className={btn}>Karta na projektor</a>
          <button type="button" onClick={() => otworz('karta')} className={btn}>Karta pracy</button>
              <button type="button" onClick={() => otworz('karta-rozwiazania')} className={btn}>Karta - rozwiązania</button>
              <span className="mx-1 h-4 w-px bg-gray-300" aria-hidden="true" />
            </>
          )}
          {materialy.sprawdzian !== false && (
            <>
              <button type="button" onClick={() => otworz('sprawdzian')} className={btn}>Sprawdzian</button>
              {materialy.sprawdzianProjektor && (
                <button type="button" onClick={() => otworz('sprawdzian-projektor')} className={btn}>Sprawdzian na projektor</button>
              )}
              <button type="button" onClick={() => otworz('sprawdzian-klucz')} className={btn}>Klucz</button>
            </>
          )}
          {materialy.sprawdzianDostosowany && (
            <>
              <button type="button" onClick={() => otworz('sprawdzian-dostosowany')} className={btn}>Sprawdzian dostosowany</button>
              <button type="button" onClick={() => otworz('sprawdzian-dostosowany-klucz')} className={btn}>Klucz (dostosowany)</button>
            </>
          )}
        </>
      )}
      {info && <span className="ml-auto text-xs text-gray-500">{info}</span>}
    </div>
  );
}
