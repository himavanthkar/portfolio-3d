import { useEffect, useMemo, useRef, useState } from "react";
import { content } from "../content.js";
import { playerState, touchInput } from "../state.js";

const isTouch = typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;

/* ------------------------------ section panels ---------------------------- */
function SectionPanel({ b }) {
  if (!b) return null;
  let inner = null;
  if (b.section === "about") {
    inner = (
      <>
        <h2>About</h2>
        {content.about.body.slice(0, 2).map((p, i) => <p key={i}>{p}</p>)}
        <div className="chips">
          {content.about.facts.map((f) => (
            <span className="chip" key={f.label}><b>{f.label}:</b> {f.value}</span>
          ))}
        </div>
      </>
    );
  } else if (b.section === "experience") {
    const e = content.experience[b.expIndex];
    inner = (
      <>
        <div className="pill">{e.period}</div>
        <h2>{e.role}</h2>
        <div className="sub">{e.org} · {e.meta}</div>
        <ul>{e.points.map((p, i) => <li key={i}>{p}</li>)}</ul>
      </>
    );
  } else if (b.section === "project") {
    const p = content.projects[b.projIndex];
    inner = (
      <>
        {p.award && <div className="pill">{p.award}</div>}
        <h2>{p.title}</h2>
        <p>{p.blurb}</p>
        <div className="chips">{p.tech.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
        {p.url && p.url !== "#" && (
          <a className="btn" href={p.url} target="_blank" rel="noopener">View on GitHub →</a>
        )}
      </>
    );
  } else if (b.section === "skills") {
    inner = (
      <>
        <h2>Skills</h2>
        {content.skills.map((g) => (
          <div className="skill-row" key={g.group}>
            <div className="skill-label">{g.group}</div>
            <div className="chips">{g.items.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
          </div>
        ))}
      </>
    );
  } else if (b.section === "awards") {
    inner = (
      <>
        <h2>Trophy shelf</h2>
        <div className="award-list">
          {content.awards.map((a) => (
            <div className="award" key={a.title}>
              <span className="medal">★</span>
              <div><b>{a.title}</b><div className="sub">{a.sub}</div></div>
            </div>
          ))}
        </div>
      </>
    );
  } else if (b.section === "contact") {
    inner = (
      <>
        <h2>Let's build something</h2>
        <p>Have a role, an idea, or just want to talk shop?</p>
        <a className="mailto" href={`mailto:${content.email}`}>{content.email}</a>
        <div className="chips" style={{ marginTop: "1rem" }}>
          {content.links.filter((l) => l.url && l.url !== "#").map((l) => (
            <a className="btn" key={l.label} href={l.url} target="_blank" rel="noopener">{l.label}</a>
          ))}
        </div>
      </>
    );
  }
  return <aside className="rw-panel" key={b.id}>{inner}</aside>;
}

/* -------------------------------- minimap --------------------------------- */
function Minimap({ buildings, tick }) {
  const b = useMemo(() => {
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (const bl of buildings) {
      minX = Math.min(minX, bl.x); maxX = Math.max(maxX, bl.x);
      minZ = Math.min(minZ, bl.z); maxZ = Math.max(maxZ, bl.z);
    }
    const pad = 16;
    return { minX: minX - pad, maxX: maxX + pad, minZ: minZ - pad, maxZ: maxZ + pad };
  }, [buildings]);

  const W = 150, H = 150;
  const sx = (x) => ((x - b.minX) / (b.maxX - b.minX)) * W;
  const sz = (z) => ((z - b.minZ) / (b.maxZ - b.minZ)) * H;
  const px = sx(playerState.x), pz = sz(playerState.z);
  const focused = playerState.focusedSection;

  return (
    <svg className="rw-minimap" width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <rect x="0" y="0" width={W} height={H} rx="10" fill="rgba(20,40,60,0.55)" />
      {buildings.map((bl) => (
        <rect key={bl.id} x={sx(bl.x) - 4} y={sz(bl.z) - 4} width="8" height="8" rx="2"
          fill={focused === bl.id ? "#ffd23a" : "#8fd0ff"} />
      ))}
      <g transform={`translate(${px} ${pz}) rotate(${(-playerState.yaw * 180) / Math.PI})`}>
        <polygon points="0,-6 4,5 -4,5" fill="#fff" stroke="#0a95e8" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

/* --------------------------------- HUD ------------------------------------ */
export default function HUD({ city }) {
  const buildings = city.buildings;
  const byId = useMemo(() => Object.fromEntries(buildings.map((b) => [b.id, b])), [buildings]);
  const [focusedId, setFocusedId] = useState(null);
  const [mode, setMode] = useState(playerState.mode);
  const [inside, setInside] = useState(null);
  const [started, setStarted] = useState(false);
  const [, setTick] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    const id = setInterval(() => {
      setFocusedId(playerState.focusedSection);
      setMode(playerState.mode);
      setInside(playerState.inside);
      if (!startedRef.current && (playerState.locked || touchInput.driving)) {
        startedRef.current = true;
        setStarted(true);
      }
      setTick((t) => (t + 1) % 100000);
    }, 90);
    return () => clearInterval(id);
  }, []);

  const toggleView = () => { playerState.mode = playerState.mode === "third" ? "first" : "third"; setMode(playerState.mode); };

  return (
    <div className="rw-hud">
      <header className="rw-top">
        <div className="rw-brand">
          {content.name}<span className="dot">.</span>
          <div className="rw-role">{content.role}</div>
        </div>
        <div className="rw-tools">
          <div className="rw-tool-row">
            <button className="rw-btn ghost" onClick={() => { window.location.hash = "all"; }}>View everything ↗</button>
            <button className="rw-btn" onClick={toggleView}>{mode === "third" ? "1st-person" : "3rd-person"} (V)</button>
          </div>
          <Minimap buildings={buildings} />
        </div>
      </header>

      <SectionPanel b={focusedId ? byId[focusedId] : null} />

      {inside && (
        <div className="rw-inside">🏠 Inside <b>{byId[inside]?.sign}</b> — walk out the door to leave</div>
      )}

      {!started && (
        <div className="rw-intro">
          <div className="rw-intro-card">
            <div className="rw-intro-emoji">🏙️</div>
            <h1>Walk through my portfolio</h1>
            <p>Every building is a part of my résumé. Walk up to one to read it.</p>
            <div className="rw-keys">
              {isTouch ? (
                <span>Joystick to move · drag to look</span>
              ) : (
                <span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> walk · <b>drag</b> to look · <kbd>Shift</kbd> sprint · <kbd>V</kbd> view</span>
              )}
            </div>
            <div className="rw-intro-cta">{isTouch ? "Move the joystick to begin" : "Press W or drag to begin"}</div>
          </div>
        </div>
      )}

      {started && !isTouch && (
        <div className="rw-hint">
          <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> walk &nbsp;·&nbsp; <b>drag</b> to look &nbsp;·&nbsp; <kbd>Shift</kbd> sprint &nbsp;·&nbsp; <kbd>Space</kbd> jump &nbsp;·&nbsp; <kbd>V</kbd> toggle view
        </div>
      )}
    </div>
  );
}
