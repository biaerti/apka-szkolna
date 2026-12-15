// Asystent nagrod: Ctrl+K na kazdym ekranie apki (tez w prezentacji) albo
// przycisk "Nagrody uczniow" w menu. Bartek mowi albo pisze "Maks z 4c, joker",
// apka sprawdza plecak ucznia (portal_nagrody, migracja 0049) i po "tak" / Enter
// / kliknieciu odznacza nagrode jako uzyta. Uczen niczego nie aktywuje sam.
// Rozbior zdania: src/lib/asystentNagrod.ts.

import clsx from 'clsx';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { getSupabase, isSupabaseConfigured } from '../../data/supabase';
import { useStore } from '../../data/store';
import { dopasuj, rozbierz, toPotwierdzenie } from '../../lib/asystentNagrod';
import { NAGRODY, RODZAJE_NAGROD, type RodzajNagrody } from '../../lib/nagrody';

export const OTWORZ_ASYSTENTA = 'asystent-nagrod';
/** Asystent odznaczyl nagrode - panel klasy wczytuje plecaki od nowa. */
export const NAGRODY_ZMIENIONE = 'nagrody-zmienione';

interface NagrodaWiersz {
  id: string;
  uczen_id: string;
  rodzaj: RodzajNagrody;
  zdobyta_at: string;
  uzyta_at: string | null;
}

interface KontoWiersz {
  id: string;
  student_id: string | null;
}

type Rozpoznawanie = {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
};

function noweRozpoznawanie(): Rozpoznawanie | null {
  const w = window as unknown as { SpeechRecognition?: new () => Rozpoznawanie; webkitSpeechRecognition?: new () => Rozpoznawanie };
  const Klasa = w.SpeechRecognition ?? w.webkitSpeechRecognition;
  return Klasa ? new Klasa() : null;
}

const dzien = (iso: string) => {
  const d = new Date(iso);
  return `${d.getDate()}.${String(d.getMonth() + 1).padStart(2, '0')}`;
};

export function otworzAsystentaNagrod() {
  window.dispatchEvent(new Event(OTWORZ_ASYSTENTA));
}

export function AsystentNagrod() {
  const [otwarty, setOtwarty] = useState(false);

  useEffect(() => {
    const klawisz = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        // Prezentacja ma "K" = kolo na lekcji - Ctrl+K nie moze go otworzyc.
        e.stopImmediatePropagation();
        setOtwarty(true);
      }
    };
    const zdarzenie = () => setOtwarty(true);
    window.addEventListener('keydown', klawisz, true);
    window.addEventListener(OTWORZ_ASYSTENTA, zdarzenie);
    return () => {
      window.removeEventListener('keydown', klawisz, true);
      window.removeEventListener(OTWORZ_ASYSTENTA, zdarzenie);
    };
  }, []);

  if (!otwarty || !isSupabaseConfigured()) return null;
  return createPortal(<Okno onZamknij={() => setOtwarty(false)} />, document.body);
}

function Okno({ onZamknij }: { onZamknij: () => void }) {
  const students = useStore((s) => s.students);
  const classes = useStore((s) => s.classes);
  const [tekst, setTekst] = useState('');
  const [konta, setKonta] = useState<KontoWiersz[] | null>(null);
  const [nagrody, setNagrody] = useState<NagrodaWiersz[]>([]);
  const [blad, setBlad] = useState<string | null>(null);
  const [komunikat, setKomunikat] = useState<string | null>(null);
  const [slucham, setSlucham] = useState(false);
  const pole = useRef<HTMLInputElement>(null);
  const mikrofon = useRef<Rozpoznawanie | null>(null);

  const wczytaj = useCallback(async () => {
    const sb = getSupabase();
    const [k, n] = await Promise.all([
      sb.from('dyktando_uczniowie').select('id, student_id'),
      sb.from('portal_nagrody').select('id, uczen_id, rodzaj, zdobyta_at, uzyta_at').order('zdobyta_at'),
    ]);
    if (k.error || n.error) {
      setBlad('Nie udało się wczytać plecaków. Jesteś zalogowany i jest internet?');
      return;
    }
    setKonta(k.data as KontoWiersz[]);
    setNagrody(n.data as NagrodaWiersz[]);
  }, []);

  useEffect(() => {
    void wczytaj();
    pole.current?.focus();
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onZamknij();
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('keydown', esc);
      mikrofon.current?.stop();
    };
  }, [wczytaj, onZamknij]);

  const klasaNazwa = useMemo(() => new Map(classes.map((c) => [c.id, c.name])), [classes]);
  const uczniowie = useMemo(
    () => students.filter((s) => s.active).map((s) => ({ ...s, klasa: klasaNazwa.get(s.classId) ?? '' })),
    [students, klasaNazwa],
  );
  const kontoUcznia = useMemo(() => new Map((konta ?? []).filter((k) => k.student_id).map((k) => [k.student_id as string, k.id])), [konta]);

  const polecenie = useMemo(() => rozbierz(tekst), [tekst]);
  const trafienia = useMemo(() => dopasuj(polecenie, uczniowie).slice(0, 5), [polecenie, uczniowie]);

  const plecakUcznia = (studentId: string) => {
    const uczen = kontoUcznia.get(studentId);
    const jego = nagrody.filter((n) => n.uczen_id === uczen);
    return {
      maKonto: !!uczen,
      nieuzyte: (r: RodzajNagrody) => jego.filter((n) => n.rodzaj === r && !n.uzyta_at),
      ostatnioUzyta: (r: RodzajNagrody) =>
        jego
          .filter((n) => n.rodzaj === r && n.uzyta_at)
          .map((n) => n.uzyta_at as string)
          .sort()
          .pop(),
    };
  };

  /** Pierwszy uczen, gdy polecenie wskazuje go jednoznacznie i ma te nagrode. */
  const gotowe = (() => {
    if (!polecenie.nagroda || trafienia.length === 0) return null;
    const pierwszy = trafienia[0];
    const n = plecakUcznia(pierwszy.id).nieuzyte(polecenie.nagroda)[0];
    if (!n) return null;
    if (trafienia.length > 1 && plecakUcznia(trafienia[1].id).nieuzyte(polecenie.nagroda).length > 0) return null;
    return { uczen: pierwszy, nagroda: n };
  })();

  async function uzyj(n: NagrodaWiersz, kto: string) {
    const { error } = await getSupabase().from('portal_nagrody').update({ uzyta_at: new Date().toISOString(), uzyta_opis: 'apka' }).eq('id', n.id).is('uzyta_at', null);
    if (error) {
      setBlad('Nie udało się odznaczyć. Spróbuj jeszcze raz.');
      return;
    }
    setNagrody((ns) => ns.map((x) => (x.id === n.id ? { ...x, uzyta_at: new Date().toISOString() } : x)));
    window.dispatchEvent(new Event(NAGRODY_ZMIENIONE));
    setKomunikat(`Użyte: ${NAGRODY[n.rodzaj].nazwa} - ${kto}`);
    setTekst('');
    pole.current?.focus();
  }

  function sluchaj() {
    if (slucham) {
      mikrofon.current?.stop();
      return;
    }
    const r = noweRozpoznawanie();
    if (!r) {
      setBlad('Ta przeglądarka nie ma rozpoznawania mowy - wpisz tekstem.');
      return;
    }
    r.lang = 'pl-PL';
    r.interimResults = false;
    r.maxAlternatives = 1;
    r.onresult = (e) => {
      const t = e.results[0]?.[0]?.transcript ?? '';
      if (toPotwierdzenie(t) && gotowe) void uzyj(gotowe.nagroda, `${gotowe.uczen.firstName} ${gotowe.uczen.lastName}`);
      else setTekst(t);
    };
    r.onend = () => setSlucham(false);
    r.onerror = () => {
      setSlucham(false);
      setBlad('Mikrofon nie zadziałał (potrzebny internet i zgoda na mikrofon) - wpisz tekstem.');
    };
    mikrofon.current = r;
    setBlad(null);
    setKomunikat(null);
    setSlucham(true);
    r.start();
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center bg-black/40 p-4 pt-[12vh]" onMouseDown={(e) => e.target === e.currentTarget && onZamknij()}>
      <div className="w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-gray-900" role="dialog" aria-modal="true" aria-label="Nagrody uczniów">
        <form
          className="flex items-center gap-3 border-b border-gray-200 px-4 py-3 dark:border-gray-700"
          onSubmit={(e) => {
            e.preventDefault();
            if (gotowe) void uzyj(gotowe.nagroda, `${gotowe.uczen.firstName} ${gotowe.uczen.lastName}`);
          }}
        >
          <button
            type="button"
            onClick={sluchaj}
            aria-pressed={slucham}
            aria-label={slucham ? 'Przestań słuchać' : 'Powiedz'}
            className={clsx(
              'flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white transition-colors',
              slucham ? 'animate-pulse bg-red-600' : 'bg-accent-600 hover:bg-accent-700',
            )}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
              <rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor" />
              <path d="M6 11a6 6 0 0012 0 M12 17v4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </button>
          <input
            ref={pole}
            value={tekst}
            onChange={(e) => {
              setTekst(e.target.value);
              setKomunikat(null);
              setBlad(null);
            }}
            placeholder="Maks z 4c, joker"
            aria-label="Kto i jaka nagroda"
            className="min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-gray-400 dark:text-gray-100"
          />
          <kbd className="hidden rounded border border-gray-300 px-1.5 text-xs text-gray-500 sm:inline">Esc</kbd>
        </form>

        <div className="max-h-[60vh] overflow-y-auto p-4">
          {komunikat && <p className="mb-3 rounded-lg bg-green-50 px-3 py-2 text-sm font-medium text-green-800">✓ {komunikat}</p>}
          {blad && <p className="mb-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{blad}</p>}
          {konta === null && !blad && <p className="text-sm text-gray-500">Wczytuję plecaki…</p>}
          {konta && tekst.trim() === '' && !komunikat && (
            <p className="text-sm leading-6 text-gray-600 dark:text-gray-300">
              Powiedz albo wpisz, kto i czego chce użyć, np. <b>„Maks z 4c, joker”</b>. Enter albo „tak” odznacza nagrodę. Nagrody:{' '}
              {RODZAJE_NAGROD.map((r) => NAGRODY[r].nazwa.toLowerCase()).join(', ')}.
            </p>
          )}
          {konta && tekst.trim() !== '' && trafienia.length === 0 && <p className="text-sm text-gray-600">Nie widzę takiego ucznia{polecenie.klasa ? ' w tej klasie' : ''}.</p>}
          <ul className="space-y-2">
            {konta &&
              trafienia.map((u) => {
                const p = plecakUcznia(u.id);
                const pokaz = polecenie.nagroda ? [polecenie.nagroda] : RODZAJE_NAGROD.filter((r) => p.nieuzyte(r).length > 0);
                return (
                  <li key={u.id} className={clsx('rounded-xl p-3', gotowe?.uczen.id === u.id ? 'bg-accent-50 ring-2 ring-accent-500' : 'bg-gray-50 dark:bg-gray-800')}>
                    <p className="font-semibold text-gray-900 dark:text-gray-100">
                      {u.firstName} {u.lastName} <span className="font-normal text-gray-500">· {u.klasa}</span>
                    </p>
                    {!p.maKonto ? (
                      <p className="mt-1 text-sm text-gray-500">Nie ma konta w portalu.</p>
                    ) : pokaz.length === 0 ? (
                      <p className="mt-1 text-sm text-gray-500">Plecak pusty.</p>
                    ) : (
                      <ul className="mt-2 space-y-1.5">
                        {pokaz.map((r) => {
                          const ma = p.nieuzyte(r);
                          const ostatnio = p.ostatnioUzyta(r);
                          return (
                            <li key={r} className="flex items-center justify-between gap-3 text-sm">
                              <span className="text-gray-700 dark:text-gray-200">
                                {NAGRODY[r].nazwa}:{' '}
                                {ma.length > 0 ? (
                                  <b className="text-green-700">ma {ma.length}</b>
                                ) : (
                                  <b className="text-red-700">nie ma{ostatnio ? ` (ostatnio użyte ${dzien(ostatnio)})` : ''}</b>
                                )}
                              </span>
                              {ma.length > 0 && (
                                <button
                                  type="button"
                                  onClick={() => void uzyj(ma[0], `${u.firstName} ${u.lastName}`)}
                                  className="rounded-md bg-accent-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-accent-700"
                                >
                                  Użyj
                                </button>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </li>
                );
              })}
          </ul>
        </div>
      </div>
    </div>
  );
}
