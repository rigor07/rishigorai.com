/* Every project page is generated from this file.
   Fields:
     slug, name, tagline, kind      — shown everywhere the project is listed
     origin                          — where it came from (internship, personal project)
     status                          — optional badge ("In development", "Prototype")
     stack                           — tools, shown as a plain list
     summary                         — one or two sentences for list rows
     repo                            — optional public repo link
     live                            — optional link to the running app
     video                           — optional demo (shown only once the files exist)
     sections                        — the body of the project page, in order:
       { label, text: [paragraphs] }
       { label, flow: [{ title, detail }], note }   — a step diagram
       { label, list: [{ title, detail }] }          — titled points
*/

export const projects = [
  {
    slug: "loadout",
    name: "Loadout",
    tagline: "A coach’s spreadsheet, turned into an app for the gym",
    kind: "Web app + iPhone app",
    origin: "Personal project",
    stack: ["JavaScript", "Supabase", "PostgreSQL", "Capacitor", "SheetJS", "Vercel"],
    summary:
      "A training log for powerlifters and their coaches: import a program from a spreadsheet, log every set, and share it with a client so you both can edit it.",
    live: "https://loadout-beryl.vercel.app",
    sections: [
      {
        label: "Overview",
        text: [
          "Powerlifting coaches usually send programs as spreadsheets, which are hard to use on a phone mid-workout. Loadout imports the sheet and turns it into an app for the gym: today’s session, how to load the bar, and a place to log what actually happened.",
          "I use it for my own training and to coach a client. We both edit the same program, from a phone or a laptop.",
        ],
      },
      {
        label: "What’s in it",
        list: [
          { title: "Spreadsheet import", detail: "Reads differently laid-out coach sheets (.xlsx or .csv) into weeks, days, exercises, sets, reps, RPE and loads." },
          { title: "Load maths", detail: "Backdown sets worked out from the top set (80% of top, −10%), rounded to the plates you own, with a plate-loading diagram for any barbell weight." },
          { title: "Estimated max", detail: "An estimated one-rep max from load, reps and RPE on each top set, tracked across weeks, with a suggested load for upcoming sets." },
          { title: "Coaching", detail: "Share a program by email. The coach’s Clients view shows each client’s last session, sets done, sets that felt much harder or easier than planned, and new notes." },
          { title: "Opens on today", detail: "The app works out which week and day you’re on and opens there, so there’s no scrolling to find today’s session." },
          { title: "iPhone app", detail: "The same code runs as a native iPhone app through Capacitor, with rest-timer notifications and haptics." },
        ],
      },
      {
        label: "How sync works",
        flow: [
          { title: "Log or edit", detail: "Every change saves on the device first, so the app keeps working offline." },
          { title: "Split into documents", detail: "Each program is stored as a header plus one document per week." },
          { title: "Three-way merge", detail: "On sync, each document is compared across the account’s copy, the last-synced copy and this device’s copy. Only documents someone else changed are taken." },
          { title: "Both edits survive", detail: "A coach planning next week and a client logging today never overwrite each other." },
        ],
        note: "If both people change the same week at once, the later save wins.",
      },
      {
        label: "Hard parts",
        list: [
          { title: "A bug the database caused", detail: "Postgres stores JSON with its keys reordered, so the fingerprints that detect changes never matched and every device kept re-saving its own copy. Hashing a key-sorted form fixed it." },
          { title: "Security in the database", detail: "Row-level security lets a client read and write only the program shared with them, never the coach’s other data, and stops anyone faking who owns a share. A test suite checks it as a coach, a client, a stranger and a signed-out visitor." },
          { title: "Testing with two people", detail: "End-to-end tests ran a coach and a client side by side against a local copy of the database. That’s how three bugs that silently lost edits were found." },
          { title: "No jumping on open", detail: "Safari doesn’t keep your place when the page above you changes, so the app positions itself once, after the fonts load, and holds your place through redraws." },
        ],
      },
    ],
  },
  {
    slug: "heartwake",
    name: "HeartWake",
    tagline: "An alarm you can only turn off by getting up",
    kind: "iPhone + Apple Watch app",
    origin: "Personal project",
    status: "In development",
    stack: ["SwiftUI", "watchOS", "AlarmKit", "HealthKit", "WatchConnectivity", "App Intents"],
    summary:
      "An iPhone and Apple Watch alarm that only stops once your live heart rate shows you’re actually up and moving.",
    sections: [
      {
        label: "Overview",
        text: [
          "Snoozing half-asleep is easy because every alarm can be dismissed with your eyes closed. HeartWake can’t. The alarm keeps going until your heart rate stays above a threshold you choose for a set amount of time, which in practice means getting out of bed and moving.",
          "You arm it on your iPhone: wake-up time, a heart-rate threshold between 60 and 130 BPM (80 by default), and how long you have to hold it (10 seconds by default). Wear your watch to sleep and it does the rest.",
        ],
      },
      {
        label: "How it works",
        flow: [
          { title: "Arm on iPhone", detail: "AlarmKit schedules a real system alarm that rings through Silent mode and Focus, plus backups at +3 and +6 minutes." },
          { title: "Hand off to the watch", detail: "Opening the watch app once schedules a smart-alarm session and asks for HealthKit access ahead of time." },
          { title: "Wake time", detail: "The phone rings and the watch buzzes, waking the watch app even with its screen off." },
          { title: "Stream heart rate", detail: "The watch starts a temporary workout session for live BPM. It’s discarded afterwards, so nothing is saved to Health." },
          { title: "Pass the gate", detail: "Heart rate must stay above the threshold for the whole window. Dipping below resets the progress ring on both screens." },
          { title: "Everything stops", detail: "The watch confirms, the phone cancels the remaining backups, and you get a green “You’re awake!” screen." },
        ],
      },
      {
        label: "Hard parts",
        list: [
          {
            title: "Making it hard to cheat",
            detail: "Tapping Stop on the iPhone’s system alert only silences that one alarm. The backups keep firing until the watch reports the heart-rate gate was met.",
          },
          {
            title: "Making sure it can never trap you",
            detail: "A 5-second long-press on either ringing screen is an emergency dismiss for a dead watch battery, and alarm state expires on its own 35 minutes after fire time.",
          },
          {
            title: "Working inside watchOS limits",
            detail: "Smart-alarm sessions can only be scheduled while the watch app is in the foreground and within 36 hours, so arming finishes with a quick open of the watch app. If that step is missed, the iPhone alarms still ring.",
          },
          {
            title: "One source of truth for two devices",
            detail: "The phone and watch each run their own state machine, synced over WatchConnectivity. The rule that decides “awake” lives in shared code both targets use.",
          },
        ],
      },
    ],
  },
  {
    slug: "calorie-tracker",
    name: "Calorie & nutrition tracker",
    tagline: "Log food in seconds, and cook from saved videos",
    kind: "iPhone app",
    origin: "Personal project",
    status: "In development",
    stack: ["SwiftUI", "Claude API", "Cloudflare Workers", "USDA FoodData Central", "HealthKit"],
    summary:
      "A native iOS app for fast, honest calorie and macro logging, with AI photo and voice logging and recipes saved from cooking videos.",
    video: { mp4: "/demo/track-demo.mp4", webm: "/demo/track-demo.webm", poster: "/demo/track-poster.jpg" },
    sections: [
      {
        label: "Overview",
        text: [
          "Most calorie apps make logging a chore, so people stop. This one gives you several fast ways in: search, barcode scan, a photo of your plate, or just saying what you ate. Anything AI fills in comes back to you to review before it’s logged.",
          "It also has a cookbook. Share a cooking video from TikTok, Instagram or YouTube into the app, and it pulls out the ingredients and steps so you can turn the recipe into something you can log.",
        ],
      },
      {
        label: "What’s in it",
        list: [
          { title: "Food search", detail: "USDA FoodData Central and Health Canada data, Open Food Facts for barcodes, and Nutritionix for restaurant and fast food." },
          { title: "AI logging", detail: "Photo and voice logging powered by Claude, always shown as a draft you confirm." },
          { title: "Daily picture", detail: "Calories eaten and left, macros, micronutrients like fiber, sodium, iron and vitamin D, plus streaks, water, and steps, sleep and weight from Apple Health." },
          { title: "Cookbook", detail: "A share extension saves videos from any app; Smart Import reads TikTok captions and recipe websites." },
        ],
      },
      {
        label: "How AI requests work",
        flow: [
          { title: "You choose to analyze", detail: "AI features are optional and ask first. Only the photo or text you pick is sent." },
          { title: "App sends a normal request", detail: "Release builds never contain an API key. They talk only to a small proxy." },
          { title: "Cloudflare Worker checks it", detail: "It only forwards requests shaped like the app’s: one model, capped tokens, limited size, text and images only." },
          { title: "Claude answers", detail: "The worker attaches the key and forwards to Anthropic. The result comes back as a draft entry." },
        ],
        note: "Your diary itself stays on your iPhone.",
      },
      {
        label: "Hard parts",
        list: [
          { title: "Keeping the key out of the app", detail: "Anything shipped in an app can be extracted, including the proxy’s URL, so the worker forwards only requests that match the app’s exact shape." },
          { title: "Privacy by default", detail: "No ads, no tracking, no account needed to log. Food searches go out as plain queries with no identifiers." },
          { title: "Merging food databases", detail: "Each source structures nutrition differently, and they all have to come out as one consistent food entry." },
        ],
      },
    ],
  },
  {
    slug: "dermascan",
    name: "DermaScan AI",
    tagline: "Skin-lesion classification, explained in plain language",
    kind: "Web app",
    origin: "Elevate Health internship, 2025",
    stack: ["Python", "PyTorch", "Hugging Face Transformers", "Gemini", "Streamlit"],
    summary:
      "Classifies a photo of a skin lesion with a vision model, then explains the result calmly in plain language — never as a diagnosis.",
    repo: "https://github.com/rigor07/dermascan-ai",
    sections: [
      {
        label: "Overview",
        text: [
          "Built during my AI internship at Elevate Health. A model’s raw output — seven class probabilities — means little to a patient and can easily frighten them. DermaScan pairs a computer-vision classifier with a language model whose only job is to explain that output carefully.",
          "It’s for education only. It isn’t a medical device, and every explanation must end by saying it comes from an AI and isn’t a diagnosis.",
        ],
      },
      {
        label: "How it works",
        flow: [
          { title: "Upload a photo", detail: "A JPG or PNG of the lesion, in a simple Streamlit interface." },
          { title: "Classify", detail: "A Hugging Face image classifier trained on the HAM10000 dataset predicts one of seven lesion types with a confidence score." },
          { title: "Explain", detail: "Gemini turns the prediction into a short, calm explanation with suggested next steps, ending with a required disclaimer." },
          { title: "Show the work", detail: "The predicted condition and a confidence bar appear above the explanation, so the model’s certainty is visible rather than hidden." },
        ],
      },
      {
        label: "Decisions",
        list: [
          { title: "Two models, two jobs", detail: "The classifier decides; the language model only explains. Gemini never sees the image, just the prediction." },
          { title: "Safety in the prompt", detail: "The prompt pipeline enforces medical disclaimers and empathetic wording on every response." },
          { title: "Fast after the first run", detail: "The model is cached, so it downloads once and every later analysis is quick." },
        ],
      },
      {
        label: "Result",
        text: ["The classifier labelled every sample image Elevate Health provided correctly."],
      },
    ],
  },
  {
    slug: "browser-agent",
    name: "Clinical browser agent",
    tagline: "A GPT-4o agent that drives a real browser",
    kind: "Web app + Node service",
    origin: "Built for a contact in healthcare",
    status: "Prototype",
    stack: ["React", "Node.js", "Express", "Puppeteer", "OpenAI API"],
    summary:
      "An agent that works inside a medical records system the way a person would — looking at the screen, deciding, clicking, typing.",
    sections: [
      {
        label: "Overview",
        text: [
          "Built at the request of someone working in healthcare who wanted to automate patient lookups in eClinicalWorks. A staff member signs in themselves; the agent then finds a patient and opens their chart, working through the same screens a person would.",
          "It was paused before it was ever put into use.",
        ],
      },
      {
        label: "The agent loop",
        flow: [
          { title: "Look", detail: "The backend takes a screenshot of the live browser." },
          { title: "Decide", detail: "GPT-4o sees the screenshot and the goal, and picks one tool call: navigate, click, type, press a key, scroll, extract text or wait." },
          { title: "Act", detail: "An Express server runs that action with Puppeteer in a visible Chrome window." },
          { title: "Repeat", detail: "The result goes back to the model, until it calls task_complete." },
        ],
        note: "Capped at 40 steps, and a person can stop it at any point.",
      },
      {
        label: "Design choices",
        list: [
          { title: "A person stays in charge", detail: "Login is always manual, and the browser window is visible, so staff can watch every action the agent takes." },
          { title: "Working from the screen", detail: "The agent reads what’s on screen the way staff do, with fallbacks when a selector or keyboard shortcut doesn’t work." },
        ],
      },
    ],
  },
  {
    slug: "sales-knowledge-agent",
    name: "Sales knowledge agent",
    tagline: "One place to ask about decks, sheets and the web",
    kind: "Internal tool",
    origin: "ideaHelix internship, 2025",
    status: "Prototype",
    stack: ["Python", "ChatGPT API", "Web Scraping"],
    summary:
      "Unifies slide decks, spreadsheets, and live web and LinkedIn content into one queryable knowledge base, so reps find answers fast.",
    sections: [
      {
        label: "Overview",
        text: [
          "Built as an AI intern at ideaHelix. Sales information was spread across slide decks, spreadsheets, the company website and its LinkedIn page. This proof of concept let the sales team ask one agent instead of hunting through all of them.",
        ],
      },
      {
        label: "What it does",
        list: [
          { title: "Reads internal documents", detail: "Parses slide decks and spreadsheets for structured retrieval across document types." },
          { title: "Indexes the web", detail: "Scrapes the company site and LinkedIn page to keep its knowledge current." },
          { title: "Answers in one place", detail: "Uses the ChatGPT API to answer questions across every source." },
        ],
      },
    ],
  },
];

export const featuredSlugs = ["loadout", "dermascan", "calorie-tracker", "heartwake"];

export function getProject(slug) {
  return projects.find((p) => p.slug === slug);
}

/* Featured projects first, then the rest, for the index and "Next project". */
export const orderedProjects = [
  ...featuredSlugs.map(getProject),
  ...projects.filter((p) => !featuredSlugs.includes(p.slug)),
];
