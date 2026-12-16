import { NavLink, Outlet, useLocation } from 'react-router-dom';
import clsx from 'clsx';
import { isSupabaseConfigured } from '../../data/supabase';
import { useAuth } from '../../data/auth';
import { useSyncStatus } from '../../data/remote/sync';
import { CzytankiFab } from '../czytanki/CzytankiFab';
import { UwagiPrzypomnienie, useUwagiDoWpisania } from '../uwagi/UwagiPrzypomnienie';
import { IncomingUwagaToast } from '../uwagi/IncomingUwagaToast';
import { usePilneWazneInfo } from '../wazneinfo/WazneInfoAlarm';
import { useDarkMode } from '../../lib/theme';
import { otworzAsystentaNagrod } from '../portal/AsystentNagrod';

// Krotkie menu - nauczyciel ma nie byc "milionerem na zakladkach, ktorych nie
// bedzie uzywal". Powtorka, Kalendarz i Statystyki zostaly wpiete w inne ekrany
// (lekcje / klasa ucznia) i nie sa juz osobnymi modulami. "Zebrania" to osobna
// pozycja, bo skrypt zebrania z rodzicami nie ma sie gdzie podpiac - nie nalezy
// ani do lekcji, ani do klasy. "Kartkowki" podobnie: kartkowka karna za halas
// i klasowka po dziale to wydarzenia konkretnej klasy, z pytaniami z wielu lekcji.
// "Plan" to tygodniowy plan dzwonkowy nauczyciela - karmi pulpit i zegar na projektorze.
// "Uwagi" to kalendarz tygodnia z uwagami do przepisania do dziennika: uwaga wpisana
// w trakcie lekcji jest przypominajka, a po lekcjach trzeba ja zobaczyc ulozona po
// dniach, a nie rozsypana po uczniach (patrz src/pages/Uwagi.tsx).
// "Sala" to lawki klasy - glowny ekran na telefonie (APK startuje wlasnie tam),
// wiec musi byc w menu, zeby dalo sie do niej wrocic z innej zakladki.
// "Ważne info" to komunikaty dla rodzicow zebrane z maili (skrzynka szkola@klippi.pl),
// z ktorych nauczyciel sklada paczki na WhatsAppa (patrz src/pages/WazneInfo.tsx).
// "Dokumenty" to lista wydrukow: zasady lekcji dla dzieci, PSO dla rodzicow,
// plan rozwoju dla dyrektora - jedna zakladka zamiast osobnej na kazdy papier.
// "Zadania domowe" to prace robione w domu pod linkiem (na razie dyktanda dla
// uczniow z innym jezykiem ojczystym), z wynikami wracajacymi do apki.
// "Gra" to lista zestawow quizu na zywo (pod /gry, bo /gra to telefon ucznia).
// "Zastępstwa" to lekcje przygotowane za innych (prezentacja, skrypt, quiz).
const NAV_ITEMS = [
  { to: '/', label: 'Pulpit', end: true },
  { to: '/sala', label: 'Sala' },
  { to: '/klasy', label: 'Klasy' },
  { to: '/lekcje', label: 'Lekcje' },
  { to: '/zadania', label: 'Zadania domowe' },
  { to: '/uwagi', label: 'Uwagi' },
  { to: '/kartkowki', label: 'Kartkówki' },
  { to: '/gry', label: 'Gra' },
  { to: '/zastepstwa', label: 'Zastępstwa' },
  { to: '/stoper', label: 'Stoper' },
  { to: '/plan', label: 'Plan' },
  { to: '/zebrania', label: 'Zebrania' },
  { to: '/info', label: 'Ważne info' },
  { to: '/dokumenty', label: 'Dokumenty' },
  { to: '/podstawa', label: 'Podstawa programowa' },
  { to: '/lektury', label: 'Lektury' },
  { to: '/ustawienia', label: 'Ustawienia' },
];

export function AppShell() {
  const doWpisania = useUwagiDoWpisania().length;
  const pilneInfo = usePilneWazneInfo().length;
  const { pathname } = useLocation();
  const [dark, toggleDark] = useDarkMode();
  // Pull zdarzen, auto-wpis uwag do VULCANA i nasluch "zapisane" sa poziom
  // wyzej (App.tsx: AutoVulcanUwaga), zeby dzialaly tez na prezentacji.
  return (
    <div className="flex min-h-screen w-full max-w-full flex-col bg-gray-50 md:flex-row">
      <aside className="flex w-full min-w-0 max-w-full shrink-0 flex-col border-b border-gray-200 bg-white md:w-56 md:border-b-0 md:border-r">
        <div className="px-4 py-3 md:py-5">
          <p className="text-base font-semibold text-gray-900">Apka szkolna</p>
        </div>
        <nav className="app-nav flex min-w-0 max-w-full flex-1 gap-0.5 overflow-x-auto px-2 pb-2 md:flex-col md:overflow-visible md:pb-0">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                clsx(
                  'shrink-0 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                  isActive ? 'bg-accent-50 text-accent-700' : 'text-gray-600 hover:bg-gray-100',
                )
              }
            >
              {item.label}
              {item.to === '/uwagi' && doWpisania > 0 && (
                <span className="ml-2 rounded-full bg-amber-100 px-1.5 text-xs font-semibold text-amber-800">{doWpisania}</span>
              )}
              {item.to === '/info' && pilneInfo > 0 && (
                <span className="ml-2 rounded-full bg-red-100 px-1.5 text-xs font-semibold text-red-800">{pilneInfo}</span>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="hidden border-t border-gray-200 py-3 md:block">
          <SyncStatusFooter />
        </div>
      </aside>
      <main className="box-border w-full min-w-0 max-w-full flex-1 overflow-y-auto px-4 py-5 sm:px-6 md:w-auto md:px-8 md:py-6">
        <div className="-mt-2 mb-1 flex justify-end gap-1 md:-mt-3">
          {/* Asystent nagrod z portalu ucznia (joker, notatka...) - tez Ctrl+K. */}
          <button
            type="button"
            onClick={otworzAsystentaNagrod}
            title="Nagrody uczniów (Ctrl+K)"
            className="rounded-md px-2.5 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            Nagrody <span className="hidden text-xs text-gray-400 sm:inline">Ctrl+K</span>
          </button>
          <ThemeToggle dark={dark} onToggle={toggleDark} />
        </div>
        <Outlet />
        <IncomingUwagaToast />
      </main>
      {pathname !== '/dziennik' && <CzytankiFab />}
      <UwagiPrzypomnienie />
    </div>
  );
}

function ThemeToggle({ dark, onToggle }: { dark: boolean; onToggle: () => void }) {
  const label = dark ? 'Włącz tryb jasny' : 'Włącz tryb ciemny';
  return (
    <button
      type="button"
      onClick={onToggle}
      title={label}
      aria-label={label}
      className="rounded-md p-1.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-800"
    >
      {dark ? (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
        </svg>
      )}
    </button>
  );
}

function formatTime(iso?: string): string {
  if (!iso) return '';
  return new Date(iso).toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' });
}

function SyncStatusFooter() {
  if (!isSupabaseConfigured()) {
    return <p className="px-3 text-xs text-gray-400">Dane: tylko ta przeglądarka</p>;
  }
  return <CloudSyncStatusFooter />;
}

function CloudSyncStatusFooter() {
  const { session, signOut } = useAuth();
  const status = useSyncStatus();

  let text: string;
  let textClass = 'text-gray-400';
  if (status.state === 'syncing') {
    text = 'Chmura: zapisywanie...';
  } else if (status.state === 'offline') {
    text = `Chmura: offline, zmiany czekają (${status.pending})`;
  } else if (status.state === 'error') {
    text = `Chmura: błąd - ${status.error ?? 'nieznany błąd'}`;
    textClass = 'text-red-600';
  } else {
    text = status.lastSyncedAt ? `Chmura: zapisano ${formatTime(status.lastSyncedAt)}` : 'Chmura: gotowa';
  }

  return (
    <div className="space-y-1 px-3">
      <p className={clsx('text-xs', textClass)}>{text}</p>
      {session?.user?.email && <p className="truncate text-xs text-gray-400">{session.user.email}</p>}
      <button
        type="button"
        onClick={() => void signOut()}
        className="text-xs font-medium text-accent-700 hover:underline"
      >
        Wyloguj
      </button>
    </div>
  );
}
