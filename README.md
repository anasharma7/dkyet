# CORE//DUMP

A personal **worldview canvas**: Drudge Report–density headlines plus mixed media layers (article snippets, audio clips, Substack links, and notes). Think of the headline wire as the sketch and the media blocks as the paint.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> **Node:** Next.js 16 expects Node `>=20.9.0`. Upgrade if `npm run dev` fails on engine checks.

## Add your content

### 1. Edit seed data (version-controlled)

Edit [`src/data/canvas.json`](src/data/canvas.json). Item types:

| `type` | Use for |
|--------|---------|
| `headline` | Drudge-style wire links (title, url, source, category, pulse) |
| `snippet` | Quoted excerpt + attribution (+ optional source URL, your take) |
| `audio` | HTML5 audio (`src` URL to mp3/m4a) |
| `link` | Essays, Substacks, long reads |
| `note` | Freeform canvas notes |

Categories: `AI`, `DATA`, `SECURITY`, `SOCIETY`, `CYBER`, `OPINION`, `NEWS`, `ESSAY`, `REPORT`, `AUDIO`.

Pulse dots on headlines: `hot` | `cool` | `neutral`.

### 2. Add from the UI

Use the sidebar (**link**, **audio**, **snippet**, **note**). Items persist in **localStorage** for that browser. Terminal command `reset` restores seed data.

### 3. Audio files

Host clips on S3, Cloudflare R2, or drop files in `public/audio/` and set `src` to `/audio/your-clip.mp3`.

## Project structure

```
src/
  data/canvas.json      # seed canvas
  types/canvas.ts       # TypeScript models
  components/dashboard/ # UI modules
  hooks/useCanvas.ts    # local persistence
```

## Next steps (when you’re ready)

- Auth + private deploy (Vercel password protection or Clerk)
- Database (Postgres / Supabase) instead of JSON + localStorage
- RSS or manual ingest for headlines
- Waveform UI for audio (e.g. wavesurfer.js)

## Stack

Next.js App Router · TypeScript · Tailwind CSS v4
