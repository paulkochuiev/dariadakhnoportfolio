# Daria Dakhno — portfolio

Personal design portfolio. Vite + React + TypeScript, CSS Modules, no UI framework.

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # vitest
npm run build    # tsc -b && vite build
npm run lint     # oxlint
```

## Structure

| Path | What's there |
|---|---|
| `src/pages/` | The two routes: `MePage` (`/`) and `ProjectsPage` (`/projects`) |
| `src/components/` | One folder per component, each with its `.module.css` |
| `src/data/` | All copy and content — edit here, not in components |
| `src/hooks/useDialog.ts` | Escape / focus-trap / scroll-lock shared by both overlays |
| `src/types.ts` | Shapes for the data files |

Content lives in `src/data/`: `profile.ts` (bio, skills, personal chips, contacts),
`work.ts` (the six company cards), `projects.ts` (featured projects + mosaic),
`skillMap.ts` (the skill-map modal).

## Images

Most image slots are still placeholders. `ImageSlot` renders a real `<img>` when the
data entry has a `src`, and a labelled grey box when it doesn't — so adding a real
image is a one-line change in the relevant data file:

```ts
{ label: 'selzy cover', src: '/selzy-cover.jpg' }   // drop the file in public/
```

Real assets so far: `public/portrait.jpg`, `public/growe-logo.png`,
`public/Daria_Dakhno_Senior_Graphic_Marketing_Designer.pdf`.

The CV saves under its own filename, which the browser takes from the URL path —
so renaming the file in `public/` changes what visitors get on disk.

The four hero hover-reveal tiles (`profile.heroTiles`) show animated gradient
placeholders until each gets a `src` pointing at a real GIF.

## Design reference

Built from the handoff in `design_handoff_portfolio/` — `Daria Dakhno.dc.html` is the
authoritative source for spacing, type and colour values. Note the bundled
`standalone.html` is an older revision (it shows the Growe card with two placeholder
slots; the current design has one slot holding the real logo).

## Deploying

This is a client-side SPA using `BrowserRouter`, so the host must rewrite unknown
paths to `index.html` — otherwise a direct hit or refresh on `/projects` 404s.
`vite dev` and `vite preview` already do this locally; `vercel.json` handles it on
Vercel. On any other host you need the equivalent rewrite rule.

Vercel auto-detects the Vite preset — build `npm run build`, output `dist`.
