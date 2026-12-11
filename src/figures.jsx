/* One diagram per project, drawn from what the project actually does.
   Full size sits in the project page header; `compact` is the same
   drawing without labels, used as the card thumbnail. All colour comes
   from the page tokens, so light and dark mode follow automatically. */

const W = 400;
const H = 220;

function Frame({ slug, compact, label, children }) {
  const a11y = compact
    ? { "aria-hidden": true, focusable: "false" }
    : { role: "img", "aria-label": label };
  return (
    <svg
      className={`fig ${compact ? "fig-compact" : "fig-full"}`}
      viewBox={`0 0 ${W} ${H}`}
      {...a11y}
    >
      <defs>
        <marker
          id={`ah-${slug}-${compact ? "c" : "f"}`}
          viewBox="0 0 8 8" refX="7" refY="4"
          markerWidth="7" markerHeight="7" orient="auto-start-reverse"
        >
          <path d="M1 1 L7 4 L1 7" className="fig-head" />
        </marker>
      </defs>
      {children}
    </svg>
  );
}

/* Thumbnails are too small for arrowheads to read; the lines carry the flow. */
const arrow = (slug, compact) => (compact ? undefined : `url(#ah-${slug}-f)`);

/* Labels drop out of the compact thumbnail. */
function useText(compact) {
  return compact ? () => null : (props) => <text {...props} />;
}

/* Loadout: a coach and a client edit one program. It's stored a week at a
   time, so the coach planning week 4 and the client logging week 3 both
   keep their changes. */
function Loadout({ compact }) {
  const T = useText(compact);
  const m = arrow("loadout", compact);
  const weeks = [1, 2, 3, 4];
  return (
    <Frame
      slug="loadout"
      compact={compact}
      label="A coach plans week 4 while a client logs week 3 of the same shared program. The program is stored one week at a time and merged per week, so both changes are kept. The client can only see this program."
    >
      <rect className="fig-node" x="16" y="40" width="96" height="44" rx="10" />
      <rect className="fig-node" x="16" y="136" width="96" height="44" rx="10" />
      <rect className="fig-band" x="168" y="28" width="216" height="164" rx="12" />
      {weeks.map((w, i) => (
        <rect
          key={w}
          className={w >= 3 ? "fig-node fig-node-accent" : "fig-node"}
          x={184 + i * 48} y="96" width="40" height="56" rx="6"
        />
      ))}
      <path className="fig-link" d="M112 62 C 240 62, 348 58, 348 92" markerEnd={m} />
      <path className="fig-link" d="M112 158 C 220 158, 300 180, 300 156" markerEnd={m} />

      <T className="fig-text" x="64" y="60" textAnchor="middle">Coach</T>
      <T className="fig-note" x="64" y="76" textAnchor="middle">plans week 4</T>
      <T className="fig-text" x="64" y="156" textAnchor="middle">Client</T>
      <T className="fig-note" x="64" y="172" textAnchor="middle">logs week 3</T>
      <T className="fig-note" x="16" y="204">sees only this program</T>
      <T className="fig-note fig-note-accent" x="276" y="50" textAnchor="middle">merged per week</T>
      {weeks.map((w, i) => (
        <T key={w} className="fig-text" x={204 + i * 48} y="129" textAnchor="middle">{"W" + w}</T>
      ))}
    </Frame>
  );
}

/* HeartWake: heart rate has to stay above the threshold for the whole
   window. A dip resets it; holding it stops the alarm. */
function HeartWake({ compact }) {
  const T = useText(compact);
  const hr =
    "M24 150 C 46 150, 52 148, 60 146 C 80 140, 100 84, 128 78 " +
    "C 145 74, 150 104, 166 106 C 182 108, 188 80, 204 72 " +
    "C 224 62, 240 70, 260 64 C 280 58, 300 68, 320 62 " +
    "C 340 58, 358 68, 376 72";
  return (
    <Frame
      slug="heartwake"
      compact={compact}
      label="Heart rate over time. The alarm rings, heart rate rises above the 80 BPM threshold, dips below it and resets, then stays above it for 10 seconds, and the alarm stops."
    >
      <defs>
        <clipPath id={`hold-${compact ? "c" : "f"}`}>
          <rect x="196" y="24" width="124" height="156" />
        </clipPath>
      </defs>
      <rect className="fig-band" x="196" y="24" width="124" height="156" />
      <line className="fig-axis" x1="24" y1="180" x2="376" y2="180" />
      <line className="fig-axis fig-dash" x1="60" y1="24" x2="60" y2="180" />
      <line className="fig-threshold" x1="24" y1="90" x2="376" y2="90" />
      <path className="fig-path fig-draw" d={hr} pathLength="1" />
      <path
        className="fig-path fig-path-accent fig-draw"
        d={hr} pathLength="1"
        clipPath={`url(#hold-${compact ? "c" : "f"})`}
      />
      <circle className="fig-dot" cx="320" cy="62" r="4" />

      <T className="fig-note fig-note-accent" x="258" y="42" textAnchor="middle">held 10 s</T>
      <T className="fig-note" x="376" y="106" textAnchor="end">threshold 80 BPM</T>
      <T className="fig-note" x="166" y="128" textAnchor="middle">dip resets</T>
      <T className="fig-note" x="60" y="200" textAnchor="middle">alarm rings</T>
      <T className="fig-note" x="320" y="200" textAnchor="middle">alarm stops</T>
    </Frame>
  );
}

/* Calorie tracker: the app never holds an API key. A Cloudflare Worker
   checks each request's shape before Claude sees it. */
function CalorieTracker({ compact }) {
  const T = useText(compact);
  const m = arrow("calorie-tracker", compact);
  return (
    <Frame
      slug="calorie-tracker"
      compact={compact}
      label="The iPhone app, which holds no API key, sends a request to a Cloudflare Worker that checks its shape, which forwards it to Claude. Claude's answer comes back as a draft entry you confirm. Your diary stays on the iPhone."
    >
      <rect className="fig-node" x="16" y="68" width="104" height="64" rx="10" />
      <rect className="fig-node fig-node-accent" x="148" y="68" width="104" height="64" rx="10" />
      <rect className="fig-node" x="280" y="68" width="104" height="64" rx="10" />

      <line className="fig-link" x1="120" y1="90" x2="146" y2="90" markerEnd={m} />
      <line className="fig-link" x1="252" y1="90" x2="278" y2="90" markerEnd={m} />
      <line className="fig-link fig-dash" x1="280" y1="112" x2="254" y2="112" markerEnd={m} />
      <line className="fig-link fig-dash" x1="148" y1="112" x2="122" y2="112" markerEnd={m} />

      <T className="fig-text" x="68" y="98" textAnchor="middle">iPhone app</T>
      <T className="fig-note" x="68" y="116" textAnchor="middle">no API key</T>
      <T className="fig-text" x="200" y="98" textAnchor="middle">Worker</T>
      <T className="fig-note fig-note-accent" x="200" y="116" textAnchor="middle">checks shape</T>
      <T className="fig-text" x="332" y="98" textAnchor="middle">Claude</T>
      <T className="fig-note" x="332" y="116" textAnchor="middle">drafts entry</T>

      <T className="fig-note" x="68" y="156" textAnchor="middle">diary stays here</T>
      <T className="fig-note" x="200" y="44" textAnchor="middle">only the photo or text you pick</T>
      <T className="fig-note" x="266" y="156" textAnchor="middle">draft comes back for you to confirm</T>
    </Frame>
  );
}

/* DermaScan: two models, two jobs. The classifier scores seven lesion
   types; Gemini only sees the prediction and explains it. */
function DermaScan({ compact }) {
  const T = useText(compact);
  const m = arrow("dermascan", compact);
  const scores = [6, 4, 10, 2, 12, 62, 4]; // an example output, not a result
  const base = 176;
  return (
    <Frame
      slug="dermascan"
      compact={compact}
      label="Example output: a vision model scores seven lesion types, with one at 62 percent. Only that prediction goes to Gemini, which writes a plain-language note that ends with a disclaimer."
    >
      <line className="fig-axis" x1="20" y1={base} x2="176" y2={base} />
      {scores.map((s, i) => {
        const h = s * 1.5;
        return (
          <rect
            key={i}
            className={i === 5 ? "fig-bar fig-bar-accent" : "fig-bar"}
            x={24 + i * 22} y={base - h} width="14" height={h} rx="2"
          />
        );
      })}
      <line className="fig-link" x1="186" y1="110" x2="246" y2="110" markerEnd={m} />
      <rect className="fig-node" x="250" y="78" width="130" height="64" rx="10" />

      <T className="fig-note" x="24" y="44">vision model</T>
      <T className="fig-note fig-note-accent" x="141" y="74" textAnchor="middle">62%</T>
      <T className="fig-note" x="24" y="198">7 lesion types, example</T>
      <T className="fig-note" x="216" y="100" textAnchor="middle">prediction</T>
      <T className="fig-text" x="315" y="106" textAnchor="middle">Gemini</T>
      <T className="fig-note" x="315" y="124" textAnchor="middle">explains it</T>
      <T className="fig-note" x="315" y="166" textAnchor="middle">never sees the image</T>
      <T className="fig-note" x="315" y="184" textAnchor="middle">ends with a disclaimer</T>
    </Frame>
  );
}

/* Browser agent: look at the screen, decide one action, act, repeat. */
function BrowserAgent({ compact }) {
  const T = useText(compact);
  const m = arrow("browser-agent", compact);
  const nodes = [
    { x: 200, y: 42, label: "Look", accent: false },
    { x: 261, y: 147, label: "Decide", accent: true },
    { x: 139, y: 147, label: "Act", accent: false },
  ];
  return (
    <Frame
      slug="browser-agent"
      compact={compact}
      label="A loop: look at a screenshot, GPT-4o decides one action, Puppeteer acts, and it repeats until the task is done. It is capped at 40 steps and a person can stop it."
    >
      <path className="fig-link" d="M240 55 A70 70 0 0 1 270 118" markerEnd={m} />
      <path className="fig-link" d="M230 175 A70 70 0 0 1 170 175" markerEnd={m} />
      <path className="fig-link" d="M130 118 A70 70 0 0 1 160 55" markerEnd={m} />
      {nodes.map((n) => (
        <rect
          key={n.label}
          className={n.accent ? "fig-node fig-node-accent" : "fig-node"}
          x={n.x - 38} y={n.y - 14} width="76" height="28" rx="14"
        />
      ))}

      {nodes.map((n) => (
        <T key={n.label} className="fig-text" x={n.x} y={n.y + 4.5} textAnchor="middle">{n.label}</T>
      ))}
      <T className="fig-note" x="200" y="20" textAnchor="middle">screenshot</T>
      <T className="fig-note fig-note-accent" x="304" y="151">GPT-4o</T>
      <T className="fig-note" x="96" y="151" textAnchor="end">Puppeteer</T>
      <T className="fig-note" x="200" y="116" textAnchor="middle">until done</T>
      <T className="fig-note" x="24" y="206">max 40 steps</T>
      <T className="fig-note" x="376" y="206" textAnchor="end">a person can stop it</T>
    </Frame>
  );
}

/* Sales agent: three kinds of source, one place to ask. */
function SalesAgent({ compact }) {
  const T = useText(compact);
  const m = arrow("sales-knowledge-agent", compact);
  const sources = [
    { y: 40, label: "Slide decks" },
    { y: 95, label: "Spreadsheets" },
    { y: 150, label: "Website + LinkedIn" },
  ];
  return (
    <Frame
      slug="sales-knowledge-agent"
      compact={compact}
      label="Slide decks, spreadsheets, and the company website and LinkedIn page all feed one agent built on the ChatGPT API, which answers the sales team's questions."
    >
      {sources.map((s) => (
        <g key={s.label}>
          <rect className="fig-node" x="20" y={s.y} width="144" height="30" rx="8" />
          <path
            className="fig-link"
            d={`M164 ${s.y + 15} C 196 ${s.y + 15}, 200 110, 228 110`}
          />
        </g>
      ))}
      <rect className="fig-node fig-node-accent" x="230" y="84" width="96" height="52" rx="10" />
      <line className="fig-link" x1="326" y1="110" x2="344" y2="110" markerEnd={m} />

      {sources.map((s) => (
        <T key={s.label} className="fig-text" x="32" y={s.y + 19.5}>{s.label}</T>
      ))}
      <T className="fig-text" x="278" y="108" textAnchor="middle">Agent</T>
      <T className="fig-note fig-note-accent" x="278" y="125" textAnchor="middle">ChatGPT API</T>
      <T className="fig-note" x="350" y="114">answers</T>
    </Frame>
  );
}

const figures = {
  loadout: Loadout,
  heartwake: HeartWake,
  "calorie-tracker": CalorieTracker,
  dermascan: DermaScan,
  "browser-agent": BrowserAgent,
  "sales-knowledge-agent": SalesAgent,
};

export function ProjectFigure({ slug, compact = false }) {
  const Figure = figures[slug];
  return Figure ? <Figure compact={compact} /> : null;
}
