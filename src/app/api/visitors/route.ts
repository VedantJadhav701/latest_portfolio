// Visitor count for the footer. The browser only talks to this route, so
// visitors' addresses never reach the counter service.
const COUNTER = 'https://abacus.jasoncameron.dev';
const KEY = 'p96a365771af6633b05/visitors';
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|preview|curl|python|node/i;

async function read(action: 'get' | 'hit', headers: HeadersInit) {
  try {
    const res = await fetch(`${COUNTER}/${action}/${KEY}`, { cache: 'no-store', signal: AbortSignal.timeout(5000) });
    const { value } = await res.json();
    if (!res.ok || typeof value !== 'number') throw new Error(`Counter answered ${res.status}`);
    return Response.json({ count: value }, { headers });
  } catch {
    return Response.json({ count: null }, { status: 502, headers: { 'Cache-Control': 'no-store' } });
  }
}

export async function GET() {
  return read('get', { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=600' });
}

// A first visit. Bots, local runs and preview deployments get the count without adding to it.
export async function POST(request: Request) {
  const agent = request.headers.get('user-agent') ?? '';
  const counts = process.env.VERCEL_ENV === 'production' && agent !== '' && !BOT.test(agent);
  return read(counts ? 'hit' : 'get', { 'Cache-Control': 'no-store' });
}
