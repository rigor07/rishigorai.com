import { useTitle } from "../router.jsx";
import { ProjectCard } from "../components.jsx";
import { orderedProjects as projects } from "../data/projects.js";

export default function Projects() {
  useTitle("Projects — Rishi Gorai");

  return (
    <>
      <section className="page-head">
        <h1 className="page-title enter" style={{ "--d": "40ms" }}>Projects</h1>
        <p className="page-lede enter" style={{ "--d": "100ms" }}>
          Apps, models and agents I’ve built, including prototypes and work
          in progress.
        </p>
      </section>

      <section className="showcase showcase-index" aria-label="All projects">
        <div className="showcase-list">
          {projects.map((p) => (
            <ProjectCard project={p} key={p.slug} headingLevel={2} />
          ))}
        </div>
      </section>
    </>
  );
}
