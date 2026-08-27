# portfolio-3d

Himavanth Karpurapu's personal portfolio, built as an explorable **Roblox-style 3D
world** with **Three.js** + **Vite**. A bright, blocky town (green studded baseplate,
a Noob avatar on a spawn pad, colorful buildings, trees, floating coins, drifting
clouds) that the camera glides over as you scroll, with your resume content in
chunky, readable panels on top.

## Preview

![Spawn point — the Noob avatar on the baseplate, with the town behind](screenshots/world-hero.jpg)

![Main street — the camera flying over the blocky town as you scroll](screenshots/world-town.jpg)

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL (default http://localhost:5173).

## Make it yours

Edit **one file**: [`src/content.js`](src/content.js). Your name, role, tagline,
projects, skills, and links all live there. Save and the page hot-reloads.

## Structure

| File | What it does |
| --- | --- |
| `src/content.js` | All the text/data. **Edit this.** |
| `src/scene.js`   | The Three.js Roblox-style world (avatar, buildings, camera). |
| `src/main.js`    | Builds the DOM from `content.js` and wires scroll/mouse. |
| `src/style.css`  | Dark theme, layout, typography. |
| `index.html`     | Shell, fonts, canvas. |

## Build for deploy

```bash
npm run build
```

Outputs a static site to `dist/` — drop it on Netlify, Vercel, GitHub Pages, or any static host.

## Notes

- Respects `prefers-reduced-motion` (fewer particles, calmer camera).
- Pauses the render loop when the tab is hidden.
- Pixel ratio is capped at 2 for performance.
