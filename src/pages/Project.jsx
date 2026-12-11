import { Link, useTitle } from "../router.jsx";
import { Row, Ext, Flow, Points, Prose, DemoVideo, ProjectCard, ProjectTag, ArrowLeft, ArrowUpRight } from "../components.jsx";
import { ProjectFigure } from "../figures.jsx";
import { orderedProjects as projects, getProject } from "../data/projects.js";
import NotFound from "./NotFound.jsx";

export default function Project({ slug }) {
  const project = getProject(slug);
  useTitle(project ? `${project.name} — Rishi Gorai` : "Not found — Rishi Gorai");
  if (!project) return <NotFound />;

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  return (
    <article>
      <section className="page-head">
        <Link to="/projects" className="back enter" style={{ "--d": "0ms" }}>
          <ArrowLeft size={14} aria-hidden="true" />
          All projects
        </Link>
        <h1 className="page-title enter" style={{ "--d": "50ms" }}>
          {project.name}
          <ProjectTag project={project} large />
        </h1>
        <p className="page-lede enter" style={{ "--d": "110ms" }}>{project.tagline}</p>
        <dl className="facts page-facts enter" style={{ "--d": "160ms" }}>
          <div><dt>Type</dt><dd>{project.kind}</dd></div>
          <div><dt>Context</dt><dd>{project.origin}</dd></div>
          <div><dt>Built with</dt><dd>{project.stack.join(", ")}</dd></div>
          {project.live && (
            <div><dt>Try it</dt><dd><Ext href={project.live} className="link-accent">
                {project.live.replace("https://", "")}
                <ArrowUpRight size={14} aria-hidden="true" />
              </Ext></dd></div>
          )}
          {project.repo && (
            <div><dt>Code</dt><dd><Ext href={project.repo} className="link-accent">
                {project.repo.replace("https://", "")}
                <ArrowUpRight size={14} aria-hidden="true" />
              </Ext></dd></div>
          )}
        </dl>
        <figure className="figure enter" style={{ "--d": "220ms" }}>
          <ProjectFigure slug={project.slug} />
        </figure>
      </section>

      <DemoVideo video={project.video} />

      {project.sections.map((s) => (
        <Row label={s.label} key={s.label}>
          {s.text && <Prose paragraphs={s.text} />}
          {s.flow && <Flow steps={s.flow} note={s.note} />}
          {s.list && <Points items={s.list} />}
        </Row>
      ))}

      <Row label="Next project">
        <ProjectCard project={next} />
      </Row>
    </article>
  );
}
