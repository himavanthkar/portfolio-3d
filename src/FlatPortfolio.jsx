import { useState, useEffect } from "react";
import { content } from "./content.js";

const BASE = import.meta.env.BASE_URL;
const RESUME_PDF = `${BASE}Himavanth_Karpurapu_Resume.pdf`;
const RESUME_FILE = "Himavanth_Karpurapu_Resume.pdf";
const OPEN_SOURCE_PAGE = `${BASE}open-source/`;
// Drop a photo named me.jpg into public/ and it appears automatically.
const PHOTO = `${BASE}me.jpg`;
// "Ask AI about me" lives at the site root (a Netlify Function). On static
// hosts (GitHub Pages) this 404s, so the widget simply stays hidden.
const AI_ENDPOINT = "/.netlify/functions/ask";

const reduceMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Typewriter effect for the hero name, with a reduced-motion fallback.
function useTypewriter(text, speed = 80) {
  const [out, setOut] = useState(reduceMotion() ? text : "");
  const [done, setDone] = useState(reduceMotion());
  useEffect(() => {
    if (reduceMotion()) {
      setOut(text);
      setDone(true);
      return;
    }
    setOut("");
    setDone(false);
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setOut(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(id);
        setDone(true);
      }
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);
  return [out, done];
}

// Derive, from the real content, where a skill actually shows up.
function whereUsed(skill) {
  const s = skill.toLowerCase();
  const proj = content.projects
    .filter((p) => p.tech.some((t) => t.toLowerCase() === s) || p.blurb.toLowerCase().includes(s))
    .map((p) => p.title);
  const exp = content.experience
    .filter((e) => (e.points.join(" ") + " " + (e.meta || "")).toLowerCase().includes(s))
    .map((e) => e.org);
  return [...new Set([...proj, ...exp])];
}

const LEVEL_RANK = { Advanced: 3, Proficient: 2, Familiar: 1 };

// Chat panel that answers from the resume via the Netlify Function.
// Rendered only when the parent's health check says a provider is configured.
function AskAISection() {
  const first = content.firstName || content.name;
  const [q, setQ] = useState("");
  const [log, setLog] = useState([]);
  const [busy, setBusy] = useState(false);

  const suggestions = [
    `What is ${first} working on right now?`,
    "Which projects are the strongest?",
    "What AI and agent tools does he use?",
    "What awards has he won?",
  ];

  async function ask(question) {
    const text = (question || "").trim();
    if (!text || busy) return;
    setQ("");
    setLog((l) => [...l, { role: "you", text }]);
    setBusy(true);
    try {
      const r = await fetch(AI_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: text }),
      });
      const j = await r.json().catch(() => ({}));
      const answer =
        r.ok && j.answer ? j.answer : j.message || "Sorry, something went wrong. Please try again.";
      setLog((l) => [...l, { role: "ai", text: answer }]);
    } catch {
      setLog((l) => [...l, { role: "ai", text: "Sorry, I could not reach the assistant just now." }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="flat-sec flat-ask" id="ask">
      <h2>Ask AI about me</h2>
      <p className="flat-skills-hint">
        A small assistant that answers from my résumé. Ask about my work, projects, or skills.
      </p>
      <div className="ask-log" aria-live="polite">
        {log.length === 0 && (
          <div className="ask-suggest">
            {suggestions.map((s) => (
              <button type="button" className="chip chip-btn" key={s} onClick={() => ask(s)} disabled={busy}>
                {s}
              </button>
            ))}
          </div>
        )}
        {log.map((m, i) => (
          <div className={"ask-msg ask-" + m.role} key={i}>
            <span className="ask-who">{m.role === "you" ? "You" : "AI"}</span>
            <p>{m.text}</p>
          </div>
        ))}
        {busy && (
          <div className="ask-msg ask-ai">
            <span className="ask-who">AI</span>
            <p className="ask-typing">Thinking…</p>
          </div>
        )}
      </div>
      <form className="ask-form" onSubmit={(e) => { e.preventDefault(); ask(q); }}>
        <input
          className="ask-input"
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={`Ask anything about ${first}…`}
          maxLength={500}
          aria-label={`Ask AI about ${first}`}
          disabled={busy}
        />
        <button className="btn" type="submit" disabled={busy || !q.trim()}>Ask</button>
      </form>
      <p className="ask-foot">Answers are AI-generated from public résumé info and may be imperfect.</p>
    </section>
  );
}

export default function FlatPortfolio() {
  const [typed, typedDone] = useTypewriter(content.name);
  const [skill, setSkill] = useState(null);
  const [photoOk, setPhotoOk] = useState(true);
  const [aiOn, setAiOn] = useState(false);

  // Show the "Ask AI" widget only if the backend reports a provider is set.
  useEffect(() => {
    let alive = true;
    fetch(AI_ENDPOINT, { method: "GET" })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => { if (alive && j && j.configured) setAiOn(true); })
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  const articles = content.articles.filter((a) => a.url && a.url !== "#");
  const levels = content.skillLevels || {};

  const scrollTo = (id) => (e) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth", block: "start" });
  };

  return (
    <div className="flat">
      <div className="flat-topbar">
        <a className="flat-back" href="#roblox">Go to the 3D (Roblox) version →</a>
        <a className="flat-download" href={RESUME_PDF} download={RESUME_FILE}>Download PDF</a>
      </div>

      <header className="flat-hero">
        <div className="flat-hero-head">
          {photoOk ? (
            <img className="flat-avatar" src={PHOTO} alt={content.name} onError={() => setPhotoOk(false)} />
          ) : (
            <div className="flat-avatar flat-avatar-ph" aria-hidden="true">HK</div>
          )}
          <div className="flat-hero-id">
            <h1 className="flat-name" aria-label={content.name}>
              <span aria-hidden="true">{typed}</span>
              {!typedDone && <span className="type-caret" aria-hidden="true"></span>}
              <span className="dot">.</span>
            </h1>
            <div className="flat-role">{content.role}</div>
          </div>
        </div>
        <p className="flat-tagline">{content.tagline}</p>
        <div className="flat-links">
          <a className="btn" href={RESUME_PDF} download={RESUME_FILE}>Download résumé (PDF)</a>
          {content.calendly && (
            <a className="btn" href={content.calendly} target="_blank" rel="noopener">☕ Book a coffee chat →</a>
          )}
          <a className="btn ghost" href={OPEN_SOURCE_PAGE}>Open source work →</a>
          {articles.length > 0 && (
            <a className="btn ghost" href="#writing" onClick={scrollTo("writing")}>Articles →</a>
          )}
          {aiOn && (
            <a className="btn ghost" href="#ask" onClick={scrollTo("ask")}>Ask AI →</a>
          )}
          <a className="btn ghost" href={`mailto:${content.email}`}>{content.email}</a>
          {content.links.filter((l) => l.url && l.url !== "#").map((l) => (
            <a className="btn ghost" key={l.label} href={l.url} target="_blank" rel="noopener">{l.label}</a>
          ))}
        </div>
      </header>

      {aiOn && <AskAISection />}

      <section className="flat-sec">
        <h2>About</h2>
        <div className="flat-about">
          <div>{content.about.body.map((p, i) => <p key={i}>{p}</p>)}</div>
          <div className="flat-facts">
            {content.about.facts.map((f) => (
              <div className="fact" key={f.label}><div className="label">{f.label}</div><div className="value">{f.value}</div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="flat-sec">
        <h2>Recognition</h2>
        <div className="flat-awards">
          {content.awards.map((a) => (
            <div className="award" key={a.title}><span className="medal">★</span><div><b>{a.title}</b><div className="sub">{a.sub}</div></div></div>
          ))}
        </div>
      </section>

      <section className="flat-sec">
        <h2>Experience</h2>
        <div className="flat-exp">
          {content.experience.map((e) => (
            <div className="exp" key={e.org + e.role}>
              <div className="exp-head"><h3>{e.role} · {e.org}</h3><span>{e.period}</span></div>
              <div className="sub">{e.meta}</div>
              <ul>{e.points.map((p, i) => <li key={i}>{p}</li>)}</ul>
              {e.link && (
                <a
                  className="go"
                  href={e.link.startsWith("http") ? e.link : BASE + e.link}
                  target={e.link.startsWith("http") ? "_blank" : undefined}
                  rel="noopener"
                >{e.linkLabel || "View →"}</a>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="flat-sec">
        <h2>Selected work</h2>
        <p className="flat-skills-hint">Tap a project to open the full story, the numbers, and links.</p>
        <div className="flat-projects">
          {content.projects.map((p) => (
            <details className="project" key={p.title}>
              <summary className="project-head">
                <span className="project-head-main">
                  {p.award && <span className="pill">{p.award}</span>}
                  <h3>{p.title}</h3>
                  {p.one && <span className="project-one">{p.one}</span>}
                </span>
                <span className="project-toggle" aria-hidden="true"></span>
              </summary>
              <div className="project-body">
                <p>{p.blurb}</p>
                {p.highlights && p.highlights.length > 0 && (
                  <ul className="project-highlights">
                    {p.highlights.map((h, i) => <li key={i}>{h}</li>)}
                  </ul>
                )}
                <div className="chips">{p.tech.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
                <div className="project-links">
                  {p.url && p.url !== "#" && <a className="go" href={p.url} target="_blank" rel="noopener">GitHub →</a>}
                  {(p.links || []).filter((l) => l.url && l.url !== "#").map((l) => (
                    <a className="go" key={l.url} href={l.url} target="_blank" rel="noopener">{l.label} →</a>
                  ))}
                </div>
              </div>
            </details>
          ))}
        </div>
      </section>

      {articles.length > 0 && (
        <section className="flat-sec" id="writing">
          <h2>Writing</h2>
          <div className="flat-writing">
            {articles.map((a) => (
              <article className="article" key={a.title}>
                <a className="article-title" href={a.url} target="_blank" rel="noopener">{a.title}</a>
                <p>{a.blurb}</p>
                <a className="go" href={a.url} target="_blank" rel="noopener">Read →</a>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="flat-sec">
        <h2>Toolbox</h2>
        <p className="flat-skills-hint">Tap a skill to see how I rate it and where I have used it.</p>
        <div className="flat-skills">
          {content.skills.map((g) => (
            <div className="skill-group" key={g.group}>
              <div className="skill-label">{g.group}</div>
              <div className="chips">
                {g.items.map((t) => (
                  <button
                    type="button"
                    className={"chip chip-btn" + (skill === t ? " chip-on" : "")}
                    key={t}
                    aria-pressed={skill === t}
                    onClick={() => setSkill(skill === t ? null : t)}
                  >{t}</button>
                ))}
              </div>
            </div>
          ))}
        </div>
        {skill && (() => {
          const lv = levels[skill] || "Proficient";
          const rank = LEVEL_RANK[lv] || 2;
          const where = whereUsed(skill);
          const note = (content.skillNotes || {})[skill];
          return (
            <div className="skill-detail" role="status" aria-live="polite">
              <button className="skill-detail-x" aria-label="Close" onClick={() => setSkill(null)}>×</button>
              <div className="skill-detail-head">
                <b>{skill}</b>
                <span className="skill-level">
                  <span className="dots" aria-hidden="true">
                    {[1, 2, 3].map((i) => <i key={i} className={i <= rank ? "on" : ""}></i>)}
                  </span>
                  {lv}
                </span>
              </div>
              {note && <p className="skill-note">{note}</p>}
              {where.length > 0 && (
                <div className="skill-where">Used in: {where.join(", ")}</div>
              )}
            </div>
          );
        })()}
      </section>

      <section className="flat-sec flat-contact">
        <h2>Let's build something<span className="dot">.</span></h2>
        <p>Have a role, an idea, or just want to talk shop? My inbox is open, or grab a time to chat over coffee.</p>
        <a className="mailto" href={`mailto:${content.email}`}>{content.email}</a>
        <div style={{ marginTop: "1.25rem", display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
          {content.calendly && (
            <a className="btn" href={content.calendly} target="_blank" rel="noopener">☕ Book a coffee chat →</a>
          )}
          <a className="btn ghost" href="#roblox">Explore it as a 3D (Roblox) world instead →</a>
        </div>
      </section>

      <footer className="flat-footer">© {new Date().getFullYear()} {content.name} · Built with React Three Fiber</footer>
    </div>
  );
}
