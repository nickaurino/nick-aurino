export type ExperienceEntry = {
  company: string
  role: string
  period: string
  location: string
  bullets: string[]
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    company: "DataAnnotation",
    role: "Software Engineering AI Trainer (Contract)",
    period: "Sep 2026 – Present",
    location: "Remote",
    bullets: [
      "Evaluate 100+ AI coding agent outputs on real software tasks, diagnosing whether each failure comes from the model or from the task's design.",
      "Design 10+ coding evaluation tasks with test suites and grading rubrics, tuning each against live model runs until it separates strong answers from weak ones.",
      "Catch false \"all tests pass\" reports by rerunning agents' code in Python, pytest, and Docker.",
    ],
  },
  {
    company: "Google Code Next",
    role: "Machine Learning Instructional Intern",
    period: "Apr 2026 – May 2026",
    location: "Inglewood, CA",
    bullets: [
      "Mentored 23 high school students through 12 weeks of creative coding at Google's Code Next Lab, preparing lesson plans and coaching small groups through debugging.",
      "Built all 6 sections of a spatial music video from students' gesture ideas in Three.js, controlled by hand tracking (MediaPipe), and showcased to 200+ community members.",
    ],
  },
  {
    company: "CyberActive Inc.",
    role: "Technical Intern",
    period: "May 2025 – Aug 2025",
    location: "Beverly Hills, CA",
    bullets: [
      "Rebuilt the company's underperforming refer-a-friend email campaign in Mailchimp, reaching 1,000+ customers and producing the initiative's first profitable result: 10 referrals in two weeks.",
      "Audited all 14+ live client websites for errors and UI problems, and recommended fixes the team shipped, tracking the work in Jira and Trello.",
      "Wrote a 200+ page guide to traffic-point rules for all 50 states, checked against official DMV sources.",
    ],
  },
  {
    company: "Anderson Group Public Relations",
    role: "Intern",
    period: "Jun 2024 – Aug 2024",
    location: "Los Angeles, CA",
    bullets: [
      "Supported client outreach by drafting pitch materials and coordinating media logistics, contributing to a 5% increase in successful client acquisition.",
      "Configured and troubleshot employee workstations and internal IT systems, improving hardware reliability and reducing onboarding friction for incoming staff.",
    ],
  },
]

export const STACK = [
  {
    category: "Languages",
    skills: ["Python", "TypeScript", "JavaScript", "SQL", "Swift (basic)"],
  },
  {
    category: "AI & Data",
    skills: ["LLM Evaluation", "AI Agents", "MCP", "Vision-Language Models", "Data Pipelines", "Pandas", "NumPy"],
  },
  {
    category: "Frameworks",
    skills: ["React", "React Native", "Expo", "Next.js", "Three.js", "MediaPipe"],
  },
  {
    category: "Tools & Platforms",
    skills: ["Git", "Docker", "pytest", "Vitest", "Cloudflare Workers", "Supabase", "Firebase", "Claude Code"],
  },
]

export const STATS = [
  { value: 500, suffix: "K+", label: "health videos I collected" },
  { value: 3, suffix: "K", label: "benchmark samples I hand-labeled" },
  { value: 100, suffix: "+", label: "AI agent outputs evaluated" },
  { value: 2, suffix: "", label: "apps live on the App Store" },
]

export const CERTS = [
  {
    name: "Analyze Data to Answer Questions",
    issuer: "Google",
    issued: "Apr 2025",
    credentialId: "HYM4IAFCPW0O",
  },
  {
    name: "Process Data from Dirty to Clean",
    issuer: "Google",
    issued: "Mar 2025",
    credentialId: "DICUX3TD577H",
  },
  {
    name: "Prepare Data for Exploration",
    issuer: "Google",
    issued: "Mar 2025",
    credentialId: "JUOSTKJ3C8UR",
  },
  {
    name: "Ask Questions to Make Data-Driven Decisions",
    issuer: "Google",
    issued: "Mar 2025",
    credentialId: "VAATQQ1AI5K5",
  },
  {
    name: "Foundations: Data, Data, Everywhere",
    issuer: "Google",
    issued: "Mar 2025",
    credentialId: "KYRHB6X57FM0",
  },
]

export const HONORS = [
  {
    title: "Hannon Library Undergraduate Research Award (Grand Prize)",
    description: "LMU's top undergraduate library research honor, awarded for M4Health.",
  },
  {
    title: "Dean's List",
    description: "Earned academic distinction every semester at LMU (GPA: 3.74 / 4.00).",
  },
  {
    title: "LMU Undergraduate Research Stipend",
    description:
      "Awarded funding for three independent research projects: M4Health (health-misinformation benchmark), Project Skywalker (CubeSat avionics), and Hearing Aid & Sound Classification Research.",
  },
]
