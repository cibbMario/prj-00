export const PROFILE = {
  brand: "© Code by Mario",
  name: "Mario",
  signature: "Mariooooooo",
  tagline:
    "Passionate Creative Designer and Developer, dedicated to crafting innovative solutions and exceptional digital experiences through modern technologies",
  heroTitle: "Creative Developer & Designer",
  introLead:
    "Driven by curiosity and a love for design, I create simple, functional, and visually striking digital experiences. As a student, I'm always learning and exploring new ideas.",
  introSecondary:
    "The fusion of my passion for design, development, and seamless user experiences places me at the intersection of creativity and technology in the digital era.",
  worksSubtext:
    "HERE'S A SELECTION OF PROJECTS THAT SHOWCASE MY PASSION FOR DESIGN AND DEVELOPMENT, REFLECTING CREATIVITY AND INNOVATION.",
  email: "hi.mario@gmail.com",
  phone: "+91 8248669086",
  location: "Indonesia (Editable Location)",
  availability: "Open for creative collaborations & internships",
  footerQuote: "your friendly chaos creator",
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    dribbble: "https://dribbble.com",
    instagram: "https://instagram.com",
  },
};

export const HOME_PHILOSOPHY = [
  {
    id: "clarity",
    number: "01",
    title: "Clarity First",
    summary:
      "Minimalism is not emptiness — it is removing noise until only the essential idea remains.",
  },
  {
    id: "motion",
    number: "02",
    title: "Purposeful Motion",
    summary:
      "Every transition should guide attention, establish spatial continuity, and feel tactile.",
  },
  {
    id: "craft",
    number: "03",
    title: "Obsessive Craft",
    summary:
      "Typography rhythm, micro-spacing, and responsive edge cases matter as much as architecture.",
  },
];

export const WHAT_I_DO = [
  {
    id: "creative-dev",
    title: "Creative Front-End Engineering",
    tagline: "Interactive interfaces built for 60 FPS.",
    description:
      "Translating editorial layouts into responsive React and Tailwind architectures with GSAP choreography and WebGL accents.",
    deliverables: ["React & TypeScript", "GSAP & Lenis", "Design Systems", "Performance Audits"],
  },
  {
    id: "ui-systems",
    title: "UI/UX & Editorial Design",
    tagline: "Monochrome restraint meets expressive type.",
    description:
      "Designing wireframes, interactive prototypes, and high-contrast visual systems in Figma with clear typographic hierarchy.",
    deliverables: ["Figma Prototyping", "Component Tokens", "Responsive Grids", "Visual Direction"],
  },
  {
    id: "fullstack",
    title: "Full-Stack Web Applications",
    tagline: "End-to-end products from API to pixel.",
    description:
      "Building real-time web applications, AI-powered interfaces, and clean RESTful backends with modern databases.",
    deliverables: ["Node.js & Express", "Database Modeling", "AI Integrations", "Cloud Deployment"],
  },
];

export const WORKING_APPROACH = [
  {
    step: "01",
    title: "Discover & Frame",
    detail:
      "Clarify the core user problem, visual direction, and technical constraints before writing a single line of code.",
  },
  {
    step: "02",
    title: "Prototype & Choreograph",
    detail:
      "Establish layout rhythm, interactive states, and motion timing early so the experience feels cohesive.",
  },
  {
    step: "03",
    title: "Engineer & Refine",
    detail:
      "Build modular components, optimize bundle & rendering performance, and polish every responsive breakpoint.",
  },
  {
    step: "04",
    title: "Test & Ship",
    detail:
      "Verify keyboard accessibility, reduced-motion fallbacks, and real-device responsiveness before launch.",
  },
];

export const ABOUT_DATA = {
  heroTitle: "Designing with curiosity, building with intent.",
  storyTitle: "From curiosity to digital craft",
  storyParagraphs: [
    "My journey into web development started with a simple fascination: how a blank browser canvas can become an expressive, interactive space.",
    "As a student and creative developer, I split my time between studying core computer science fundamentals and experimenting with modern front-end motion, typography, and interface design.",
    "[Editable Placeholder: Add your personal origin story, school/university details, or favorite turning point here.]",
  ],
  timeline: [
    {
      year: "Phase 01",
      title: "First Lines of HTML & CSS",
      place: "Self-Taught Exploration",
      note: "Discovered layout grids, typography, and the joy of seeing ideas come alive in the browser. [Editable milestone]",
    },
    {
      year: "Phase 02",
      title: "JavaScript & React Ecosystem",
      place: "Modern Front-End",
      note: "Moved from static pages to component-driven applications, state management, and APIs. [Editable milestone]",
    },
    {
      year: "Phase 03",
      title: "Full-Stack & AI Interfaces",
      place: "Product Building",
      note: "Built full-stack chat apps, SaaS landing pages, and conversational AI clones. [Editable milestone]",
    },
    {
      year: "Present",
      title: "Creative Development & 3D Motion",
      place: "Continuous Learning",
      note: "Combining GSAP, Lenis, Three.js, and minimalist editorial design into memorable web experiences.",
    },
  ],
  interests: [
    { label: "Editorial Typography", note: "Swiss grids & expressive display type" },
    { label: "Interactive 3D", note: "WebGL shaders & spatial geometry" },
    { label: "UI Micro-craft", note: "Tactile buttons, cursors & transitions" },
    { label: "AI Tooling", note: "Designing human-centered AI interfaces" },
  ],
  inspirations: [
    "Swiss typographic posters & minimalist print magazines",
    "High-craft interactive sports & studio storytelling sites",
    "Clean hardware industrial design and monochrome photography",
  ],
  beyondCoding:
    "Outside the code editor, I enjoy exploring visual culture, sketching UI ideas, listening to music while experimenting with layouts, and learning something new every week. [Editable personal note]",
  closingStatement:
    "I believe the best digital products feel effortless to use and unmistakable to remember.",
};

export const PROJECTS = [
  {
    id: "learnlogicify",
    indexLabel: "01",
    title: "Learnlogicify Landing Page",
    category: "Web Design & EdTech",
    featured: true,
    year: "2025",
    role: "UI/UX Design & Front-End",
    description:
      "A high-converting landing page for an interactive tech-career accelerator, featuring crisp typographic hierarchy, bento feature cards, and fluid scroll reveals.",
    techStack: ["React", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://example.com/learnlogicify",
    sourceUrl: "https://github.com",
    variant: "learnlogicify",
    caseStudy: {
      overview:
        "Designed and built an editorial EdTech landing experience focused on clarity, trust, and clear visual progression from hero to curriculum.",
      process:
        "Started with wireframe hierarchy in Figma, established a clean monochrome + electric-blue token system, and built modular React sections.",
      challenge:
        "Presenting dense curriculum and career-track information without overwhelming first-time visitors.",
      solution:
        "Structured features into scannable bento cards with progressive disclosure and crisp CTA contrast.",
    },
  },
  {
    id: "winzee",
    indexLabel: "02",
    title: "Winzee Web Chat application",
    category: "Full-Stack Web App",
    featured: true,
    year: "2025",
    role: "Full-Stack Developer",
    description:
      "Real-time collaborative messaging platform with low-latency WebSocket rooms, expressive iridescent UI accents, and instant presence indicators.",
    techStack: ["React", "Node.js", "Socket.io", "MongoDB"],
    liveUrl: "https://example.com/winzee",
    sourceUrl: "https://github.com",
    variant: "winzee",
    caseStudy: {
      overview:
        "Built a real-time chat application pairing fast WebSocket messaging with a bold, modern visual identity.",
      process:
        "Architected room-based socket events, MongoDB message persistence, and an optimistic UI message queue.",
      challenge:
        "Keeping message state synchronized smoothly across multiple rooms and reconnects.",
      solution:
        "Implemented clean event acknowledgements and lightweight client-side state reconciliation.",
    },
  },
  {
    id: "chatgpt-clone",
    indexLabel: "03",
    title: "ChatGPT clone",
    category: "AI Interface",
    featured: true,
    year: "2025",
    role: "Front-End & AI Integration",
    description:
      "Minimalist conversational AI workspace with streaming markdown responses, code syntax highlighting, prompt history, and keyboard-first navigation.",
    techStack: ["Next.js", "TypeScript", "OpenAI API", "Tailwind CSS"],
    liveUrl: "https://example.com/chatgpt-clone",
    sourceUrl: "https://github.com",
    variant: "chatgpt",
    caseStudy: {
      overview:
        "Recreated a distraction-free conversational AI interface focused on typography, streaming readability, and keyboard ergonomics.",
      process:
        "Built streaming response handlers, markdown/code block rendering, and persistent local conversation threads.",
      challenge:
        "Maintaining smooth auto-scroll and zero layout jitter while tokens stream in real time.",
      solution:
        "Used throttled scroll anchoring and memoized message blocks to keep rendering at 60 FPS.",
    },
  },
  {
    id: "gemini-clone",
    indexLabel: "04",
    title: "Gemini Clone",
    category: "AI & Motion UI",
    featured: true,
    year: "2025",
    role: "Creative Front-End",
    description:
      "Sleek multimodal AI assistant interface inspired by Gemini's luminous aesthetic, built with responsive prompt chips and smooth streaming states.",
    techStack: ["React", "Gemini API", "Tailwind CSS"],
    liveUrl: "https://example.com/gemini-clone",
    sourceUrl: "https://github.com",
    variant: "gemini",
    caseStudy: {
      overview:
        "Explored luminous dark-mode UI patterns and fluid prompt-suggestion chips for a modern AI assistant experience.",
      process:
        "Crafted custom SVG wave accents, responsive prompt cards, and clean API integration.",
      challenge:
        "Balancing dark atmospheric visuals with crisp text contrast and fast interaction.",
      solution:
        "Used controlled radial gradients and high-contrast typography tokens.",
    },
  },
  {
    id: "monochrome-os",
    indexLabel: "05",
    title: "Monochrome Studio System",
    category: "Design System",
    featured: false,
    year: "2025",
    role: "Design Systems",
    description:
      "An editorial component library and token architecture crafted for minimalist digital products, prioritizing contrast, rhythm, and accessibility.",
    techStack: ["Figma", "React", "Storybook", "CSS Variables"],
    liveUrl: "https://example.com/monochrome-os",
    sourceUrl: "https://github.com",
    variant: "monochrome",
    caseStudy: {
      overview:
        "A reusable token and component foundation built to accelerate minimalist editorial web projects.",
      process:
        "Defined semantic color, spacing, and type scales in Figma and mirrored them directly into CSS custom properties.",
      challenge:
        "Keeping components flexible without sacrificing strict typographic consistency.",
      solution:
        "Created composable primitive components with constrained variant props.",
    },
  },
  {
    id: "pulse-analytics",
    indexLabel: "06",
    title: "Pulse Telemetry Dashboard",
    category: "Data Visualization",
    featured: false,
    year: "2025",
    role: "Front-End Engineer",
    description:
      "Real-time product analytics and web vitals monitor with crisp monochrome charts, electric-blue active states, and instant CSV/JSON exports.",
    techStack: ["React", "TypeScript", "Tailwind CSS", "REST API"],
    liveUrl: "https://example.com/pulse",
    sourceUrl: "https://github.com",
    variant: "pulse",
    caseStudy: {
      overview:
        "Designed a clean telemetry dashboard that strips away chart clutter in favor of clear, actionable metrics.",
      process:
        "Built responsive SVG bar visualizations, filterable date ranges, and export utilities.",
      challenge:
        "Making dense time-series metrics readable on smaller tablet and mobile viewports.",
      solution:
        "Used adaptive metric summaries and clean horizontal card stacking.",
    },
  },
];

export const EXPERIMENTAL_PROJECTS = [
  {
    id: "exp-kinetic-type",
    tag: "Experiment 01",
    title: "Kinetic Split-Type Engine",
    description:
      "Accessible word and character splitting primitives paired with GSAP ScrollTrigger scrub timelines.",
  },
  {
    id: "exp-webgl-sculpture",
    tag: "Experiment 02",
    title: "Three.js Orbital Field",
    description:
      "Adaptive-DPR WebGL wireframe & particle system that pauses offscreen via IntersectionObserver.",
  },
  {
    id: "exp-pixel-dissolve",
    tag: "Experiment 03",
    title: "Micro-Grid Dissolve Hover",
    description:
      "CSS mask-image + specular sweep overlay simulating tactile pixel dissolve without WebGL overhead.",
  },
];

export const SKILL_GROUPS = [
  {
    id: "frontend",
    title: "Front-End Development",
    category: "frontend",
    description:
      "Building responsive, accessible, and pixel-accurate interfaces with modern component architectures.",
    tags: ["HTML5", "CSS3", "JavaScript", "React", "Next.js", "Tailwind CSS"],
    accent: "#4055F5",
    span: "md:col-span-2",
  },
  {
    id: "styling",
    title: "Styling & Design",
    category: "design",
    description:
      "Crafting visually compelling layouts and cohesive design systems with precision spacing and typography.",
    tags: ["Tailwind", "Figma", "CSS3", "Sass"],
    accent: "#38BDF8",
    span: "md:col-span-1",
  },
  {
    id: "languages",
    title: "Programming Languages",
    category: "frontend",
    description:
      "Writing clean, maintainable, and strongly typed logic across web and systems languages.",
    tags: ["JavaScript", "TypeScript", "Python", "Java", "C++"],
    accent: "#F59E0B",
    span: "md:col-span-1",
  },
  {
    id: "backend",
    title: "Back-End Development",
    category: "backend",
    description:
      "Architecting scalable server-side APIs, authentication flows, and real-time services.",
    tags: ["Node.js", "Express", "REST APIs", "WebSockets"],
    accent: "#10B981",
    span: "md:col-span-2",
  },
  {
    id: "animations",
    title: "Web Animations",
    category: "frontend",
    description:
      "Designing purposeful micro-interactions, scroll choreography, and fluid state transitions.",
    tags: ["GSAP", "Lenis", "Framer Motion", "CSS Keyframes"],
    accent: "#A855F7",
    span: "md:col-span-1",
  },
  {
    id: "databases",
    title: "Database Management",
    category: "backend",
    description:
      "Designing and querying relational and NoSQL schemas for fast, reliable data persistence.",
    tags: ["MongoDB", "PostgreSQL", "Firebase", "MySQL"],
    accent: "#22C55E",
    span: "md:col-span-1",
  },
  {
    id: "cs-core",
    title: "Core Computer Science",
    category: "tools",
    description:
      "Strong foundation in algorithms, data structures, operating systems, and network protocols.",
    tags: ["Operating Systems", "Networks", "OOP", "DSA"],
    accent: "#EC4899",
    span: "md:col-span-2",
  },
  {
    id: "mobile",
    title: "Mobile App Development",
    category: "frontend",
    description:
      "Creating cross-platform mobile experiences with native-feeling gestures and performance.",
    tags: ["React Native", "Expo"],
    accent: "#06B6D4",
    span: "md:col-span-1",
  },
  {
    id: "vcs",
    title: "Version Control & Collaboration",
    category: "tools",
    description:
      "Managing clean commit histories, branching workflows, and code reviews across teams.",
    tags: ["Git", "GitHub", "PR Workflows"],
    accent: "#F97316",
    span: "md:col-span-1",
  },
  {
    id: "cloud",
    title: "Cloud & Deployment",
    category: "tools",
    description:
      "Shipping production apps with automated CI/CD pipelines, edge caching, and containers.",
    tags: ["Vercel", "Netlify", "Docker", "AWS"],
    accent: "#4055F5",
    span: "md:col-span-1",
  },
  {
    id: "uiux",
    title: "UI/UX Design",
    category: "design",
    description:
      "Translating user research into wireframes, interactive prototypes, and intuitive user flows.",
    tags: ["Wireframing", "Prototyping", "Design Systems"],
    accent: "#EAB308",
    span: "md:col-span-1",
  },
  {
    id: "testing",
    title: "Testing & Personal Growth",
    category: "tools",
    description:
      "Ensuring reliability through debugging, automated checks, and continuous problem solving.",
    tags: ["Vitest", "DevTools", "Problem Solving", "Time Mgmt"],
    accent: "#14B8A6",
    span: "md:col-span-2",
  },
];

export const SKILLS_EXPLORING = [
  "GLSL Shaders & Custom Post-Processing",
  "WebGPU & High-Density Particle Systems",
  "Accessible Design Token Automation",
  "Edge-Rendered Full-Stack Architectures",
];

export const COLLABORATION_CATEGORIES = [
  "Creative Website",
  "Front-End Engineering",
  "UI/UX & Design System",
  "Full-Stack Web App",
  "Interactive 3D / Motion",
  "Internship / Junior Role",
];
