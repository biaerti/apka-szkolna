// Funkcja serverless Vercel: AI ocenia odpowiedzi otwarte w quizie na zywo
// (src/lib/graOcena.ts). Klucz OpenRouter tylko po stronie serwera, wolac moze
// tylko zalogowany nauczyciel. Ten sam endpoint w dev obsluguje vite.config.ts.
// Importy z .js - patrz komentarz w api/wazne-info-pull.ts.

import { handleOcenaRequest } from '../src/lib/graOcena.js';

interface VercelRequestLike {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
}
interface VercelResponseLike {
  status(code: number): VercelResponseLike;
  json(body: unknown): void;
}

export const config = { maxDuration: 60 };

export default async function handler(req: VercelRequestLike, res: VercelResponseLike) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Tylko POST' });
    return;
  }
  const auth = req.headers.authorization;
  const { status, body } = await handleOcenaRequest(Array.isArray(auth) ? auth[0] : auth, req.body, process.env);
  res.status(status).json(body);
}
