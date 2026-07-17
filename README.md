# deekshak.site — portfolio

Personal portfolio for **Deekshak SS** — AI implementation, multi-agent systems, and production automation.

| | |
|---|---|
| **Live** | [deekshak.site](https://deekshak.site) |
| **Flagship app** | [app.deekshak.site](https://app.deekshak.site) |
| **Author** | Deekshak SS |

---

## What’s on the site

- **Hero** — employer-hire positioning (AI implementation / orchestration)  
- **Proof** — Business OS case study + live demo  
- **Work** — snapshot cards (n8n canvases + product UI) and **explained** shadow systems  
- **Stack / process / contact**

Design system: dark glass UI, Inter + Instrument Serif, neon brand accents (see `DESIGN-SYSTEM.md`).

## Stack

- TanStack Start / Vite + React  
- Motion animations  
- Deployed on **Vercel**  
- Assets under `public/projects/` (PNG snapshots)

## Local dev

```powershell
cd portfolio-site   # or site/
npm install
npm run dev
```

## Deploy

```powershell
npx vercel --prod --yes
```

## Project data

Canonical project list and GitHub links: `src/lib/projects.ts` and `src/lib/links.ts`.

## License

Portfolio content and original code © Deekshak SS.  
n8n workflow screenshots are of free public community templates used as portfolio orchestration proof.
