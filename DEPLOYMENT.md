# LearnSphere AI — Free-Tier Deployment & Setup Guide

LearnSphere AI is designed to run entirely on free and open-source technologies with zero mandatory paid subscriptions.

## Architecture Overview

- **Frontend**: React 19 + Vite + TypeScript + Tailwind CSS + Three.js (`@react-three/fiber` & `@react-three/drei`) + Dexie.js (IndexedDB) + `i18next`.
- **Narration**: Browser Web Speech API (`SpeechSynthesis`) with sentence-level synchronized subtitles in English and Hindi.
- **Backend / Serverless AI Proxy**:
  - **Local / Full-Stack Node**: `server.ts` (Express + `@google/genai` on `/api/generate-lesson` and `/api/health`).
  - **Cloudflare Pages + Functions**: `functions/api/generate-lesson.ts` and `functions/api/health.ts` (free-tier Pages Functions).

## Environment Variables

Set the following secret on your server or Cloudflare Pages dashboard (never prefix it with `VITE_` or expose it in frontend code):

- `GEMINI_API_KEY` — Gemini API key used server-side by `/api/generate-lesson`.

## Free-Tier Quota & Safeguards

1. **Built-in Interactive Lessons Always Work Offline**: All 18 complete interactive lessons ("How an LLM Works", "How ChatGPT Works", "How AI Agents Work", "How RAG Works", "How GPS Works", "How the Internet Works", "How Satellites Communicate", "How a CPU Works", "How Gravity & Orbits Work", and more) run locally without any API key.
2. **Server Rate Limiting**: `/api/generate-lesson` enforces an 8-second cooldown between requests and a sliding window of 6 requests per minute per IP.
3. **Structured Output & Template Safety**: Responses are validated with Zod (`src/schemas/lessonSchema.ts`) and restricted strictly to approved 2D/3D visual templates (`src/visual-templates/registry/templateRegistry.ts`). Arbitrary HTML, JS, or 3D code from AI output is never executed.
4. **Quota Exhaustion Handling**: If the free AI quota is exhausted (`429`), the UI displays a graceful message and lets the user continue exploring built-in and saved lessons.

## Deploying to Cloudflare Pages (Free Tier)

1. Deploy as **Cloudflare Pages** (not a plain static-only Worker), so the `functions/` directory automatically serves `/api/generate-lesson` and `/api/health`:
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
2. Add `GEMINI_API_KEY` in **Cloudflare Dashboard > Workers & Pages > [Your Pages Project] > Settings > Variables and Secrets**:
   - Variable name: `GEMINI_API_KEY` (do **not** prefix with `VITE_`).
   - Add it as a **Secret** for **both Production and Preview** environments.
3. **Trigger a new deployment** (or click **Retry deployment** on your latest deployment) after saving `GEMINI_API_KEY`. Cloudflare Pages does not retroactively inject newly added secrets into already-built deployments.
4. Verify `/api/health` on your live site returns `{"ok":true,"runtime":"cloudflare-pages","aiConfigured":true}`.
