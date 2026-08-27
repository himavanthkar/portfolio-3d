import "./style.css";
import { content } from "./content.js";
import { createScene } from "./scene.js";

/* -------------------------------------------------------------------------- */
/*  Build the page from content.js                                            */
/* -------------------------------------------------------------------------- */
const app = document.getElementById("app");
const esc = (s) => String(s).replace(/[&<>"]/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

document.querySelector("[data-brand]").textContent = content.firstName || content.name.split(" ")[0];
document.title = `${content.name} — Portfolio`;

const factsHtml = content.about.facts.map((f) => `
  <div class="fact"><div class="label">${esc(f.label)}</div><div class="value">${esc(f.value)}</div></div>`).join("");

const awardsHtml = content.awards.map((a) => `
  <div class="award reveal">
    <div class="medal">★</div>
    <div><div class="a-title">${esc(a.title)}</div><div class="a-sub">${esc(a.sub)}</div></div>
  </div>`).join("");

const expHtml = content.experience.map((e) => `
  <div class="exp reveal">
    <div class="exp-head">
      <h3>${esc(e.role)} <span>· ${esc(e.org)}</span></h3>
      <div class="exp-period">${esc(e.period)}</div>
    </div>
    <div class="exp-meta">${esc(e.meta)}</div>
    <ul>${e.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
  </div>`).join("");

const projectsHtml = content.projects.map((p) => `
  <article class="project reveal">
    ${p.award ? `<span class="award-pill">${esc(p.award)}</span>` : ""}
    <h3>${esc(p.title)}</h3>
    <p class="blurb">${esc(p.blurb)}</p>
    <div class="tags">${p.tech.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
    ${p.url && p.url !== "#"
      ? `<a class="go" href="${esc(p.url)}" target="_blank" rel="noopener">View on GitHub <span class="arrow">→</span></a>`
      : ""}
  </article>`).join("");

const skillsHtml = content.skills.map((g) => `
  <div class="skill-group">
    <h4>${esc(g.group)}</h4>
    <div class="chips">${g.items.map((it) => `<span class="chip">${esc(it)}</span>`).join("")}</div>
  </div>`).join("");

const linksHtml = content.links
  .filter((l) => l.url && l.url !== "#")
  .map((l) => `<a class="btn btn-ghost" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`)
  .join("");

app.innerHTML = `
  <section id="hero"><a id="top"></a>
    <div class="wrap">
      <div class="hero-card reveal">
        <div class="hero-kicker"><span class="dot"></span> Open to New Grad &amp; internship roles</div>
        <h1 class="hero-title">${esc(content.name)}<span class="accent">.</span></h1>
        <div class="hero-role">${esc(content.role)}</div>
        <p class="hero-tagline">${esc(content.tagline)}</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#work">See my work</a>
          <a class="btn btn-ghost" href="#contact">Get in touch</a>
        </div>
      </div>
    </div>
  </section>

  <section id="about">
    <div class="wrap"><div class="panel reveal">
      <div class="sec-head"><div class="eyebrow">About</div><h2>Hey, I'm ${esc(content.firstName)}</h2></div>
      <div class="about-grid">
        <div class="about-body">${content.about.body.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
        <div class="facts">${factsHtml}</div>
      </div>
    </div></div>
  </section>

  <section id="awards">
    <div class="wrap"><div class="panel reveal">
      <div class="sec-head"><div class="eyebrow">Recognition</div><h2>Trophy shelf</h2>
        <p>A run of hackathon wins, scholarships, and research recognition.</p></div>
      <div class="awards-grid">${awardsHtml}</div>
    </div></div>
  </section>

  <section id="experience">
    <div class="wrap"><div class="panel reveal">
      <div class="sec-head"><div class="eyebrow">Experience</div><h2>Where I've worked</h2></div>
      <div class="exp-list">${expHtml}</div>
    </div></div>
  </section>

  <section id="work">
    <div class="wrap"><div class="panel reveal">
      <div class="sec-head"><div class="eyebrow">Selected work</div><h2>Things I've built</h2>
        <p>Most of these started as a hackathon and turned into something real.</p></div>
      <div class="projects">${projectsHtml}</div>
    </div></div>
  </section>

  <section id="skills">
    <div class="wrap"><div class="panel reveal">
      <div class="sec-head"><div class="eyebrow">Toolbox</div><h2>Tools I reach for</h2></div>
      <div class="skills-grid">${skillsHtml}</div>
    </div></div>
  </section>

  <section id="contact">
    <div class="wrap"><div class="panel reveal">
      <h2 class="contact-title">Let's build something<span class="accent">.</span></h2>
      <p class="contact-sub">Have a role, an idea, or just want to talk shop? My inbox is open.</p>
      <div class="mailto"><a href="mailto:${esc(content.email)}">${esc(content.email)}</a></div>
      ${linksHtml ? `<div class="contact-links" style="margin-top:1.6rem">${linksHtml}</div>` : ""}
    </div></div>
  </section>

  <footer>© ${new Date().getFullYear()} ${esc(content.name)} · Built with Three.js</footer>
`;

/* -------------------------------------------------------------------------- */
/*  WebGL world + interaction wiring                                          */
/* -------------------------------------------------------------------------- */
const controller = createScene(document.getElementById("scene"));
window.__scene = controller; // handle for tooling / screenshot capture
const fill = document.getElementById("progress-fill");

let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? window.scrollY / max : 0;
    controller.setScroll(p);
    fill.style.width = (p * 100).toFixed(2) + "%";
    ticking = false;
  });
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

window.addEventListener("pointermove", (e) => {
  controller.setMouse(
    (e.clientX / window.innerWidth) * 2 - 1,
    (e.clientY / window.innerHeight) * 2 - 1
  );
}, { passive: true });

/* -------------------------------------------------------------------------- */
/*  Scroll reveal                                                             */
/* -------------------------------------------------------------------------- */
const io = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) { entry.target.classList.add("in-view"); io.unobserve(entry.target); }
  }
}, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
