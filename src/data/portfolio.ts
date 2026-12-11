export const profile = {
  name: "Doonen Daniel Anyorikyo",
  shortName: "Daniel",
  title: "Full-Stack Web Developer & Systems Architect",
  location: "Makurdi, Benue State, Nigeria",
  availability: "Available for Remote & Global Opportunities",
  email: "doonendanielanyorikyo@gmail.com",
  phone: "+234 814 506 9992",
  whatsapp: "https://wa.me/2348145069992",
  scorler: "https://www.scorler.com",
  roles: [
    "Full-Stack Web Developer",
    "Systems Architect",
    "Multi-Tenant SaaS Builder",
    "AI Automation Engineer",
  ],
  summary:
    "I take products from raw database schemas and system design to production deployment: scalable multi-tenant SaaS, real-time social apps, AI-integrated web solutions, and automated business workflows.",
  bio: [
    "I am a full-stack web developer and systems architect with 4+ years of hands-on experience building scalable multi-tenant SaaS platforms, real-time social applications, AI-integrated web solutions, and automated business workflows.",
    "My engineering philosophy centers on execution speed, lean resource optimization, and clean, maintainable architecture.",
  ],
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "stack", label: "Stack" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const stats = [
  { value: "4+", label: "Years Experience" },
  { value: "Multi-Tenant", label: "SaaS Architecture" },
  { value: "Full-Stack", label: "& AI Automation" },
];

export const aboutFacts = [
  { k: "Focus", v: "Multi-tenant SaaS, real-time apps, AI workflows" },
  { k: "Base", v: "Makurdi, Nigeria — working remotely worldwide" },
  { k: "Approach", v: "Schema → architecture → production" },
  { k: "Also", v: "UI/UX, brand design, technical mentoring" },
];

export type StackGroup = {
  title: string;
  icon: "layout" | "server" | "cloud" | "bot" | "shield" | "palette" | "chart";
  span: string;
  items: string[];
};

export const stackGroups: StackGroup[] = [
  {
    title: "Frontend Engineering",
    icon: "layout",
    span: "md:col-span-4",
    items: [
      "React", "Next.js (App Router)", "Astro", "TypeScript", "JavaScript (ES6+)",
      "TanStack Router", "React Hooks", "Context API", "Tailwind CSS",
      "Glassmorphic UI", "Bento Grids", "Chart.js", "CSS Animations",
    ],
  },
  {
    title: "Backend & Multi-Tenancy",
    icon: "server",
    span: "md:col-span-2",
    items: [
      "Node.js", "Express.js", "Python", "Django", "django-tenants",
      "django-unfold", "PostgreSQL", "MongoDB", "Supabase", "Neon",
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: "cloud",
    span: "md:col-span-2",
    items: ["Vercel", "Cloudflare (DNS, CDN, Security)", "Render", "Netlify"],
  },
  {
    title: "AI & Workflow Automation",
    icon: "bot",
    span: "md:col-span-2",
    items: ["Botpress", "Make.com", "Pabbly Connect", "n8n", "WhatsApp Business Cloud API"],
  },
  {
    title: "Security & Payments",
    icon: "shield",
    span: "md:col-span-2",
    items: [
      "Tenant schema isolation", "2FA (django-otp)", "Brute-force protection (django-axes)",
      "RBAC", "Cloud Vision SafeSearch", "Paystack", "Flutterwave",
    ],
  },
  {
    title: "Design",
    icon: "palette",
    span: "md:col-span-3",
    items: ["Figma / Adobe XD → Code", "CorelDRAW", "Canva", "PixelLab"],
  },
  {
    title: "Quantitative Modeling",
    icon: "chart",
    span: "md:col-span-3",
    items: ["Alpha expression modeling", "Statistical factor optimization", "WorldQuant BRAIN"],
  },
];

export const marqueeItems = [
  "Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "Express", "Django",
  "PostgreSQL", "MongoDB", "Supabase", "Neon", "Vercel", "Cloudflare", "Botpress",
  "n8n", "Make.com", "Paystack", "Flutterwave", "Astro", "Chart.js",
];

export type Role = {
  title: string;
  company: string;
  period: string;
  points: string[];
};

export const experience: Role[] = [
  {
    title: "Lead Full-Stack Developer",
    company: "AfriSocial",
    period: "2026 – Present",
    points: [
      "Engineered core frontend modules using React, TypeScript, and TanStack Router alongside a Node.js, Express, and MongoDB backend.",
      "Built real-time social parsing features including @mention and #hashtag autocompletion, auto-linkification, and short-video feeds (Vybze).",
      "Architected an admin content moderation dashboard with soft-deletes, user suspensions, appeal workflows, and automated SafeSearch filtering.",
      "Integrated Paystack and Flutterwave APIs for secure wallet verification and financial transactions.",
    ],
  },
  {
    title: "Founder & Principal Systems Engineer",
    company: "Neo-Tech",
    period: "2022 – Present",
    points: [
      "Spearheaded end-to-end full-stack development, UI/UX engineering, and workflow automation for commercial and institutional clients.",
      "Designed and deployed multi-tenant SaaS platforms, custom client portals, and AI-powered customer service chatbots.",
      "Managed cloud infrastructure, custom domain DNS architectures (Cloudflare/Vercel), and ongoing performance optimization.",
    ],
  },
  {
    title: "Technical & Systems Co-Founder",
    company: "Ehi Cleaning Services",
    period: "2026 – Present",
    points: [
      "Built the digital operations infrastructure, automated customer booking pipelines, and WhatsApp notification workflows.",
      "Designed the complete visual brand identity, service pricing architecture, and conversion-focused marketing collateral.",
    ],
  },
  {
    title: "Quantitative Research Consultant (Alpha Modeling)",
    company: "WorldQuant BRAIN",
    period: "2026 – Present",
    points: [
      "Researched, backtested, and optimized mathematical alpha expressions on the WorldQuant BRAIN simulation platform, competing on the Nigeria Challenge leaderboard.",
    ],
  },
  {
    title: "Technical Instructor & Mentor",
    company: "Neo-Tech Education",
    period: "2025 – Present",
    points: [
      "Trained cohorts of students in mobile-first web development (HTML, CSS, JavaScript), UI/graphic design, and Web3 fundamentals.",
      "Authored structured, project-based technical handbooks and curriculum modules for beginner developers.",
    ],
  },
  {
    title: "Digital Compliance & Technical Operations Specialist",
    company: "Corporate Entities",
    period: "2025 – 2026",
    points: [
      "Managed digital documentation systems and regulatory compliance filings (PenCom PCC, ITF, NSITF, TCC, BPP).",
      "Performed deep-level disk diagnostics, partition recovery (DMDE), and performance optimization across Windows and Linux.",
    ],
  },
];

export type Category = "SaaS & Multi-Tenant" | "Full-Stack Apps" | "AI & Automation" | "Frontend/UI";
export const categories: ("All" | Category)[] = [
  "All", "SaaS & Multi-Tenant", "Full-Stack Apps", "AI & Automation", "Frontend/UI",
];

export type Project = {
  id: string;
  name: string;
  tagline: string;
  role: string;
  categories: Category[];
  stack: string[];
  description: string;
  highlights: string[];
  badge?: string;
  link?: string;
  accent: string; // tailwind gradient classes
};

export const projects: Project[] = [
  {
    id: "scorler",
    name: "Scorler",
    tagline: "Student portfolio & peer-discovery network",
    role: "Creator & Full-Stack Engineer",
    categories: ["Full-Stack Apps"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Vercel", "Cloudflare"],
    description:
      "A student portfolio, skill-showcase, and peer-discovery network enabling higher-institution students across Africa to publish search-indexed portfolios with peer endorsements and campus-level discovery.",
    highlights: [
      "Public, search-indexed portfolio pages at scorler.com/portfolio/username",
      "Peer endorsements and campus-level discovery",
      "Supabase backend with Vercel hosting and Cloudflare at the edge",
    ],
    badge: "Live",
    link: "https://www.scorler.com",
    accent: "from-cyan-400/30 to-indigo-500/20",
  },
  {
    id: "afrisocial",
    name: "AfriSocial Platform",
    tagline: "Social networking & short-video platform",
    role: "Lead Full-Stack Developer",
    categories: ["Full-Stack Apps"],
    stack: ["React", "TypeScript", "TanStack Router", "Node.js", "Express", "MongoDB", "Google Cloud Vision", "Paystack", "Flutterwave"],
    description:
      "A full-featured social networking and short-video platform built for high engagement and trust, with dynamic text entity parsing, video feeds, automated AI content safety checks, admin moderation tools, and verified payment wallets.",
    highlights: [
      "@mention and #hashtag parsing with autocompletion and auto-linkification",
      "Vybze short-video feed",
      "SafeSearch moderation, soft-deletes, suspensions, and appeal workflows",
      "Verified wallets via Paystack and Flutterwave",
    ],
    badge: "Production",
    accent: "from-indigo-400/30 to-fuchsia-500/20",
  },
  {
    id: "legacy-secure",
    name: "Project Legacy Secure",
    tagline: "Neo-Vault HQ: multi-tenant digital vault",
    role: "Systems Architect & Backend Engineer",
    categories: ["SaaS & Multi-Tenant"],
    stack: ["Python", "Django", "django-tenants", "django-unfold", "django-otp", "django-axes", "PostgreSQL"],
    description:
      "An enterprise-grade, multi-tenant security and digital vault platform with strict tenant isolation, hardware/app-based two-factor authentication, brute-force mitigation, and an audited codebase of 54,000+ lines of Python.",
    highlights: [
      "Schema-level tenant isolation with django-tenants",
      "Hardware/app-based 2FA via django-otp",
      "Brute-force mitigation via django-axes",
      "54,000+ lines of audited Python",
    ],
    badge: "54k+ LOC",
    accent: "from-emerald-400/25 to-cyan-500/20",
  },
  {
    id: "royals",
    name: "Royals",
    tagline: "Multi-vendor e-commerce & dispatch ecosystem",
    role: "Full-Stack Architect",
    categories: ["SaaS & Multi-Tenant", "Full-Stack Apps"],
    stack: ["Next.js", "PostgreSQL", "Neon", "Supabase", "Tailwind CSS", "Wildcard Subdomains"],
    description:
      "A multi-vendor marketplace and logistics platform supporting isolated vendor storefronts via dynamic subdomains, real-time dispatch rider tracking, and segmented verticals for groceries, pharmaceuticals, and restaurants.",
    highlights: [
      "Isolated vendor storefronts via wildcard subdomains",
      "Real-time dispatch rider tracking",
      "Segmented verticals: groceries, pharmaceuticals, restaurants",
    ],
    accent: "from-amber-400/25 to-rose-500/20",
  },
  {
    id: "result-checker",
    name: "Secondary School Result Checker",
    tagline: "Multi-tenant results SaaS for Nigerian schools",
    role: "Full-Stack Developer",
    categories: ["SaaS & Multi-Tenant"],
    stack: ["React", "Node.js", "PostgreSQL", "ExcelJS"],
    description:
      "A multi-tenant SaaS portal allowing schools to bulk-upload student academic records via Excel spreadsheets, generate encrypted scratch-card PINs and serial numbers, and deliver instant result verification.",
    highlights: [
      "Bulk Excel upload of academic records with ExcelJS",
      "Encrypted scratch-card PIN and serial generation",
      "Instant student result verification",
    ],
    accent: "from-sky-400/25 to-violet-500/20",
  },
  {
    id: "safer-home",
    name: "Safer Home Therapy",
    tagline: "Healthcare website with AI booking agent",
    role: "Full-Stack Web Developer & AI Automation Engineer",
    categories: ["AI & Automation", "Full-Stack Apps"],
    stack: ["Next.js", "React", "Tailwind CSS", "Botpress AI", "EmailJS/SMTP"],
    description:
      "A responsive healthcare therapy website integrated with a custom-trained Botpress AI assistant that handles patient inquiries, schedules appointments automatically, and triggers instant email notifications.",
    highlights: [
      "Custom-trained Botpress assistant for patient inquiries",
      "Automated appointment scheduling",
      "Instant email notifications via EmailJS/SMTP",
    ],
    badge: "AI Agent",
    accent: "from-teal-400/25 to-blue-500/20",
  },
  {
    id: "clinical-dashboard",
    name: "Clinical Patient Analytics Dashboard",
    tagline: "Coalition Technologies assessment",
    role: "Frontend Engineer",
    categories: ["Frontend/UI"],
    stack: ["HTML5", "CSS3", "Vanilla JavaScript", "Chart.js", "REST APIs"],
    description:
      "A pixel-accurate conversion of an Adobe XD medical interface into a responsive, data-driven single-page dashboard integrating live Patient Data REST APIs and interactive Chart.js diagnostic visualizations.",
    highlights: [
      "Adobe XD to code, pixel-accurate",
      "Live Patient Data REST API integration",
      "Interactive Chart.js diagnostic charts",
    ],
    accent: "from-pink-400/25 to-indigo-500/20",
  },
];
