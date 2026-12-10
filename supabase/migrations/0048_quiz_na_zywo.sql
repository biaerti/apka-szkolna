-- Quiz na zywo (jak Kahoot): nauczyciel prowadzi gre na projektorze, uczniowie
-- odpowiadaja na telefonach pod szkola.klippi.pl/gra (PIN albo kod QR + nick).
--
-- Bez danych osobowych: gracz to tylko nick w jednej grze. Stare gry kasuje apka
-- nauczyciela przy otwieraniu nowej (gra zyje jeden dzien).
--
-- W bazie sa tylko PUBLICZNE tresci pytan (bez poprawnych odpowiedzi). Punkty
-- liczy apka nauczyciela po zamknieciu pytania (src/lib/gra.ts), odpowiedzi
-- otwarte ocenia AI (api/gra-ocen.ts), a nauczyciel moze to poprawic.
-- Uczen nie ma dostepu do tabel - tylko trzy funkcje: dolacz, stan, odpowiedz.

create table if not exists public.gra_sesje (
  id uuid primary key default gen_random_uuid(),
  kod text not null unique,
  tytul text not null,
  zestaw text not null,
  pytania jsonb not null,
  nr int not null default -1,
  faza text not null default 'lobby' check (faza in ('lobby', 'pytanie', 'ocena', 'wyniki', 'koniec')),
  pytanie_od timestamptz,
  utworzona timestamptz not null default now()
);

create table if not exists public.gra_gracze (
  id uuid primary key default gen_random_uuid(),
  sesja uuid not null references public.gra_sesje(id) on delete cascade,
  nick text not null,
  token uuid not null default gen_random_uuid(),
  dolaczyl timestamptz not null default now()
);
create unique index if not exists gra_gracze_nick_idx on public.gra_gracze (sesja, lower(nick));

create table if not exists public.gra_odpowiedzi (
  id uuid primary key default gen_random_uuid(),
  sesja uuid not null references public.gra_sesje(id) on delete cascade,
  gracz uuid not null references public.gra_gracze(id) on delete cascade,
  nr int not null,
  odpowiedz jsonb not null,
  ms int not null,
  punkty int,
  ocena jsonb,
  unique (gracz, nr)
);
create index if not exists gra_odpowiedzi_sesja_idx on public.gra_odpowiedzi (sesja, nr);

alter table public.gra_sesje enable row level security;
alter table public.gra_gracze enable row level security;
alter table public.gra_odpowiedzi enable row level security;

drop policy if exists "authenticated full access" on public.gra_sesje;
create policy "authenticated full access" on public.gra_sesje
  for all to authenticated using (true) with check (true);
drop policy if exists "authenticated full access" on public.gra_gracze;
create policy "authenticated full access" on public.gra_gracze
  for all to authenticated using (true) with check (true);
drop policy if exists "authenticated full access" on public.gra_odpowiedzi;
create policy "authenticated full access" on public.gra_odpowiedzi
  for all to authenticated using (true) with check (true);

-- Czas startu pytania zawsze z zegara bazy (telefony i projektor maja rozne zegary).
create or replace function public.gra_sesje_start()
returns trigger language plpgsql as $$
begin
  if new.faza = 'pytanie' and (old.faza is distinct from 'pytanie' or new.nr is distinct from old.nr) then
    new.pytanie_od := now();
  end if;
  return new;
end $$;

drop trigger if exists gra_sesje_start on public.gra_sesje;
create trigger gra_sesje_start before update on public.gra_sesje
  for each row execute function public.gra_sesje_start();

create or replace function public.gra_dolacz(p_kod text, p_nick text)
returns table (gracz uuid, token uuid)
language plpgsql security definer set search_path = public
as $$
declare
  s public.gra_sesje;
  n text := regexp_replace(trim(coalesce(p_nick, '')), '\s+', ' ', 'g');
  v_id uuid;
  v_token uuid;
begin
  select * into s from public.gra_sesje
  where kod = trim(p_kod) and faza <> 'koniec' and utworzona > now() - interval '1 day';
  if not found then
    raise exception 'Nie ma takiej gry' using errcode = 'P0002';
  end if;
  if char_length(n) < 2 or char_length(n) > 16 then
    raise exception 'Nick ma mieć od 2 do 16 znaków' using errcode = '22023';
  end if;
  if (select count(*) from public.gra_gracze g where g.sesja = s.id) >= 60 then
    raise exception 'Gra jest pełna' using errcode = '53400';
  end if;
  if exists (select 1 from public.gra_gracze g where g.sesja = s.id and lower(g.nick) = lower(n)) then
    raise exception 'Ten nick jest już zajęty' using errcode = '23505';
  end if;
  insert into public.gra_gracze as gg (sesja, nick) values (s.id, n)
    returning gg.id, gg.token into v_id, v_token;
  gracz := v_id;
  token := v_token;
  return next;
end $$;

-- Stan gry dla telefonu ucznia. Telefon pyta co ok. 1,5 s - odpowiedz jest malutka.
create or replace function public.gra_stan(p_gracz uuid, p_token uuid)
returns jsonb
language plpgsql stable security definer set search_path = public
as $$
declare
  g public.gra_gracze;
  s public.gra_sesje;
  p jsonb;
  o public.gra_odpowiedzi;
  suma int;
  miejsce int;
  graczy int;
  zostalo int;
begin
  select * into g from public.gra_gracze where id = p_gracz and token = p_token;
  if not found then
    return jsonb_build_object('faza', 'brak');
  end if;
  select * into s from public.gra_sesje where id = g.sesja;

  if s.nr >= 0 and s.faza in ('pytanie', 'ocena', 'wyniki') then
    p := s.pytania -> s.nr;
  end if;
  if s.faza = 'pytanie' and s.pytanie_od is not null then
    zostalo := greatest(0, coalesce((p ->> 'czas')::int, 20) * 1000
      - (extract(epoch from (now() - s.pytanie_od)) * 1000)::int);
  end if;
  if s.nr >= 0 then
    select * into o from public.gra_odpowiedzi where gracz = g.id and nr = s.nr;
  end if;

  select coalesce(sum(punkty), 0) into suma from public.gra_odpowiedzi where gracz = g.id;
  select count(*) into graczy from public.gra_gracze where sesja = s.id;
  select 1 + count(*) into miejsce from (
    select gg.id, coalesce(sum(od.punkty), 0) as pkt
    from public.gra_gracze gg left join public.gra_odpowiedzi od on od.gracz = gg.id
    where gg.sesja = s.id group by gg.id
  ) t where t.pkt > suma;

  return jsonb_build_object(
    'faza', s.faza,
    'nr', s.nr,
    'liczba', jsonb_array_length(s.pytania),
    'tytul', s.tytul,
    'nick', g.nick,
    'pytanie', p,
    'zostalo_ms', zostalo,
    'odpowiedzial', o.id is not null,
    'wynik', case when s.faza in ('wyniki', 'koniec') and o.id is not null
      then jsonb_build_object('punkty', o.punkty, 'ocena', o.ocena) end,
    'suma', suma,
    'miejsce', miejsce,
    'graczy', graczy
  );
end $$;

create or replace function public.gra_odpowiedz(p_gracz uuid, p_token uuid, p_nr int, p_odpowiedz jsonb)
returns boolean
language plpgsql security definer set search_path = public
as $$
declare
  g public.gra_gracze;
  s public.gra_sesje;
  ms int;
  czas int;
begin
  select * into g from public.gra_gracze where id = p_gracz and token = p_token;
  if not found then return false; end if;
  select * into s from public.gra_sesje where id = g.sesja;
  if s.faza <> 'pytanie' or s.nr <> p_nr or s.pytanie_od is null then return false; end if;
  if octet_length(p_odpowiedz::text) > 2000 then return false; end if;
  czas := coalesce((s.pytania -> s.nr ->> 'czas')::int, 20);
  ms := (extract(epoch from (now() - s.pytanie_od)) * 1000)::int;
  -- 2 s zapasu na wolny internet
  if ms > czas * 1000 + 2000 then return false; end if;
  insert into public.gra_odpowiedzi (sesja, gracz, nr, odpowiedz, ms)
  values (s.id, g.id, p_nr, p_odpowiedz, least(ms, czas * 1000))
  on conflict (gracz, nr) do nothing;
  return true;
end $$;

revoke all on function public.gra_dolacz(text, text) from public;
revoke all on function public.gra_stan(uuid, uuid) from public;
revoke all on function public.gra_odpowiedz(uuid, uuid, int, jsonb) from public;
grant execute on function public.gra_dolacz(text, text) to anon, authenticated;
grant execute on function public.gra_stan(uuid, uuid) to anon, authenticated;
grant execute on function public.gra_odpowiedz(uuid, uuid, int, jsonb) to anon, authenticated;
