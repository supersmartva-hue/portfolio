// ─────────────────────────────────────────────────────────────
// EDIT ME: All portfolio content lives here. Swap placeholders
// for your real information — nothing else needs to change.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Nadia Mahak",
  firstName: "Nadia",
  lastName: "Mahak",
  role: "Full Stack Developer | AI-Powered Web Developer",
  tagline:
    "Building modern web applications with clean UI, smooth animations, and AI-powered experiences.",
  location: "Sheikhupura, Pakistan",
  email: "supersmartva@gmail.com",
  whatsapp: "+92 324 6626424",
  availability: "Available for Freelance & Internship Opportunities",
  avatar: "/avatar.jpg",
};

export const socials = [
  { name: "GitHub", url: "https://github.com/supersmartva-hue/", icon: "github" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/nadia-mahak-51a61537a", icon: "linkedin" },
  { name: "WhatsApp", url: "https://wa.me/923246626424", icon: "whatsapp" },
];

export const nav = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Work" },
  { id: "experience", label: "Journey" },
  { id: "certificates", label: "Certs" },
  { id: "contact", label: "Contact" },
];

export const aboutHeadline = {
  text: "Building Intelligent Web Experiences with Modern Technologies and AI.",
  highlight: "Intelligent Web Experiences", // this part is rendered in the gradient accent color
};

export const aboutStats = [
  { label: "Projects completed", value: 8, suffix: "+" },
  { label: "Technologies used", value: 25, suffix: "+" },
  { label: "Certificates earned", value: 5, suffix: "+" }, // matches the 5 verified certificates shown below; bump this back up once more are added
  { label: "Courses completed", value: 25, suffix: "+" }, // derived from these 5 verified certificate PDFs (4+3+10+4+4 courses)
];

export const aboutCards = [
  {
    title: "Who I am",
    body: "I am a passionate Full Stack Developer who enjoys building modern, responsive, and interactive web applications. I also leverage AI tools to design and develop intelligent applications more efficiently while maintaining clean, scalable, and user-friendly solutions.",
  },
  {
    title: "How I work",
    body: "I focus on writing clean, maintainable code, designing responsive interfaces, and creating smooth user experiences. I combine traditional development skills with AI-assisted workflows to build high-quality applications faster.",
  },
  {
    title: "What I value",
    body: "I value continuous learning, creativity, problem-solving, teamwork, and delivering meaningful digital experiences that solve real-world problems.",
  },
];

// Skills shown orbiting the constellation core.
// `ring` groups items into concentric orbits (0 = innermost, 3 = outermost).
export const skills = [
  // Core languages (ring 0)
  { name: "HTML5", ring: 0, color: "#E34F26" },
  { name: "CSS3", ring: 0, color: "#1572B6" },
  { name: "JavaScript", ring: 0, color: "#F7DF1E" },
  { name: "React.js", ring: 0, color: "#61DAFB" },
  // Frontend + core backend (ring 1)
  { name: "Tailwind CSS", ring: 1, color: "#38BDF8" },
  { name: "Bootstrap", ring: 1, color: "#7952B3" },
  { name: "Node.js", ring: 1, color: "#3C873A" },
  { name: "Express.js", ring: 1, color: "#ffffff" },
  { name: "MongoDB", ring: 1, color: "#47A248" },
  { name: "Redux Toolkit", ring: 1, color: "#764ABC" },
  // Database + tools (ring 2)
  { name: "Firebase", ring: 2, color: "#FFCA28" },
  { name: "MySQL", ring: 2, color: "#4479A1" },
  { name: "Git", ring: 2, color: "#F05032" },
  { name: "GitHub", ring: 2, color: "#ffffff" },
  { name: "VS Code", ring: 2, color: "#007ACC" },
  { name: "Postman", ring: 2, color: "#FF6C37" },
  { name: "Vite", ring: 2, color: "#646CFF" },
  // Design + AI tools (ring 3)
  { name: "Figma", ring: 3, color: "#A259FF" },
  { name: "Prompt Engineering", ring: 3, color: "#A855F7" },
  { name: "OpenAI API", ring: 3, color: "#10A37F" },
  { name: "Gemini API", ring: 3, color: "#4285F4" },
  { name: "Claude AI", ring: 3, color: "#D97757" },
  { name: "GitHub Copilot", ring: 3, color: "#8957E5" },
  { name: "AI-assisted Dev", ring: 3, color: "#8B5CF6" },
  { name: "AI Agents", ring: 3, color: "#22D3EE" },
];

export const projects = [
  {
    title: "Asli ya Fake?",
    subtitle: "Evidence-led scanner for suspicious job offers",
    description:
      "Paste a suspicious job message, link or payment screenshot and get an evidence-led risk report with red flags, company reviews and safe next steps — in English, Urdu and Roman Urdu. Built to protect students and job seekers in Pakistan from fake recruiters and upfront-fee scams.",
    tags: ["React", "Vite", "Tailwind CSS", "FastAPI", "Supabase"],
    year: "2026",
    color: "from-emerald-500 to-lime-400",
    image: "/projects/asli-ya-fake-1.jpg",
    images: ["/projects/asli-ya-fake-1.jpg", "/projects/asli-ya-fake-2.jpg", "/projects/asli-ya-fake-3.jpg"],
    liveDemo: "https://asli-ya-fake.vercel.app/",
  },
  {
    title: "SalonEase",
    subtitle: "Salon booking platform with email confirmations",
    description:
      "A full-stack single-salon booking app where customers browse services, choose their stylist, date and time, and receive an instant email confirmation — while the owner sees today's appointments in a live dashboard.",
    tags: ["React", "Node.js", "Express.js", "PostgreSQL", "Prisma"],
    year: "2026",
    color: "from-amber-500 to-rose-400",
    image: "/projects/salonease-1.jpg",
    images: ["/projects/salonease-1.jpg", "/projects/salonease-2.jpg", "/projects/salonease-3.jpg"],
    liveDemo: "https://salonease-smoky.vercel.app/",
    github: "https://github.com/supersmartva-hue/salonease",
  },
  {
    title: "Study Scheduler App + Browser Extension",
    subtitle: "AI-powered productivity app for students",
    description:
      "An AI-powered productivity application that helps students organize their study schedule, manage tasks, receive timely notifications, summarize notes, upload PDFs, and use a browser extension to quickly save tasks while browsing educational websites.",
    tags: ["React", "JavaScript", "Firebase", "AI APIs"],
    year: "",
    color: "from-violet-500 to-blue-500",
    image: "/projects/study-scheduler-1.jpg",
    images: ["/projects/study-scheduler-1.jpg", "/projects/study-scheduler-2.jpg", "/projects/study-scheduler-3.jpg"],
    github: "https://github.com/supersmartva-hue/Study_Shedular",
  },
  {
    title: "PassVault — Password Manager",
    subtitle: "Secure password manager (web + browser extension)",
    description:
      "A secure password manager with AES-256 encryption and a companion Chrome extension, letting users store, generate, and autofill credentials safely across the web.",
    tags: ["React", "JavaScript", "Chrome Extension API", "AES-256"],
    year: "",
    color: "from-slate-500 to-violet-500",
    image: "/projects/passvault-1.jpg",
    images: ["/projects/passvault-1.jpg", "/projects/passvault-2.jpg"],
    github: "https://github.com/supersmartva-hue/password-manager",
  },
  {
    title: "EventHub",
    subtitle: "Event creation & management platform",
    description:
      "An event discovery and hosting platform to browse concerts, tech talks, workshops and festivals by category, explore upcoming events and create your own event in minutes.",
    tags: ["React", "Node.js", "MongoDB"],
    year: "",
    color: "from-blue-500 to-cyan-400",
    image: "/projects/eventhub-1.jpg",
    images: ["/projects/eventhub-1.jpg", "/projects/eventhub-2.jpg", "/projects/eventhub-3.jpg"],
    liveDemo: "https://eventhub-app.vercel.app/",
  },
  {
    title: "Niyyah — Salaat + Task Reminder",
    subtitle: "Islamic productivity companion (web + mobile PWA)",
    description:
      "An Islamic productivity companion that brings prayer times, daily tasks and reminders together in one clean workspace — built so deen and the day stay in one place instead of five different apps.",
    tags: ["React", "JavaScript", "Firebase", "PWA"],
    year: "",
    color: "from-emerald-500 to-teal-400",
    image: "/projects/niyyah-1.jpg",
    images: ["/projects/niyyah-1.jpg", "/projects/niyyah-2.jpg", "/projects/niyyah-3.jpg"],
    github: "https://github.com/supersmartva-hue/niyyah-app/",
  },
  {
    title: "ExpenseIQ — Smart Expense Tracker",
    subtitle: "Personal finance & expense management",
    description:
      "A smart expense tracker with income and expense totals, savings rate, spending-by-category insights, monthly overview and full transaction history.",
    tags: ["React", "Node.js", "MongoDB"],
    year: "",
    color: "from-amber-500 to-orange-500",
    image: "/projects/expenseiq-1.jpg",
    images: ["/projects/expenseiq-1.jpg", "/projects/expenseiq-2.jpg", "/projects/expenseiq-3.jpg"],
    liveDemo: "https://supersmartva-hue.github.io/expense-tracker/",
    github: "https://github.com/supersmartva-hue/expense-tracker",
  },
  {
    title: "ShopNM — E-commerce Website",
    subtitle: "Modern online shopping platform",
    description:
      "A responsive online store for electronics, fashion and jewelry, with shop-by-category browsing, featured products, trending picks and best sellers.",
    tags: ["React", "JavaScript", "Firebase"],
    year: "",
    color: "from-fuchsia-500 to-pink-500",
    image: "/projects/shopnm-1.jpg",
    images: ["/projects/shopnm-1.jpg", "/projects/shopnm-2.jpg", "/projects/shopnm-3.jpg"],
    liveDemo:
      "https://6a3fdb186af1e62ed16de0cf--guileless-paprenjak-368226.netlify.app/",
  },
];

// Reframed as an education/learning journey (no formal work history yet) —
// built from your CV's education entry plus your most substantial completed
// specializations. The full certificate list still lives in `certificates` below.
export const experience = [
  {
    role: "BS Computer Science (In Progress)",
    company: "Virtual University of Pakistan",
    period: "Present",
    description:
      "Currently pursuing my Bachelor's in Computer Science, building a strong foundation in programming, data structures, and modern software development alongside real-world projects.",
  },
  {
    role: "Meta Full-Stack Developer Specialization",
    company: "Coursera (Meta)",
    period: "Mar 2026",
    description:
      "Completed a 10-course specialization spanning the full web stack — HTML, CSS, JavaScript, and React on the frontend, plus Python, databases, and Django on the backend.",
  },
  {
    role: "Mastering Claude AI: Prompting, APIs, RAG & MCP",
    company: "Coursera (Edureka)",
    period: "Mar 2026",
    description:
      "Learned to build production-ready AI applications with Claude — prompt design, the Claude API, multi-turn conversational systems, and Retrieval-Augmented Generation (RAG).",
  },
  {
    role: "Programming in C++: A Hands-on Introduction",
    company: "Coursera (Codio)",
    period: "Sep 2025",
    description:
      "Built a strong computer science foundation covering C++ fundamentals, object-oriented programming, and core data structures.",
  },
];

// Verified directly from your certificate PDFs (image + issuer + date + verify link).
// You also have IBM Full Stack Software Developer, Google AI Professional
// Certificate, Real-World AI for Everyone, and Complete Modern C++
// (C++11/14/17) per your CV — send those PDFs and I'll add them here too.
export const certificates = [
  {
    title: "Meta Full Stack Developer: Front-End & Back-End from Scratch",
    issuer: "Meta (via Coursera)",
    date: "Mar 2026",
    color: "from-blue-500 to-indigo-500",
    link: "https://coursera.org/verify/specialization/8VR0GRRKS30Q",
    image: "/certs/meta-fullstack-developer.svg",
  },
  {
    title: "Mastering Claude AI: Prompting, APIs, RAG, and MCP",
    issuer: "Edureka (via Coursera)",
    date: "Mar 2026",
    color: "from-orange-400 to-rose-500",
    link: "https://coursera.org/verify/specialization/JYZK36BPBGN3",
    image: "/certs/mastering-claude-ai.svg",
  },
  {
    title: "Adapting: Career Development",
    issuer: "Macquarie University (via Coursera)",
    date: "Mar 2026",
    color: "from-violet-400 to-fuchsia-500",
    link: "https://coursera.org/verify/specialization/XK0GHTCDR09W",
    image: "/certs/adapting-career-development.svg",
  },
  {
    title: "Professional Skills for the Workplace",
    issuer: "Coursera",
    date: "Mar 2026",
    color: "from-teal-400 to-emerald-500",
    link: "https://coursera.org/verify/specialization/F3BM4QA588U2",
    image: "/certs/professional-skills-workplace.svg",
  },
  {
    title: "Programming in C++: A Hands-on Introduction",
    issuer: "Codio (via Coursera)",
    date: "Sep 2025",
    color: "from-slate-400 to-blue-500",
    link: "https://coursera.org/verify/specialization/8OYVLUYX880P",
    image: "/certs/programming-cpp.svg",
  },
];
