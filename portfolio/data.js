// ============ ALL YOUR CONTENT LIVES HERE. Edit this file only. ============
window.DATA = {
  name: "Hitesh M", handle: "@01-HITESH",
  role: "Volunteer Engagement Coordinator · Sikshana Foundation",
  resume: { pdf: "resume/Hitesh_M_Resume.pdf", docx: "resume/Hitesh_M_Resume.docx", note: "1 page · PDF and Word" }, // replace the files in /resume to update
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
  pill: "Open to opportunities", // small green badge in the hero; edit or clear it
  mission: { current: "WIE reporting app" }, // first waypoint on the Mission log path (learning items come from about.learning)
  pillars: [ // "What I bring" cards
    { title: "Design-minded", text: "Clean, user-centered interfaces. Wireframing and prototyping, responsive layouts and thoughtful UI micro-interactions.", color: "#22d3ee" },
    { title: "Full stack", text: "End-to-end web apps with React and Next.js on the front, and Node.js, FastAPI or Django with PostgreSQL and MongoDB behind.", color: "#a78bfa" },
    { title: "AI agents", text: "Agentic workflows with LangGraph and LangChain: tool calling, multi-agent state and live streaming responses.", color: "#fcd34d" },
  ],
  projects: [ // add a project: copy a block. Leave url "" for private work.
    {
      name: "AETHER", art: "room",
      cover: "img/aether/1-home.webp", // screenshots: add { src, thumb, title, text } to show a gallery on a project
      shots: [
        { src: "img/aether/1-home.webp", thumb: "img/aether/1-home-t.webp", title: "Landing page", text: "Hero with the four-step flow: Upload Room, Choose Style, AI Generate, Explore 3D." },
        { src: "img/aether/2-login.webp", thumb: "img/aether/2-login-t.webp", title: "Sign in", text: "Split-screen login with email and password, plus Google sign-in." },
        { src: "img/aether/3-upload.webp", thumb: "img/aether/3-upload-t.webp", title: "Step 1 · Upload room", text: "Image upload with guidelines for lighting, framing and resolution, and a room-type picker." },
        { src: "img/aether/4-style.webp", thumb: "img/aether/4-style-t.webp", title: "Step 2 · Choose a style", text: "A gallery of interior styles such as Modern, Minimalist, Luxury, Scandinavian and Japanese Zen." },
        { src: "img/aether/5-requirements.webp", thumb: "img/aether/5-requirements-t.webp", title: "Step 3 · Requirements", text: "Colour palette, budget range, and AI suggestions for materials and colour harmony." },
        { src: "img/aether/6-results.webp", thumb: "img/aether/6-results-t.webp", title: "Results", text: "Before and after slider, AI insights, recommended materials and suggested furniture." },
        { src: "img/aether/7-walkthrough.webp", thumb: "img/aether/7-walkthrough-t.webp", title: "Interactive 3D walkthrough", text: "Scene navigator, material palette, navigation tools, and share, export and save actions." },
        { src: "img/aether/8-dashboard.webp", thumb: "img/aether/8-dashboard-t.webp", title: "Dashboard", text: "Project stats for designs, styles, 3D models and walkthroughs, with recent projects." },
      ], stack: ["Python", "FastAPI", "SQLite", "Pillow", "NumPy", "JavaScript"], url: "https://github.com/01-HITESH/AETHER",
      desc: "AI-powered 3D interior redesign platform: a local-first web app that turns 2D room photos into interactive 360° AI-redesigned views.",
      points: ["FastAPI + Uvicorn backend with a secured, normalized SQLite database", "Image pipeline: validation, processing with Pillow and NumPy, panorama stitching", "Responsive HTML/CSS/JS interface with joystick navigation, zoom and before/after views"]
    },
    {
      name: "WIE Reporting App", art: "chart", stack: ["Web app", "Google Sheets", "Automation"], url: "",
      desc: "Custom web application on a Google Sheets backend that streamlines session tracking, trainer reviews and student performance reporting for Sikshana's Women in Engineering programme. In progress."
    },
    {
      name: "AI-Agent-", art: "graph", stack: ["TypeScript", "Next.js", "React Flow", "LangGraph"], url: "https://github.com/01-HITESH/AI-Agent-",
      desc: "A visual AI Agent Builder made from scratch: a node canvas, graph-based orchestration, custom tool integrations and live streaming chat."
    },
    { name: "Linkblock QR", art: "code",
    cover: "img/linkblock/1-home.webp",
    shots: [
      { src: "img/linkblock/1-home.webp", thumb: "img/linkblock/1-home-t.webp", title: "Snow theme", text: "Paste a web link, then pick a color and dot style. The penguin mascot roams the scene." },
      { src: "img/linkblock/2-qr.webp", thumb: "img/linkblock/2-qr-t.webp", title: "QR code ready", text: "The generated code with the link underneath and a PNG download button." },
      { src: "img/linkblock/3-jungle.webp", thumb: "img/linkblock/3-jungle-t.webp", title: "Jungle theme", text: "3D forest and mountains with hanging vines and the lion mascot." },
      { src: "img/linkblock/4-night.webp", thumb: "img/linkblock/4-night-t.webp", title: "Night mode and dot style", text: "A Berry-colored dotted QR code in the jungle at night." },
      { src: "img/linkblock/5-snow-night.webp", thumb: "img/linkblock/5-snow-night-t.webp", title: "Snow at night", text: "Night palette with falling snow and the polar bear mascot." },
    ], stack: ["JavaScript", "Three.js", "Web Audio", "HTML", "CSS"], url: "https://github.com/01-HITESH/01-HITESH.github.io/tree/main/qr-site",
      live: "https://01-hitesh.github.io/qr-site/", // shows an "Open live app" button
      desc: "Turns a pasted link into a downloadable QR code, right in the browser.",
      points: ["Five colors, square or dot styles", "3D snow and jungle scenes built with Three.js"] },
    { name: "Projects", art: "code", stack: ["TypeScript"], url: "https://github.com/01-HITESH/Projects", desc: "EDIT ME: Add a brief project description here." },
  ],
  logs: [ // add a log: copy a block
    { id: "LOG-001", title: "WIE reporting automation", status: "IN PROGRESS", body: "Replacing manual spreadsheets with a web app on a Google Sheets backend for session tracking, trainer reviews and student performance reports. EDIT ME: add what changed for the team (time saved, fewer errors).", link: "" },
    { id: "LOG-002", title: "AETHER image pipeline", status: "COMPLETE", body: "Room photos are validated, processed with Pillow and NumPy, then stitched into 360° panoramas and served by a FastAPI backend with a normalized SQLite database.", link: "https://github.com/01-HITESH/AETHER" },
    { id: "LOG-003", title: "Visual AI Agent Builder", status: "IN PROGRESS", body: "A node-based canvas where agents, tools and flows are wired together visually, then run with live streaming chat. Stack: Next.js 16, React 19, React Flow, LangGraph.", link: "https://github.com/01-HITESH/AI-Agent-" },
  ],
  experience: [ // newest first. Add a slide: copy a block
    {
      org: "Sikshana Foundation", art: "people", role: "Volunteer Engagement Coordinator · Bengaluru, India", dates: "September 2026 – Present", points: [
        "WIE reporting and web automation: developing a custom web app on a Google Sheets backend for session tracking, trainer reviews and student performance reporting.",
        "Volunteer lifecycle: lead recruitment, orientation, onboarding documentation and scheduling for educational volunteers across multiple school initiatives.",
        "Engagement and training: design and run volunteer workshops, mentorship programmes and recognition initiatives to improve retention and programme quality.",
        "Field coordination: work with programme teams, schools, colleges (SGEP and WIE), vendors and government stakeholders on smooth field deployments.",
        "Impact tracking: monitor participation, gather qualitative and quantitative feedback, and compile impact reports and event summaries for leadership and social media."]
    },
    {
      org: "Aspiron Khuze", art: "laptop", role: "Junior Web Developer Intern", dates: "EDIT ME: add internship dates", points: [
        "Built client-side features using HTML, CSS and Python frameworks.",
        "Optimised web application performance and resolved UI/UX issues to improve user management.",
        "Used Git-based version control and agile workflows to meet project deadlines."]
    },
  ],
  // category = the card a skill appears in. A new category name creates a new card and filter tab.
  skills: [
    { name: "HTML5", category: "Frontend" }, { name: "CSS3", category: "Frontend" }, { name: "JavaScript", category: "Frontend" }, { name: "TypeScript", category: "Frontend" },
    { name: "React", category: "Frontend" }, { name: "Next.js", category: "Frontend" }, { name: "Tailwind CSS", category: "Frontend" }, { name: "React Flow", category: "Frontend" },
    { name: "Python", category: "Backend & data" }, { name: "FastAPI", category: "Backend & data" }, { name: "Node.js", category: "Backend & data" }, { name: "Express", category: "Backend & data" },
    { name: "Django", category: "Backend & data" }, { name: "REST APIs", category: "Backend & data" }, { name: "SQLite", category: "Backend & data" }, { name: "PostgreSQL", category: "Backend & data" },
    { name: "MongoDB", category: "Backend & data" }, { name: "Prisma", category: "Backend & data" }, { name: "Pillow", category: "Backend & data" }, { name: "NumPy", category: "Backend & data" }, { name: "Google Sheets", category: "Backend & data" },
    { name: "AI Agents", category: "AI & agents" }, { name: "LangGraph", category: "AI & agents" }, { name: "LangChain", category: "AI & agents" }, { name: "Tool calling", category: "AI & agents" }, { name: "Streaming chat", category: "AI & agents" },
    { name: "Figma", category: "Design & tooling" }, { name: "Wireframing", category: "Design & tooling" }, { name: "Git/GitHub", category: "Design & tooling" }, { name: "Docker", category: "Design & tooling" }, { name: "Postman", category: "Design & tooling" }, { name: "Agile", category: "Design & tooling" },
    { name: "Volunteer management", category: "Programmes" }, { name: "Onboarding", category: "Programmes" }, { name: "Workshop facilitation", category: "Programmes" },
    { name: "Stakeholder coordination", category: "Programmes" }, { name: "Impact reporting", category: "Programmes" }, { name: "Mentorship", category: "Programmes" },
    // ADD MORE SKILLS HERE: { name: "Zod", category: "Backend & data" },
  ],
};
