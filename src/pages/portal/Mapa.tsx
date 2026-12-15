// Mapa lekcji i ekran jednej lekcji w portalu ucznia (/uczen). Lekcje, ktore
// klasa juz miala, jako sciezka po dzialach (najnowszy dzial rozwiniety), a po
// kliknieciu: film z lekcji, "Przypomnij sobie" (notatka) i cwiczenia.
// Dane: src/lib/mapaLekcji.ts, film przez funkcje brzegowa portal-film.

import clsx from 'clsx';
import { useRef, useState } from 'react';
import { RichText } from '../../components/slides/RichText';
import { getSupabase } from '../../data/supabase';
import type { DzialMapy, StanLekcji } from '../../lib/mapaLekcji';
import { gwiazdki, xpZaWynik, XP_ZA_FILM, XP_ZA_LEKCJE, XP_PREMIA_100 } from '../../lib/nagrody';
import { pytaniaZadania } from '../../lib/zadaniaDomowe';
import type { KontoUcznia } from './konto';
import { Gwiazdki } from './Nagrody';
import { DolnyPrzycisk, Karta, btnCichy, btnGlowny } from './ui';

const KOLORY_DZIALOW = [
  { tlo: '#d9822b', cien: '#b0661c' },
  { tlo: '#2f7fd8', cien: '#215fa6' },
  { tlo: '#6c4bd8', cien: '#5236b0' },
  { tlo: '#0f9f9b', cien: '#0b7c79' },
  { tlo: '#d9485f', cien: '#ae3449' },
];

/** Przesuniecie wezlow sciezki w bok (jak kreta droga). */
const ZYGZAK = [0, 56, 84, 56, 0, -56, -84, -56];

export const ladnaData = (key: string | null) => {
  if (!key) return '';
  const [, m, d] = key.split('-');
  return `${Number(d)}.${m}`;
};

/** Tytul bez numeru z podrecznika ("41. Legendarne..." -> "Legendarne..."). */
export const krotkiTytul = (t: string) => t.replace(/^\d+(?:-\d+)?\.\s*/, '');

function IkonaWezla({ rodzaj }: { rodzaj: 'ptaszek' | 'olowek' | 'film' | 'klodka' }) {
  const sciezki = {
    ptaszek: <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />,
    olowek: <path d="M4 20l1-4.5L15.5 5a2.1 2.1 0 013 3L8 18.5z" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />,
    film: <path d="M8 5.5v13l11-6.5z" fill="currentColor" />,
    klodka: (
      <>
        <rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor" />
        <path d="M8.5 10.5V8a3.5 3.5 0 017 0v2.5" fill="none" stroke="currentColor" strokeWidth="2.6" />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
      {sciezki[rodzaj]}
    </svg>
  );
}

function Wezel({ s, teraz, przesuniecie, onClick }: { s: StanLekcji; teraz: boolean; przesuniecie: number; onClick: () => void }) {
  const ile = s.cwiczenia ? gwiazdki(s.najlepszy) : 0;
  const zrobiona = s.zrobiona;
  return (
    <li className="relative flex flex-col items-center" style={{ transform: `translateX(${przesuniecie}px)` }}>
      {teraz && (
        <span className="mb-2 rounded-xl bg-[#1d1d1f] px-3 py-1.5 text-sm font-extrabold text-white after:absolute after:left-1/2 after:top-[1.95rem] after:-ml-1.5 after:border-[6px] after:border-transparent after:border-t-[#1d1d1f] after:content-['']">
          Zrób teraz
        </span>
      )}
      <button
        type="button"
        onClick={onClick}
        aria-label={`${s.lekcja.tytul}${zrobiona ? ', zrobiona' : ''}`}
        className={clsx(
          'flex h-[4.1rem] w-[4.4rem] items-center justify-center rounded-full transition-transform active:translate-y-[4px] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[#7cc8ff]',
          teraz
            ? 'bg-[#f39a2d] text-white shadow-[0_6px_0_#c9751a,0_0_0_7px_#ffe3bd]'
            : zrobiona
              ? 'bg-[#22a95b] text-white shadow-[0_6px_0_#17803f]'
              : 'bg-white text-[#22a95b] shadow-[0_6px_0_#e3e2dc,inset_0_0_0_3px_#22a95b]',
        )}
      >
        <IkonaWezla rodzaj={zrobiona && !teraz ? 'ptaszek' : s.cwiczenia ? 'olowek' : 'film'} />
      </button>
      <span className="mt-3 h-4">{s.cwiczenia && <Gwiazdki ile={ile} />}</span>
      <span className="mt-1 max-w-[9.5rem] text-center text-[0.8rem] font-extrabold leading-tight text-[#3a3a37]">{krotkiTytul(s.lekcja.tytul)}</span>
      {s.lekcja.nieobecny && !zrobiona && <span className="mt-1 rounded-full bg-[#fde8e6] px-2 py-0.5 text-[0.7rem] font-extrabold text-[#c0362c]">nie było cię</span>}
    </li>
  );
}

export function MapaEkran({ dzialy, teraz, onOtworz }: { dzialy: DzialMapy[] | null; teraz: StanLekcji | null; onOtworz: (s: StanLekcji) => void }) {
  const [rozwiniete, setRozwiniete] = useState<Set<string>>(() => new Set(dzialy?.[0] ? [dzialy[0].nazwa] : []));
  const jestRozwiniety = (n: string, i: number) => rozwiniete.has(n) || (i === 0 && rozwiniete.size === 0);

  return (
    <div>
      <h1 className="text-[2rem] font-extrabold leading-tight">Lekcje</h1>
      <p className="mt-1 text-[#5b5b57]">Otwierają się po każdej lekcji w klasie.</p>
      {dzialy === null && <p className="mt-6 text-[#8a8a85]">Chwileczkę…</p>}
      {dzialy && dzialy.length === 0 && (
        <Karta className="mt-6 text-center">
          <p className="font-bold">Na razie nie ma tu lekcji.</p>
          <p className="text-sm text-[#5b5b57]">Pojawią się same po lekcjach w klasie.</p>
        </Karta>
      )}
      <div className="mt-5 space-y-5">
        {(dzialy ?? []).map((d, i) => {
          const kolor = KOLORY_DZIALOW[i % KOLORY_DZIALOW.length];
          const otwarty = jestRozwiniety(d.nazwa, i);
          return (
            <section key={d.nazwa}>
              <button
                type="button"
                aria-expanded={otwarty}
                onClick={() =>
                  setRozwiniete((r) => {
                    const n = new Set(r.size === 0 && dzialy?.[0] ? [dzialy[0].nazwa] : r);
                    if (n.has(d.nazwa)) n.delete(d.nazwa);
                    else n.add(d.nazwa);
                    return n;
                  })
                }
                className="flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left font-extrabold text-white transition-transform active:translate-y-[3px]"
                style={{ background: kolor.tlo, boxShadow: `0 4px 0 ${kolor.cien}` }}
              >
                <span className="leading-tight">{d.nazwa}</span>
                <span className="flex shrink-0 items-center gap-2 text-sm tabular-nums">
                  {d.zrobione}/{d.lekcje.length}
                  <svg viewBox="0 0 24 24" className={clsx('h-5 w-5 transition-transform', otwarty && 'rotate-180')} fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true">
                    <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </button>
              {otwarty && (
                <ol className="mt-6 flex flex-col items-center gap-7 pb-2">
                  {d.lekcje.map((s, k) => (
                    <Wezel
                      key={s.lekcja.lekcja_id}
                      s={s}
                      teraz={teraz?.lekcja.lekcja_id === s.lekcja.lekcja_id}
                      przesuniecie={ZYGZAK[k % ZYGZAK.length]}
                      onClick={() => onOtworz(s)}
                    />
                  ))}
                  {i === 0 && (
                    <li className="flex flex-col items-center" style={{ transform: `translateX(${ZYGZAK[d.lekcje.length % ZYGZAK.length]}px)` }} aria-label="Kolejna lekcja jeszcze zamknięta">
                      <span className="flex h-[4.1rem] w-[4.4rem] items-center justify-center rounded-full bg-[#e4e3dd] text-[#a9a8a2] shadow-[0_6px_0_#cfcec7]">
                        <IkonaWezla rodzaj="klodka" />
                      </span>
                      <span className="mt-3 text-[0.8rem] font-extrabold text-[#8a8a85]">Po kolejnej lekcji</span>
                    </li>
                  )}
                </ol>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}

async function adresFilmu(konto: KontoUcznia, film: string): Promise<string> {
  if (import.meta.env.DEV) return `/filmiki/${film}.mp4`;
  const { data, error } = await getSupabase().functions.invoke('portal-film', { body: { id: konto.id, haslo: konto.haslo, film } });
  const url = (data as { url?: string } | null)?.url;
  if (error || !url) throw new Error('Nie udało się wczytać filmu.');
  return url;
}

function Film({ konto, film, onObejrzany }: { konto: KontoUcznia; film: string; onObejrzany: () => void }) {
  const [url, setUrl] = useState<string | null>(null);
  const [stan, setStan] = useState<'nic' | 'laduje' | 'blad'>('nic');
  const zgloszony = useRef(false);

  async function wlacz() {
    setStan('laduje');
    try {
      setUrl(await adresFilmu(konto, film));
      setStan('nic');
    } catch {
      setStan('blad');
    }
  }

  function zglos() {
    if (zgloszony.current) return;
    zgloszony.current = true;
    onObejrzany();
  }

  if (url) {
    return (
      <video
        src={url}
        controls
        autoPlay
        playsInline
        className="aspect-video w-full rounded-3xl bg-black"
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          if (v.duration && v.currentTime / v.duration >= 0.8) zglos();
        }}
        onEnded={zglos}
      />
    );
  }
  return (
    <button
      type="button"
      onClick={wlacz}
      disabled={stan === 'laduje'}
      className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-3xl bg-[#fdf1e3] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#7cc8ff]"
    >
      <svg viewBox="0 0 320 180" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <circle cx="270" cy="30" r="64" fill="#ffe1bf" />
        <path d="M0 150 Q 80 110 160 140 T 320 128 V180 H0z" fill="#f7cfa0" />
      </svg>
      <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#f39a2d] shadow-[0_6px_16px_-6px_rgba(0,0,0,.3)]">
        {stan === 'laduje' ? (
          <span className="h-6 w-6 animate-spin rounded-full border-[3px] border-[#f39a2d] border-t-transparent" />
        ) : (
          <IkonaWezla rodzaj="film" />
        )}
      </span>
      {stan === 'blad' && (
        <span className="absolute inset-x-3 bottom-3 rounded-xl bg-white/95 px-3 py-2 text-sm font-bold text-[#c0362c]">Nie udało się wczytać filmu. Stuknij, żeby spróbować jeszcze raz.</span>
      )}
    </button>
  );
}

export function LekcjaEkran({
  s,
  konto,
  onCwiczenia,
  onFilm,
  onWroc,
}: {
  s: StanLekcji;
  konto: KontoUcznia;
  onCwiczenia: () => void;
  onFilm: () => void;
  onWroc: () => void;
}) {
  const [notatka, setNotatka] = useState(false);
  const ilePytan = s.cwiczenia ? pytaniaZadania(s.lekcja).length : 0;
  const ile = gwiazdki(s.najlepszy);
  const doZdobycia = s.cwiczenia ? XP_ZA_LEKCJE + XP_PREMIA_100 - xpZaWynik(s.najlepszy ?? 0) : 0;
  const film = s.filmy[0];

  return (
    <div>
      <button type="button" onClick={onWroc} className={clsx(btnCichy, '-ml-3 mb-1')}>
        ← Lekcje
      </button>
      {s.lekcja.nieobecny && !s.zrobiona && (
        <span className="mb-2 inline-block rounded-full bg-[#fde8e6] px-3 py-1 text-sm font-extrabold text-[#c0362c]">Nie było cię - nadrób</span>
      )}
      <h1 className="text-[1.75rem] font-extrabold leading-tight">{krotkiTytul(s.lekcja.tytul)}</h1>
      <p className="mt-1 font-semibold text-[#8a8a85]">
        {s.lekcja.data ? `lekcja ${ladnaData(s.lekcja.data)}` : 'lekcja'}
        {s.lekcja.dzial ? ` · ${s.lekcja.dzial}` : ''}
      </p>

      {film && (
        <div className="mt-5">
          <Film konto={konto} film={film} onObejrzany={onFilm} />
          <p className="mt-2 text-sm font-semibold text-[#5b5b57]">{s.film ? 'Film obejrzany ✓' : `Obejrzyj do końca: +${XP_ZA_FILM} do paska`}</p>
        </div>
      )}

      {s.notatka && (
        <Karta className="mt-5 !p-0">
          <button type="button" onClick={() => setNotatka((n) => !n)} aria-expanded={notatka} className="flex w-full items-center gap-3 p-4 text-left">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#efeafd] text-[#6c4bd8]">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M4 5.5c3-1 5.5-.8 8 1 2.5-1.8 5-2 8-1V19c-3-1-5.5-.8-8 1-2.5-1.8-5-2-8-1z M12 6.5V20" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="flex-1">
              <span className="block font-extrabold">Przypomnij sobie</span>
              <span className="block text-sm font-semibold text-[#8a8a85]">notatka z lekcji</span>
            </span>
            <svg viewBox="0 0 24 24" className={clsx('h-5 w-5 text-[#8a8a85] transition-transform', notatka && 'rotate-180')} fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true">
              <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          {notatka && (
            <div className="border-t border-[#f0efea] px-5 pb-5 pt-4">
              <RichText text={s.notatka} className="space-y-3 text-lg leading-relaxed [&_strong]:font-extrabold" />
            </div>
          )}
        </Karta>
      )}

      {s.cwiczenia ? (
        <Karta className="mt-5 flex items-center gap-3 !p-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#e7f7ec] text-[#22a95b]">
            <IkonaWezla rodzaj="olowek" />
          </span>
          <span className="flex-1">
            <span className="block font-extrabold">Ćwiczenia</span>
            <span className="block text-sm font-semibold text-[#8a8a85]">
              {ilePytan} zadań · ok. 10 minut{doZdobycia > 0 ? ` · do ${doZdobycia} do paska` : ''}
            </span>
          </span>
          {s.najlepszy !== null && <Gwiazdki ile={ile} className="h-5 w-5" />}
        </Karta>
      ) : (
        <p className="mt-5 text-[#5b5b57]">Ta lekcja nie ma ćwiczeń w domu - wystarczy film i notatka.</p>
      )}

      {s.cwiczenia && (
        <DolnyPrzycisk>
          <button type="button" className={clsx(btnGlowny, 'flex-1')} onClick={onCwiczenia}>
            {s.najlepszy === null ? 'Zacznij ćwiczenia' : ile === 3 ? 'Poćwicz jeszcze raz' : 'Popraw na 3 gwiazdki'}
          </button>
        </DolnyPrzycisk>
      )}
    </div>
  );
}
