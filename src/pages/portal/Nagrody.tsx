// Nagrody w portalu ucznia (/uczen): karta paska do skrzynki, otwieranie
// skrzynki, plecak, awans z ciekawostka i dolna nawigacja. Projekt i makieta:
// docs/zadania-domowe-semestr2.md, docs/makiety/panel-ucznia.html.
// Zloto (#f39a2d) jest kolorem tylko dla nagrod. Rysunki to zastepcze SVG -
// docelowo obrazki z ChatGPT (prompty w projekcie) w public/portal/.

import clsx from 'clsx';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { CIEKAWOSTKI, type Ciekawostka } from '../../data/ciekawostki';
import { getSupabase } from '../../data/supabase';
import {
  NAGRODY,
  doOtwarcia,
  ileCiekawostek,
  jestNagroda,
  pasekSkrzynki,
  plecak,
  poziom,
  zartNaPusta,
  type PostepUcznia,
  type RodzajNagrody,
  type ZawartoscSkrzynki,
} from '../../lib/nagrody';
import type { KontoUcznia } from './konto';
import { Karta, btnCichy } from './ui';

export const btnZloty =
  'inline-flex min-h-[3.25rem] w-full select-none items-center justify-center gap-2 rounded-2xl bg-[#f39a2d] px-6 text-lg font-bold text-white shadow-[0_4px_0_#c9751a] transition-[transform,box-shadow] hover:bg-[#ee9020] active:translate-y-[3px] active:shadow-[0_1px_0_#c9751a] disabled:opacity-60 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#7cc8ff]';

export const STYL_NAGROD = `
@keyframes portalTrzes{0%,100%{transform:rotate(0)}20%{transform:rotate(-7deg)}40%{transform:rotate(6deg)}60%{transform:rotate(-4deg)}80%{transform:rotate(3deg)}}
@keyframes portalWejscie{from{opacity:0;transform:scale(.6) translateY(24px)}to{opacity:1;transform:none}}
@keyframes portalBlask{from{opacity:0;transform:scale(.4)}to{opacity:1;transform:scale(1)}}
@keyframes portalPasek{from{width:var(--od)}to{width:var(--do)}}
@media (prefers-reduced-motion: reduce){.portal-ruch{animation:none!important}}
`;

/* ---------- rysunki ---------- */

export function Skrzynka({ className, otwarta = false }: { className?: string; otwarta?: boolean }) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
      <rect x="12" y="44" width="96" height="48" rx="8" fill="#b9682a" stroke="#4a2a12" strokeWidth="4" />
      {otwarta ? (
        <path d="M14 44 L22 8 L104 8 L106 44" fill="#d98a3c" stroke="#4a2a12" strokeWidth="4" strokeLinejoin="round" />
      ) : (
        <path d="M12 46c0-22 18-36 48-36s48 14 48 36z" fill="#d98a3c" stroke="#4a2a12" strokeWidth="4" strokeLinejoin="round" />
      )}
      <rect x="12" y="42" width="96" height="10" fill="#f3b04a" stroke="#4a2a12" strokeWidth="4" />
      {!otwarta && <rect x="50" y="40" width="20" height="26" rx="4" fill="#ffd27a" stroke="#4a2a12" strokeWidth="4" />}
      {!otwarta && <circle cx="60" cy="53" r="3.5" fill="#4a2a12" />}
      <path d="M28 52v40 M92 52v40" stroke="#f3b04a" strokeWidth="6" opacity=".55" />
    </svg>
  );
}

export function IkonaNagrody({ rodzaj, className }: { rodzaj: RodzajNagrody; className?: string }) {
  const kolor = NAGRODY[rodzaj].kolor;
  const wnetrze: Record<RodzajNagrody, ReactNode> = {
    joker: (
      <>
        <circle cx="60" cy="66" r="24" fill="#fff1dc" stroke="#4a2a12" strokeWidth="4" />
        <path d="M60 42v48 M36 66h48 M43 49l34 34 M77 49L43 83" stroke={kolor} strokeWidth="4" />
        <circle cx="60" cy="66" r="6" fill="#22a95b" stroke="#4a2a12" strokeWidth="3" />
        <path d="M34 30l12 10 14-16 14 16 12-10-4 16H38z" fill="#6c4bd8" stroke="#4a2a12" strokeWidth="4" strokeLinejoin="round" />
      </>
    ),
    notatka: (
      <>
        <rect x="36" y="30" width="48" height="60" rx="4" fill="#fff" stroke="#4a2a12" strokeWidth="4" />
        <path d="M44 46h32 M44 58h32 M44 70h20" stroke={kolor} strokeWidth="4" strokeLinecap="round" />
        <rect x="70" y="62" width="16" height="34" rx="5" fill="#ffd27a" stroke="#4a2a12" strokeWidth="4" transform="rotate(25 78 79)" />
      </>
    ),
    plus: (
      <>
        <path d="M44 34v32 M28 50h32" stroke={kolor} strokeWidth="10" strokeLinecap="round" />
        <path d="M76 56v32 M60 72h32" stroke="#22a95b" strokeWidth="10" strokeLinecap="round" />
      </>
    ),
    podpowiedz: (
      <>
        <rect x="26" y="40" width="50" height="58" rx="4" fill="#fff" stroke="#4a2a12" strokeWidth="4" />
        <path d="M34 54h30 M34 66h30 M34 78h18" stroke="#c4c3bc" strokeWidth="4" strokeLinecap="round" />
        <circle cx="80" cy="44" r="18" fill="#ffd27a" stroke="#4a2a12" strokeWidth="4" />
        <path d="M74 62h12 M76 70h8" stroke="#4a2a12" strokeWidth="4" strokeLinecap="round" />
        <path d="M80 34v6" stroke={kolor} strokeWidth="4" strokeLinecap="round" />
      </>
    ),
    lekcja: (
      <>
        <rect x="24" y="44" width="72" height="48" rx="6" fill="#2f5d4a" stroke="#4a2a12" strokeWidth="4" />
        <path d="M34 60h30 M34 72h20" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".8" />
        <path d="M38 38l10 -18 12 12 12 -12 10 18z" fill="#ffd27a" stroke="#4a2a12" strokeWidth="4" strokeLinejoin="round" />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <rect x="10" y="10" width="100" height="100" rx="28" fill={`${kolor}22`} />
      {wnetrze[rodzaj]}
    </svg>
  );
}

export function Gwiazda({ pelna, className }: { pelna: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 2.6l2.9 6 6.5.8-4.8 4.5 1.2 6.5L12 17.2l-5.8 3.2 1.2-6.5L2.6 9.4l6.5-.8z"
        fill={pelna ? '#f5b72b' : '#dcdad2'}
        stroke={pelna ? '#c9751a' : 'none'}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Gwiazdki({ ile, className = 'h-4 w-4' }: { ile: number; className?: string }) {
  return (
    <span className="inline-flex gap-px" role="img" aria-label={`${ile} z 3 gwiazdek`}>
      {[1, 2, 3].map((i) => (
        <Gwiazda key={i} pelna={i <= ile} className={className} />
      ))}
    </span>
  );
}

/* ---------- start ---------- */

export function Pasek({ w, do: maks, kolor = '#f39a2d', tlo = '#efe6d6', od, className }: { w: number; do: number; kolor?: string; tlo?: string; od?: number; className?: string }) {
  const procent = Math.min(100, (w / maks) * 100);
  const start = od === undefined ? procent : Math.min(100, (od / maks) * 100);
  return (
    <div className={clsx('h-3.5 overflow-hidden rounded-full', className)} style={{ background: tlo }} role="progressbar" aria-valuenow={w} aria-valuemin={0} aria-valuemax={maks}>
      <div
        className="portal-ruch h-full rounded-full"
        style={{
          width: `${procent}%`,
          background: kolor,
          animation: od === undefined ? undefined : 'portalPasek 1.1s cubic-bezier(.16,1,.3,1) .3s both',
          ['--od' as string]: `${start}%`,
          ['--do' as string]: `${procent}%`,
        }}
      />
    </div>
  );
}

export function KartaSkrzynki({ postep, onOtworz }: { postep: PostepUcznia; onOtworz: () => void }) {
  const ile = doOtwarcia(postep);
  const p = pasekSkrzynki(postep.xp);
  if (ile > 0) {
    return (
      <button type="button" onClick={onOtworz} className="flex w-full items-center gap-4 rounded-3xl bg-[#fff1dc] p-4 text-left shadow-[0_6px_0_#f0c88f] transition-transform active:translate-y-[4px]">
        <Skrzynka className="portal-ruch h-16 w-20 shrink-0 animate-[portalTrzes_1.2s_ease-in-out_infinite]" />
        <span className="flex-1">
          <span className="block text-xl font-extrabold">{ile === 1 ? 'Masz skrzynkę!' : `Masz ${ile} skrzynki!`}</span>
          <span className="block font-semibold text-[#a35d12]">Stuknij, żeby otworzyć</span>
        </span>
      </button>
    );
  }
  const brakuje = p.do - p.w;
  return (
    <Karta className="flex items-center gap-4 !p-4">
      <Skrzynka className="h-14 w-[4.4rem] shrink-0" />
      <div className="min-w-0 flex-1">
        <p className="font-extrabold">Do skrzynki</p>
        <Pasek w={p.w} do={p.do} className="mt-2" />
        <p className="mt-1.5 text-sm font-semibold text-[#5b5b57]">
          {p.w} / {p.do} · {brakuje <= 40 ? 'jeszcze jedna lekcja' : `brakuje ${brakuje}`}
        </p>
      </div>
    </Karta>
  );
}

export function WyzwanieKrotko({ teraz, cel, dniDoKonca }: { teraz: number; cel: number; dniDoKonca: number }) {
  const pelny = teraz >= cel;
  return (
    <Karta className="!p-4">
      <div className="flex items-baseline justify-between gap-3">
        <p className="font-extrabold">{pelny ? 'Tydzień zaliczony!' : 'Wyzwanie tygodnia'}</p>
        <p className="text-sm font-semibold text-[#8a8a85]">{pelny ? 'skrzynka twoja' : dniDoKonca === 1 ? 'ostatni dzień' : `jeszcze ${dniDoKonca} dni`}</p>
      </div>
      <div className="mt-3 flex gap-2" role="progressbar" aria-valuenow={teraz} aria-valuemin={0} aria-valuemax={cel} aria-label="Zadania w tym tygodniu">
        {Array.from({ length: cel }, (_, i) => {
          const ostatnia = i === cel - 1;
          const zrobione = i < teraz;
          return (
            <span
              key={i}
              className={clsx(
                'flex h-9 flex-1 items-center justify-center rounded-xl',
                zrobione ? 'bg-[#22a95b] text-white shadow-[0_3px_0_#17803f]' : ostatnia ? 'bg-[#fff1dc]' : 'bg-[#efeee9]',
              )}
            >
              {zrobione ? (
                <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : ostatnia ? (
                <Skrzynka className="h-6 w-7" />
              ) : null}
            </span>
          );
        })}
      </div>
      <p className="mt-2 text-sm font-semibold text-[#5b5b57]">5 różnych zadań w tygodniu = skrzynka</p>
    </Karta>
  );
}

export function ZnaczekPoziomu({ xp }: { xp: number }) {
  const p = poziom(xp);
  return (
    <span className="flex items-center gap-1.5 rounded-full bg-[#efeafd] py-1 pl-1 pr-3 text-sm font-extrabold text-[#6c4bd8]">
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#6c4bd8] text-xs text-white">{p.nr}</span>
      {p.nazwa}
    </span>
  );
}

/* ---------- nawigacja ---------- */

export type Zakladka = 'start' | 'lekcje' | 'plecak';

const IKONY_NAV: Record<Zakladka, ReactNode> = {
  start: <path d="M4 11l8-6.5 8 6.5V20H4z" strokeLinejoin="round" />,
  lekcje: <path d="M3.5 6.5l5.5-2 6 2 5.5-2v13l-5.5 2-6-2-5.5 2z M9 4.5v13 M15 6.5v13" strokeLinejoin="round" />,
  plecak: <path d="M6 9a6 6 0 0112 0v11H6z M9 4.5V3h6v1.5 M9 14h6" strokeLinejoin="round" strokeLinecap="round" />,
};

export function NawigacjaDolna({ aktywna, onZmien, kropka }: { aktywna: Zakladka; onZmien: (z: Zakladka) => void; kropka?: Partial<Record<Zakladka, boolean>> }) {
  const nazwy: Record<Zakladka, string> = { start: 'Start', lekcje: 'Lekcje', plecak: 'Plecak' };
  return (
    <nav className="fixed inset-x-0 bottom-0 z-10 border-t border-[#e3e2dc] bg-white pb-[env(safe-area-inset-bottom)]" aria-label="Portal">
      <div className="mx-auto flex max-w-xl justify-around">
        {(Object.keys(nazwy) as Zakladka[]).map((z) => (
          <button
            key={z}
            type="button"
            onClick={() => onZmien(z)}
            aria-current={aktywna === z ? 'page' : undefined}
            className={clsx(
              'relative flex min-h-[4.25rem] flex-1 flex-col items-center justify-center gap-1 text-xs font-extrabold focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#7cc8ff]',
              aktywna === z ? 'text-[#22a95b]' : 'text-[#8a8a85]',
            )}
          >
            <svg viewBox="0 0 24 24" className="h-[26px] w-[26px]" fill="none" stroke="currentColor" strokeWidth="2.3" aria-hidden="true">
              {IKONY_NAV[z]}
            </svg>
            {nazwy[z]}
            {kropka?.[z] && <span className="absolute right-[calc(50%-20px)] top-3 h-2.5 w-2.5 rounded-full bg-[#f39a2d] ring-2 ring-white" />}
          </button>
        ))}
      </div>
    </nav>
  );
}

/* ---------- otwieranie skrzynki ---------- */

export function OtwieranieSkrzynki({ konto, ile, onKoniec }: { konto: KontoUcznia; ile: number; onKoniec: (otwarto: boolean, doPlecaka?: boolean) => void }) {
  const [stuki, setStuki] = useState(0);
  const [wynik, setWynik] = useState<ZawartoscSkrzynki | null>(null);
  const [blad, setBlad] = useState<string | null>(null);
  const [pozostalo, setPozostalo] = useState(ile);
  const otwarto = useRef(false);
  const zart = useRef(zartNaPusta());

  async function otworz() {
    const { data, error } = await getSupabase().rpc('portal_otworz_skrzynke', { p_id: konto.id, p_haslo: konto.haslo });
    if (error) {
      setBlad(error.message.includes('Brak skrzynki') ? 'Ta skrzynka jest już otwarta.' : 'Nie udało się otworzyć. Sprawdź internet i spróbuj jeszcze raz.');
      setStuki(0);
      return;
    }
    otwarto.current = true;
    zart.current = zartNaPusta();
    setPozostalo((p) => p - 1);
    setWynik(data as ZawartoscSkrzynki);
  }

  function stuknij() {
    if (wynik || stuki >= 3) return;
    const n = stuki + 1;
    setStuki(n);
    setBlad(null);
    if (n === 3) void otworz();
  }

  return (
    <div className="fixed inset-0 z-30 flex flex-col items-center overflow-y-auto bg-[#2b1d12] px-5 pb-8 pt-10 text-center text-white">
      <div className="flex w-full max-w-md justify-end">
        <button type="button" onClick={() => onKoniec(otwarto.current)} className={clsx(btnCichy, '!text-[#e9c79c] hover:!bg-white/10')}>
          Zamknij
        </button>
      </div>
      {!wynik && (
        <>
          <p className="mt-6 text-sm font-extrabold uppercase tracking-[0.08em] text-[#e9c79c]">Skrzynka</p>
          <button
            type="button"
            onClick={stuknij}
            className="mt-10 rounded-full p-4 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#f39a2d]"
            aria-label="Stuknij skrzynkę"
          >
            <Skrzynka key={stuki} className={clsx('portal-ruch h-48 w-56', stuki > 0 && 'animate-[portalTrzes_.45s_ease-in-out]')} />
          </button>
          <p className="mt-8 text-2xl font-extrabold">{stuki === 3 ? 'Otwieram…' : 'Stuknij 3 razy'}</p>
          <div className="mt-4 flex gap-2" aria-hidden="true">
            {[1, 2, 3].map((i) => (
              <span key={i} className={clsx('h-3 w-3 rounded-full', i <= stuki ? 'bg-[#f39a2d]' : 'bg-white/20')} />
            ))}
          </div>
          {blad && <p className="mt-6 font-semibold text-[#ffb4a8]">{blad}</p>}
        </>
      )}
      {wynik && (
        <div className="portal-ruch mt-4 flex w-full max-w-md flex-col items-center animate-[portalWejscie_.5s_cubic-bezier(.16,1,.3,1)]">
          <p className="text-sm font-extrabold uppercase tracking-[0.08em] text-[#e9c79c]">Skrzynka otwarta</p>
          {jestNagroda(wynik) ? (
            <div className="mt-5 w-64 rounded-[1.75rem] bg-white px-5 py-6 text-[#1d1d1f] shadow-[0_0_0_3px_#f39a2d,0_18px_40px_-16px_rgba(201,117,26,.6)]">
              <IconaWBlasku rodzaj={wynik} />
              <p className="mt-2 text-2xl font-extrabold leading-tight">{NAGRODY[wynik].nazwa}</p>
              <span className="mt-3 inline-block rounded-full bg-[#fff1dc] px-3 py-1 text-sm font-extrabold text-[#c9751a]">{NAGRODY[wynik].rzadkosc}</span>
              <p className="mt-3 font-semibold leading-snug text-[#5b5b57]">{NAGRODY[wynik].opis}</p>
            </div>
          ) : wynik === 'ciekawostka' ? (
            <div className="mt-5 w-72 rounded-[1.75rem] bg-[#efeafd] px-5 py-6 text-[#1d1d1f]">
              <p className="text-2xl font-extrabold text-[#6c4bd8]">Ciekawostka!</p>
              <p className="mt-2 font-semibold text-[#5a45a8]">Nowa karta czeka w plecaku, w kolekcji.</p>
            </div>
          ) : (
            <>
              <Skrzynka otwarta className="mt-6 h-40 w-48 opacity-90" />
              <p className="mt-4 text-2xl font-extrabold">Pusto!</p>
              <p className="mt-1 font-semibold text-[#e9c79c]">{zart.current}</p>
            </>
          )}
          {jestNagroda(wynik) && (
            <p className="mt-6 px-4 font-bold leading-snug text-[#e9c79c]">Powiedz panu na lekcji, że chcesz jej użyć. Czeka w plecaku.</p>
          )}
          <div className="mt-8 w-full space-y-3">
            {pozostalo > 0 && (
              <button
                type="button"
                className={btnZloty}
                onClick={() => {
                  setWynik(null);
                  setStuki(0);
                }}
              >
                Otwórz następną ({pozostalo})
              </button>
            )}
            <button type="button" className={clsx(btnZloty, pozostalo > 0 && '!bg-white/10 !text-white !shadow-none')} onClick={() => onKoniec(true, jestNagroda(wynik))}>
              {jestNagroda(wynik) ? 'Do plecaka' : 'Dalej'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function IconaWBlasku({ rodzaj }: { rodzaj: RodzajNagrody }) {
  return (
    <span className="relative mx-auto block h-36 w-36">
      <span className="portal-ruch absolute inset-0 rounded-full bg-[radial-gradient(circle,#ffe3bd_0%,transparent_70%)] animate-[portalBlask_.7s_ease-out]" />
      <IkonaNagrody rodzaj={rodzaj} className="relative h-36 w-36" />
    </span>
  );
}

/* ---------- plecak ---------- */

export function CiekawostkaKarta({ c, nr }: { c: Ciekawostka; nr: number }) {
  return (
    <div className="rounded-3xl bg-[#efeafd] p-5">
      <p className="text-sm font-extrabold text-[#6c4bd8]">Ciekawostka {nr}</p>
      <p className="mt-1 text-xl font-extrabold leading-tight">{c.tytul}</p>
      <p className="mt-2 text-[1.05rem] leading-relaxed text-[#3a3a37]">{c.tresc}</p>
    </div>
  );
}

export function PlecakEkran({ postep }: { postep: PostepUcznia | null }) {
  const [otwarta, setOtwarta] = useState<number | null>(null);
  const nagrody = plecak(postep);
  const mam = Math.min(ileCiekawostek(postep), CIEKAWOSTKI.length);
  const p = poziom(postep?.xp ?? 0);
  const dzien = (iso: string) => {
    const d = new Date(iso);
    return `${d.getDate()}.${String(d.getMonth() + 1).padStart(2, '0')}`;
  };
  return (
    <div>
      <h1 className="text-[2rem] font-extrabold leading-tight">Plecak</h1>
      <p className="mt-1 text-[#5b5b57]">Chcesz użyć nagrody? Powiedz panu na lekcji.</p>

      <Karta className="mt-5 !p-4">
        {nagrody.length === 0 ? (
          <div className="flex items-center gap-4">
            <Skrzynka className="h-12 w-14 shrink-0 opacity-60" />
            <p className="font-semibold text-[#5b5b57]">Na razie pusto. Nagrody wypadają ze skrzynek - rzadko, więc tym fajniej.</p>
          </div>
        ) : (
          <ul className="divide-y divide-[#f0efea]">
            {nagrody.map((n) => (
              <li key={n.rodzaj} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                <IkonaNagrody rodzaj={n.rodzaj} className="h-14 w-14 shrink-0" />
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-extrabold leading-tight">{NAGRODY[n.rodzaj].nazwa}</span>
                  <span className="block text-sm font-semibold text-[#8a8a85]">{NAGRODY[n.rodzaj].opis}</span>
                  <span className="block text-xs font-semibold text-[#9a9993]">od {dzien(n.od)}</span>
                </span>
                <span className="text-2xl font-extrabold tabular-nums">{n.ile}</span>
              </li>
            ))}
          </ul>
        )}
      </Karta>

      <div className="mt-6 rounded-3xl bg-[#efeafd] p-4">
        <p className="font-extrabold text-[#6c4bd8]">
          Poziom {p.nr} · {p.nazwa}
        </p>
        <Pasek w={p.w} do={p.do} kolor="#6c4bd8" tlo="#ddd3fa" className="mt-2" />
        <p className="mt-1.5 text-sm font-semibold text-[#5a45a8]">
          Jeszcze {p.do - p.w} do poziomu {p.nastepny} i nowej ciekawostki
        </p>
      </div>

      <div className="mt-6 flex items-baseline justify-between">
        <h2 className="text-lg font-extrabold">Ciekawostki</h2>
        <p className="text-sm font-extrabold text-[#6c4bd8] tabular-nums">
          {mam} / {CIEKAWOSTKI.length}
        </p>
      </div>
      <div className="mt-3 grid grid-cols-5 gap-2">
        {CIEKAWOSTKI.map((c, i) =>
          i < mam ? (
            <button
              key={i}
              type="button"
              onClick={() => setOtwarta(otwarta === i ? null : i)}
              aria-label={c.tytul}
              aria-pressed={otwarta === i}
              className={clsx(
                'flex aspect-square items-center justify-center rounded-2xl text-base font-extrabold transition-transform active:scale-95',
                otwarta === i ? 'bg-[#6c4bd8] text-white' : 'bg-[#efeafd] text-[#6c4bd8]',
              )}
            >
              {c.znak}
            </button>
          ) : (
            <span key={i} className="flex aspect-square items-center justify-center rounded-2xl bg-[#efeee9] text-lg font-extrabold text-[#c4c3bc]" aria-hidden="true">
              ?
            </span>
          ),
        )}
      </div>
      {otwarta !== null && (
        <div className="mt-4">
          <CiekawostkaKarta c={CIEKAWOSTKI[otwarta]} nr={otwarta + 1} />
        </div>
      )}
    </div>
  );
}

/* ---------- awans ---------- */

const KLUCZ_POZIOMU = (id: string) => `portal-poziom-${id}`;

/** Ostatni poziom, ktory uczen juz widzial (zeby awans pokazac raz). */
export function widzianyPoziom(id: string): number | null {
  try {
    const v = localStorage.getItem(KLUCZ_POZIOMU(id));
    return v ? Number(v) : null;
  } catch {
    return null;
  }
}

export function zapiszPoziom(id: string, nr: number) {
  try {
    localStorage.setItem(KLUCZ_POZIOMU(id), String(nr));
  } catch {
    // tryb prywatny - awans pokaze sie znowu, nic zlego
  }
}

export function Awans({ xp, onZamknij }: { xp: number; onZamknij: () => void }) {
  const p = poziom(xp);
  const c = CIEKAWOSTKI[Math.min(p.nr - 2, CIEKAWOSTKI.length - 1)];
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onZamknij();
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [onZamknij]);
  return (
    <div className="fixed inset-0 z-30 overflow-y-auto bg-[#f6f5f1] px-5 pb-10 pt-12" role="dialog" aria-modal="true" aria-labelledby="awans-tytul">
      <div className="portal-ruch mx-auto max-w-md text-center animate-[portalWejscie_.5s_cubic-bezier(.16,1,.3,1)]">
        <span className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#6c4bd8] text-4xl font-extrabold text-white shadow-[0_6px_0_#5236b0]">{p.nr}</span>
        <h2 id="awans-tytul" className="mt-5 text-3xl font-extrabold">
          Nowy poziom!
        </h2>
        <p className="mt-1 text-xl font-bold text-[#6c4bd8]">{p.nazwa}</p>
        {c && (
          <div className="mt-7 text-left">
            <CiekawostkaKarta c={c} nr={p.nr - 1} />
          </div>
        )}
        <button type="button" className={clsx(btnZloty, 'mt-8 !bg-[#6c4bd8] !shadow-[0_4px_0_#5236b0]')} onClick={onZamknij}>
          Super!
        </button>
      </div>
    </div>
  );
}
