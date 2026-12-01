export const links = {
  email: "rishigorai07@gmail.com",
  linkedin: "https://www.linkedin.com/in/rishi-gorai-6553ab27b",
  github: "https://github.com/rigor07",
  resume: "/resume.pdf",
};

export const education = {
  school: "Rutgers University",
  degree: "B.S. Computer Science · Honors College",
  where: "New Brunswick, NJ",
  when: "Expected May 2029",
  gpa: "3.83",
  coursework: ["Data Structures", "Intro to Computer Science", "Data 101"],
};

export const experience = [
  {
    role: "AI Intern",
    co: "Elevate Health",
    when: "Sep – Nov 2025",
    project: "dermascan",
    bullets: [
      "Built a hybrid AI web app that analyzes dermatoscopic images and returns empathetic, safety-bound medical context.",
      "Integrated a Hugging Face Vision Transformer (trained on HAM10000) for multi-class skin-lesion classification in PyTorch. It correctly classified every sample image Elevate Health provided.",
      "Engineered a secure prompt pipeline from CV output to Gemini 2.5 Flash, turning raw probabilities into patient-friendly language with enforced medical disclaimers.",
      "Shipped a responsive Streamlit UI with model caching and confidence-score bars for transparency.",
    ],
  },
  {
    role: "AI Intern",
    co: "ideaHelix",
    when: "Jul – Aug 2025",
    project: "sales-knowledge-agent",
    bullets: [
      "Built a proof-of-concept AI knowledge agent in Python (ChatGPT API) to help the sales team surface information across internal and external sources.",
      "Designed it to parse slide decks and spreadsheets for structured retrieval across document types.",
      "Added web scraping to index the company site and LinkedIn page, expanding the agent's live knowledge base.",
    ],
  },
];

export const skills = [
  { cat: "AI / ML", items: ["PyTorch", "Hugging Face Transformers", "Vision Transformers"] },
  { cat: "Models & APIs", items: ["OpenAI ChatGPT API", "Google Gemini 2.5 Flash", "Claude API"] },
  { cat: "Languages", items: ["Python", "Java", "Swift", "JavaScript"] },
  { cat: "Tools", items: ["SwiftUI", "Streamlit", "Node.js", "Puppeteer", "Cloudflare Workers", "Prompt Engineering", "Web Scraping"] },
];
