import { useEffect, useState } from "react";
import { ArrowUpRight, ArrowRight, ArrowLeft } from "lucide-react";
import { Link } from "./router.jsx";
import { links } from "./data/site.js";
import { ProjectFigure } from "./figures.jsx";

export function Header({ path }) {
  const onProjects = path.startsWith("/projects");
  return (
    <header className="top">
      <Link to="/" className="wordmark">Rishi Gorai</Link>
      <nav className="nav" aria-label="Primary">
        <Link to="/projects" aria-current={onProjects ? "page" : undefined}>Projects</Link>
        <Link to="/#experience" className="nav-wide">Experience</Link>
        <Link to="/#contact">Contact</Link>
        <a className="pill" href={links.resume}>Résumé</a>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <span>© 2026 Rishi Gorai</span>
      <span className="foot-links">
        <Ext href={`mailto:${links.email}`}>Email</Ext>
        <Ext href={links.linkedin}>LinkedIn</Ext>
        <Ext href={links.github}>GitHub</Ext>
      </span>
    </footer>
  );
}

export function Row({ id, label, children }) {
  return (
    <section className="row" id={id}>
      <h2 className="row-label">{label}</h2>
      <div className="row-body">{children}</div>
    </section>
  );
}

export function Ext({ href, children, className = "" }) {
  const external = href.startsWith("http");
  return (
    <a
      className={`link ${className}`}
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

/* One tag per project. Unfinished work gets a quiet neutral tag; the
   accent is kept for proof, like an app or code anyone can open. */
export function ProjectTag({ project, large = false }) {
  const size = large ? " badge-lg" : "";
  if (project.live) return <span className={`badge badge-good${size}`}>Live</span>;
  if (project.status) return <span className={`badge${size}`}>{project.status}</span>;
  if (project.repo) return <span className={`badge badge-good${size}`}>Public repo</span>;
  return null;
}

/* Project row. Links to the project's own page. */
export function ProjectCard({ project, highlighted = false, headingLevel = 3 }) {
  const Title = `h${headingLevel}`;
  return (
    <Link to={`/projects/${project.slug}`} className={`card ${highlighted ? "feat" : ""}`}>
      <div className="card-body">
        <div className="card-head">
          <Title className="card-title">{project.name}</Title>
          <ProjectTag project={project} />
          <ArrowRight className="card-arrow" size={16} aria-hidden="true" />
        </div>
        <p className="card-tag">{project.kind} · {project.origin}</p>
        <p className="card-desc">{project.summary}</p>
        <p className="stack">{project.stack.join(" · ")}</p>
      </div>
      <div className="card-fig">
        <ProjectFigure slug={project.slug} compact />
      </div>
    </Link>
  );
}

/* Step diagram: numbered stages joined by a thin connector. */
export function Flow({ steps, note }) {
  return (
    <>
      <ol className="flow">
        {steps.map((s, i) => (
          <li className="flow-step" key={s.title}>
            <span className="flow-num" aria-hidden="true">{i + 1}</span>
            <div>
              <h3 className="flow-title">{s.title}</h3>
              <p className="flow-detail">{s.detail}</p>
            </div>
          </li>
        ))}
      </ol>
      {note && <p className="flow-note">{note}</p>}
    </>
  );
}

export function Points({ items }) {
  return (
    <dl className="points">
      {items.map((p) => (
        <div key={p.title}>
          <dt>{p.title}</dt>
          <dd>{p.detail}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Prose({ paragraphs }) {
  return (
    <div className="prose">
      {paragraphs.map((t, i) => <p key={i}>{t}</p>)}
    </div>
  );
}

/* Only show a demo video once the file really exists, so a missing asset
   never leaves an empty frame on the page. */
export function DemoVideo({ video }) {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    if (!video) return;
    let alive = true;
    fetch(video.mp4, { method: "HEAD" })
      .then((r) => alive && setOk(r.ok && (r.headers.get("content-type") || "").startsWith("video")))
      .catch(() => {});
    return () => { alive = false; };
  }, [video]);
  if (!video || !ok) return null;
  return (
    <div className="demo">
      <video autoPlay loop muted playsInline poster={video.poster}>
        <source src={video.webm} type="video/webm" />
        <source src={video.mp4} type="video/mp4" />
      </video>
    </div>
  );
}

export { ArrowUpRight, ArrowRight, ArrowLeft };
