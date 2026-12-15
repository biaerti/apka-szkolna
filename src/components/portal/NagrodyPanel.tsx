// Panel "Zadania z lekcji" w zakladce Zadania domowe: ktore klasy widza zadania
// z lekcji w portalu (pilot), a dla klasy - kto co robi, poziom, skrzynki, plecak
// i historia uzytych nagrod. Dane: portal_ustawienia, portal_stan_klasy,
// portal_nagrody (migracja 0049). Imiona tylko z apki (w bazie portalu ich nie ma).

import clsx from 'clsx';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { getSupabase } from '../../data/supabase';
import { useStore } from '../../data/store';
import { NAGRODY, doOtwarcia, poziom, type RodzajNagrody } from '../../lib/nagrody';
import { NAGRODY_ZMIENIONE, otworzAsystentaNagrod } from './AsystentNagrod';

interface StanUcznia {
  uczen_id: string;
  xp: number;
  tygodnie: number;
  skrzynki_otwarte: number;
  ostatnio: string | null;
}

interface Nagroda {
  id: string;
  uczen_id: string;
  rodzaj: RodzajNagrody;
  zdobyta_at: string;
  uzyta_at: string | null;
}

const ileKont = (n: number) =>
  n === 1 ? '1 konto' : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? `${n} konta` : `${n} kont`;

const dzien = (iso: string | null) => {
  if (!iso) return '-';
  const d = new Date(iso);
  return `${d.getDate()}.${String(d.getMonth() + 1).padStart(2, '0')}`;
};

export function NagrodyPanel({ klasaId }: { klasaId: string | null }) {
  const classes = useStore((s) => s.classes);
  const students = useStore((s) => s.students);
  const [klasyPilot, setKlasyPilot] = useState<string[] | null>(null);
  const [konta, setKonta] = useState<Array<{ id: string; student_id: string | null; class_id: string | null }>>([]);
  const [stan, setStan] = useState<Record<string, StanUcznia>>({});
  const [nagrody, setNagrody] = useState<Nagroda[]>([]);
  const [blad, setBlad] = useState<string | null>(null);

  const posortowane = useMemo(() => [...classes].sort((a, b) => a.order - b.order), [classes]);
  const pokazane = useMemo(
    () => posortowane.filter((c) => (klasaId ? c.id === klasaId : (klasyPilot ?? []).includes(c.id))),
    [posortowane, klasaId, klasyPilot],
  );

  const wczytaj = useCallback(async () => {
    const sb = getSupabase();
    const [u, k, n] = await Promise.all([
      sb.from('portal_ustawienia').select('klasy').eq('id', 1).maybeSingle(),
      sb.from('dyktando_uczniowie').select('id, student_id, class_id').eq('aktywny', true),
      sb.from('portal_nagrody').select('id, uczen_id, rodzaj, zdobyta_at, uzyta_at').order('zdobyta_at', { ascending: false }),
    ]);
    if (u.error || k.error || n.error) {
      setBlad('Brak tabel nagród w bazie (migracja 0049) albo brak internetu.');
      setKlasyPilot([]);
      return;
    }
    setKlasyPilot(((u.data as { klasy: string[] } | null)?.klasy ?? []) as string[]);
    setKonta(k.data as typeof konta);
    setNagrody(n.data as Nagroda[]);
  }, []);

  useEffect(() => {
    void wczytaj();
    const odswiez = () => void wczytaj();
    window.addEventListener(NAGRODY_ZMIENIONE, odswiez);
    return () => window.removeEventListener(NAGRODY_ZMIENIONE, odswiez);
  }, [wczytaj]);

  useEffect(() => {
    if (pokazane.length === 0) return;
    let aktywny = true;
    void Promise.all(pokazane.map((c) => getSupabase().rpc('portal_stan_klasy', { p_klasa: c.id }))).then((wyniki) => {
      if (!aktywny) return;
      const mapa: Record<string, StanUcznia> = {};
      for (const w of wyniki) for (const s of (w.data ?? []) as StanUcznia[]) mapa[s.uczen_id] = s;
      setStan(mapa);
    });
    return () => {
      aktywny = false;
    };
  }, [pokazane]);

  async function przelacz(id: string) {
    if (!klasyPilot) return;
    const nowe = klasyPilot.includes(id) ? klasyPilot.filter((k) => k !== id) : [...klasyPilot, id];
    setKlasyPilot(nowe);
    const { error } = await getSupabase().from('portal_ustawienia').update({ klasy: nowe, updated_at: new Date().toISOString() }).eq('id', 1);
    if (error) {
      setBlad('Nie udało się zapisać. Spróbuj jeszcze raz.');
      setKlasyPilot(klasyPilot);
    }
  }

  async function cofnij(n: Nagroda) {
    const { error } = await getSupabase().from('portal_nagrody').update({ uzyta_at: null, uzyta_opis: null }).eq('id', n.id);
    if (!error) setNagrody((ns) => ns.map((x) => (x.id === n.id ? { ...x, uzyta_at: null } : x)));
  }

  const imie = (uczenId: string) => {
    const k = konta.find((x) => x.id === uczenId);
    const s = k?.student_id ? students.find((x) => x.id === k.student_id) : undefined;
    return s ? `${s.firstName} ${s.lastName}` : 'konto bez ucznia';
  };

  const uzyte = nagrody
    .filter((n) => n.uzyta_at && pokazane.some((c) => konta.find((k) => k.id === n.uczen_id)?.class_id === c.id))
    .sort((a, b) => (b.uzyta_at ?? '').localeCompare(a.uzyta_at ?? ''))
    .slice(0, 12);

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
        <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">Kto widzi zadania z lekcji</p>
        <p className="mt-0.5 text-sm text-gray-600 dark:text-gray-400">Uczniowie zaznaczonej klasy widzą w portalu mapę lekcji, pasek, skrzynki i plecak. Pozostali - jak dotąd.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {klasyPilot === null && <span className="text-sm text-gray-500">Wczytuję…</span>}
          {klasyPilot &&
            posortowane.map((c) => {
              const wl = klasyPilot.includes(c.id);
              return (
                <label
                  key={c.id}
                  className={clsx(
                    'flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium',
                    wl ? 'border-green-600 bg-green-50 text-green-800' : 'border-gray-300 text-gray-700 dark:text-gray-300',
                  )}
                >
                  <input type="checkbox" checked={wl} onChange={() => void przelacz(c.id)} className="accent-green-700" />
                  {c.name}
                </label>
              );
            })}
        </div>
        {blad && <p className="mt-3 text-sm text-red-700">{blad}</p>}
      </div>

      {pokazane.map((c) => {
        const kontaKlasy = konta.filter((k) => k.class_id === c.id);
        const wiersze = kontaKlasy
          .map((k) => ({ k, s: stan[k.id], n: nagrody.filter((x) => x.uczen_id === k.id && !x.uzyta_at) }))
          .sort((a, b) => (b.s?.xp ?? 0) - (a.s?.xp ?? 0) || imie(a.k.id).localeCompare(imie(b.k.id), 'pl'));
        const aktywni = wiersze.filter((w) => w.s?.ostatnio && Date.now() - Date.parse(w.s.ostatnio) < 7 * 86400000).length;
        return (
          <section key={c.id} className="rounded-xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900">
            <header className="flex flex-wrap items-baseline justify-between gap-2 border-b border-gray-200 px-4 py-3 dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                {c.name} <span className="font-normal text-gray-500">· {(klasyPilot ?? []).includes(c.id) ? 'widzi zadania' : 'zadania wyłączone'}</span>
              </h3>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {ileKont(kontaKlasy.length)} · aktywni w ostatnim tygodniu: {aktywni}
              </span>
            </header>
            {kontaKlasy.length === 0 ? (
              <p className="px-4 py-3 text-sm text-gray-600">Ta klasa nie ma jeszcze kont - załóż je niżej (Konta i kartki).</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="text-left text-xs uppercase tracking-wide text-gray-500">
                    <tr>
                      <th className="px-4 py-2 font-medium">Uczeń</th>
                      <th className="px-2 py-2 font-medium">Poziom</th>
                      <th className="px-2 py-2 text-right font-medium">Punkty</th>
                      <th className="px-2 py-2 text-right font-medium">Skrzynki</th>
                      <th className="px-2 py-2 font-medium">Plecak</th>
                      <th className="px-4 py-2 text-right font-medium">Ostatnio</th>
                    </tr>
                  </thead>
                  <tbody>
                    {wiersze.map(({ k, s, n }) => {
                      const p = poziom(s?.xp ?? 0);
                      const zdobyte = s ? Math.floor(s.xp / 100) + s.tygodnie : 0;
                      const naRodzaj = (Object.keys(NAGRODY) as RodzajNagrody[]).map((r) => [r, n.filter((x) => x.rodzaj === r).length] as const).filter(([, ile]) => ile > 0);
                      return (
                        <tr key={k.id} className="border-t border-gray-100 dark:border-gray-800">
                          <td className="px-4 py-2 text-gray-900 dark:text-gray-100">{imie(k.id)}</td>
                          <td className="px-2 py-2 text-gray-700 dark:text-gray-300">
                            {p.nr} · {p.nazwa}
                          </td>
                          <td className="px-2 py-2 text-right tabular-nums text-gray-700 dark:text-gray-300">{s?.xp ?? 0}</td>
                          <td className="px-2 py-2 text-right tabular-nums text-gray-700 dark:text-gray-300">
                            {s ? `${s.skrzynki_otwarte}/${zdobyte}` : '-'}
                            {s && doOtwarcia({ ...s, skrzynki_zdobyte: zdobyte, ciekawostki_ze_skrzynek: 0, wlaczone: true, nagrody: [] }) > 0 && (
                              <span className="ml-1 text-amber-700" title="Czeka na otwarcie">
                                ●
                              </span>
                            )}
                          </td>
                          <td className="px-2 py-2">
                            {naRodzaj.length === 0 ? (
                              <span className="text-gray-400">-</span>
                            ) : (
                              <span className="flex flex-wrap gap-1">
                                {naRodzaj.map(([r, ile]) => (
                                  <span key={r} className="rounded-full px-2 py-0.5 text-xs font-semibold text-white" style={{ background: NAGRODY[r].kolor }}>
                                    {NAGRODY[r].nazwa}
                                    {ile > 1 ? ` ×${ile}` : ''}
                                  </span>
                                ))}
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-2 text-right tabular-nums text-gray-600 dark:text-gray-400">{dzien(s?.ostatnio ?? null)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        );
      })}

      {pokazane.length > 0 && (
        <div>
          <div className="flex items-baseline justify-between">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">Ostatnio użyte nagrody</h3>
            <button type="button" onClick={otworzAsystentaNagrod} className="text-sm font-medium text-accent-700 hover:underline">
              Odznacz nagrodę (Ctrl+K)
            </button>
          </div>
          {uzyte.length === 0 ? (
            <p className="mt-1 text-sm text-gray-500">Jeszcze nikt nie użył nagrody.</p>
          ) : (
            <ul className="mt-2 divide-y divide-gray-100 rounded-xl border border-gray-200 bg-white text-sm dark:divide-gray-800 dark:border-gray-700 dark:bg-gray-900">
              {uzyte.map((n) => (
                <li key={n.id} className="flex items-center justify-between gap-3 px-4 py-2">
                  <span className="text-gray-800 dark:text-gray-200">
                    {dzien(n.uzyta_at)} · {imie(n.uczen_id)} · {NAGRODY[n.rodzaj].nazwa}
                  </span>
                  <button type="button" onClick={() => void cofnij(n)} className="text-xs font-medium text-gray-500 hover:text-gray-800 hover:underline">
                    Cofnij
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
