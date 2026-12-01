import { Link, useTitle } from "../router.jsx";

export default function NotFound() {
  useTitle("Not found — Rishi Gorai");
  return (
    <section className="page-head">
      <h1 className="page-title">This page doesn’t exist</h1>
      <p className="page-lede">
        The link may be old. Try the <Link to="/" className="link">home page</Link> or{" "}
        <Link to="/projects" className="link">all projects</Link>.
      </p>
    </section>
  );
}
