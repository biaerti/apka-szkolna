// Portal ucznia - szkola.klippi.pl/uczen (stary adres /dyktando prowadzi tutaj).
// Dziala bez logowania nauczyciela (main.tsx omija AuthGate i reszte apki).
// Uczen wpisuje login i haslo z kartki - w bazie nie ma jego imienia ani nazwiska.
//
// Dwa moduly:
// - Zadania domowe (klasy wlaczone w portal_ustawienia.klasy, od II semestru):
//   mapa lekcji klasy (film, notatka, cwiczenia z kart "Ćwiczymy razem"), pasek
//   do skrzynki, poziomy z ciekawostkami, plecak z nagrodami. Projekt:
//   docs/zadania-domowe-semestr2.md, migracja 0049, src/lib/nagrody.ts i mapaLekcji.ts.
// - Polski krok po kroku: kurs pisowni dla uczniow z innym jezykiem ojczystym
//   (tylko konta z polski = true), co tydzien nowa lekcja (src/pages/Dyktando.tsx).
// Funkcje w Supabase: portal_* i dyktando_* (migracje 0042-0049, uwagi nauczyciela 0047).

import clsx from 'clsx';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { getSupabase, isSupabaseConfigured } from '../../data/supabase';
import { DYKTANDA, dostepneLekcje, type Jezyk } from '../../data/dyktanda';
import { toDateKey } from '../../lib/dates';
import { kluczZadania } from '../../lib/zadaniaDomowe';
import { KartaUwag, KursPolski, doNiedzieli, lekcjaDoZrobienia, nowaWPoniedzialek } from '../Dyktando';
import { doPoprawy, dzienMiesiac, lekcjaTygodnia, type UwagaUcznia } from '../../lib/dyktandoPostepy';
import { ZadanieDomowe } from './ZadanieDomowe';
import { usunKonto, wczytajKonto, zapiszKonto, type KontoUcznia, type WynikUcznia } from './konto';
import { stanWyzwania } from '../../lib/wyzwanie';
import { kluczFilmu, mapa, najlepszyWynik, stanLekcji, zrobTeraz, type LekcjaPortalu, type StanLekcji } from '../../lib/mapaLekcji';
import { doOtwarcia, poziom, type PostepUcznia } from '../../lib/nagrody';
import { LekcjaEkran, MapaEkran, krotkiTytul, ladnaData } from './Mapa';
import {
  Awans,
  KartaSkrzynki,
  NawigacjaDolna,
  OtwieranieSkrzynki,
  PlecakEkran,
  STYL_NAGROD,
  WyzwanieKrotko,
  ZnaczekPoziomu,
  widzianyPoziom,
  zapiszPoziom,
  type Zakladka,
} from './Nagrody';
import { Ekran, Kafel, Karta, Tydzien, btnCichy, btnGlowny } from './ui';

type Widok =
  | { co: Zakladka }
  | { co: 'lekcja'; id: string }
  | { co: 'cwiczenia'; id: string }
  | { co: 'skrzynka' }
  | { co: 'polski'; lekcja?: string };

const pole =
  'mt-1.5 w-full rounded-2xl border-2 border-[#d6d5cf] bg-white px-4 py-3 text-xl font-semibold tracking-wide outline-none focus:border-[#22a95b]';

function Logowanie({ onZalogowany }: { onZalogowany: (k: KontoUcznia) => void }) {
  const [login, setLogin] = useState('');
  const [haslo, setHaslo] = useState('');
  const [czekam, setCzekam] = useState(false);
  const [blad, setBlad] = useState<string | null>(null);

  async function wejdz() {
    if (!login.trim() || !haslo.trim()) return;
    setCzekam(true);
    setBlad(null);
    const { data, error } = await getSupabase().rpc('portal_zaloguj', { p_login: login, p_haslo: haslo });
    setCzekam(false);
    const konto = (data as Array<{ id: string; jezyk: Jezyk; polski: boolean; klasa: string | null }> | null)?.[0];
    if (error) setBlad('Coś nie działa. Spróbuj za chwilę. · Щось не працює. · Algo no funciona.');
    else if (!konto) setBlad('Zły login albo hasło. · Неправильний логін або пароль. · Usuario o contraseña incorrectos.');
    else
      onZalogowany({
        id: konto.id,
        haslo: haslo.trim().toLowerCase(),
        login: login.trim().toLowerCase(),
        jezyk: konto.jezyk === 'es' ? 'es' : 'ua',
        polski: konto.polski,
        klasa: konto.klasa,
      });
  }

  return (
    <div className="pt-6">
      <p className="text-5xl" aria-hidden="true">📚</p>
      <h1 className="mt-4 text-[2rem] font-extrabold leading-tight">Cześć!</h1>
      <p className="mt-1 text-lg text-[#5b5b57]">Wpisz login i hasło z kartki od nauczyciela.</p>
      <Karta className="mt-6">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void wejdz();
          }}
        >
          <label className="block text-sm font-bold text-[#5b5b57]">
            Login <span className="font-normal text-[#9a9993]">· Логін · Usuario</span>
            <input value={login} onChange={(e) => setLogin(e.target.value)} autoComplete="username" autoCapitalize="off" autoCorrect="off" spellCheck={false} className={pole} />
          </label>
          <label className="mt-4 block text-sm font-bold text-[#5b5b57]">
            Hasło <span className="font-normal text-[#9a9993]">· Пароль · Contraseña</span>
            <input value={haslo} onChange={(e) => setHaslo(e.target.value)} autoComplete="current-password" autoCapitalize="off" autoCorrect="off" spellCheck={false} className={pole} />
          </label>
          {blad && <p className="mt-4 font-semibold text-[#c0362c]">{blad}</p>}
          <button type="submit" className={clsx(btnGlowny, 'mt-6 w-full')} disabled={czekam || !login.trim() || !haslo.trim()}>
            {czekam ? 'Chwileczkę…' : 'Wejdź'}
          </button>
        </form>
      </Karta>
    </div>
  );
}

function najlepszy(wyniki: WynikUcznia[] | null, klucz: string): WynikUcznia | undefined {
  return (wyniki ?? []).filter((w) => w.lekcja === klucz).sort((a, b) => b.punkty / b.maks - a.punkty / a.maks)[0];
}

/** Kafel kursu "Polski krok po kroku" (konta z polski = true). */
function KafelKursu({ konto, wyniki, uwagi, onWidok }: { konto: KontoUcznia; wyniki: WynikUcznia[] | null; uwagi: UwagaUcznia[]; onWidok: (w: Widok) => void }) {
  const zrobionePolski = DYKTANDA.filter((l) => najlepszy(wyniki, l.id)).length;
  const dzis = toDateKey(new Date());
  const { dostepne, nastepna } = dostepneLekcje(dzis);
  const tydzien = lekcjaTygodnia(dzis);
  const zrobiona = (id: string) => !!najlepszy(wyniki, id);
  const poprawa = (id: string) => doPoprawy(uwagi.find((u) => u.lekcja === id), (wyniki ?? []).filter((w) => w.lekcja === id));
  const doZrobienia = lekcjaDoZrobienia(dzis, (id) => zrobiona(id) && !poprawa(id));
  const zalegle = dostepne.filter((l) => !zrobiona(l.id) && l.id !== tydzien?.lekcja.id).length;
  const es = konto.jezyk === 'es';
  const opisPolski = (() => {
    const doPoprawki = dostepne.find((l) => poprawa(l.id));
    if (doPoprawki) {
      return (
        <>
          ↻ Do poprawy: <b>{doPoprawki.temat}</b>
          <span className="block text-white/80">{es ? 'Para corregir' : 'Треба виправити'}</span>
        </>
      );
    }
    if (tydzien && !zrobiona(tydzien.lekcja.id)) {
      const t = doNiedzieli(tydzien.termin);
      return (
        <>
          Lekcja tygodnia: <b>{tydzien.lekcja.temat}</b> · {t.pl}
          <span className="block text-white/80">{es ? t.es : t.ua}</span>
        </>
      );
    }
    if (doZrobienia) return `Do nadrobienia: ${zalegle} · ${zrobionePolski}/${DYKTANDA.length}`;
    if (nastepna) {
      const t = nowaWPoniedzialek(nastepna.od);
      return (
        <>
          ★ Wszystko zrobione · {t.pl}
          <span className="block text-white/80">{es ? t.es : t.ua}</span>
        </>
      );
    }
    if (!dostepne.length) return `Start ${dzienMiesiac(DYKTANDA[0].od)}`;
    return `Zrobione ${zrobionePolski}/${DYKTANDA.length}`;
  })();
  return (
    <Kafel
      kolor="fiolet"
      ikona="✍️"
      tytul={
        <>
          Polski krok po kroku
          <span className="block text-sm font-medium text-white/80">{es ? 'Polaco paso a paso' : 'Польська крок за кроком'}</span>
        </>
      }
      opis={opisPolski}
      postep={{ zrobione: zrobionePolski, wszystkie: DYKTANDA.length }}
      onClick={() => onWidok({ co: 'polski' })}
    />
  );
}

function Naglowek({ konto, postep, onWyloguj }: { konto: KontoUcznia; postep: PostepUcznia | null; onWyloguj: () => void }) {
  const es = konto.jezyk === 'es';
  return (
    <div className="flex items-center justify-between gap-2">
      <p className="rounded-full bg-white px-3 py-1 text-sm font-bold text-[#5b5b57] shadow-[0_2px_0_#e3e2dc]">
        {konto.login || 'uczeń'}
        {konto.klasa && <span className="font-normal text-[#9a9993]"> · {konto.klasa}</span>}
      </p>
      <span className="flex items-center gap-1">
        {postep?.wlaczone && <ZnaczekPoziomu xp={postep.xp} />}
        <button type="button" onClick={onWyloguj} className={btnCichy}>
          Wyloguj{konto.polski && <span className="font-normal text-[#8a8a85]"> · {es ? 'Salir' : 'Вийти'}</span>}
        </button>
      </span>
    </div>
  );
}

/** Start dla klas z zadaniami z lekcji: skrzynka, jedna lekcja do zrobienia, tydzien. */
function StartZadania({
  konto,
  postep,
  lekcje,
  wyniki,
  uwagi,
  onWidok,
  onPrzeczytane,
  onWyloguj,
}: {
  konto: KontoUcznia;
  postep: PostepUcznia;
  lekcje: LekcjaPortalu[] | null;
  wyniki: WynikUcznia[] | null;
  uwagi: UwagaUcznia[];
  onWidok: (w: Widok) => void;
  onPrzeczytane: (u: UwagaUcznia) => void;
  onWyloguj: () => void;
}) {
  const teraz = lekcje ? zrobTeraz(lekcje, wyniki ?? []) : null;
  const wyzwanie = stanWyzwania(wyniki ?? []);
  const nieprzeczytane = uwagi.filter((u) => !u.przeczytana_at);
  const ilePytanMeta = (s: StanLekcji) => [s.filmy.length ? 'film' : null, s.cwiczenia ? 'ćwiczenia' : null].filter(Boolean).join(' + ');

  return (
    <div>
      <Naglowek konto={konto} postep={postep} onWyloguj={onWyloguj} />
      <h1 className="mt-5 text-[2rem] font-extrabold leading-tight">Cześć!</h1>
      <div className="mt-4 space-y-4">
        {konto.polski && nieprzeczytane.length > 0 && (
          <KartaUwag
            uwagi={nieprzeczytane}
            jezyk={konto.jezyk}
            onOtworz={(lekcja) => {
              nieprzeczytane.filter((u) => u.lekcja === lekcja).forEach(onPrzeczytane);
              onWidok({ co: 'polski', lekcja });
            }}
            onPrzeczytane={onPrzeczytane}
          />
        )}
        <KartaSkrzynki postep={postep} onOtworz={() => onWidok({ co: 'skrzynka' })} />

        <div>
          <h2 className="mb-2 mt-6 text-sm font-extrabold text-[#5b5b57]">{teraz?.zrobiona ? 'Popraw wynik' : 'Zrób teraz'}</h2>
          {lekcje === null ? (
            <Karta>
              <p className="text-[#8a8a85]">Chwileczkę…</p>
            </Karta>
          ) : teraz ? (
            <Karta className="!p-4">
              {teraz.lekcja.nieobecny && !teraz.zrobiona && (
                <span className="mb-2 inline-block rounded-full bg-[#fde8e6] px-3 py-1 text-sm font-extrabold text-[#c0362c]">Nie było cię - nadrób</span>
              )}
              <p className="text-xl font-extrabold leading-tight">{krotkiTytul(teraz.lekcja.tytul)}</p>
              <p className="mt-1 text-sm font-semibold text-[#8a8a85]">
                {teraz.lekcja.data ? `lekcja ${ladnaData(teraz.lekcja.data)} · ` : ''}
                {ilePytanMeta(teraz)}
              </p>
              <button type="button" className={clsx(btnGlowny, 'mt-4 w-full')} onClick={() => onWidok({ co: 'lekcja', id: teraz.lekcja.lekcja_id })}>
                {teraz.zrobiona ? 'Poprawiam' : 'Zaczynam'}
              </button>
            </Karta>
          ) : (
            <Karta className="!p-4">
              <p className="font-extrabold">{lekcje.length ? 'Wszystko zrobione na 3 gwiazdki!' : 'Na razie nic nowego.'}</p>
              <p className="text-sm text-[#5b5b57]">{lekcje.length ? 'Nowa lekcja pojawi się po następnej lekcji w klasie.' : 'Lekcje pojawiają się tu same po lekcjach w klasie.'}</p>
            </Karta>
          )}
        </div>

        <WyzwanieKrotko teraz={wyzwanie.teraz} cel={wyzwanie.cel} dniDoKonca={wyzwanie.dniDoKonca} />

        {konto.polski && <KafelKursu konto={konto} wyniki={wyniki} uwagi={uwagi} onWidok={onWidok} />}
      </div>
    </div>
  );
}

/** Start dla kont bez zadan z lekcji (na razie tylko kurs "Polski krok po kroku"). */
function StartKurs({
  konto,
  wyniki,
  uwagi,
  onWidok,
  onPrzeczytane,
  onWyloguj,
}: {
  konto: KontoUcznia;
  wyniki: WynikUcznia[] | null;
  uwagi: UwagaUcznia[];
  onWidok: (w: Widok) => void;
  onPrzeczytane: (u: UwagaUcznia) => void;
  onWyloguj: () => void;
}) {
  const aktywneDni = new Set((wyniki ?? []).map((w) => toDateKey(new Date(w.created_at))));
  const nieprzeczytane = uwagi.filter((u) => !u.przeczytana_at);
  const es = konto.jezyk === 'es';
  const obok = (ua: string, esTekst: string) => (konto.polski ? <span className="font-normal text-[#8a8a85]"> · {es ? esTekst : ua}</span> : null);

  return (
    <div>
      <Naglowek konto={konto} postep={null} onWyloguj={onWyloguj} />
      <h1 className="mt-5 text-[2rem] font-extrabold leading-tight">
        Dla ciebie
        {konto.polski && <span className="block text-lg font-semibold text-[#8a8a85]">{es ? 'Para ti' : 'Для тебе'}</span>}
      </h1>
      <Karta className="mt-4">
        <p className="mb-3 text-sm font-bold text-[#5b5b57]">
          Dni z ćwiczeniami w tym tygodniu{obok('Дні з вправами цього тижня', 'Días con ejercicios esta semana')}
        </p>
        <Tydzien aktywneDni={aktywneDni} dzis={new Date()} />
      </Karta>
      <div className="mt-6 space-y-5">
        {konto.polski && nieprzeczytane.length > 0 && (
          <KartaUwag
            uwagi={nieprzeczytane}
            jezyk={konto.jezyk}
            onOtworz={(lekcja) => {
              nieprzeczytane.filter((u) => u.lekcja === lekcja).forEach(onPrzeczytane);
              onWidok({ co: 'polski', lekcja });
            }}
            onPrzeczytane={onPrzeczytane}
          />
        )}
        {!konto.polski && (
          <Karta className="text-center">
            <p className="text-4xl" aria-hidden="true">🌤️</p>
            <p className="mt-2 font-bold">Zadania z lekcji pojawią się od nowego semestru.</p>
          </Karta>
        )}
        {konto.polski && <KafelKursu konto={konto} wyniki={wyniki} uwagi={uwagi} onWidok={onWidok} />}
      </div>
    </div>
  );
}

export function Portal() {
  const [konto, setKonto] = useState<KontoUcznia | null>(wczytajKonto);
  const [widok, setWidok] = useState<Widok>({ co: 'start' });
  const [wyniki, setWyniki] = useState<WynikUcznia[] | null>(null);
  const [postep, setPostep] = useState<PostepUcznia | null>(null);
  const [lekcje, setLekcje] = useState<LekcjaPortalu[] | null>(null);
  const [uwagi, setUwagi] = useState<UwagaUcznia[]>([]);
  const [awans, setAwans] = useState(false);

  useEffect(() => {
    document.title = 'Zadania domowe';
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [widok]);

  const wyloguj = useCallback(() => {
    usunKonto();
    setKonto(null);
    setWidok({ co: 'start' });
    setWyniki(null);
    setPostep(null);
    setLekcje(null);
    setUwagi([]);
  }, []);

  const odswiez = useCallback(async () => {
    if (!konto) return;
    const sb = getSupabase();
    const [w, k, u, p, l] = await Promise.all([
      sb.rpc('dyktando_moje_wyniki', { p_id: konto.id, p_haslo: konto.haslo }),
      sb.rpc('portal_konto', { p_id: konto.id, p_haslo: konto.haslo }),
      // Bez migracji 0047 funkcji nie ma - wtedy po prostu brak uwag.
      sb.rpc('dyktando_moje_uwagi', { p_id: konto.id, p_haslo: konto.haslo }),
      // Bez migracji 0049 - portal dziala jak przed zadaniami z lekcji.
      sb.rpc('portal_postep', { p_id: konto.id, p_haslo: konto.haslo }),
      sb.rpc('portal_lekcje', { p_id: konto.id, p_haslo: konto.haslo }),
    ]);
    // Haslo zmienione przez nauczyciela - trzeba wpisac nowe z kartki.
    if (w.error?.code === '28P01' || k.error?.code === '28P01') return wyloguj();
    setWyniki((w.data ?? []) as WynikUcznia[]);
    setUwagi(u.error ? [] : ((u.data ?? []) as UwagaUcznia[]));
    const nowyPostep = p.error ? null : (p.data as PostepUcznia);
    setPostep(nowyPostep);
    setLekcje(l.error ? [] : ((l.data ?? []) as LekcjaPortalu[]));
    if (nowyPostep?.wlaczone) {
      const nr = poziom(nowyPostep.xp).nr;
      const widziany = widzianyPoziom(konto.id);
      if (widziany === null) zapiszPoziom(konto.id, nr);
      else if (nr > widziany) setAwans(true);
    }
    const dane = (k.data as Array<{ login: string; jezyk: Jezyk; polski: boolean; klasa: string | null }> | null)?.[0];
    if (dane) {
      const nowe: KontoUcznia = { ...konto, login: dane.login ?? konto.login, jezyk: dane.jezyk === 'es' ? 'es' : 'ua', polski: dane.polski, klasa: dane.klasa };
      if (JSON.stringify(nowe) !== JSON.stringify(konto)) {
        zapiszKonto(nowe);
        setKonto(nowe);
      }
    }
  }, [konto, wyloguj]);

  /** Uczen kliknal "Przeczytane" albo otworzyl lekcje z uwaga - Bartek widzi "przeczytana". */
  const przeczytane = useCallback(
    (lista: UwagaUcznia[]) => {
      if (!konto) return;
      const nowe = lista.filter((x) => !x.przeczytana_at);
      if (nowe.length === 0) return;
      const teraz = new Date().toISOString();
      const ids = new Set(nowe.map((x) => x.id));
      setUwagi((stare) => stare.map((x) => (ids.has(x.id) ? { ...x, przeczytana_at: teraz } : x)));
      // Zapytanie Supabase rusza dopiero po then/await - samo wywolanie rpc() nic nie wysyla.
      for (const x of nowe) {
        void Promise.resolve(getSupabase().rpc('dyktando_uwaga_przeczytana', { p_id: konto.id, p_haslo: konto.haslo, p_uwaga: x.id }));
      }
    },
    [konto],
  );

  /** Film obejrzany (80%) - raz na lekcje, +5 do paska. */
  const filmObejrzany = useCallback(
    async (lekcjaId: string) => {
      if (!konto || (wyniki ?? []).some((w) => w.lekcja === kluczFilmu(lekcjaId))) return;
      await getSupabase().rpc('dyktando_zapisz', {
        p_id: konto.id,
        p_haslo: konto.haslo,
        p_lekcja: kluczFilmu(lekcjaId),
        p_punkty: 1,
        p_maks: 1,
        p_bledy: [],
        p_sekundy: null,
      });
      void odswiez();
    },
    [konto, wyniki, odswiez],
  );

  useEffect(() => {
    void odswiez();
  }, [konto?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const dzialy = useMemo(() => (lekcje ? mapa(lekcje, wyniki ?? []) : null), [lekcje, wyniki]);
  const teraz = useMemo(() => (lekcje ? zrobTeraz(lekcje, wyniki ?? []) : null), [lekcje, wyniki]);
  const lekcjaWidoku = widok.co === 'lekcja' || widok.co === 'cwiczenia' ? lekcje?.find((l) => l.lekcja_id === widok.id) : undefined;

  if (!isSupabaseConfigured()) {
    return (
      <Ekran>
        <Karta>Strona nie jest skonfigurowana.</Karta>
      </Ekran>
    );
  }

  if (!konto) {
    return (
      <Ekran>
        <Logowanie
          onZalogowany={(k) => {
            zapiszKonto(k);
            setKonto(k);
          }}
        />
      </Ekran>
    );
  }

  const zadania = !!postep?.wlaczone;
  const zakladka = widok.co === 'start' || widok.co === 'lekcje' || widok.co === 'plecak' ? widok.co : null;

  return (
    <Ekran>
      <style>{STYL_NAGROD}</style>
      {widok.co === 'start' &&
        (zadania && postep ? (
          <StartZadania
            konto={konto}
            postep={postep}
            lekcje={lekcje}
            wyniki={wyniki}
            uwagi={uwagi}
            onWidok={setWidok}
            onPrzeczytane={(u) => przeczytane([u])}
            onWyloguj={wyloguj}
          />
        ) : (
          <StartKurs konto={konto} wyniki={wyniki} uwagi={uwagi} onWidok={setWidok} onPrzeczytane={(u) => przeczytane([u])} onWyloguj={wyloguj} />
        ))}
      {widok.co === 'lekcje' && <MapaEkran dzialy={dzialy} teraz={teraz} onOtworz={(s) => setWidok({ co: 'lekcja', id: s.lekcja.lekcja_id })} />}
      {widok.co === 'plecak' && <PlecakEkran postep={postep} />}
      {widok.co === 'lekcja' && lekcjaWidoku && (
        <LekcjaEkran
          s={stanLekcji(lekcjaWidoku, wyniki ?? [])}
          konto={konto}
          onCwiczenia={() => setWidok({ co: 'cwiczenia', id: lekcjaWidoku.lekcja_id })}
          onFilm={() => void filmObejrzany(lekcjaWidoku.lekcja_id)}
          onWroc={() => setWidok({ co: 'lekcje' })}
        />
      )}
      {widok.co === 'cwiczenia' && lekcjaWidoku && (
        <ZadanieDomowe
          lekcja={lekcjaWidoku}
          konto={konto}
          bezNotatki
          nagrody={
            postep
              ? {
                  najlepszyPrzed: najlepszyWynik(wyniki ?? [], kluczZadania(lekcjaWidoku.lekcja_id)),
                  xpPrzed: postep.xp,
                  skrzynkiPrzed: doOtwarcia(postep),
                  onSkrzynka: () => {
                    void odswiez();
                    setWidok({ co: 'skrzynka' });
                  },
                }
              : undefined
          }
          onKoniec={() => {
            setWidok({ co: 'lekcja', id: lekcjaWidoku.lekcja_id });
            void odswiez();
          }}
        />
      )}
      {widok.co === 'skrzynka' && (
        <OtwieranieSkrzynki
          konto={konto}
          ile={Math.max(1, doOtwarcia(postep))}
          onKoniec={(otwarto, doPlecaka) => {
            if (otwarto) void odswiez();
            setWidok({ co: doPlecaka ? 'plecak' : 'start' });
          }}
        />
      )}
      {widok.co === 'polski' && (
        <KursPolski
          konto={konto}
          wyniki={wyniki}
          uwagi={uwagi}
          startLekcja={widok.lekcja}
          onPrzeczytane={przeczytane}
          onWroc={() => setWidok({ co: 'start' })}
          onZapisano={() => void odswiez()}
        />
      )}
      {zadania && zakladka && <NawigacjaDolna aktywna={zakladka} onZmien={(z) => setWidok({ co: z })} />}
      {awans && postep && zakladka && (
        <Awans
          xp={postep.xp}
          onZamknij={() => {
            zapiszPoziom(konto.id, poziom(postep.xp).nr);
            setAwans(false);
          }}
        />
      )}
    </Ekran>
  );
}
