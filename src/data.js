import vivida from "./assets/projects/vivida.png";
import expense from "./assets/projects/Expense .png";
import jobseek from "./assets/projects/Jobzee.png";
import authwiki from "./assets/projects/Auth Library.png";
import school from "./assets/projects/YiEE.png";
import profileSearch from "./assets/projects/portfolio.png";
import theater from "./assets/projects/Mini-theater.png";

export const projects = [
  {name: "Mini Theater Pro",type: "Full-stack product",role: "Creator",copy: "A production-oriented cinema booking platform with live seat reservations, secure checkout, digital tickets, and theater administration.",stack: ["React 18", "TypeScript", "Express 5", "PostgreSQL", "Redis", "Stripe"],image: theater, tone: "gold",href: "https://github.com/leroicodes/Minipro-Theater"},
  { name: "Vivida", type: "Featured collaboration", role: "Lead full-stack developer & team lead", copy: "An event-management platform for planning, vendor discovery, invitations and real-time collaboration.", stack: ["React", "Node.js", "PostgreSQL", "Socket.IO"], image: vivida, tone: "sage" },
  { name: "EduNext", type: "Full-stack product", role: "Creator", copy: "An education platform combining a modern React interface, Express services, MongoDB and AI-assisted workflows.", stack: ["React 19", "TypeScript", "Express 5", "MongoDB", "Inngest"], tone: "lilac", href: "https://github.com/brandonarmand96/EduNext" },
  { name: "AI Expense Tracker", type: "Fintech product", role: "Creator", copy: "A personal-finance product with authenticated accounts, relational data, analytics and AI-assisted expense insight.", stack: ["Next.js", "Clerk", "Neon", "Drizzle", "AI"], image: expense, tone: "apricot", href: "https://github.com/LeRoiCodes/ai-expense-tracker" },
  { name: "JobSeek", type: "Recruitment platform", role: "Creator", copy: "A full-stack job marketplace with employer and candidate journeys, authentication and document uploads.", stack: ["React", "Express", "MongoDB", "Cloudinary"], image: jobseek, tone: "blue", href: "https://github.com/LeRoiCodes/JobSeek" },
  { name: "AuthWiki", type: "Collaborative project", role: "Full-stack contributor", copy: "A community knowledge platform for learning, discussing and downloading authentication implementations.", stack: ["React", "Node.js", "Express", "MongoDB"], image: authwiki, tone: "rose", href: "https://github.com/LeRoiCodes/Auth_wiki" },
  { name: "School Dashboard", type: "Product interface", role: "Creator", copy: "A responsive school-operations dashboard that turns academic and administrative data into clear views.", stack: ["React", "Recharts", "Tailwind CSS"], image: school, tone: "sage", href: "https://github.com/brandonarmand96/School-Management-Dashboard" },
  { name: "GitHub Profile Search", type: "API product", role: "Creator", copy: "A typed GitHub explorer with dynamic routes, repository pagination, resilient loading states and dual themes.", stack: ["Next.js", "TypeScript", "GitHub API"], image: profileSearch, tone: "lilac", href: "https://github.com/LeRoiCodes/github-profile-search" },
];

export const experience = [
  ["2025 — now", "Backend Developer", "Quic", "Building services for an AI-powered WhatsApp finance product, with transaction-sensitive data flows using Node.js, PostgreSQL and Redis."],
  ["2024 — 2025", "Lead Full-Stack Developer & Team Lead", "Vivida", "Led technical direction and delivery for a collaborative event platform across frontend, backend and real-time functionality."],
  ["2023", "Software Development Intern", "YIEE", "Delivered frontend and backend features, developed and tested REST APIs, and collaborated with designers on web and mobile products."],
];

export const skills = [
  ["Frontend", ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Responsive UI", "Accessibility"]],
  ["Backend", ["Node.js", "Express", "Python", "Django", "REST APIs", "Authentication", "WebSockets"]],
  ["Data", ["PostgreSQL", "MongoDB", "Redis", "Drizzle ORM", "SQLAlchemy", "Data modelling"]],
  ["Delivery", ["Git & GitHub", "Docker", "OpenAPI", "Testing", "CI/CD", "Vercel", "Technical leadership"]],
];

export const nodeCopy = { Interface: "Responsive, accessible interfaces that make the product feel obvious.", Identity: "Authentication and authorization flows that respect real user boundaries.", API: "Clear contracts, useful validation and predictable error behaviour.", Logic: "Business rules that remain understandable as the product grows.", Data: "Models and queries designed for integrity, performance and change.", Delivery: "Testing, documentation and deployment habits that help teams ship safely." };
