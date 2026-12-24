import theater from "../assets/mini-theater-pro.webp";
import vivida from "../assets/vivida.webp";

// `repo` and `demo` must be public. Check them signed out before adding them.
export const featuredProjects = [
  {
    name: "ComplyOS",
    role: "Creator. In development.",
    text: "A security compliance platform: frameworks, controls, evidence, audits and risks in one place. The case study follows a background job through the system and shows what happens when Redis goes down.",
    stack: "TypeScript, React, Express, PostgreSQL, Redis, BullMQ",
    caseStudy: "complyos",
    repo: "https://github.com/brandonarmand96/Complaince",
  },
  {
    name: "Mini Theater Pro",
    role: "Creator",
    text: "A cinema booking platform with live seat reservations, checkout, digital tickets and theater administration.",
    stack: "React 18, TypeScript, Express 5, PostgreSQL, Redis, Stripe",
    image: {
      src: theater,
      width: 1400,
      height: 670,
      alt: "Mini Theater Pro film page with poster, running time and genre",
    },
  },
  {
    name: "Vivida",
    role: "Lead full-stack developer and team lead",
    text: "An event-management platform for planning, vendor discovery, invitations and real-time collaboration.",
    stack: "React, Node.js, PostgreSQL, Socket.IO",
    image: {
      src: vivida,
      width: 1400,
      height: 665,
      alt: "Vivida home page introducing its event planning service",
    },
  },
];

export const otherProjects = [
  {
    name: "GitHub Profile Search",
    text: "A typed GitHub explorer with dynamic routes and repository pagination. Next.js and TypeScript.",
    demo: "https://github-profile-search-six-psi.vercel.app",
    repo: "https://github.com/LeRoiCodes/github-profile-search",
  },
  {
    name: "School Dashboard",
    text: "A responsive dashboard for academic and administrative data. React, Recharts and Tailwind CSS.",
    demo: "https://school-management-dashboard-sandy.vercel.app",
    repo: "https://github.com/brandonarmand96/School-Management-Dashboard",
  },
  {
    name: "AuthWiki",
    text: "A community library of authentication examples. I was a full-stack contributor. React, Node.js, Express and MongoDB.",
    demo: "https://auth-wiki-leroicodes.vercel.app",
    repo: "https://github.com/LeRoiCodes/Auth_wiki",
  },
  {
    name: "AI Expense Tracker",
    text: "Personal finance with accounts, analytics and AI-assisted expense insight. Next.js, Clerk, Neon and Drizzle.",
    repo: "https://github.com/LeRoiCodes/ai-expense-tracker",
  },
  {
    name: "EduNext",
    text: "An education platform, at an early stage. So far: an Express and MongoDB backend with user accounts and an activity log.",
    repo: "https://github.com/brandonarmand96/EduNext",
  },
];
