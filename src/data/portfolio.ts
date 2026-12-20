export const profile = {
  name: "Doonen Daniel Anyorikyo",
  shortName: "Daniel",
  title: "Full-Stack Web Developer | Founder, Neo-Tech",
  location: "Makurdi, Benue State, Nigeria",
  availability: "Available for Remote & Global Opportunities",
  email: "doonendanielanyorikyo@gmail.com",
  phone: "+234 814 506 9992",
  whatsapp: "https://wa.me/2348145069992",
  bookCall:
    "https://wa.me/2348145069992?text=" +
    encodeURIComponent("Hi Daniel, I'd like to book a call about a project."),
  builds: ["websites", "web applications", "business platforms", "automation systems", "digital solutions"],
  summary:
    "A Nigerian full-stack web developer with four years of experience. I build practical digital products that help businesses, organizations and individuals solve real problems.",
  bio: [
    "I'm a full-stack web developer from Nigeria with four years of experience building websites, web applications, business platforms and automation systems.",
    "I work with clients and teams to turn ideas into simple, reliable digital products. I'm also the founder of Neo-Tech, where I teach and mentor students.",
  ],
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "process", label: "Process" },
  { id: "contact", label: "Contact" },
];

export const stats = [
  { value: "4+", label: "Years Experience" },
  { value: "6", label: "Featured Projects" },
  { value: "Remote", label: "Open Worldwide" },
];

export const aboutFacts = [
  { k: "Based in", v: "Makurdi, Nigeria, working remotely worldwide" },
  { k: "Focus", v: "Websites, web apps and business platforms" },
  { k: "Also", v: "Brand design, automation and mentoring" },
];

export const offers = [
  { icon: "globe", title: "Websites", text: "Clean, fast websites that make your business look professional." },
  { icon: "app", title: "Web Applications", text: "Custom apps with accounts, dashboards and payments." },
  { icon: "building", title: "Business Platforms", text: "Online systems that help you run and grow your operations." },
  { icon: "bot", title: "Automation & AI", text: "Booking, WhatsApp and workflow tools that save you time." },
] as const;

export type StackGroup = {
  title: string;
  icon: "layout" | "server" | "cloud" | "bot" | "wallet" | "palette";
  items: string[];
};

export const stackGroups: StackGroup[] = [
  {
    title: "Frontend Development",
    icon: "layout",
    items: [
      "HTML", "CSS", "JavaScript", "TypeScript", "React.js", "Next.js", "Astro",
      "TanStack Router", "React Hooks", "Context API", "Tailwind CSS", "Bootstrap",
      "Glassmorphism UI", "Bento Grid Layouts", "CSS Animations", "Chart.js", "Responsive Web Design",
    ],
  },
  {
    title: "Backend Development",
    icon: "server",
    items: ["Node.js", "Express.js", "Python", "Django", "REST APIs", "PostgreSQL", "Neon Database", "Supabase"],
  },
  {
    title: "Cloud, Hosting & Deployment",
    icon: "cloud",
    items: ["Vercel", "Netlify", "Cloudflare", "Render", "Supabase", "Neon"],
  },
  {
    title: "AI & Workflow Automation",
    icon: "bot",
    items: ["Make.com", "WhatsApp Business Cloud API", "API Integrations", "AI Workflow Automation", "Business Process Automation"],
  },
  {
    title: "Payment Integration",
    icon: "wallet",
    items: ["Paystack", "Flutterwave", "Payment API Integration", "Wallet Systems", "Transaction Verification"],
  },
  {
    title: "Design & Creative Tools",
    icon: "palette",
    items: ["Figma", "Adobe Photoshop", "PixelLab", "Canva", "CorelDRAW"],
  },
];

export const marqueeItems = [
  "Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "Express", "Django",
  "PostgreSQL", "Supabase", "Neon", "Vercel", "Cloudflare", "Make.com",
  "Paystack", "Flutterwave", "Astro", "Figma", "WhatsApp API",
];

export type Role = {
  title: string;
  company: string;
  period?: string;
  link?: { label: string; href: string };
  intro?: string;
  points: string[];
  featured?: { name: string; text: string; href: string };
};

export const experience: Role[] = [
  {
    title: "Full-Stack Developer | Cybersecurity Officer | Auditor",
    company: "AfriSocial",
    period: "2026 – Present",
    link: { label: "afrisocial.com.ng", href: "https://afrisocial.com.ng" },
    points: [
      "Built and maintained features of the web app using React, Next.js, TypeScript and Node.js.",
      "Helped build a real-time social platform, including user interactions, mentions and notifications.",
      "Contributed to the admin and moderation tools.",
      "Added Paystack and Flutterwave payments, secure verification and wallet features.",
    ],
  },
  {
    title: "Founder & Principal System Engineer",
    company: "Neo-Tech",
    period: "2022 – Present",
    points: [
      "Founded and lead Neo-Tech.",
      "Design and build digital products and software solutions.",
      "Build and manage multiple online software platforms.",
      "Oversee the technical planning and development of each product.",
      "Manage cloud hosting and deployments.",
      "Lead product development and day-to-day technical operations.",
    ],
    featured: {
      name: "Featured Product: Scorler",
      text: "Neo-Tech's flagship product. It connects students with opportunities, showcases their skills and helps them build their professional presence.",
      href: "https://scorler.com",
    },
  },
  {
    title: "Technical & Systems Lead / Co-Founder",
    company: "Ehi Cleaning Services",
    period: "2026 – Present",
    link: { label: "ehicleaningservices.netlify.app", href: "https://ehicleaningservices.netlify.app/" },
    points: [
      "Built the company's digital systems.",
      "Developed the company website.",
      "Created a WhatsApp-based booking system.",
      "Designed the company's visual brand identity.",
      "Developed service pricing and digital business solutions.",
    ],
  },
  {
    title: "Web Developer",
    company: "Royals Nigeria",
    period: "Ongoing",
    link: { label: "royalsng.com", href: "https://royalsng.com" },
    intro: "A delivery and logistics organization.",
    points: [
      "Working on a delivery management platform.",
      "Building digital tools to support delivery operations.",
      "Helping grow the organization's online presence.",
    ],
  },
  {
    title: "Digital Compliance & Technical Operations Specialist",
    company: "PenCom",
    period: "2025 – present",
    points: [
      "Prepared and managed official documents and compliance filings (pension, tax, training fund, insurance fund and procurement) so organizations stayed compliant and up to date.",
    ],
  },
  {
    title: "Technical Instructor & Mentor",
    company: "Neo-Tech",
    period: "2025 – Present",
    points: [
      "Trained groups of students in mobile-first web development.",
      "Provided practical graphic design training.",
      "Guided students through hands-on technology projects.",
      "Wrote structured, project-based learning handbooks.",
      "Helped students build practical digital skills.",
      "Diagnosed and fixed computer disk problems, recovered lost files and improved performance on Windows and Linux computers.",
      
    ],
  },
];

export type Project = {
  id: string;
  name: string;
  category: string;
  icon: "grad" | "social" | "shield" | "truck" | "heart" | "care";
  description: string;
  stack: string[];
  badge?: string;
  link?: string;
  image?: string; // optional screenshot, e.g. "/projects/scorler.png" (file goes in /public/projects)
  accent: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "scorler",
    name: "Scorler",
    category: "Student Portfolio and Networking Platform",
    icon: "grad",
    description:
      "A student-focused platform that helps students showcase their skills, build portfolios, connect with other students and discover opportunities.",
    stack: ["Next.js", "React", "Node.js", "TypeScript", "Tailwind CSS", "Neon"],
    badge: "Live",
    link: "https://scorler.com",
    accent: "from-indigo-200 via-sky-100 to-cyan-200",
    featured: true,
  },
  {
    id: "afrisocial",
    name: "AfriSocial",
    category: "Social Networking Platform",
    icon: "social",
    description:
      "A social networking platform with real-time interactions, user engagement, notifications and administration features. I contributed full-stack development, platform features, payment integrations and security work.",
    stack: ["React", "TypeScript", "Node.js", "Paystack", "Flutterwave"],
    badge: "Live",
    link: "https://afrisocial.com.ng",
    accent: "from-fuchsia-200 via-pink-100 to-indigo-200",
  },
  {
    id: "legacy-secure",
    name: "Legacy Secure",
    category: "Multi-Tenant Online Archive System Software",
    icon: "shield",
    description: "A Django-based system built to support secure operations for organizations. An ongoing project.",
    stack: ["Python", "Django", "PostgreSQL"],
    badge: "Ongoing",
    accent: "from-emerald-200 via-teal-100 to-cyan-200",
  },
  {
    id: "royals",
    name: "Royals Nigeria",
    category: "Delivery & Logistics Platform",
    icon: "truck",
    description:
      "A digital platform being developed to support delivery operations, order management and logistics processes.",
    stack: ["Next.js", "PostgreSQL", "Neon", "Supabase", "Tailwind CSS", "Wildcard Subdomains"],
    badge: "In development",
    link: "https://rotalsng.com",
    accent: "from-amber-200 via-orange-100 to-rose-200",
  },
  {
    id: "safi-home",
    name: "Safi Home Therapy Limited",
    category: "Healthcare Website / AI Automation",
    icon: "heart",
    description:
      "A responsive healthcare therapy website integrated with a custom-trained Botpress AI assistant that handles patient inquiries, schedules appointments automatically, and triggers instant email notifications.",
    stack: ["Next.js", "React", "Tailwind CSS", "Botpress AI", "EmailJS/SMTP"],
    badge: "AI Agent",
    link: "saferhometherapyltd.com",
    accent: "from-teal-200 via-cyan-100 to-sky-200",
  },
  {
    id: "legacy-care",
    name: "Legacy Care Spectrum Foundation",
    category: "Healthcare Website / AI Automation",
    icon: "care",
    description:
      "A healthcare-focused website with an AI-powered booking agent that helps visitors connect with the organization and book services.",
    stack: ["Next.js", "React", "Tailwind CSS", "Botpress AI", "EmailJS/SMTP"],
    badge: "AI Booking",
    link: "legacycsf.org",
    accent: "from-violet-200 via-indigo-100 to-sky-200",
  },
];

export const processSteps = [
  { icon: "idea", title: "Understand", text: "We talk about your problem and what you want to achieve." },
  { icon: "design", title: "Design", text: "I plan the solution and show you how it will look and work." },
  { icon: "build", title: "Build", text: "I develop it step by step, with updates along the way." },
  { icon: "connect", title: "Connect", text: "I add payments, WhatsApp, email and other tools you need." },
  { icon: "launch", title: "Launch", text: "I put it online and make sure everything runs smoothly." },
  { icon: "support", title: "Maintain", text: "I keep it updated, secure and improving after launch." },
] as const;
