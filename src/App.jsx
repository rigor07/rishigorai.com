import { useRoute } from "./router.jsx";
import { Header, Footer } from "./components.jsx";
import Home from "./pages/Home.jsx";
import Projects from "./pages/Projects.jsx";
import Project from "./pages/Project.jsx";
import NotFound from "./pages/NotFound.jsx";

function page(path) {
  if (path === "/") return <Home />;
  if (path === "/projects") return <Projects />;
  const m = path.match(/^\/projects\/([\w-]+)$/);
  if (m) return <Project slug={m[1]} key={m[1]} />;
  return <NotFound />;
}

export default function App() {
  const path = useRoute();
  return (
    <div className="page">
      <a className="skip" href="#main">Skip to content</a>
      <Header path={path} />
      <main id="main">{page(path)}</main>
      <Footer />
    </div>
  );
}
