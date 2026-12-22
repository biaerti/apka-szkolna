// Quiz na zywo na projektor (jak Kahoot): /quiz/:zestaw (zestawy w src/data/gry).
// Nauczyciel otwiera gre -> PIN i kod QR -> uczniowie dolaczaja na telefonach
// (szkola.klippi.pl/gra, src/pages/gra/Gra.tsx) -> pytanie z czasem -> wyniki
// (punkty liczy ta strona, otwarte ocenia AI, nauczyciel moze poprawic) -> ranking.
// Stan gry jest w sessionStorage, wiec odswiezenie projektora nie psuje gry.
// Klawisze: spacja / strzalka w prawo = glowny przycisk.
// Zestaw z tematami (pole `temat` przy pytaniu): przed kazdym tematem slajd "Przypomnienie",
// ktory nauczyciel omawia krok po kroku, i dopiero potem pytania na telefony. W bazie faza sie
// wtedy nie zmienia (lobby / wyniki), `gra.temat` = numer pytania, ktore czeka za slajdem.
// Przy starcie: czas na pytanie (osobno zamkniete i otwarte), autoodtwarzanie (Pauza w trakcie)
// i ranking po kazdym pytaniu albo tylko na koncu; w trakcie pytania "+10 s".

import clsx from 'clsx';
import qrcode from 'qrcode-generator';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { PrzypomnienieSlideView } from '../components/slides/PrzypomnienieSlideView';
import { ZESTAWY_GIER } from '../data/gry';
import { przypomnienieById } from '../data/przypomnienia';
import { getSupabase, isSupabaseConfigured } from '../data/supabase';
import {
  KOLORY_KAFLI,
  MAKS_PUNKTOW,
  LITERY,
  NAZWY_TYPOW,
  bezWyjasnien,
  czasPytania,
  nowyKod,
  ocenZamkniete,
  pasujeKrotka,
  podzielNaTematy,
  publiczne,
  punktyZaOtwarta,
  ranking,
  wybierzPytania,
  poWynikach,
  zCzasem,
  zaliczKrotka,
  type Ocena,
  type OdpowiedzGry,
  type PytanieGry,
} from '../lib/gra';
import type { OcenaAI } from '../lib/graOcena';

type Faza = 'lobby' | 'pytanie' | 'ocena' | 'wyniki' | 'koniec';
type Gra = { id: string; kod: string; pytania: PytanieGry[]; nr: number; faza: Faza; koniec?: number; temat?: number; auto?: boolean; ranking?: boolean; poPisanych?: number };

/** Ustawienia startu gry (pamietane w przegladarce). 0 = czas jak w zestawie. */
type Ustawienia = { czasZamkniete: number; czasOtwarte: number; auto: boolean; ranking: boolean; poPisanych: number; wyjasnienia: boolean };
const USTAWIENIA = 'quiz-na-zywo-ustawienia';
const CZASY_ZAMKNIETE = [0, 10, 20, 30, 45, 60];
const CZASY_OTWARTE = [0, 45, 60, 90, 120, 180];
/** Autoodtwarzanie: ile sekund wyniki po pytaniu pisanym (wpisz, wlasnymi slowami). 0 = gra czeka na klikniecie. */
const CZASY_PO_PISANYCH = [0, 10, 15, 20, 30, 60];
/** Autoodtwarzanie: ile pokazujemy wyniki pytania A-D i ranking. */
const AUTO_WYNIKI_MS = 7000;
const AUTO_RANKING_MS = 5000;

function wczytajUstawienia(): Ustawienia {
  const domyslne: Ustawienia = { czasZamkniete: 0, czasOtwarte: 0, auto: false, ranking: false, poPisanych: 0, wyjasnienia: true };
  try {
    return { ...domyslne, ...(JSON.parse(localStorage.getItem(USTAWIENIA) ?? '{}') as Partial<Ustawienia>) };
  } catch {
    return domyslne;
  }
}

type Gracz = { id: string; nick: string };
type Odp = {
  id: string;
  sesja: string;
  gracz: string;
  nr: number;
  odpowiedz: OdpowiedzGry;
  ms: number;
  punkty: number | null;
  ocena: Ocena | null;
};

const klucz = (zestaw: string) => `quiz-na-zywo:${zestaw}`;

function wczytaj(zestaw: string): Gra | null {
  try {
    const s = sessionStorage.getItem(klucz(zestaw));
    return s ? (JSON.parse(s) as Gra) : null;
  } catch {
    return null;
  }
}

/** Te same wpisane odpowiedzi (bez wielkosci liter) sa na wynikach jednym kafelkiem. */
const kluczWpisanej = (r: Odp): string => ('tekst' in r.odpowiedz ? r.odpowiedz.tekst.trim().toLowerCase() : '');

function adresGry(): string {
  const host = window.location.host;
  return host.startsWith('localhost') || host.startsWith('127.') ? `${window.location.origin}/gra` : 'https://szkola.klippi.pl/gra';
}

async function ocenAI(p: Extract<PytanieGry, { typ: 'otwarta' }>, odpowiedzi: { id: string; tekst: string }[]): Promise<OcenaAI[]> {
  const { data } = await getSupabase().auth.getSession();
  const res = await fetch('/api/gra-ocen', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${data.session?.access_token ?? ''}` },
    body: JSON.stringify({ pytanie: p.t, wzor: p.wzor, kryteria: p.kryteria, maks: p.maks, odpowiedzi }),
  });
  const body = (await res.json().catch(() => ({}))) as { oceny?: OcenaAI[]; error?: string };
  if (!res.ok || !body.oceny) throw new Error(body.error ?? `HTTP ${res.status}`);
  return body.oceny;
}

function KodQR({ tekst }: { tekst: string }) {
  const svg = useMemo(() => {
    const qr = qrcode(0, 'M');
    qr.addData(tekst);
    qr.make();
    return qr.createSvgTag({ cellSize: 8, margin: 2, scalable: true });
  }, [tekst]);
  return <div className="aspect-square w-full rounded-2xl bg-white p-2 [&>svg]:h-full [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: svg }} />;
}

function Kafel({ i, tekst, wygaszony, dobry, licznik, maks }: { i: number; tekst: string; wygaszony?: boolean; dobry?: boolean; licznik?: number; maks?: number }) {
  return (
    <div
      className={clsx('relative flex min-h-[5.5rem] items-center gap-4 overflow-hidden rounded-2xl px-5 py-3 text-white shadow-[0_5px_0_rgba(0,0,0,0.25)] transition-opacity', wygaszony && 'opacity-35')}
      style={{ background: KOLORY_KAFLI[i] }}
    >
      {licznik !== undefined && maks !== undefined && maks > 0 && (
        <span className="absolute inset-y-0 left-0 bg-black/15" style={{ width: `${(licznik / maks) * 100}%` }} aria-hidden="true" />
      )}
      <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/25 text-2xl font-black">{LITERY[i]}</span>
      <span className="relative flex-1 text-[clamp(1.1rem,2vw,1.7rem)] font-bold leading-tight">{tekst}</span>
      {dobry && <span className="relative text-3xl font-black" aria-label="poprawna">✓</span>}
      {licznik !== undefined && <span className="relative text-2xl font-black tabular-nums">{licznik}</span>}
    </div>
  );
}

/** Slajd z wyjasnieniem na kartce 1280x720, dopasowanej do wolnego miejsca. */
function SlajdTematu({ id, przypomnienieId }: { id: string; przypomnienieId: string }) {
  const pole = useRef<HTMLDivElement>(null);
  const [skala, setSkala] = useState(0);
  useEffect(() => {
    const el = pole.current;
    if (!el) return;
    const zmierz = () => setSkala(Math.min(el.clientWidth / 1280, el.clientHeight / 720));
    zmierz();
    const obserwator = new ResizeObserver(zmierz);
    obserwator.observe(el);
    return () => obserwator.disconnect();
  }, []);
  return (
    <div ref={pole} className="relative min-h-0 flex-1 overflow-hidden">
      <div
        className="absolute left-1/2 top-1/2 h-[720px] w-[1280px] overflow-hidden rounded-3xl bg-gray-950 text-white"
        style={{ transform: `translate(-50%, -50%) scale(${skala})` }}
      >
        <PrzypomnienieSlideView key={id} slide={{ id, kind: 'przypomnienie', przypomnienieId }} />
      </div>
    </div>
  );
}

const btn =
  'inline-flex min-h-12 items-center justify-center rounded-xl px-6 text-lg font-bold transition-transform active:translate-y-[2px] disabled:cursor-not-allowed disabled:opacity-40';
const btnGlowny = clsx(btn, 'bg-white text-[#1e2140] shadow-[0_4px_0_rgba(0,0,0,0.3)] hover:bg-[#f1f0ff]');
const btnCichy = clsx(btn, 'text-white/80 hover:bg-white/10');

export function QuizNaZywo() {
  const { zestaw = '' } = useParams();
  const z = ZESTAWY_GIER[zestaw];
  const navigate = useNavigate();
  const [ile, setIle] = useState(20);
  const tematy = useMemo(() => podzielNaTematy(z?.pytania ?? []), [z]);
  const [bezTematow, setBezTematow] = useState<string[]>([]);
  const [ust, setUst] = useState<Ustawienia>(wczytajUstawienia);
  const [pauza, setPauza] = useState(false);
  const [poprawiam, setPoprawiam] = useState(false);
  const [ktoCo, setKtoCo] = useState(false);
  const [autoKoniec, setAutoKoniec] = useState<number | null>(null);
  const [gra, setGra] = useState<Gra | null>(() => wczytaj(zestaw));
  const [gracze, setGracze] = useState<Gracz[]>([]);
  const [odp, setOdp] = useState<Odp[]>([]);
  const [wszystkie, setWszystkie] = useState<{ gracz: string; punkty: number | null }[]>([]);
  const [widok, setWidok] = useState<'wyniki' | 'ranking'>('wyniki');
  const [blad, setBlad] = useState<string | null>(null);
  const [aiBlad, setAiBlad] = useState<string | null>(null);
  const [teraz, setTeraz] = useState(() => Date.now());
  const zajety = useRef(false);
  const zamykam = useRef(false);

  useEffect(() => {
    if (gra) sessionStorage.setItem(klucz(zestaw), JSON.stringify(gra));
    else sessionStorage.removeItem(klucz(zestaw));
  }, [gra, zestaw]);

  // Gracze i odpowiedzi na biezace pytanie - co sekunde (w lobby i przy pytaniu).
  useEffect(() => {
    if (!gra) return;
    let stop = false;
    const sb = getSupabase();
    const tick = async () => {
      const { data: g } = await sb.from('gra_gracze').select('id,nick').eq('sesja', gra.id).order('dolaczyl');
      if (!stop && g) setGracze(g as Gracz[]);
      if (gra.faza === 'pytanie') {
        const { data: o } = await sb.from('gra_odpowiedzi').select('*').eq('sesja', gra.id).eq('nr', gra.nr);
        if (!stop && o) setOdp(o as Odp[]);
      } else if (gra.faza === 'wyniki') {
        // Po odswiezeniu projektora na wynikach odpowiedzi trzeba pobrac od nowa.
        const { data: o } = await sb.from('gra_odpowiedzi').select('*').eq('sesja', gra.id).eq('nr', gra.nr);
        if (!stop && o) setOdp((stare) => (stare.length > 0 ? stare : (o as Odp[])));
      }
    };
    void tick();
    const t = setInterval(() => void tick(), gra.faza === 'lobby' || gra.faza === 'pytanie' ? 1000 : 5000);
    return () => {
      stop = true;
      clearInterval(t);
    };
  }, [gra?.id, gra?.faza, gra?.nr]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    localStorage.setItem(USTAWIENIA, JSON.stringify(ust));
  }, [ust]);

  useEffect(() => {
    if (gra?.faza !== 'pytanie' && autoKoniec === null) return;
    const t = setInterval(() => setTeraz(Date.now()), 250);
    return () => clearInterval(t);
  }, [gra?.faza, autoKoniec]);

  const ustaw = useCallback(
    async (zmiana: Partial<Pick<Gra, 'nr' | 'faza'>>) => {
      if (!gra) return;
      const { error } = await getSupabase().from('gra_sesje').update(zmiana).eq('id', gra.id);
      if (error) {
        setBlad(`Nie udało się zapisać gry: ${error.message}`);
        return false;
      }
      setBlad(null);
      setGra((g) => {
        if (!g) return g;
        const n = { ...g, ...zmiana };
        if (zmiana.faza) n.temat = undefined;
        if (zmiana.faza === 'pytanie') n.koniec = Date.now() + czasPytania(n.pytania[n.nr]) * 1000;
        return n;
      });
      return true;
    },
    [gra],
  );

  async function otworz() {
    if (!z) return;
    setBlad(null);
    const sb = getSupabase();
    // Gry zyja jeden dzien - stare kasujemy przy kazdej nowej.
    await sb.from('gra_sesje').delete().lt('utworzona', new Date(Date.now() - 86400000).toISOString());
    const wybrane = tematy.length > 0 ? tematy.filter((t) => !bezTematow.includes(t.temat)).flatMap((t) => t.pytania) : wybierzPytania(z.pytania, ile);
    const pytania = wybrane.map((q) => zCzasem(ust.wyjasnienia ? q : bezWyjasnien(q), ust));
    for (let proba = 0; proba < 5; proba++) {
      const kod = nowyKod();
      const { data, error } = await sb
        .from('gra_sesje')
        .insert({ kod, tytul: z.tytul, zestaw, pytania: pytania.map(publiczne) })
        .select('id')
        .single();
      if (!error && data) {
        setGracze([]);
        setOdp([]);
        setGra({ id: (data as { id: string }).id, kod, pytania, nr: -1, faza: 'lobby', auto: ust.auto, ranking: ust.ranking, poPisanych: ust.poPisanych });
        return;
      }
      if (error && error.code !== '23505') {
        setBlad(`Nie udało się otworzyć gry: ${error.message}`);
        return;
      }
    }
    setBlad('Nie udało się wylosować PIN-u. Spróbuj jeszcze raz.');
  }

  async function usunGracza(id: string) {
    await getSupabase().from('gra_gracze').delete().eq('id', id);
    setGracze((g) => g.filter((x) => x.id !== id));
  }

  // Koniec czasu (sekunda zapasu na wolny internet) albo wszyscy odpowiedzieli.
  useEffect(() => {
    if (!gra || gra.faza !== 'pytanie' || zamykam.current) return;
    const wszyscy = gracze.length > 0 && odp.length >= gracze.length;
    if (wszyscy || (gra.koniec !== undefined && teraz >= gra.koniec + 1000)) {
      zamykam.current = true;
      void ustaw({ faza: 'ocena' }).finally(() => {
        zamykam.current = false;
      });
    }
  }, [teraz, odp.length, gracze.length, gra, ustaw]);

  // Ocena: zamkniete liczymy tutaj, otwarte idą do AI. Potem wyniki.
  useEffect(() => {
    if (!gra || gra.faza !== 'ocena' || zajety.current) return;
    zajety.current = true;
    void (async () => {
      try {
        const sb = getSupabase();
        const p = gra.pytania[gra.nr];
        const { data } = await sb.from('gra_odpowiedzi').select('*').eq('sesja', gra.id).eq('nr', gra.nr);
        let rows = (data ?? []) as Odp[];
        setAiBlad(null);
        if (p.typ === 'otwarta') {
          let oceny: OcenaAI[] = [];
          const doOceny = rows.map((r) => ({ id: r.id, tekst: 'tekst' in r.odpowiedz ? r.odpowiedz.tekst : '' }));
          if (doOceny.length > 0) {
            try {
              oceny = await ocenAI(p, doOceny);
            } catch (e) {
              setAiBlad(e instanceof Error ? e.message : 'AI nie odpowiedziało');
            }
          }
          rows = rows.map((r) => {
            const o = oceny.find((x) => x.id === r.id);
            return o
              ? { ...r, ...punktyZaOtwarta(o.punkty, p.maks, o.dlaczego) }
              : { ...r, punkty: 0, ocena: { stan: 'zle' as const, dlaczego: 'Nauczyciel sprawdzi tę odpowiedź.' } };
          });
        } else {
          rows = rows.map((r) => ({ ...r, ...ocenZamkniete(p, r.odpowiedz, r.ms) }));
        }
        if (rows.length > 0) {
          const { error } = await sb.from('gra_odpowiedzi').upsert(rows);
          if (error) setBlad(`Nie udało się zapisać punktów: ${error.message}`);
        }
        setOdp(rows);
        // Telefony pokazuja po pytaniu poprawna odpowiedz (przy otwartych - wzor) i wyjasnienie, jesli jest.
        const pub = gra.pytania.map(publiczne);
        pub[gra.nr] = poWynikach(p);
        await sb.from('gra_sesje').update({ pytania: pub }).eq('id', gra.id);
        setWidok('wyniki');
        setPoprawiam(false);
        await ustaw({ faza: 'wyniki' });
      } finally {
        zajety.current = false;
      }
    })();
  }, [gra, ustaw]);

  async function pobierzWszystkie() {
    if (!gra) return;
    const { data } = await getSupabase().from('gra_odpowiedzi').select('gracz,punkty').eq('sesja', gra.id);
    setWszystkie((data ?? []) as { gracz: string; punkty: number | null }[]);
  }

  async function zmienPunkty(r: Odp, k: number) {
    if (!gra) return;
    const p = gra.pytania[gra.nr];
    if (p.typ !== 'otwarta') return;
    const w = punktyZaOtwarta(k, p.maks);
    const ai = r.ocena?.ai;
    const ocena: Ocena = { stan: w.ocena.stan, dlaczego: k === ai ? r.ocena?.dlaczego : 'Ocenił nauczyciel.', ai };
    const { error } = await getSupabase().from('gra_odpowiedzi').update({ punkty: w.punkty, ocena }).eq('id', r.id);
    if (error) setBlad(error.message);
    else setOdp((lista) => lista.map((x) => (x.id === r.id ? { ...x, punkty: w.punkty, ocena } : x)));
  }

  /** Klik w czerwona odpowiedz na wynikach: zaliczona wszystkim, ktorzy tak wpisali (drugi klik cofa). */
  async function zaliczWpisana(tekst: string, zaliczona: boolean) {
    const p = gra?.pytania[gra.nr];
    if (p?.typ !== 'krotka') return;
    setPauza(true);
    const zmienione = odp.filter((r) => kluczWpisanej(r) === tekst).map((r) => ({ ...r, ...zaliczKrotka(p, r.ms, zaliczona) }));
    const { error } = await getSupabase().from('gra_odpowiedzi').upsert(zmienione);
    if (error) {
      setBlad(`Nie udało się zapisać punktów: ${error.message}`);
      return;
    }
    setBlad(null);
    setOdp((lista) => lista.map((x) => zmienione.find((z) => z.id === x.id) ?? x));
  }

  async function pokazRanking() {
    await pobierzWszystkie();
    setWidok('ranking');
  }

  /** +10 s do biezacego pytania: zmieniamy czas w bazie (telefony licza od niego), a u nas koniec. */
  async function dodajCzas() {
    if (!gra || gra.faza !== 'pytanie') return;
    const pytania = gra.pytania.map((q, i) => (i === gra.nr ? { ...q, czas: czasPytania(q) + 10 } : q));
    const { error } = await getSupabase().from('gra_sesje').update({ pytania: pytania.map(publiczne) }).eq('id', gra.id);
    if (error) {
      setBlad(`Nie udało się dodać czasu: ${error.message}`);
      return;
    }
    setGra((g) => (g ? { ...g, pytania, koniec: (g.koniec ?? Date.now()) + 10000 } : g));
  }

  /** Nastepne pytanie, a gdy zaczyna nowy temat - najpierw slajd z wyjasnieniem. */
  async function doPytania(nr: number) {
    if (!gra) return;
    const temat = gra.pytania[nr].temat;
    if (!temat || gra.temat === nr) {
      setOdp([]);
      await ustaw({ nr, faza: 'pytanie' });
      return;
    }
    setGra((g) => (g ? { ...g, temat: nr } : g));
    if (gra.nr >= 0) {
      const pub = gra.pytania.map(publiczne);
      pub[gra.nr] = { ...poWynikach(gra.pytania[gra.nr]), tablica: przypomnienieById(temat)?.tytul ?? 'nowy temat' };
      await getSupabase().from('gra_sesje').update({ pytania: pub }).eq('id', gra.id);
    }
  }

  /** Dzwonek w polowie powtorki: od razu podium. */
  async function zakonczWczesniej() {
    if (!window.confirm('Zakończyć quiz i pokazać podium?')) return;
    await pobierzWszystkie();
    await ustaw({ faza: 'koniec' });
  }

  const dalej = useCallback(async () => {
    if (!gra || zajety.current) return;
    setPauza(false);
    if (gra.temat !== undefined) {
      await doPytania(gra.temat);
    } else if (gra.faza === 'lobby') {
      if (gracze.length === 0) return;
      await doPytania(0);
    } else if (gra.faza === 'pytanie') {
      await ustaw({ faza: 'ocena' });
    } else if (gra.faza === 'wyniki' && widok === 'wyniki' && gra.ranking) {
      await pokazRanking();
    } else if (gra.faza === 'wyniki') {
      if (gra.nr + 1 < gra.pytania.length) {
        await doPytania(gra.nr + 1);
      } else {
        await pobierzWszystkie();
        await ustaw({ faza: 'koniec' });
      }
    }
  }, [gra, gracze.length, ustaw, widok]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT') return;
      if (e.key === ' ' || e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        // Strzalka wcisnieta o raz za duzo na slajdzie z wyjasnieniem nie moze od razu zakonczyc pytania.
        const p = gra?.faza === 'pytanie' ? gra.pytania[gra.nr] : null;
        if (e.repeat || (p && gra?.koniec && Date.now() < gra.koniec - czasPytania(p) * 1000 + 3000)) return;
        void dalej();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [dalej, gra]);

  // Autoodtwarzanie: wyniki -> ranking -> nastepne pytanie bez klikania (Pauza zatrzymuje).
  // Po pytaniach pisanych (wpisz, wlasnymi slowami) gra domyslnie staje na wynikach (do omowienia, "Wznow" rusza dalej) albo czeka `poPisanych` sekund.
  const dalejRef = useRef(dalej);
  dalejRef.current = dalej;
  const zatrzymanoNr = useRef(-1);
  useEffect(() => {
    if (!gra?.auto || pauza || gra.faza !== 'wyniki' || gra.temat !== undefined) {
      setAutoKoniec(null);
      return;
    }
    const typ = gra.pytania[gra.nr]?.typ;
    const pisane = typ === 'otwarta' || typ === 'krotka';
    if (widok === 'wyniki' && pisane && !gra.poPisanych && zatrzymanoNr.current !== gra.nr) {
      zatrzymanoNr.current = gra.nr;
      setPauza(true);
      return;
    }
    const ms = widok === 'ranking' ? AUTO_RANKING_MS : pisane && gra.poPisanych ? gra.poPisanych * 1000 : AUTO_WYNIKI_MS;
    setAutoKoniec(Date.now() + ms);
    const t = setTimeout(() => void dalejRef.current(), ms);
    return () => clearTimeout(t);
  }, [gra?.auto, gra?.faza, gra?.nr, gra?.temat, gra?.poPisanych, widok, pauza]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (gra?.faza === 'koniec') void pobierzWszystkie();
  }, [gra?.faza]); // eslint-disable-line react-hooks/exhaustive-deps

  function wyjdz() {
    if (gra && gra.faza !== 'koniec' && !window.confirm('Zakończyć grę?')) return;
    if (gra && gra.faza !== 'koniec') void getSupabase().from('gra_sesje').update({ faza: 'koniec' }).eq('id', gra.id);
    setGra(null);
    navigate(-1);
  }

  const tlo = 'min-h-screen overflow-x-hidden bg-[#1e2140] text-white';

  if (!z) {
    return (
      <div className={clsx(tlo, 'flex items-center justify-center p-8 text-2xl')}>Nie ma quizu dla tego działu.</div>
    );
  }
  if (!isSupabaseConfigured()) {
    return <div className={clsx(tlo, 'flex items-center justify-center p-8 text-2xl')}>Quiz na żywo wymaga połączenia z bazą (Supabase).</div>;
  }

  const p = gra && gra.nr >= 0 ? gra.pytania[gra.nr] : null;
  const pasek = (
    <header className="flex items-center gap-4 px-6 py-4">
      <p className="text-lg font-bold text-white/70">{z.tytul}</p>
      {gra && gra.temat === undefined && gra.nr >= 0 && gra.faza !== 'koniec' && (
        <p className="text-lg font-bold">
          Pytanie {gra.nr + 1} / {gra.pytania.length}
        </p>
      )}
      <span className="flex-1" />
      {gra && gra.faza !== 'lobby' && <p className="font-bold text-white/70">PIN {gra.kod}</p>}
      {gra && gra.faza !== 'koniec' && (
        <button
          type="button"
          className={clsx(btn, 'min-h-10 px-3 text-base', gra.auto ? 'bg-white/20 text-white' : 'text-white/60 hover:bg-white/10')}
          aria-pressed={!!gra.auto}
          title="Autoodtwarzanie: po wynikach gra sama przechodzi dalej"
          onClick={() => {
            setPauza(false);
            setGra((g) => (g ? { ...g, auto: !g.auto } : g));
          }}
        >
          Auto: {gra.auto ? 'wł.' : 'wył.'}
        </button>
      )}
      {gra && gra.faza !== 'koniec' && (
        <select
          aria-label="Ile czekać po pytaniach pisanych"
          title="Ile widać wyniki po „wpisz” i „własnymi słowami”, zanim gra ruszy dalej. Wybór czasu włącza Auto."
          className="min-h-10 cursor-pointer rounded-xl bg-white/10 px-3 text-base font-bold text-white hover:bg-white/20"
          value={gra.auto ? (gra.poPisanych ?? 0) : 0}
          onChange={(e) => {
            const c = Number(e.target.value);
            setPauza(false);
            setGra((g) => (g ? { ...g, poPisanych: c, auto: g.auto || c > 0 } : g));
          }}
        >
          {CZASY_PO_PISANYCH.map((c) => (
            <option key={c} value={c} className="bg-white text-[#1e2140]">
              {c === 0 ? 'Po pisanych: czekaj' : `Po pisanych: ${c} s`}
            </option>
          ))}
        </select>
      )}
      <button type="button" className={btnCichy} onClick={wyjdz}>
        Wyjdź
      </button>
    </header>
  );
  const autoLicznik = gra?.auto && gra.faza === 'wyniki' && (
    <span className="mr-3 flex items-center gap-2 text-lg text-white/70">
      {autoKoniec !== null && !pauza && <span className="tabular-nums">dalej za {Math.max(0, Math.ceil((autoKoniec - teraz) / 1000))} s</span>}
      <button type="button" className={clsx(btn, 'min-h-10 bg-white/10 px-4 text-base text-white hover:bg-white/20')} onClick={() => setPauza((x) => !x)}>
        {pauza ? 'Wznów' : 'Pauza'}
      </button>
    </span>
  );
  const komunikat = (blad || aiBlad) && (
    <p className="mx-6 mb-3 rounded-xl bg-[#e5484d] px-4 py-2 font-semibold">
      {blad ?? `AI nie oceniło odpowiedzi (${aiBlad}). Kliknij punkty przy każdej odpowiedzi.`}
    </p>
  );

  // --- Start: wybor liczby pytan ---
  if (!gra) {
    const typy = z.pytania.reduce<Record<string, number>>((a, q) => ({ ...a, [q.typ]: (a[q.typ] ?? 0) + 1 }), {});
    const opcje = [10, 20, 30, z.pytania.length].filter((n, i, a) => n <= z.pytania.length && a.indexOf(n) === i);
    return (
      <div className={tlo}>
        {pasek}
        {komunikat}
        <main className="mx-auto max-w-4xl px-6 pt-6">
          <p className="text-xl font-bold text-white/60">Quiz na żywo</p>
          <h1 className="mt-2 text-5xl font-black leading-tight">{z.tytul}</h1>
          <p className="mt-4 text-lg text-white/70">
            Pytania w zestawie: {z.pytania.length} ({Object.entries(typy).map(([t, n]) => `${n} × ${NAZWY_TYPOW[t as PytanieGry['typ']]}`).join(', ')}).
          </p>
          {tematy.length > 0 ? (
            <>
              <p className="mt-10 text-lg font-bold">
                Tematy: {tematy.length - bezTematow.length} z {tematy.length}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {tematy.map((t) => {
                  const jest = !bezTematow.includes(t.temat);
                  return (
                    <button
                      key={t.temat}
                      type="button"
                      aria-pressed={jest}
                      onClick={() => setBezTematow((b) => (jest ? [...b, t.temat] : b.filter((x) => x !== t.temat)))}
                      className={clsx(btn, 'min-h-10 px-4 text-base', jest ? 'bg-white text-[#1e2140]' : 'bg-white/10 text-white/60 hover:bg-white/20')}
                    >
                      {przypomnienieById(t.temat)?.tytul ?? t.temat}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-white/60">Przy każdym temacie najpierw slajd z wyjaśnieniem (strzałka odsłania kolejny krok), potem pytania na telefony. Kliknij temat, żeby go pominąć.</p>
            </>
          ) : (
            <>
          <p className="mt-10 text-lg font-bold">Ile pytań w tej grze?</p>
          <div className="mt-3 flex flex-wrap gap-3">
            {opcje.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setIle(n)}
                className={clsx(btn, ile === n ? 'bg-white text-[#1e2140]' : 'bg-white/10 text-white hover:bg-white/20')}
              >
                {n === z.pytania.length ? `wszystkie (${n})` : n}
              </button>
            ))}
          </div>
          <p className="mt-2 text-white/60">Pytania losują się z całego zestawu, w kolejności tematów.</p>
            </>
          )}

          <p className="mt-8 text-lg font-bold">Czas na pytanie</p>
          <div className="mt-2 grid gap-2 sm:grid-cols-[11rem_1fr] sm:items-center">
            <span className="text-white/70">wybór i wpisywanie</span>
            <div className="flex flex-wrap gap-2">
              {CZASY_ZAMKNIETE.map((c) => (
                <button key={c} type="button" onClick={() => setUst((u) => ({ ...u, czasZamkniete: c }))} className={clsx(btn, 'min-h-10 px-4 text-base', ust.czasZamkniete === c ? 'bg-white text-[#1e2140]' : 'bg-white/10 text-white hover:bg-white/20')}>
                  {c === 0 ? 'jak w zestawie' : `${c} s`}
                </button>
              ))}
            </div>
            <span className="text-white/70">własnymi słowami</span>
            <div className="flex flex-wrap gap-2">
              {CZASY_OTWARTE.map((c) => (
                <button key={c} type="button" onClick={() => setUst((u) => ({ ...u, czasOtwarte: c }))} className={clsx(btn, 'min-h-10 px-4 text-base', ust.czasOtwarte === c ? 'bg-white text-[#1e2140]' : 'bg-white/10 text-white hover:bg-white/20')}>
                  {c === 0 ? 'jak w zestawie' : c >= 120 ? `${c / 60} min` : `${c} s`}
                </button>
              ))}
            </div>
          </div>
          <p className="mt-2 text-white/60">Jak w zestawie: 20 s jednokrotny, 30 s wielokrotny i wpisywanie, 90 s własnymi słowami. W trakcie pytania możesz dodać „+10 s”.</p>

          <button
            type="button"
            aria-pressed={ust.auto}
            onClick={() => setUst((u) => ({ ...u, auto: !u.auto }))}
            className="mt-8 flex items-center gap-4 text-left"
          >
            <span className={clsx('flex h-8 w-14 shrink-0 items-center rounded-full p-1 transition-colors', ust.auto ? 'bg-[#2f9e5b]' : 'bg-white/20')}>
              <span className={clsx('h-6 w-6 rounded-full bg-white transition-transform', ust.auto && 'translate-x-6')} />
            </span>
            <span>
              <span className="block text-lg font-bold">Autoodtwarzanie</span>
              <span className="block text-white/60">Po wynikach gra sama przechodzi do następnego pytania. Pauza w każdej chwili.</span>
            </span>
          </button>

          <div className="mt-4 ml-[4.5rem]">
            <p className="text-lg font-bold">Po pytaniach pisanych</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {CZASY_PO_PISANYCH.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={(ust.auto ? ust.poPisanych : 0) === c}
                  onClick={() => setUst((u) => ({ ...u, poPisanych: c, auto: u.auto || c > 0 }))}
                  className={clsx(btn, 'min-h-10 px-4 text-base', (ust.auto ? ust.poPisanych : 0) === c ? 'bg-white text-[#1e2140]' : 'bg-white/10 text-white hover:bg-white/20')}
                >
                  {c === 0 ? 'czekaj na kliknięcie' : `${c} s`}
                </button>
              ))}
            </div>
            <p className="mt-2 text-white/60">Ile widać wyniki po „wpisz” i „własnymi słowami”, zanim gra ruszy dalej. Wybór czasu włącza autoodtwarzanie, po pytaniach A-D gra rusza po 7 s.</p>
          </div>

          <button
            type="button"
            aria-pressed={ust.ranking}
            onClick={() => setUst((u) => ({ ...u, ranking: !u.ranking }))}
            className="mt-5 flex items-center gap-4 text-left"
          >
            <span className={clsx('flex h-8 w-14 shrink-0 items-center rounded-full p-1 transition-colors', ust.ranking ? 'bg-[#2f9e5b]' : 'bg-white/20')}>
              <span className={clsx('h-6 w-6 rounded-full bg-white transition-transform', ust.ranking && 'translate-x-6')} />
            </span>
            <span>
              <span className="block text-lg font-bold">Ranking po każdym pytaniu</span>
              <span className="block text-white/60">Wyłączone: po wynikach od razu następne pytanie, ranking tylko na końcu (albo przyciskiem „Ranking”).</span>
            </span>
          </button>

          {z.pytania.some((q) => q.typ !== 'otwarta' && q.dlaczego) && (
            <button
              type="button"
              aria-pressed={ust.wyjasnienia}
              onClick={() => setUst((u) => ({ ...u, wyjasnienia: !u.wyjasnienia }))}
              className="mt-5 flex items-center gap-4 text-left"
            >
              <span className={clsx('flex h-8 w-14 shrink-0 items-center rounded-full p-1 transition-colors', ust.wyjasnienia ? 'bg-[#2f9e5b]' : 'bg-white/20')}>
                <span className={clsx('h-6 w-6 rounded-full bg-white transition-transform', ust.wyjasnienia && 'translate-x-6')} />
              </span>
              <span>
                <span className="block text-lg font-bold">Wyjaśnienia na telefonach</span>
                <span className="block text-white/60">Kto odpowie źle, widzi po pytaniu krótko, dlaczego dobra odpowiedź jest dobra.</span>
              </span>
            </button>
          )}

          <button type="button" className={clsx(btnGlowny, 'mt-10 mb-10 min-h-16 px-10 text-2xl')} disabled={tematy.length > 0 && bezTematow.length === tematy.length} onClick={() => void otworz()}>
            Otwórz grę
          </button>
        </main>
      </div>
    );
  }

  // --- Wyjasnienie tematu przed pytaniami ---
  if (gra.temat !== undefined && gra.faza !== 'koniec') {
    const wGrze = podzielNaTematy(gra.pytania);
    const temat = gra.pytania[gra.temat].temat ?? '';
    const i = wGrze.findIndex((t) => t.temat === temat);
    return (
      <div className={clsx(tlo, 'flex h-screen flex-col')}>
        {pasek}
        {komunikat}
        <main className="flex min-h-0 flex-1 flex-col px-6 pb-5">
          <SlajdTematu id={`quiz-${gra.id}-${temat}`} przypomnienieId={temat} />
          <div className="flex items-center gap-3 pt-4">
            <p className="text-lg font-bold text-white/70">
              Temat {i + 1} / {wGrze.length}
            </p>
            <span className="flex-1" />
            {gra.nr >= 0 && (
              <button type="button" className={btnCichy} onClick={() => void zakonczWczesniej()}>
                Zakończ quiz
              </button>
            )}
            <button type="button" className={clsx(btnGlowny, 'min-h-14 px-10 text-xl')} onClick={() => void dalej()}>
              Pytania na telefony
            </button>
          </div>
        </main>
      </div>
    );
  }

  // --- Lobby: PIN, QR, nicki ---
  if (gra.faza === 'lobby') {
    const url = `${adresGry()}?pin=${gra.kod}`;
    return (
      <div className={tlo}>
        {pasek}
        {komunikat}
        <main className="mx-auto grid max-w-6xl gap-10 px-6 pt-4 md:grid-cols-[1fr_20rem]">
          <section>
            <p className="text-2xl font-bold text-white/70">Wejdź na</p>
            <p className="text-5xl font-black">{adresGry().replace(/^https?:\/\//, '')}</p>
            <p className="mt-6 text-2xl font-bold text-white/70">PIN gry</p>
            <p className="text-[clamp(4rem,11vw,9rem)] font-black leading-none tracking-[0.08em] tabular-nums">{gra.kod.replace(/(\d{3})(\d{3})/, '$1 $2')}</p>
            <div className="mt-8 flex items-center gap-4">
              <p className="text-2xl font-bold">
                Graczy: <span className="tabular-nums">{gracze.length}</span>
              </p>
              <span className="flex-1" />
              <button type="button" className={clsx(btnGlowny, 'min-h-14 px-10 text-xl')} disabled={gracze.length === 0} onClick={() => void dalej()}>
                Start
              </button>
            </div>
            <ul className="mt-6 flex flex-wrap gap-3">
              {gracze.map((g) => (
                <li key={g.id}>
                  <button
                    type="button"
                    onClick={() => void usunGracza(g.id)}
                    title="Kliknij, żeby usunąć z gry"
                    className="group rounded-xl bg-white/15 px-4 py-2 text-xl font-bold hover:bg-[#e5484d]"
                  >
                    {g.nick}
                    <span className="ml-2 text-white/0 group-hover:text-white">×</span>
                  </button>
                </li>
              ))}
              {gracze.length === 0 && <li className="text-xl text-white/50">Czekamy na graczy…</li>}
            </ul>
          </section>
          <aside>
            <KodQR tekst={url} />
            <p className="mt-3 text-center text-lg text-white/70">Zeskanuj aparatem telefonu</p>
          </aside>
        </main>
      </div>
    );
  }

  // --- Koniec: podium ---
  if (gra.faza === 'koniec') {
    const r = ranking(gracze, wszystkie);
    const podium = [r[1], r[0], r[2]];
    const wys = ['h-40', 'h-56', 'h-28'];
    const miejsca = [2, 1, 3];
    return (
      <div className={tlo}>
        {pasek}
        <main className="mx-auto max-w-5xl px-6 pt-6 text-center">
          <h1 className="text-5xl font-black">Koniec gry!</h1>
          <div className="mt-10 flex items-end justify-center gap-4">
            {podium.map((g, i) =>
              g ? (
                <div key={g.id} className="w-56">
                  <p className="truncate text-3xl font-black">{g.nick}</p>
                  <p className="text-xl text-white/70 tabular-nums">{g.punkty} pkt</p>
                  <div className={clsx('mt-3 flex items-start justify-center rounded-t-2xl pt-4 text-5xl font-black', wys[i])} style={{ background: KOLORY_KAFLI[[1, 3, 2][i]] }}>
                    {miejsca[i]}
                  </div>
                </div>
              ) : (
                <div key={i} className="w-56" />
              ),
            )}
          </div>
          <ol className="mx-auto mt-8 max-w-xl text-left text-xl" start={4}>
            {r.slice(3).map((g, i) => (
              <li key={g.id} className="flex justify-between border-b border-white/10 py-2">
                <span>
                  {i + 4}. {g.nick}
                </span>
                <span className="tabular-nums text-white/70">{g.punkty}</span>
              </li>
            ))}
          </ol>
          <button type="button" className={clsx(btnGlowny, 'mt-8')} onClick={wyjdz}>
            Zamknij
          </button>
        </main>
      </div>
    );
  }

  if (!p) return null;

  // --- Ranking po pytaniu ---
  if (gra.faza === 'wyniki' && widok === 'ranking') {
    const r = ranking(gracze, wszystkie).slice(0, 5);
    const max = Math.max(1, ...r.map((g) => g.punkty));
    const ostatnie = gra.nr + 1 >= gra.pytania.length;
    return (
      <div className={tlo}>
        {pasek}
        {komunikat}
        <main className="mx-auto max-w-4xl px-6 pt-6">
          <h1 className="text-center text-5xl font-black">Ranking</h1>
          <ol className="mt-8 space-y-3">
            {r.map((g, i) => (
              <li key={g.id} className="relative overflow-hidden rounded-2xl bg-white/10 px-6 py-4">
                <span className="absolute inset-y-0 left-0 bg-white/15" style={{ width: `${(g.punkty / max) * 100}%` }} aria-hidden="true" />
                <span className="relative flex items-center justify-between text-3xl font-black">
                  <span>
                    {i + 1}. {g.nick}
                  </span>
                  <span className="tabular-nums">{g.punkty}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex items-center justify-end">
            {autoLicznik}
            <button type="button" className={clsx(btnGlowny, 'min-h-14 px-10 text-xl')} onClick={() => void dalej()}>
              {ostatnie ? 'Wyniki końcowe' : gra.pytania[gra.nr + 1].temat ? 'Następny temat' : 'Następne pytanie'}
            </button>
          </div>
        </main>
      </div>
    );
  }

  // --- Pytanie, ocena i wyniki pytania ---
  const zostalo = gra.koniec ? Math.max(0, Math.ceil((gra.koniec - teraz) / 1000)) : 0;
  const zamkniete = p.typ === 'jeden' || p.typ === 'wiele';
  const wyniki = gra.faza === 'wyniki';
  const liczniki = zamkniete
    ? p.o.map((_, i) => odp.filter((r) => 'wybor' in r.odpowiedz && (Array.isArray(r.odpowiedz.wybor) ? r.odpowiedz.wybor.includes(i) : r.odpowiedz.wybor === i)).length)
    : [];
  const poprawne = p.typ === 'jeden' ? [p.ok] : p.typ === 'wiele' ? p.ok : [];
  const nickOf = (id: string) => gracze.find((g) => g.id === id)?.nick ?? '?';
  const bezOdpowiedzi = gracze.filter((g) => !odp.some((r) => r.gracz === g.id)).map((g) => g.nick);
  const nicki = (lista: string[]) =>
    lista.length > 0 && <p className="mt-1.5 px-1 text-xl font-semibold leading-snug text-white/85">{lista.join(' · ')}</p>;

  return (
    <div className={clsx(tlo, 'flex flex-col')}>
      {pasek}
      {komunikat}
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 pb-6">
        <div className="rounded-3xl bg-white px-8 py-6 text-center text-[#1d1d1f]">
          <p className="text-base font-bold uppercase tracking-wide text-[#6b6b8a]">{NAZWY_TYPOW[p.typ]}</p>
          <h1 className="mt-1 text-[clamp(1.6rem,3.2vw,2.8rem)] font-black leading-tight">{p.t}</h1>
          {p.typ === 'wiele' && <p className="mt-2 text-xl font-bold text-[#3e7bfa]">Zaznacz wszystkie poprawne</p>}
        </div>

        <div className="my-5 flex items-center justify-between">
          {gra.faza === 'pytanie' ? (
            <span className={clsx('flex h-24 w-24 items-center justify-center rounded-full text-5xl font-black tabular-nums', zostalo <= 5 ? 'bg-[#e5484d]' : 'bg-[#6d5ce8]')}>
              {zostalo}
            </span>
          ) : (
            <span className="text-2xl font-bold text-white/70">
              {gra.faza === 'ocena' ? (p.typ === 'otwarta' ? 'AI czyta odpowiedzi…' : 'Liczymy punkty…') : 'Wyniki'}
            </span>
          )}
          <span className="text-center">
            <span className="block text-5xl font-black tabular-nums">{odp.length}</span>
            <span className="text-lg text-white/70">odpowiedzi z {gracze.length}</span>
          </span>
        </div>

        {zamkniete && (
          <div className="grid gap-4 md:grid-cols-2">
            {p.o.map((o, i) => (
              <div key={i}>
                <Kafel
                  i={i}
                  tekst={o}
                  wygaszony={wyniki && !poprawne.includes(i)}
                  dobry={wyniki && poprawne.includes(i)}
                  licznik={wyniki ? liczniki[i] : undefined}
                  maks={odp.length}
                />
                {wyniki &&
                  ktoCo &&
                  nicki(
                    odp
                      .filter((r) => 'wybor' in r.odpowiedz && (Array.isArray(r.odpowiedz.wybor) ? r.odpowiedz.wybor.includes(i) : r.odpowiedz.wybor === i))
                      .map((r) => nickOf(r.gracz)),
                  )}
              </div>
            ))}
          </div>
        )}

        {p.typ === 'krotka' && !wyniki && <p className="py-10 text-center text-3xl font-bold text-white/80">✏️ Wpisz odpowiedź na telefonie</p>}
        {p.typ === 'krotka' && wyniki && (
          <div>
            <p className="text-3xl font-black">
              Poprawnie: <span className="rounded-xl bg-[#2f9e5b] px-3">{p.ok[0]}</span>
            </p>
            <ul className="mt-4 flex flex-wrap gap-3">
              {Object.entries(
                odp.reduce<Record<string, { n: number; ok: boolean; kto: string[] }>>((a, r) => {
                  const t = kluczWpisanej(r);
                  a[t] = { n: (a[t]?.n ?? 0) + 1, ok: r.ocena?.stan === 'dobrze', kto: [...(a[t]?.kto ?? []), nickOf(r.gracz)] };
                  return a;
                }, {}),
              )
                .sort((a, b) => b[1].n - a[1].n)
                .map(([t, v]) => (
                  <li key={t}>
                    <button
                      type="button"
                      disabled={pasujeKrotka(p.t, p.ok, t)}
                      title={pasujeKrotka(p.t, p.ok, t) ? undefined : v.ok ? 'Kliknij, żeby cofnąć zaliczenie' : 'Kliknij, żeby zaliczyć tę odpowiedź'}
                      onClick={() => void zaliczWpisana(t, !v.ok)}
                      className={clsx('rounded-xl px-4 py-2 text-left text-2xl font-bold enabled:hover:ring-4 enabled:hover:ring-white/40', v.ok ? 'bg-[#2f9e5b]' : 'bg-[#e5484d]/80')}
                    >
                      {t || '(pusto)'} <span className="text-white/70">× {v.n}</span>
                      {ktoCo && <span className="block text-lg font-normal text-white/85">{v.kto.join(' · ')}</span>}
                    </button>
                  </li>
                ))}
            </ul>
          </div>
        )}

        {p.typ === 'otwarta' && !wyniki && <p className="py-10 text-center text-3xl font-bold text-white/80">✏️ Napisz odpowiedź na telefonie własnymi słowami</p>}
        {p.typ === 'otwarta' && wyniki && (
          <div>
            <div className="rounded-2xl border-l-8 border-[#2f9e5b] bg-white px-6 py-4 text-[#1d1d1f]">
              <p className="text-sm font-bold uppercase tracking-wide text-[#2f9e5b]">Wzorowa odpowiedź</p>
              <p className="mt-1 text-[clamp(1.3rem,2.2vw,2rem)] font-bold leading-snug">{p.wzor}</p>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <p className="text-lg text-white/70">Odpowiedzi klasy (ocenia AI, maks. {p.maks} pkt = {MAKS_PUNKTOW} punktów gry)</p>
              {odp.length > 0 && (
                <button
                  type="button"
                  className={clsx(btn, 'min-h-10 px-4 text-base', poprawiam ? 'bg-white text-[#1e2140]' : 'bg-white/10 text-white hover:bg-white/20')}
                  onClick={() => {
                    setPauza(true);
                    setPoprawiam((x) => !x);
                  }}
                >
                  {poprawiam ? 'Gotowe' : 'Popraw oceny'}
                </button>
              )}
            </div>
            <ul className="mt-3 grid gap-3 md:grid-cols-2">
              {odp.map((r) => {
                const k = Math.round(((r.punkty ?? 0) * p.maks) / 1000);
                const bezAI = r.ocena?.ai === undefined && r.ocena?.dlaczego !== 'Ocenił nauczyciel.';
                return (
                  <li key={r.id} className={clsx('rounded-2xl p-4 text-[#1d1d1f]', bezAI ? 'bg-[#eef0f7]' : r.ocena?.stan === 'dobrze' ? 'bg-[#dff5e7]' : r.ocena?.stan === 'czesciowo' ? 'bg-[#fff1d6]' : 'bg-[#fde3e2]')}>
                    <div className="flex items-start gap-3">
                      <div className="min-w-0 flex-1">
                        <p className="text-xl font-bold leading-snug break-words">{'tekst' in r.odpowiedz ? r.odpowiedz.tekst : ''}</p>
                        <p className="mt-0.5 truncate text-sm text-[#6b6b75]">{gracze.find((g) => g.id === r.gracz)?.nick ?? ''}</p>
                      </div>
                      <span className="shrink-0 rounded-xl bg-[#1e2140] px-3 py-1 text-center text-white">
                        <span className="block text-xl font-black leading-tight">{bezAI ? '?' : k} / {p.maks} pkt</span>
                        <span className="block text-xs text-white/70">{bezAI ? 'do oceny' : `+${r.punkty ?? 0}`}</span>
                      </span>
                    </div>
                    {r.ocena?.dlaczego && !bezAI && <p className="mt-1 text-[#4a4a55]">{r.ocena.dlaczego}</p>}
                    {(poprawiam || bezAI) && (
                      <div className="mt-2 flex gap-2">
                        {Array.from({ length: p.maks + 1 }, (_, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => {
                              setPauza(true);
                              void zmienPunkty(r, i);
                            }}
                            className={clsx('h-10 min-w-10 rounded-lg px-2 font-black', !bezAI && i === k ? 'bg-[#1e2140] text-white' : 'bg-white text-[#1e2140] hover:bg-[#dcdff0]')}
                            title={`${i} pkt = +${Math.round((MAKS_PUNKTOW * i) / p.maks)} punktów gry`}
                          >
                            {i}
                          </button>
                        ))}
                      </div>
                    )}
                  </li>
                );
              })}
              {odp.length === 0 && <li className="text-xl text-white/60">Nikt nie odpowiedział.</li>}
            </ul>
          </div>
        )}

        <div className="mt-auto flex items-center justify-end gap-2 pt-6">
          {gra.faza === 'pytanie' && (
            <>
              <button type="button" className={clsx(btn, 'bg-white/10 text-white hover:bg-white/20')} onClick={() => void dodajCzas()}>
                +10 s
              </button>
              <button type="button" className={btnCichy} onClick={() => void dalej()}>
                Zakończ czas
              </button>
            </>
          )}
          {wyniki && (ktoCo || p.typ === 'otwarta') && bezOdpowiedzi.length > 0 && (
            <p className="mr-auto text-xl text-white/75">Bez odpowiedzi: {bezOdpowiedzi.join(' · ')}</p>
          )}
          {wyniki && autoLicznik}
          {wyniki && p.typ !== 'otwarta' && (
            <button
              type="button"
              className={clsx(btn, ktoCo ? 'bg-white text-[#1e2140]' : 'bg-white/10 text-white hover:bg-white/20')}
              onClick={() => {
                setPauza(true);
                setKtoCo((x) => !x);
              }}
            >
              {ktoCo ? 'Ukryj nicki' : 'Kto co odpowiedział'}
            </button>
          )}
          {wyniki && !gra.ranking && (
            <button type="button" className={clsx(btn, 'bg-white/10 text-white hover:bg-white/20')} onClick={() => void pokazRanking()}>
              Ranking
            </button>
          )}
          {wyniki && (
            <button type="button" className={clsx(btnGlowny, 'min-h-14 px-10 text-xl')} onClick={() => void dalej()}>
              {gra.ranking ? 'Ranking' : gra.nr + 1 >= gra.pytania.length ? 'Wyniki końcowe' : gra.pytania[gra.nr + 1].temat ? 'Następny temat' : 'Następne pytanie'}
            </button>
          )}
        </div>
      </main>
    </div>
  );
}
