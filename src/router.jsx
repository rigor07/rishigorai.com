import { useEffect, useState } from "react";

/* A tiny pathname router. The site has a handful of pages, so this keeps
   it dependency-free. On Vercel, vercel.json rewrites every path to
   index.html so deep links and refreshes work. */

const EVENT = "routechange";

export function navigate(to) {
  const url = new URL(to, window.location.origin);
  const samePage = url.pathname === window.location.pathname;
  window.history.pushState({}, "", url.pathname + url.hash);
  window.dispatchEvent(new Event(EVENT));
  scrollAfterNavigate(url.hash, samePage);
}

function scrollAfterNavigate(hash, samePage) {
  requestAnimationFrame(() => {
    const el = hash && document.getElementById(hash.slice(1));
    // A new page starts at the top instantly; only same-page jumps glide.
    if (el) el.scrollIntoView({ behavior: samePage ? "smooth" : "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  });
}

export function useRoute() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const update = () => setPath(window.location.pathname);
    window.addEventListener(EVENT, update);
    window.addEventListener("popstate", update);
    return () => {
      window.removeEventListener(EVENT, update);
      window.removeEventListener("popstate", update);
    };
  }, []);

  // A deep link with a hash (e.g. /#experience) scrolls once the page renders.
  useEffect(() => {
    if (window.location.hash) scrollAfterNavigate(window.location.hash, false);
  }, []);

  return path.replace(/\/+$/, "") || "/";
}

/* Internal link: plain <a> for accessibility and middle-click, client-side
   navigation for an ordinary left click. */
export function Link({ to, children, ...rest }) {
  function onClick(e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(to);
  }
  return (
    <a href={to} onClick={onClick} {...rest}>
      {children}
    </a>
  );
}

export function useTitle(title) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
