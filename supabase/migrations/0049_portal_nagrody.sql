-- Zadania domowe od II semestru (docs/zadania-domowe-semestr2.md): mapa lekcji
-- klasy, pasek do skrzynki, poziomy, skrzynki i plecak z nagrodami.
--
-- Punkty (XP) i skrzynki liczy baza z dyktando_wyniki, zeby regula byla w
-- jednym miejscu i zeby nie dalo sie ich podbic w przegladarce:
--   - kazda lekcja (klucz wyniku, bez "film:"): round(30 * najlepszy wynik), +10 za 100%,
--   - obejrzany film ("film:<lekcja>"): +5 raz,
--   - skrzynka co 100 XP + jedna za kazdy tydzien z 5 roznymi zadaniami,
--   - poziom co 150 XP.
-- Zawartosc skrzynki losuje portal_otworz_skrzynke (szanse i limity w portal_ustawienia).
-- Nauczyciel (authenticated) czyta i odznacza nagrody wprost w tabelach.

create table if not exists public.portal_ustawienia (
  id int primary key default 1 check (id = 1),
  -- Klasy, ktore widza zadania z lekcji (pilot: jedna klasa).
  klasy text[] not null default '{}',
  szanse jsonb not null default
    '{"pusta": 62, "ciekawostka": 20, "joker": 10, "notatka": 5, "plus": 2, "podpowiedz": 0.8, "lekcja": 0.2}'::jsonb,
  updated_at timestamptz not null default now()
);
insert into public.portal_ustawienia (id) values (1) on conflict (id) do nothing;

create table if not exists public.portal_skrzynki (
  id uuid primary key default gen_random_uuid(),
  uczen_id uuid not null references public.dyktando_uczniowie(id) on delete cascade,
  zawartosc text not null,
  otwarta_at timestamptz not null default now()
);
create index if not exists portal_skrzynki_uczen_idx on public.portal_skrzynki (uczen_id);

create table if not exists public.portal_nagrody (
  id uuid primary key default gen_random_uuid(),
  uczen_id uuid not null references public.dyktando_uczniowie(id) on delete cascade,
  rodzaj text not null check (rodzaj in ('joker', 'notatka', 'plus', 'podpowiedz', 'lekcja')),
  skrzynka_id uuid references public.portal_skrzynki(id) on delete set null,
  zdobyta_at timestamptz not null default now(),
  uzyta_at timestamptz,
  uzyta_opis text
);
create index if not exists portal_nagrody_uczen_idx on public.portal_nagrody (uczen_id);

alter table public.portal_ustawienia enable row level security;
alter table public.portal_skrzynki enable row level security;
alter table public.portal_nagrody enable row level security;

drop policy if exists "authenticated full access" on public.portal_ustawienia;
create policy "authenticated full access" on public.portal_ustawienia for all to authenticated using (true) with check (true);
drop policy if exists "authenticated full access" on public.portal_skrzynki;
create policy "authenticated full access" on public.portal_skrzynki for all to authenticated using (true) with check (true);
drop policy if exists "authenticated full access" on public.portal_nagrody;
create policy "authenticated full access" on public.portal_nagrody for all to authenticated using (true) with check (true);

-- Poczatek roku szkolnego i semestru (1.09 / 1.02) dla daty.
create or replace function public.portal_rok_od(d date default current_date)
returns date language sql immutable as $$
  select make_date(case when extract(month from d) >= 9 then extract(year from d)::int else extract(year from d)::int - 1 end, 9, 1);
$$;

create or replace function public.portal_semestr_od(d date default current_date)
returns date language sql immutable as $$
  select case when extract(month from d) between 2 and 8 then make_date(extract(year from d)::int, 2, 1) else public.portal_rok_od(d) end;
$$;

-- XP i zaliczone tygodnie ucznia (bez sprawdzania hasla - tylko dla funkcji ponizej).
create or replace function public.portal_xp(p_uczen uuid)
returns table (xp int, tygodnie int)
language sql stable security definer set search_path = public
as $$
  with lekcje as (
    select w.lekcja, max(w.punkty::numeric / w.maks) as najlepszy
    from public.dyktando_wyniki w
    where w.uczen_id = p_uczen and w.lekcja not like 'film:%' and w.maks > 0
    group by w.lekcja
  ),
  tyg as (
    select date_trunc('week', w.created_at at time zone 'Europe/Warsaw') t
    from public.dyktando_wyniki w
    where w.uczen_id = p_uczen and w.lekcja not like 'film:%'
    group by 1
    having count(distinct w.lekcja) >= 5
  )
  select
    (coalesce((select sum(round(30 * najlepszy) + case when najlepszy >= 1 then 10 else 0 end) from lekcje), 0)
      + 5 * (select count(distinct w.lekcja) from public.dyktando_wyniki w where w.uczen_id = p_uczen and w.lekcja like 'film:%'))::int,
    (select count(*) from tyg)::int;
$$;

-- Stan ucznia do portalu: punkty, skrzynki, nagrody, czy klasa ma zadania z lekcji.
create or replace function public.portal_postep(p_id uuid, p_haslo text)
returns jsonb
language plpgsql stable security definer set search_path = public, extensions
as $$
declare
  v_xp int;
  v_tyg int;
begin
  if not public.dyktando_sprawdz(p_id, p_haslo) then
    raise exception 'Złe hasło' using errcode = '28P01';
  end if;
  select x.xp, x.tygodnie into v_xp, v_tyg from public.portal_xp(p_id) x;
  return jsonb_build_object(
    'xp', v_xp,
    'tygodnie', v_tyg,
    'skrzynki_zdobyte', v_xp / 100 + v_tyg,
    'skrzynki_otwarte', (select count(*) from public.portal_skrzynki s where s.uczen_id = p_id),
    'ciekawostki_ze_skrzynek', (select count(*) from public.portal_skrzynki s where s.uczen_id = p_id and s.zawartosc = 'ciekawostka'),
    'wlaczone', coalesce((
      select u.class_id = any(us.klasy) from public.dyktando_uczniowie u, public.portal_ustawienia us
      where u.id = p_id and us.id = 1), false),
    'nagrody', coalesce((
      select jsonb_agg(jsonb_build_object('id', n.id, 'rodzaj', n.rodzaj, 'zdobyta_at', n.zdobyta_at, 'uzyta_at', n.uzyta_at) order by n.zdobyta_at desc)
      from public.portal_nagrody n where n.uczen_id = p_id), '[]'::jsonb)
  );
end;
$$;

-- Otwiera jedna skrzynke: losuje zawartosc wg szans, pilnuje limitow.
create or replace function public.portal_otworz_skrzynke(p_id uuid, p_haslo text)
returns text
language plpgsql volatile security definer set search_path = public, extensions
as $$
declare
  v_xp int;
  v_tyg int;
  v_klasa text;
  v_szanse jsonb;
  v_suma numeric;
  v_los numeric;
  v_wynik text := 'pusta';
  v_k text;
  v_v numeric;
  v_skrzynka uuid;
  v_ok boolean;
begin
  if not public.dyktando_sprawdz(p_id, p_haslo) then
    raise exception 'Złe hasło' using errcode = '28P01';
  end if;
  -- Dwa klikniecia naraz nie otworza dwoch skrzynek.
  perform pg_advisory_xact_lock(hashtext('portal_skrzynka:' || p_id::text));

  select x.xp, x.tygodnie into v_xp, v_tyg from public.portal_xp(p_id) x;
  if v_xp / 100 + v_tyg <= (select count(*) from public.portal_skrzynki s where s.uczen_id = p_id) then
    raise exception 'Brak skrzynki do otwarcia' using errcode = 'P0001';
  end if;

  select u.class_id into v_klasa from public.dyktando_uczniowie u where u.id = p_id;
  select us.szanse into v_szanse from public.portal_ustawienia us where us.id = 1;
  select sum(greatest(value::numeric, 0)) into v_suma from jsonb_each_text(v_szanse);
  v_los := random() * coalesce(nullif(v_suma, 0), 1);

  for v_k, v_v in select key, greatest(value::numeric, 0) from jsonb_each_text(v_szanse) order by key loop
    if v_los < v_v then
      v_wynik := v_k;
      exit;
    end if;
    v_los := v_los - v_v;
  end loop;

  -- Limity: przy pelnym limicie skrzynka jest pusta albo z ciekawostka.
  v_ok := case v_wynik
    when 'joker' then (select count(*) from public.portal_nagrody n where n.uczen_id = p_id and n.rodzaj = 'joker' and n.uzyta_at is null) < 2
    when 'notatka' then (select count(*) from public.portal_nagrody n where n.uczen_id = p_id and n.rodzaj = 'notatka' and n.uzyta_at is null) < 2
    when 'plus' then not exists (select 1 from public.portal_nagrody n where n.uczen_id = p_id and n.rodzaj = 'plus'
                                   and n.zdobyta_at >= date_trunc('month', now() at time zone 'Europe/Warsaw'))
    when 'podpowiedz' then not exists (select 1 from public.portal_nagrody n where n.uczen_id = p_id and n.rodzaj = 'podpowiedz'
                                         and n.zdobyta_at >= public.portal_semestr_od())
    when 'lekcja' then not exists (select 1 from public.portal_nagrody n join public.dyktando_uczniowie u on u.id = n.uczen_id
                                     where u.class_id is not distinct from v_klasa and n.rodzaj = 'lekcja'
                                       and n.zdobyta_at >= public.portal_semestr_od())
    when 'pusta' then true
    when 'ciekawostka' then true
    else false
  end;
  if not v_ok then
    v_wynik := case when random() < 0.25 then 'ciekawostka' else 'pusta' end;
  end if;

  insert into public.portal_skrzynki (uczen_id, zawartosc) values (p_id, v_wynik) returning id into v_skrzynka;
  if v_wynik in ('joker', 'notatka', 'plus', 'podpowiedz', 'lekcja') then
    insert into public.portal_nagrody (uczen_id, rodzaj, skrzynka_id) values (p_id, v_wynik, v_skrzynka);
  end if;
  return v_wynik;
end;
$$;

-- Lekcje klasy od poczatku roku szkolnego (mapa w portalu), tylko gdy klasa ma
-- wlaczone zadania. "nieobecny" = uczen byl nieobecny na tej godzinie (absences).
create or replace function public.portal_lekcje(p_id uuid, p_haslo text)
returns table (lekcja_id text, tytul text, kod text, dzial text, data text, kolejnosc int, nieobecny boolean, slajdy jsonb)
language plpgsql stable security definer set search_path = public, extensions
as $$
begin
  if not public.dyktando_sprawdz(p_id, p_haslo) then
    raise exception 'Złe hasło' using errcode = '28P01';
  end if;
  return query
    select l.id, l.title, l.code, l.dzial,
      coalesce(p.value->>'doneDate', p.value->>'lessonDate'),
      l."order",
      exists (
        select 1 from public.absences a
        where a.student_id = u.student_id and a.status = 'absent'
          and (
            exists (select 1 from jsonb_array_elements(coalesce(p.value->'lessonSlots', '[]'::jsonb)) s
                    where s->>'date' = a.date::text and (s->>'period')::int = a.period)
            or (a.date::text = p.value->>'lessonDate' and a.period = (p.value->>'lessonPeriod')::int)
          )
      ),
      coalesce(
        (select jsonb_agg(s) from jsonb_array_elements(l.slides) s where s->>'kind' in ('note', 'cwiczenie', 'video')),
        '[]'::jsonb
      )
    from public.dyktando_uczniowie u
    join public.portal_ustawienia us on us.id = 1 and u.class_id = any(us.klasy)
    join public.lessons l on true
    cross join lateral jsonb_each(l.progress) p
    where u.id = p_id
      and p.key = u.class_id
      and p.value->>'status' in ('done', 'in_progress')
      and coalesce(coalesce(p.value->>'doneDate', p.value->>'lessonDate'), '9999') >= public.portal_rok_od()::text
    order by l."order";
end;
$$;

-- Czy uczen moze obejrzec film (klasa miala lekcje z tym filmem). Woła to
-- funkcja brzegowa portal-film, zanim podpisze adres mp4 z prywatnego bucketu.
create or replace function public.portal_film_dozwolony(p_id uuid, p_haslo text, p_film text)
returns boolean
language plpgsql stable security definer set search_path = public, extensions
as $$
begin
  if not public.dyktando_sprawdz(p_id, p_haslo) then
    return false;
  end if;
  return exists (
    select 1
    from public.dyktando_uczniowie u
    join public.portal_ustawienia us on us.id = 1 and u.class_id = any(us.klasy)
    join public.lessons l on true
    cross join lateral jsonb_each(l.progress) p
    where u.id = p_id and p.key = u.class_id
      and p.value->>'status' in ('done', 'in_progress')
      and exists (select 1 from jsonb_array_elements(l.slides) s where s->>'kind' = 'video' and s->>'videoId' = p_film)
  );
end;
$$;

-- Tylko dla Bartka: stan wszystkich kont klasy (panel Zadania domowe).
create or replace function public.portal_stan_klasy(p_klasa text)
returns table (uczen_id uuid, xp int, tygodnie int, skrzynki_otwarte int, ostatnio timestamptz)
language plpgsql stable security definer set search_path = public
as $$
begin
  if auth.role() <> 'authenticated' then
    raise exception 'Tylko dla nauczyciela';
  end if;
  return query
    select u.id, x.xp, x.tygodnie,
      (select count(*)::int from public.portal_skrzynki s where s.uczen_id = u.id),
      (select max(w.created_at) from public.dyktando_wyniki w where w.uczen_id = u.id)
    from public.dyktando_uczniowie u
    cross join lateral public.portal_xp(u.id) x
    where u.class_id = p_klasa and u.aktywny;
end;
$$;

revoke all on function public.portal_xp(uuid) from public, anon, authenticated;
revoke all on function public.portal_stan_klasy(text) from public, anon;
grant execute on function public.portal_stan_klasy(text) to authenticated;
revoke all on function public.portal_postep(uuid, text) from public;
revoke all on function public.portal_otworz_skrzynke(uuid, text) from public;
revoke all on function public.portal_lekcje(uuid, text) from public;
revoke all on function public.portal_film_dozwolony(uuid, text, text) from public;
grant execute on function public.portal_postep(uuid, text) to anon, authenticated;
grant execute on function public.portal_otworz_skrzynke(uuid, text) to anon, authenticated;
grant execute on function public.portal_lekcje(uuid, text) to anon, authenticated;
grant execute on function public.portal_film_dozwolony(uuid, text, text) to anon, authenticated, service_role;
