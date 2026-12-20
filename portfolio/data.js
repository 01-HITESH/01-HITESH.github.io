// ============ ALL YOUR CONTENT LIVES HERE. Edit this file only. ============
window.DATA = {
  name: "Hitesh M", handle: "@01-HITESH",
  role: "Volunteer Engagement Coordinator · Sikshana Foundation",
  tagline: "Building intelligent systems from the ground up—bridging Earth-bound craft with space-scale curiosity.",
  avatar: "https://github.com/01-HITESH.png",
  links: [ // keep order: [0] GitHub, [1] Email, [2] LinkedIn. Add more at the end.
    { label: "GitHub", url: "https://github.com/01-HITESH" },
    { label: "Email", url: "mailto:05hitesh.m@gmail.com" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/hitesh-m-a5271a386/" },
  ],
  about: {
    affiliation: "Sikshana Foundation · Bengaluru, India",
    interests: ["Mountains & Trekking", "Space & Astronomy", "AI Agents", "Software Engineering", "Education & Community"],
    bio: "BCA graduate who builds web applications in Python and JavaScript, and now coordinates volunteers at Sikshana Foundation. I like problems where people and software meet: clean, user-focused tools that make real programmes run smoother. EDIT ME: add a line about what you want to do next.",
    now: "Developing a custom web app with a Google Sheets backend for the Women in Engineering (WIE) programme at Sikshana, and a visual AI Agent Builder with Next.js, React Flow and LangGraph.",
    learning: ["Graph-based LLM orchestration", "Multi-agent state management", "UI micro-interactions"],
    education: { school: "Community Institute of Commerce and Management Studies, Bangalore", degree: "Bachelor of Computer Applications", years: "2023 – 2026", score: "CGPA 7.57" },
  },
  status: "Sikshana Foundation",
  projects: [ // add a project: copy a block. Leave url "" for private work.
    { name: "AETHER", stack: ["Python", "FastAPI", "SQLite", "Pillow", "NumPy", "JavaScript"], url: "https://github.com/01-HITESH/AETHER",
      desc: "AI-powered 3D interior redesign platform: a local-first web app that turns 2D room photos into interactive 360° AI-redesigned views.",
      points: ["FastAPI + Uvicorn backend with a secured, normalized SQLite database", "Image pipeline: validation, processing with Pillow and NumPy, panorama stitching", "Responsive HTML/CSS/JS interface with joystick navigation, zoom and before/after views"] },
    { name: "WIE Reporting App", stack: ["Web app", "Google Sheets", "Automation"], url: "",
      desc: "Custom web application on a Google Sheets backend that streamlines session tracking, trainer reviews and student performance reporting for Sikshana's Women in Engineering programme. In progress." },
    { name: "AI-Agent-", stack: ["TypeScript", "Next.js", "React Flow", "LangGraph"], url: "https://github.com/01-HITESH/AI-Agent-",
      desc: "A visual AI Agent Builder made from scratch: a node canvas, graph-based orchestration, custom tool integrations and live streaming chat." },
    { name: "Projects", stack: ["TypeScript"], url: "https://github.com/01-HITESH/Projects", desc: "EDIT ME: Add a brief project description here." },
  ],
  logs: [ // add a log: copy a block
    { id: "LOG-001", title: "WIE reporting automation", status: "IN PROGRESS", body: "Replacing manual spreadsheets with a web app on a Google Sheets backend for session tracking, trainer reviews and student performance reports. EDIT ME: add what changed for the team (time saved, fewer errors).", link: "" },
    { id: "LOG-002", title: "AETHER image pipeline", status: "COMPLETE", body: "Room photos are validated, processed with Pillow and NumPy, then stitched into 360° panoramas and served by a FastAPI backend with a normalized SQLite database.", link: "https://github.com/01-HITESH/AETHER" },
    { id: "LOG-003", title: "Visual AI Agent Builder", status: "IN PROGRESS", body: "A node-based canvas where agents, tools and flows are wired together visually, then run with live streaming chat. Stack: Next.js 16, React 19, React Flow, LangGraph.", link: "https://github.com/01-HITESH/AI-Agent-" },
  ],
  experience: [ // newest first. Add a slide: copy a block
    { org: "Sikshana Foundation", role: "Volunteer Engagement Coordinator · Bengaluru, India", dates: "September 2026 – Present", points: [
      "WIE reporting and web automation: developing a custom web app on a Google Sheets backend for session tracking, trainer reviews and student performance reporting.",
      "Volunteer lifecycle: lead recruitment, orientation, onboarding documentation and scheduling for educational volunteers across multiple school initiatives.",
      "Engagement and training: design and run volunteer workshops, mentorship programmes and recognition initiatives to improve retention and programme quality.",
      "Field coordination: work with programme teams, schools, colleges (SGEP and WIE), vendors and government stakeholders on smooth field deployments.",
      "Impact tracking: monitor participation, gather qualitative and quantitative feedback, and compile impact reports and event summaries for leadership and social media." ] },
    { org: "Aspiron Khuze", role: "Junior Web Developer Intern", dates: "EDIT ME: add internship dates", points: [
      "Built client-side features using HTML, CSS and Python frameworks.",
      "Optimised web application performance and resolved UI/UX issues to improve user management.",
      "Used Git-based version control and agile workflows to meet project deadlines." ] },
  ],
  // category must match a tab name; a new name creates a new tab
  skills: [
    { name: "Python", category: "Languages" }, { name: "JavaScript", category: "Languages" }, { name: "TypeScript", category: "Languages" },
    { name: "HTML5", category: "Languages" }, { name: "CSS3", category: "Languages" },
    { name: "FastAPI", category: "Web & Tools" }, { name: "Uvicorn", category: "Web & Tools" }, { name: "REST APIs", category: "Web & Tools" },
    { name: "SQLite", category: "Web & Tools" }, { name: "Pillow", category: "Web & Tools" }, { name: "NumPy", category: "Web & Tools" },
    { name: "Git/GitHub", category: "Web & Tools" }, { name: "Agile", category: "Web & Tools" }, { name: "Local-first apps", category: "Web & Tools" },
    { name: "React", category: "Web & Tools" }, { name: "Next.js", category: "Web & Tools" }, { name: "Google Sheets", category: "Web & Tools" },
    { name: "AI Agents", category: "AI & Agents" }, { name: "LangGraph", category: "AI & Agents" }, { name: "LangChain", category: "AI & Agents" },
    { name: "Tool calling", category: "AI & Agents" }, { name: "Streaming chat", category: "AI & Agents" },
    { name: "Volunteer management", category: "Programmes" }, { name: "Onboarding", category: "Programmes" }, { name: "Workshop facilitation", category: "Programmes" },
    { name: "Stakeholder coordination", category: "Programmes" }, { name: "Impact reporting", category: "Programmes" }, { name: "Mentorship", category: "Programmes" },
    // ADD MORE SKILLS HERE: { name: "Docker", category: "Web & Tools" },
  ],
};
