# portfolio-3d — Portfolio City

Himavanth Karpurapu's personal portfolio, built as a **walkable 3D city** with
**React Three Fiber** + **Three.js** + **Vite**. Every building is a part of the
résumé: walk up to one — or **step inside through the door** — and its content
appears. Steer a blocky avatar in third-person, or press **V** for first-person.
Colorful low-poly town: studded baseplate, beacons you navigate by, trees, coins,
real-time shadows. Prefer to skim? A **"view everything" page** (`#all`) lays the
whole résumé out at once.

## Preview

![The city from above — every building is a résumé section, marked by a light beacon](screenshots/city-aerial.jpg)

![Street level — steer the avatar up to a building to read that section](screenshots/city-street.jpg)

![A building's door — walk through it and the section is on the wall inside](screenshots/interior.jpg)

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL (default http://localhost:5173).

## Controls

| | |
| --- | --- |
| **Move** | `W` `A` `S` `D` / arrow keys |
| **Look** | click-drag anywhere (cursor stays visible — no pointer lock) |
| **Sprint / Jump** | `Shift` / `Space` |
| **Toggle 1st ⇄ 3rd person** | `V` |
| **Read a section** | walk up to a building — its panel opens automatically |
| **Go inside** | walk through the door; the camera drops to first-person, content is on the wall |
| **View everything** | the top-right button (or visit `#all`) opens a flat résumé page |
| **Mobile** | on-screen joystick to move, drag to look |

## Make it yours

Edit **one file**: [`src/content.js`](src/content.js) — name, role, experience,
projects, skills, awards, and links. The city layout (which building is which
section, positions, colors) lives in [`src/world.js`](src/world.js).

## Structure

| File | What it does |
| --- | --- |
| `src/content.js` | All the résumé text/data. **Edit this.** |
| `src/world.js` | Deterministic city layout: buildings, roads, trees, spawn. |
| `src/state.js` | Shared mutable player state (no re-renders in the loop). |
| `src/Scene.jsx` | The `<Canvas>` — lights, sky, and the world composition. |
| `src/components/Player.jsx` | First/third-person controller, WASD, collision. |
| `src/components/Avatar.jsx` | The Noob, with a walk cycle. |
| `src/components/Buildings.jsx` | Hollow, enterable rooms (walls + door), signs, beacons, wall posters. |
| `src/components/HUD.jsx` | Overlay: intro, minimap, view toggle, "view everything", section panels. |
| `src/components/MobileControls.jsx` | Touch joystick + drag-look. |
| `src/FlatPortfolio.jsx` | The `#all` "view everything" flat résumé page. |

## Build & deploy

```bash
npm run build
```

Outputs a static site to `dist/`. `vercel.json` is included for one-click Vercel deploys.

## Notes

- Third-person by default; first-person toggle (`V`). Auto third-person + joystick on touch.
- Collision uses a spatial hash so the avatar slides along walls.
- Real-time shadows; DPR capped for performance; render loop pauses when the tab is hidden.
