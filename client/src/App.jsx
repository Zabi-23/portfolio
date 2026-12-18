import { useEffect, useState } from "react";
import { FiArrowUpRight, FiDownload, FiGithub, FiLinkedin, FiMail, FiMenu, FiX, FiArrowUp } from "react-icons/fi";
import { SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiNodedotjs, SiDotnet, SiMongodb, SiDocker, SiTailwindcss, SiPostgresql } from "react-icons/si";
import { links, projects, skills, copy } from "./content.js";
import "./App.css";

const uses = [
  [SiReact, "React"], [SiNextdotjs, "Next.js"], [SiTypescript, "TypeScript"], [SiJavascript, "JavaScript"],
  [SiNodedotjs, "Node.js"], [SiDotnet, ".NET"], [SiMongodb, "MongoDB"], [SiPostgresql, "PostgreSQL"],
  [SiDocker, "Docker"], [SiTailwindcss, "Tailwind"],
];

function ChartCover() {
  const bars = [38, 62, 46, 84, 58, 72, 96];
  return (
    <svg viewBox="0 0 400 260" role="img" aria-label="Illustration av ett stapeldiagram" className="cover-svg">
      <rect width="400" height="260" fill="#16244A" />
      <g stroke="#2C3C6E" strokeWidth="1">
        {[60, 105, 150, 195].map((y) => <line key={y} x1="28" x2="372" y1={y} y2={y} />)}
      </g>
      {bars.map((h, i) => (
        <rect key={i} x={44 + i * 47} y={215 - h * 1.5} width="28" height={h * 1.5} rx="6" fill={i === 6 ? "#7C93FF" : "#3B5BFF"} opacity={i === 6 ? 1 : 0.75} />
      ))}
      <polyline fill="none" stroke="#FFC857" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
        points="58,150 105,118 152,134 199,82 246,110 293,92 340,60" />
      <circle cx="340" cy="60" r="6" fill="#FFC857" />
    </svg>
  );
}

function GarageCover() {
  const taken = [1, 4, 6, 9, 10];
  return (
    <svg viewBox="0 0 400 260" role="img" aria-label="Illustration av ett parkeringsgarage" className="cover-svg">
      <rect width="400" height="260" fill="#1B2B58" />
      <rect x="28" y="110" width="344" height="40" fill="#13204A" />
      <g stroke="#7C93FF" strokeWidth="2" strokeDasharray="10 9" opacity=".6"><line x1="40" x2="360" y1="130" y2="130" /></g>
      {Array.from({ length: 6 }).map((_, i) => (
        <g key={"t" + i}>
          <rect x={36 + i * 56} y="28" width="48" height="72" rx="6" fill="none" stroke="#4A63B8" strokeWidth="2" />
          {taken.includes(i) && <rect x={44 + i * 56} y="42" width="32" height="48" rx="9" fill="#3B5BFF" />}
        </g>
      ))}
      {Array.from({ length: 6 }).map((_, i) => (
        <g key={"b" + i}>
          <rect x={36 + i * 56} y="160" width="48" height="72" rx="6" fill="none" stroke="#4A63B8" strokeWidth="2" />
          {[0, 3, 5].includes(i) && <rect x={44 + i * 56} y="174" width="32" height="48" rx="9" fill={i === 3 ? "#FFC857" : "#3B5BFF"} />}
        </g>
      ))}
    </svg>
  );
}

function KanbanCover() {
  const cols = [["Backlog", [1, 2]], ["Ready", [1]], ["In Progress", [2]], ["In Review", [1]], ["Done", [2, 1]]];
  return (
    <svg viewBox="0 0 400 260" role="img" aria-label="Illustration av en projekttavla" className="cover-svg">
      <rect width="400" height="260" fill="#1B2B58" />
      {cols.map(([name, cards], i) => (
        <g key={name} transform={`translate(${18 + i * 75} 28)`}>
          <rect width="67" height="204" rx="10" fill="#13204A" />
          <text x="8" y="22" fontSize="9.5" fontWeight="600" fill="#A9B4D4" fontFamily="system-ui, sans-serif">{name}</text>
          {cards.map((h, j) => (
            <rect key={j} x="7" y={34 + j * 62} width="53" height={h === 2 ? 52 : 40} rx="7" fill={name === "Done" ? "#7C93FF" : name === "In Progress" ? "#FFC857" : "#3B5BFF"} opacity={name === "Backlog" ? 0.55 : 0.9} />
          ))}
        </g>
      ))}
    </svg>
  );
}

function BookCover() {
  return (
    <svg viewBox="0 0 400 260" role="img" aria-label="Illustration av en bok med citat" className="cover-svg">
      <rect width="400" height="260" fill="#16244A" />
      <path d="M200 48 C165 34 120 34 82 48 V208 C120 194 165 194 200 208 Z" fill="#1F3170" stroke="#4A63B8" strokeWidth="2" />
      <path d="M200 48 C235 34 280 34 318 48 V208 C280 194 235 194 200 208 Z" fill="#2A3F8C" stroke="#4A63B8" strokeWidth="2" />
      <g fill="#7C93FF"><rect x="104" y="80" width="72" height="8" rx="4" /><rect x="104" y="100" width="60" height="8" rx="4" opacity=".6" /><rect x="104" y="120" width="68" height="8" rx="4" opacity=".6" /></g>
      <text x="226" y="122" fontSize="64" fontWeight="700" fill="#FFC857" fontFamily="Georgia, serif">“</text>
      <g fill="#A9B4D4"><rect x="226" y="136" width="62" height="7" rx="3.5" /><rect x="226" y="154" width="48" height="7" rx="3.5" opacity=".7" /></g>
    </svg>
  );
}

function Cover({ p }) {
  if (p.cover === "image") {
    return (
      <div className="browser">
        <div className="browser-bar"><i /><i /><i /></div>
        <img src={p.image} alt={`Skärmbild av ${p.title}`} loading="lazy" />
      </div>
    );
  }
  return <div className="illus">{p.cover === "chart" ? <ChartCover /> : p.cover === "kanban" ? <KanbanCover /> : p.cover === "book" ? <BookCover /> : <GarageCover />}</div>;
}

export default function App() {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem("lang") || "sv"; } catch { return "sv"; }
  });
  const [open, setOpen] = useState(false);
  const t = copy[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem("lang", lang); } catch { /* ignore */ }
  }, [lang]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <a className="skip" href="#main">Hoppa till innehållet</a>
      <header className="top">
        <div className="wrap top-in">
          <a className="brand" href="#top" aria-label="Zabi Sideqi">
            <span className="mark">ZS</span><span className="brand-name">Zabi Sideqi</span>
          </a>
          <nav className={"nav" + (open ? " open" : "")} aria-label="Huvudmeny">
            {t.nav.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
          </nav>
          <div className="top-actions">
            <button className="lang" onClick={() => setLang(lang === "sv" ? "en" : "sv")} aria-label={t.lang}>
              <span className={lang === "sv" ? "on" : ""}>SV</span><span className={lang === "en" ? "on" : ""}>EN</span>
            </button>
            <a className="btn btn-dark btn-sm cv-btn" href={links.cv} target="_blank" rel="noreferrer"><FiDownload /> {t.cv}</a>
            <button className="burger" onClick={() => setOpen(!open)} aria-label={t.menu} aria-expanded={open}>{open ? <FiX /> : <FiMenu />}</button>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="status"><span className="dot" />{t.status}</p>
              <h1>{t.heroTitle.map((l, i) => <span key={i} className="h1-line">{l}</span>)}</h1>
              <p className="lead">{t.heroLead}</p>
              <div className="actions">
                <a className="btn btn-blue" href="#work">{t.ctaWork} <FiArrowUpRight /></a>
                <a className="btn btn-line" href="#contact">{t.ctaContact}</a>
              </div>
            </div>
            <div className="hero-visual">
              <div className="arch"><img src="/zabi.jpg" alt={t.portraitAlt} width="900" height="900" /></div>
              <div className="chip chip-a">{t.tag1}</div>
              <div className="chip chip-b"><FiGithub /> Zabi-Sideqi</div>
            </div>
          </div>
          <div className="wrap uses">
            <span className="uses-label">{t.usesLabel}</span>
            <ul>{uses.map(([Icon, name]) => <li key={name}><Icon aria-hidden="true" />{name}</li>)}</ul>
          </div>
        </section>

        <section className="work" id="work">
          <div className="wrap">
            <div className="sec-head">
              <h2>{t.workTitle}</h2>
              <div className="sec-side">
                <p>{t.workNote}</p>
                <a className="more" href={links.github} target="_blank" rel="noreferrer">{t.more} <FiArrowUpRight /></a>
              </div>
            </div>
            <div className="projects">
              {projects.map((p, i) => {
                const x = t.projectsText[p.id];
                return (
                  <article key={p.id} className={"project" + (i === 0 ? " project-main" : "") + (p.wide ? " project-wide" : "")}>
                    <Cover p={p} />
                    <div className="project-body">
                      <p className="project-type">{x.type}</p>
                      <h3>{p.title}</h3>
                      <p className="project-desc">{x.desc}</p>
                      <ul className="tags">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
                      <div className="project-links">
                        {p.live && <a className="btn btn-light btn-sm" href={p.live} target="_blank" rel="noreferrer">{t.live} <FiArrowUpRight /></a>}
                        <a className="btn btn-ghost btn-sm" href={p.repo} target="_blank" rel="noreferrer"><FiGithub /> {t.code}</a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="about" id="about">
          <div className="wrap about-grid">
            <h2>{t.aboutTitle}</h2>
            <div className="about-text">
              <p className="about-first">{t.about[0]}</p>
              {t.about.slice(1).map((a, i) => <p key={i}>{a}</p>)}
            </div>
            <aside className="facts">
              <h3>{t.factsTitle}</h3>
              <dl>{t.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            </aside>
          </div>
        </section>

        <section className="skills" id="skills">
          <div className="wrap">
            <div className="sec-head">
              <h2>{t.skillsTitle}</h2>
              <p>{t.skillsNote}</p>
            </div>
            <div className="skill-list">
              {skills.map((g) => (
                <div className="skill-row" key={g.id}>
                  <h3>{t.skillGroups[g.id]}</h3>
                  <ul>{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="path" id="path">
          <div className="wrap">
            <div className="sec-head"><h2>{t.pathTitle}</h2></div>
            <ol className="timeline">
              {t.path.map((s) => (
                <li key={s.when + s.title}>
                  <p className="when">{s.when}</p>
                  <div className="step">
                    <p className="kind">{s.kind}</p>
                    <h3>{s.title}</h3>
                    {s.place && <p className="place">{s.place}</p>}
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="wrap contact-in">
            <h2>{t.contactTitle}</h2>
            <p className="contact-text">{t.contactText}</p>
            <a className="mail" href={`mailto:${links.email}`}>{links.email}<FiArrowUpRight /></a>
            <div className="actions">
              <a className="btn btn-white" href={`mailto:${links.email}`}><FiMail /> {t.mail}</a>
              <a className="btn btn-outline" href={links.linkedin} target="_blank" rel="noreferrer"><FiLinkedin /> LinkedIn</a>
              <a className="btn btn-outline" href={links.github} target="_blank" rel="noreferrer"><FiGithub /> GitHub</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot-in">
          <span>© {new Date().getFullYear()} Zabi Sideqi · {t.footer}</span>
          <a href="#top"><FiArrowUp /> {t.top}</a>
        </div>
      </footer>
    </>
  );
}
