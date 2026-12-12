/**
 * Cloudflare Pages Function health check endpoint: GET /api/health
 * Reports whether the Cloudflare Pages Function is active and GEMINI_API_KEY is bound.
 */
interface Env {
  GEMINI_API_KEY?: string;
  GOOGLE_API_KEY?: string;
}

export const onRequestGet = async (context: { env: Env }) => {
  const apiKey = (context.env?.GEMINI_API_KEY || context.env?.GOOGLE_API_KEY || '').trim();
  const aiConfigured = Boolean(apiKey && apiKey !== 'MY_GEMINI_API_KEY');

  return new Response(
    JSON.stringify({
      ok: true,
      runtime: 'cloudflare-pages',
      aiConfigured,
    }),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    },
  );
};
