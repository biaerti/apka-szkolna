// Film lekcji dla ucznia w portalu (/uczen). Filmy leza w prywatnym buckecie
// "filmiki" (odczyt tylko dla zalogowanego nauczyciela), a uczen nie ma konta
// Supabase - loguje sie haslem z kartki. Ta funkcja sprawdza haslo i to, ze
// klasa ucznia miala lekcje z tym filmem (portal_film_dozwolony, migracja 0049),
// i dopiero wtedy podpisuje adres mp4 kluczem serwisowym.
// verify_jwt = false: funkcja sama sprawdza haslo ucznia.

import { createClient } from 'npm:@supabase/supabase-js@2';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const odpowiedz = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return odpowiedz(405, { error: 'Tylko POST' });

  let dane: { id?: unknown; haslo?: unknown; film?: unknown };
  try {
    dane = await req.json();
  } catch {
    return odpowiedz(400, { error: 'Złe dane' });
  }
  const { id, haslo, film } = dane;
  if (typeof id !== 'string' || typeof haslo !== 'string' || typeof film !== 'string' || !/^[a-z0-9-]{1,80}$/.test(film)) {
    return odpowiedz(400, { error: 'Złe dane' });
  }

  const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  const { data: wolno, error } = await sb.rpc('portal_film_dozwolony', { p_id: id, p_haslo: haslo, p_film: film });
  if (error) return odpowiedz(500, { error: 'Baza nie odpowiada' });
  if (!wolno) return odpowiedz(403, { error: 'Nie ma takiego filmu w twoich lekcjach' });

  const { data, error: blad } = await sb.storage.from('filmiki').createSignedUrl(`${film}.mp4`, 4 * 60 * 60);
  if (blad || !data) return odpowiedz(404, { error: 'Brak filmu w chmurze' });
  return odpowiedz(200, { url: data.signedUrl });
});
