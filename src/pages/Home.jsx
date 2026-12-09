import { Link, useTitle } from "../router.jsx";
import { Row, Ext, ProjectCard, ArrowRight } from "../components.jsx";
import { links, education, experience, skills } from "../data/site.js";
import { projects, featuredSlugs, getProject } from "../data/projects.js";

export default function Home() {
  useTitle("Rishi Gorai — Software engineer");
  const featured = featuredSlugs.map(getProject);

  return (
    <>
      <section className="intro">
        <h1 className="intro-name enter" style={{ "--d": "60ms" }}>Rishi Gorai</h1>
        <p className="intro-role enter" style={{ "--d": "120ms" }}>
          Software engineer · Computer Science, Rutgers Honors College, class of 2029
        </p>
        <p className="intro-lede enter" style={{ "--d": "170ms" }}>
          I build software with AI inside it. I did two AI internships in 2025, at
          Elevate Health and ideaHelix, and now I’m building my own iPhone and
          Apple Watch apps.
        </p>
        <p className="status enter" style={{ "--d": "230ms" }}>
          <span className="status-dot" aria-hidden="true" />
          Open to software and AI internships · Montville, NJ
        </p>
        <ul className="intro-links enter" style={{ "--d": "270ms" }}>
          <li><a className="link" href={`mailto:${links.email}`}>Email</a></li>
          <li><Ext href={links.linkedin}>LinkedIn</Ext></li>
          <li><Ext href={links.github}>GitHub</Ext></li>
          <li><a className="link" href={links.resume}>Résumé</a></li>
        </ul>
      </section>

      {/* Projects are the evidence, so they leave the label column and
          take the full width. */}
      <section className="showcase" id="projects">
        <div className="showcase-head">
          <h2 className="showcase-title">Projects</h2>
          <Link to="/projects" className="more">
            All {projects.length} projects
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
        <div className="showcase-list">
          {featured.map((p, i) => (
            <ProjectCard project={p} highlighted={i === 0} key={p.slug} />
          ))}
        </div>
      </section>

      <Row id="experience" label="Experience">
        <ol className="xp-list">
          {experience.map((x) => (
            <li className="xp" key={x.co}>
              <div className="item-head">
                <h3>
                  {x.role}, <span className="co">{x.co}</span>
                </h3>
                <span className="date">{x.when}</span>
              </div>
              <ul className="bullets">
                {x.bullets.map((b, i) => <li key={i}>{b}</li>)}
              </ul>
              {x.project && (
                <Link to={`/projects/${x.project}`} className="more">
                  {getProject(x.project).name}
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              )}
            </li>
          ))}
        </ol>
      </Row>

      <Row id="education" label="Education & skills">
        <div className="item-head">
          <h3>{education.school}</h3>
          <span className="date">{education.when}</span>
        </div>
        <p className="sub">{education.degree}</p>
        <dl className="facts">
          <div><dt>GPA</dt><dd className="num">{education.gpa}</dd></div>
          <div><dt>Coursework</dt><dd>{education.coursework.join(", ")}</dd></div>
        </dl>
        <dl className="facts facts-skills" id="skills">
          {skills.map((s) => (
            <div key={s.cat}>
              <dt>{s.cat}</dt>
              <dd>{s.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Row>

      <Row id="contact" label="Contact">
        <p className="cta">Looking for a software or AI intern?</p>
        <p className="sub">Email is the best way to reach me.</p>
        <a className="mail" href={`mailto:${links.email}`}>
          {links.email}
          <ArrowRight size={16} aria-hidden="true" />
        </a>
      </Row>
    </>
  );
}
