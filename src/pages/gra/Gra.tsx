// Telefon ucznia w quizie na zywo: szkola.klippi.pl/gra (kod QR daje ?pin=...).
// Osobny, maly bundle (main.tsx), bez logowania - PIN gry i nick, bez danych osobowych.
// Przy pytaniach zamknietych telefon pokazuje tylko kolorowe kafelki A-D (tresc jest
// na tablicy), przy wpisywanych i otwartych - pole do pisania.
// Stan gry: gra_stan co 1,5 s (src: supabase/migrations/0048_quiz_na_zywo.sql).

import clsx from 'clsx';
import { useCallback, useEffect, useRef, useState } from 'react';
import { getSupabase, isSupabaseConfigured } from '../../data/supabase';
import { KOLORY_KAFLI, LITERY, type Ocena, type OdpowiedzGry, type PytaniePubliczne } from '../../lib/gra';

type Stan = {
  faza: 'lobby' | 'pytanie' | 'ocena' | 'wyniki' | 'koniec' | 'brak';
  nr: number;
  liczba: number;
  tytul: string;
  nick: string;
  pytanie: PytaniePubliczne | null;
  zostalo_ms: number | null;
  odpowiedzial: boolean;
  wynik: { punkty: number | null; ocena: Ocena | null } | null;
  suma: number;
  miejsce: number;
  graczy: number;
};
type Gracz = { gracz: string; token: string; pin: string };

const KLUCZ = 'gra-gracz';

function wczytajGracza(pin: string | null): Gracz | null {
  try {
    const g = JSON.parse(localStorage.getItem(KLUCZ) ?? 'null') as Gracz | null;
    if (!g || (pin && g.pin !== pin)) return null;
    return g;
  } catch {
    return null;
  }
}

const btn =
  'inline-flex min-h-14 w-full select-none items-center justify-center rounded-2xl px-6 text-xl font-extrabold transition-transform active:translate-y-[3px] disabled:opacity-40';
const btnBialy = clsx(btn, 'bg-white text-[#1e2140] shadow-[0_4px_0_rgba(0,0,0,0.3)]');
const pole = 'w-full rounded-2xl border-0 bg-white px-4 py-4 text-center text-2xl font-extrabold text-[#1d1d1f] outline-none ring-4 ring-transparent focus:ring-[#7cc8ff]';

function Dolacz({ pinStartowy, info, onDolaczyl }: { pinStartowy: string; info: string | null; onDolaczyl: (g: Gracz) => void }) {
  const [pin, setPin] = useState(pinStartowy);
  const [nick, setNick] = useState('');
  const [blad, setBlad] = useState<string | null>(info);
  const [czekam, setCzekam] = useState(false);

  async function wejdz() {
    setCzekam(true);
    setBlad(null);
    const { data, error } = await getSupabase().rpc('gra_dolacz', { p_kod: pin.replace(/\s/g, ''), p_nick: nick });
    setCzekam(false);
    const w = (data as { gracz: string; token: string }[] | null)?.[0];
    if (error || !w) {
      const m = error?.message ?? '';
      setBlad(/takiej gry/.test(m) ? 'Nie ma gry z tym PIN-em.' : /Nick|nick|pełna/.test(m) ? m : 'Coś nie działa. Spróbuj jeszcze raz.');
      return;
    }
    const g = { gracz: w.gracz, token: w.token, pin: pin.replace(/\s/g, '') };
    localStorage.setItem(KLUCZ, JSON.stringify(g));
    onDolaczyl(g);
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center px-5 py-10">
      <p className="text-center text-5xl" aria-hidden="true">🎯</p>
      <h1 className="mt-3 text-center text-3xl font-black">Quiz na żywo</h1>
      <form
        className="mt-8 space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          void wejdz();
        }}
      >
        <label className="block">
          <span className="mb-1.5 block text-sm font-bold text-white/70">PIN gry (z tablicy)</span>
          <input value={pin} onChange={(e) => setPin(e.target.value.replace(/[^\d ]/g, '').slice(0, 7))} inputMode="numeric" autoComplete="off" placeholder="000 000" className={pole} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-bold text-white/70">Twój nick</span>
          <input value={nick} onChange={(e) => setNick(e.target.value.slice(0, 16))} autoComplete="off" autoCapitalize="off" spellCheck={false} placeholder="np. Rakieta" className={pole} autoFocus={pinStartowy.length > 0} />
        </label>
        {blad && <p className="rounded-xl bg-[#e5484d] px-4 py-2 text-center font-bold">{blad}</p>}
        <button type="submit" className={btnBialy} disabled={czekam || pin.replace(/\s/g, '').length !== 6 || nick.trim().length < 2}>
          {czekam ? 'Chwileczkę…' : 'Wchodzę!'}
        </button>
      </form>
    </main>
  );
}

function Srodek({ ikona, tytul, children }: { ikona: string; tytul: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
      <p className="text-6xl" aria-hidden="true">{ikona}</p>
      <h1 className="mt-4 text-3xl font-black">{tytul}</h1>
      {children && <div className="mt-2 text-lg text-white/80">{children}</div>}
    </div>
  );
}

export function Gra() {
  const pinZAdresu = new URLSearchParams(window.location.search).get('pin');
  const [gracz, setGracz] = useState<Gracz | null>(() => wczytajGracza(pinZAdresu));
  const [stan, setStan] = useState<Stan | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [wyslane, setWyslane] = useState<number | null>(null);
  const [wybrane, setWybrane] = useState<number[]>([]);
  const [tekst, setTekst] = useState('');
  const [koniec, setKoniec] = useState<number | null>(null);
  const [teraz, setTeraz] = useState(Date.now());
  const [zaPozno, setZaPozno] = useState(false);
  const [nieWyszlo, setNieWyszlo] = useState(false);
  /** Co uczen wyslal - pokazujemy to po wyslaniu i przy wyniku, zeby widzial, co kliknal. */
  const [moja, setMoja] = useState<{ nr: number; odp: OdpowiedzGry } | null>(null);
  const nrRef = useRef(-2);

  const pobierz = useCallback(async () => {
    if (!gracz) return;
    const { data, error } = await getSupabase().rpc('gra_stan', { p_gracz: gracz.gracz, p_token: gracz.token });
    if (error || !data) return;
    const s = data as Stan;
    if (s.faza === 'brak') {
      localStorage.removeItem(KLUCZ);
      setGracz(null);
      setStan(null);
      setInfo('Nie ma cię już w tej grze. Dołącz jeszcze raz.');
      return;
    }
    if (s.nr !== nrRef.current) {
      nrRef.current = s.nr;
      setWybrane([]);
      setTekst('');
      setZaPozno(false);
      setNieWyszlo(false);
    }
    setKoniec(s.faza === 'pytanie' && s.zostalo_ms !== null ? Date.now() + s.zostalo_ms : null);
    setStan(s);
  }, [gracz]);

  useEffect(() => {
    if (!gracz) return;
    void pobierz();
    const t = setInterval(() => void pobierz(), 1500);
    return () => clearInterval(t);
  }, [gracz, pobierz]);

  useEffect(() => {
    if (koniec === null) return;
    const t = setInterval(() => setTeraz(Date.now()), 250);
    return () => clearInterval(t);
  }, [koniec]);

  async function wyslij(odp: OdpowiedzGry) {
    if (!gracz || !stan) return;
    const nr = stan.nr;
    setWyslane(nr);
    setNieWyszlo(false);
    setMoja({ nr, odp });
    // Zerwany internet: probujemy 3 razy (baza i tak przyjmuje jedna odpowiedz na pytanie).
    let wynik: boolean | null = null;
    for (let proba = 0; proba < 3 && wynik === null; proba++) {
      if (proba > 0) await new Promise((r) => setTimeout(r, 700));
      const { data, error } = await getSupabase().rpc('gra_odpowiedz', { p_gracz: gracz.gracz, p_token: gracz.token, p_nr: nr, p_odpowiedz: odp });
      if (!error) wynik = data as boolean;
    }
    if (wynik !== true && nrRef.current === nr) {
      setWyslane(null);
      setMoja(null);
      if (wynik === false) setZaPozno(true);
      else setNieWyszlo(true);
    }
    void pobierz();
  }

  // Koniec czasu, a uczen zaznaczyl / wpisal i nie kliknal „Wyślij” - wysylamy za niego.
  const wysylamSam = useRef(-1);
  useEffect(() => {
    if (!stan || stan.faza !== 'pytanie' || !stan.pytanie || koniec === null || Date.now() < koniec - 600) return;
    if (stan.odpowiedzial || wyslane === stan.nr || wysylamSam.current === stan.nr) return;
    const typ = stan.pytanie.typ;
    const odp: OdpowiedzGry | null =
      typ === 'wiele' && wybrane.length > 0 ? { wybor: [...wybrane].sort((a, b) => a - b) } : (typ === 'krotka' || typ === 'otwarta') && tekst.trim() ? { tekst: tekst.trim() } : null;
    if (!odp) return;
    wysylamSam.current = stan.nr;
    void wyslij(odp);
  }, [teraz, koniec, stan]); // eslint-disable-line react-hooks/exhaustive-deps

  const tlo = 'flex min-h-[100dvh] flex-col bg-[#1e2140] text-white';

  if (!isSupabaseConfigured()) return <div className={tlo}><Srodek ikona="⚠️" tytul="Gra nie działa w tej wersji." /></div>;
  if (!gracz) {
    return (
      <div className={tlo}>
        <Dolacz pinStartowy={pinZAdresu ?? ''} info={info} onDolaczyl={(g) => { setInfo(null); setGracz(g); }} />
      </div>
    );
  }
  if (!stan) return <div className={tlo}><Srodek ikona="⏳" tytul="Łączę z grą…" /></div>;

  const gora = (
    <header className="flex items-center gap-3 px-4 py-3 text-lg font-bold">
      <span className="truncate">{stan.nick}</span>
      <span className="flex-1" />
      {stan.nr >= 0 && stan.faza !== 'koniec' && <span className="text-white/70">{stan.nr + 1}/{stan.liczba}</span>}
      <span className="rounded-lg bg-white/15 px-2.5 py-1 tabular-nums">{stan.suma} pkt</span>
    </header>
  );

  if (stan.faza === 'lobby') {
    return (
      <div className={tlo}>
        {gora}
        <Srodek ikona="✅" tytul="Jesteś w grze!">Patrz na tablicę. Zaraz zaczynamy.</Srodek>
      </div>
    );
  }

  if (stan.faza === 'koniec') {
    return (
      <div className={tlo}>
        {gora}
        <Srodek ikona={stan.miejsce <= 3 ? ['🥇', '🥈', '🥉'][stan.miejsce - 1] : '🎉'} tytul="Koniec gry!">
          <p className="text-2xl font-black text-white">{stan.miejsce}. miejsce z {stan.graczy}</p>
          <p>{stan.suma} punktów</p>
        </Srodek>
        <div className="p-5">
          <button type="button" className={btnBialy} onClick={() => { localStorage.removeItem(KLUCZ); window.location.href = '/gra'; }}>
            Nowa gra
          </button>
        </div>
      </div>
    );
  }

  const p = stan.pytanie;
  const mojaTekst = !moja || moja.nr !== stan.nr ? null : 'tekst' in moja.odp ? moja.odp.tekst : [moja.odp.wybor].flat().map((i) => LITERY[i]).join(', ');
  if (!p) return <div className={tlo}>{gora}<Srodek ikona="⏳" tytul="Czekaj…" /></div>;

  // Miedzy tematami powtorki nauczyciel tlumaczy na tablicy - telefon ma nie rozpraszac.
  if (stan.faza === 'wyniki' && p.tablica) {
    return (
      <div className={tlo}>
        {gora}
        <Srodek ikona="👀" tytul="Patrz na tablicę">
          <p>Teraz: {p.tablica}</p>
          <p>Za chwilę pytania.</p>
        </Srodek>
      </div>
    );
  }

  if (stan.faza === 'wyniki') {
    const w = stan.wynik;
    const s = w?.ocena?.stan;
    const kolor = !w ? 'bg-[#4a4d6b]' : s === 'dobrze' ? 'bg-[#2f9e5b]' : s === 'czesciowo' ? 'bg-[#d98a00]' : 'bg-[#e5484d]';
    return (
      <div className={clsx(tlo, kolor)}>
        {gora}
        <Srodek ikona={!w ? '🙈' : s === 'dobrze' ? '🎉' : s === 'czesciowo' ? '👍' : '😕'} tytul={!w ? 'Brak odpowiedzi' : s === 'dobrze' ? 'Dobrze!' : s === 'czesciowo' ? 'Częściowo dobrze' : 'Nie tym razem'}>
          {w && <p className="text-3xl font-black text-white">+{w.punkty ?? 0}</p>}
          {w && mojaTekst && <p className="mt-2 break-words">Twoja odpowiedź: <b className="text-white">{mojaTekst}</b></p>}
          {w?.ocena?.dlaczego && <p className="mt-3 rounded-2xl bg-black/15 px-4 py-3 text-white">{w.ocena.dlaczego}</p>}
          {p.poprawna && (
            <div className="mt-4 rounded-2xl bg-white px-4 py-3 text-left text-[#1d1d1f]">
              <p className="text-xs font-bold uppercase tracking-wide text-[#2f9e5b]">{p.typ === 'otwarta' ? 'Wzorowa odpowiedź' : 'Poprawna odpowiedź'}</p>
              <p className="mt-0.5 text-lg font-bold leading-snug">{p.poprawna}</p>
              {p.dlaczego && s !== 'dobrze' && <p className="mt-2 border-t border-[#e5e5ea] pt-2 text-base leading-snug">{p.dlaczego}</p>}
            </div>
          )}
          <p className="mt-4">{stan.miejsce}. miejsce z {stan.graczy}</p>
        </Srodek>
      </div>
    );
  }

  if (stan.faza === 'ocena') {
    return (
      <div className={tlo}>
        {gora}
        <Srodek ikona="🔎" tytul={p.typ === 'otwarta' ? 'AI czyta odpowiedzi…' : 'Sprawdzamy…'} />
      </div>
    );
  }

  // faza 'pytanie'
  const zostalo = koniec ? Math.max(0, Math.ceil((koniec - teraz) / 1000)) : 0;
  const czasMinal = koniec !== null && zostalo === 0;
  const zegar = (
    <span className={clsx('flex h-12 w-12 items-center justify-center rounded-full text-xl font-black tabular-nums', zostalo <= 5 ? 'bg-[#e5484d]' : 'bg-[#6d5ce8]')}>{zostalo}</span>
  );

  if (stan.odpowiedzial || wyslane === stan.nr) {
    return (
      <div className={tlo}>
        {gora}
        <Srodek ikona="📨" tytul="Wysłane!">
          {mojaTekst && <p className="break-words">Twoja odpowiedź: <b className="text-white">{mojaTekst}</b></p>}
          <p>Czekamy na resztę klasy.</p>
        </Srodek>
      </div>
    );
  }
  if (czasMinal || zaPozno) {
    return (
      <div className={tlo}>
        {gora}
        <Srodek ikona="⏰" tytul="Czas minął" />
      </div>
    );
  }

  const bladWysylki = nieWyszlo && <p className="mx-3 mb-2 rounded-xl bg-[#e5484d] px-4 py-2 text-center font-bold">Nie wysłało się. Spróbuj jeszcze raz.</p>;

  if (p.typ === 'jeden' || p.typ === 'wiele') {
    const n = p.n ?? 4;
    const wiele = p.typ === 'wiele';
    return (
      <div className={tlo}>
        {gora}
        <div className="flex items-center justify-between px-4 pb-2">
          <span className="text-lg font-bold text-white/80">{wiele ? 'Zaznacz wszystkie poprawne' : 'Wybierz odpowiedź'}</span>
          {zegar}
        </div>
        {bladWysylki}
        <div className={clsx('grid flex-1 gap-3 px-3 pb-3', n > 2 ? 'grid-cols-2 grid-rows-2' : 'grid-cols-1 grid-rows-2')}>
          {Array.from({ length: n }, (_, i) => {
            const zazn = wybrane.includes(i);
            return (
              <button
                key={i}
                type="button"
                aria-label={`Odpowiedź ${LITERY[i]}`}
                aria-pressed={wiele ? zazn : undefined}
                onClick={() => (wiele ? setWybrane((w) => (w.includes(i) ? w.filter((x) => x !== i) : [...w, i])) : void wyslij({ wybor: i }))}
                className={clsx(
                  'relative flex min-h-[7rem] items-center justify-center rounded-3xl text-6xl font-black text-white shadow-[0_6px_0_rgba(0,0,0,0.3)] transition-[transform,opacity] active:translate-y-[4px]',
                  wiele && wybrane.length > 0 && !zazn && 'opacity-45',
                )}
                style={{ background: KOLORY_KAFLI[i] }}
              >
                {LITERY[i]}
                {zazn && <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-2xl text-[#1e2140]">✓</span>}
              </button>
            );
          })}
        </div>
        {wiele && (
          <div className="px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <button type="button" className={btnBialy} disabled={wybrane.length === 0} onClick={() => void wyslij({ wybor: [...wybrane].sort((a, b) => a - b) })}>
              Wyślij
            </button>
          </div>
        )}
      </div>
    );
  }

  const otwarta = p.typ === 'otwarta';
  return (
    <div className={tlo}>
      {gora}
      {bladWysylki}
      <form
        className="flex flex-1 flex-col gap-4 px-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
        onSubmit={(e) => {
          e.preventDefault();
          if (tekst.trim()) void wyslij({ tekst: tekst.trim() });
        }}
      >
        <div className="flex items-start gap-3">
          <p className="flex-1 text-xl font-bold leading-snug">{p.t}</p>
          {zegar}
        </div>
        {otwarta ? (
          <textarea
            value={tekst}
            onChange={(e) => setTekst(e.target.value.slice(0, 300))}
            rows={5}
            placeholder="Napisz swoimi słowami…"
            className="w-full flex-1 rounded-2xl bg-white p-4 text-xl font-semibold text-[#1d1d1f] outline-none ring-4 ring-transparent focus:ring-[#7cc8ff]"
          />
        ) : (
          <input value={tekst} onChange={(e) => setTekst(e.target.value.slice(0, 60))} autoComplete="off" autoCapitalize="off" spellCheck={false} placeholder="Wpisz odpowiedź" className={pole} />
        )}
        {otwarta && <p className="-mt-2 text-right text-sm text-white/60">{tekst.length}/300</p>}
        <button type="submit" className={btnBialy} disabled={!tekst.trim()}>
          Wyślij
        </button>
      </form>
    </div>
  );
}
