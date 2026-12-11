# LearnSphere AI — Free-Tier Deployment & Setup Guide

LearnSphere AI is designed to run entirely on free and open-source technologies with zero mandatory paid subscriptions.

## Architecture Overview

- **Frontend**: React 19 + Vite + TypeScript + Tailwind CSS + Three.js (`@react-three/fiber` & `@react-three/drei`) + Dexie.js (IndexedDB) + `i18next`.
- **Narration**: Browser Web Speech API (`SpeechSynthesis`) with sentence-level synchronized subtitles in English and Hindi.
- **Backend / Serverless AI Proxy**:
  - **Local / Full-Stack Node**: `server.ts` (Express + `@google/genai` on `/api/generate-lesson`).
  - **Cloudflare Pages + Functions**: `functions/api/generate-lesson.ts` (free-tier Pages Function).

## Environment Variables

Set the following secret on your server or Cloudflare Pages dashboard (never expose it in frontend `VITE_*` variables):

- `GEMINI_API_KEY` — Gemini API key used server-side by `/api/generate-lesson`.

## Free-Tier Quota & Safeguards

1. **Built-in Demo Lessons Always Work Offline**: All 6 complete interactive lessons ("How GPS Works", "How ChatGPT Works", "How the Internet Works", "How Satellites Communicate", "How a CPU Works", "How Gravity & Orbits Work") run locally without any API key.
2. **Server Rate Limiting**: `/api/generate-lesson` enforces an 8-second cooldown between requests and a sliding window of 6 requests per minute per IP.
3. **Structured Output & Template Safety**: Responses are validated with Zod (`src/schemas/lessonSchema.ts`) and restricted strictly to approved 2D/3D visual templates (`src/visual-templates/registry/templateRegistry.ts`). Arbitrary HTML, JS, or 3D code from AI output is never executed.
4. **Quota Exhaustion Handling**: If the free AI quota is exhausted (`429`), the UI displays a graceful message and lets the user continue exploring built-in and saved lessons.

## Deploying to Cloudflare Pages (Free Tier)

1. Build the static frontend:
   ```bash
   npm run build
   ```
2. Deploy `dist/` and `functions/` via Wrangler or Git integration on Cloudflare Pages:
   - Build command: `npm run build`
   - Build output directory: `dist`
3. Add `GEMINI_API_KEY` under **Cloudflare Pages > Settings > Environment variables** (encrypted secret).
