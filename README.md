# Anubhav Singh — Portfolio

A dark, premium developer portfolio — gradient accents, glass pill nav, a ⌘K
command palette, and an AI assistant that answers questions about my work.

> Built with the Next.js App Router, React 19, TypeScript and Tailwind CSS v4.
> The résumé is available in-app via the Hero → **Resume** button.

## Tech stack

| Area       | Choice                                             |
| ---------- | -------------------------------------------------- |
| Framework  | [Next.js 16](https://nextjs.org) (App Router)      |
| Language   | TypeScript 5                                       |
| UI         | React 19                                           |
| Styling    | Tailwind CSS v4                                     |
| State      | Zustand                                            |
| AI backend | [Groq](https://console.groq.com) (OpenAI-compatible) |
| Hosting    | Vercel                                             |

## Features

- Fixed glass pill navbar with a persisted dark/light theme toggle
- **AI assistant** — a chatbot (Groq-powered) that answers questions about my
  experience, with a built-in rule-based fallback so it works without an API key
- **Résumé modal** — the Hero *Resume* button opens an in-page PDF preview with
  download and open-in-new-tab actions (no separate page)
- ⌘K / Ctrl+K command palette: jump to sections, copy email, open links
- Theme-colour customizer, scroll progress bar, orbit rings, availability badge
- Alternating experience timeline with glowing markers
- Count-up stats and animated skill bars (IntersectionObserver, no libraries)
- Project grid with browser-mockup thumbnails and a macOS-style overview modal
- Contact form that opens a pre-filled email (no backend needed)
- SEO-ready: metadata, sitemap, robots, and an OpenGraph image
- Accessible: skip link, focus rings, focus-trapped modals, `prefers-reduced-motion`

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. Requires Node.js ≥ 20.9.

### Environment variables

The AI assistant is optional. Without a key the chatbot falls back to
rule-based answers, so nothing breaks.

| Variable        | Required | Description                                              |
| --------------- | -------- | -------------------------------------------------------- |
| `GROQ_API_KEY`  | No       | Enables live AI answers ([get one free](https://console.groq.com)) |
| `GROQ_MODEL`    | No       | Override the model (defaults to `openai/gpt-oss-20b`)    |

Create a `.env.local` file in the project root to enable live AI answers:

```bash
GROQ_API_KEY=your_key_here
```

## Project structure

```
src/
  app/            App Router pages, layout, metadata, API routes
    api/chat/     Groq-backed assistant endpoint
  components/     Sections (Hero, Projects, …) and UI primitives
  lib/data.ts     Single source of truth for all site content
public/           Images, project shots, and resume.pdf
```

All content lives in [`src/lib/data.ts`](src/lib/data.ts) — edit once, and it
updates everywhere (including the AI assistant's context).

## Deploy

Import the repo into [Vercel](https://vercel.com), add `GROQ_API_KEY` under
**Settings → Environment Variables** (optional), and deploy. Every push to
`main` ships automatically.
