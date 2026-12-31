export type Project = {
  title: string
  tagline: string
  description: string
  tags: string[]
  badge?: string
  link?: { label: string; href: string }
  /** Extra links (e.g. paper + DOI) surfaced in the project modal. */
  links?: { label: string; href: string }[]
  year: string
  featured?: boolean
  status?: "active" | "completed"
}

export const PROJECTS: Project[] = [
  // Featured: the highlight reel, strongest first
  {
    title: "S'more or Less",
    tagline: "A real-time multiplayer trivia game where up to 8 players join a live table by link and play on their own phones.",
    description:
      "S'more or Less is a real-time multiplayer trivia game where up to 8 players join a live table by link and play on their own phones. I moved all game state into Cloudflare Durable Objects so no player can cheat from the browser, and proved it in a 910-game test with simulated players: 0 of 941,898 messages leaked an answer, and every game survived 1,820 dropped connections. The game runs on a pure TypeScript engine shared by online and offline play and gated by 300+ automated tests. AI agents write and review changes, and nothing merges without my approval.",
    tags: ["React", "TypeScript", "Cloudflare Workers", "Durable Objects", "Vitest"],
    badge: "Live at smoreorless.io",
    link: { label: "Play it", href: "https://smoreorless.io" },
    year: "2026",
    featured: true,
    status: "active",
  },
  {
    title: "Jarvis Prime",
    tagline: "An always-on AI assistant on a Mac Mini that works with four AI agents, and that I can talk to out loud.",
    description:
      "Jarvis Prime is an always-on AI assistant on a Mac Mini that works with four AI agents (Claude, Codex, Muse, and Antigravity), with a voice interface that handles speech on the device. I wrote one safety check that screens shell commands from all four before they run and blocks destructive ones, like deleting a project or leaking a key, instead of trusting the models to behave. It is tested on 60+ example commands.",
    tags: ["Python", "Claude Code", "Codex", "On-Device Speech", "Tailscale"],
    badge: "Self-hosted",
    year: "2026",
    featured: true,
    status: "active",
  },
  {
    title: "Dabble",
    tagline: "A hobby discovery app that helps you explore new interests, spin for ideas, and track what you're trying.",
    description:
      "Dabble is a warm and personal app for people who want to explore new hobbies. It helps you discover interests, spin for fresh ideas when you're not sure what to try, and organize everything by status like \"Want to Try,\" \"Trying It,\" and \"Done It.\" I built it because endless scrolling has made it too easy to avoid ever being bored, and I think boredom actually matters. It's where curiosity starts and where real hobbies come from. Dabble is meant to nudge you off the feed and into trying something for yourself. Built with React Native and Expo, with an offline-first local data layer.",
    tags: ["React Native", "Expo", "TypeScript", "iOS", "AsyncStorage"],
    badge: "Live on the App Store",
    link: { label: "View on the App Store", href: "https://apps.apple.com/us/app/dabble-hobby-finder/id6777279546" },
    year: "2026",
    featured: true,
    status: "active",
  },
  {
    title: "Cadence",
    tagline: "An iOS app that detects your walking or running cadence in real time and matches Apple Music to your stride.",
    description:
      "Cadence reads your real-time walking or running cadence from the iPhone's motion sensors and queues Apple Music songs whose tempo matches your stride, adapting live as you speed up or slow down. The hard part is tempo: Apple's catalog exposes no BPM, so the app analyzes each song's 30-second preview on-device with spectral-flux onset detection and autocorrelation, no third-party API. Under the hood is a custom Swift MusicKit module (via the Expo Modules API) for authorization, search, and playback, plus a cadence engine with half and double-time matching and sensor guard rails. Built with React Native, Expo, and Swift, and shipped to the App Store as v1.0.",
    tags: ["React Native", "Expo", "Swift", "iOS", "Apple Music"],
    badge: "Live on the App Store",
    link: { label: "View on the App Store", href: "https://apps.apple.com/app/cadence-music-at-your-pace/id6779089068" },
    year: "2026",
    featured: true,
    status: "active",
  },
  {
    title: "M4Health",
    tagline: "A large-scale benchmark for AI-generated health misinformation in short-form video.",
    description:
      "M4Health is a research benchmark built from 660,000+ short-form health videos from TikTok, YouTube Shorts, and Reddit, designed to test vision-language models on credibility, AI-generation detection, and topic labeling. I built the TikTok side of the data pipeline in Python, collecting 500,000+ of those videos, and hand-labeled all 3,000 expert samples for credibility, AI-generation likelihood, and communication style, the answer key used to score the models. With a teammate, I also surveyed prior research and built a 130-keyword search that uncovered the gap the paper set out to fill. The paper was published in the MisD workshop at ICWSM 2026, and the project won the Hannon Library Grand Prize for Undergraduate Research at LMU.",
    tags: ["Python", "Data Pipelines", "Vision-Language Models", "Research", "NLP"],
    badge: "Published · MisD @ ICWSM 2026",
    link: { label: "Read the paper", href: "https://workshop-proceedings.icwsm.org/abstract.php?id=2026_43" },
    links: [
      { label: "Read the paper", href: "https://workshop-proceedings.icwsm.org/abstract.php?id=2026_43" },
      { label: "DOI", href: "https://doi.org/10.36190/2026.43" },
    ],
    year: "2025",
    featured: true,
    status: "completed",
  },
  // Earlier work, sorted by year descending
  {
    title: "CodeFades",
    tagline: "A real-time 1v1 coding duel where two players race to solve the same problem.",
    description:
      "For my senior capstone, my team of three built CodeFades, a real-time 1v1 coding duel where two players race to solve the same problem while watching each other's progress live. I set up the Next.js and Supabase app and built the core duel loop: invite codes, the duel lifecycle, an in-browser editor, and a test-case judge. My first version polled the database and felt slow, so I moved it to Supabase Realtime, which taught me to think about race conditions, like making sure only the first correct submission could ever win.",
    tags: ["Next.js", "Supabase", "Real-Time", "Full-Stack"],
    link: { label: "Try the demo", href: "https://codefades.vercel.app" },
    badge: "Senior Capstone II",
    year: "2026",
    status: "completed",
  },
  {
    title: "NeuroConnect",
    tagline: "A full-stack mental health support app with journaling, habit tracking, and survey-based resource matching.",
    description:
      "Contributed across both React frontend and Node.js/Supabase backend as part of a 4-person senior capstone team. NeuroConnect provides users with journaling tools, habit formation, and a survey-driven system to match them with verified mental health resources. Delivered with a complete software development lifecycle including SRS, SDD, and user manual documentation.",
    tags: ["React", "Node.js", "Supabase", "Full-Stack"],
    badge: "Senior Capstone I",
    year: "2025",
    status: "completed",
  },
  {
    title: "Logos",
    tagline: "A statically-typed programming language built to encode and reason about mathematical theorems.",
    description:
      "Collaborated with three classmates to design and build Logos from scratch, a statically-typed, expression-oriented language for representing logical and mathematical statements. Features include sum and product types, lazy evaluation, user-defined classes and interfaces, and a package system for common math definitions like real numbers and constants.",
    tags: ["JavaScript", "Compilers", "Language Design", "Type Systems"],
    link: { label: "View on GitHub", href: "https://github.com/rTarazi1105/Logos" },
    year: "2025",
    status: "completed",
  },
  {
    title: "Project Skywalker",
    tagline: "Led avionics for a 2U CubeSat mission carrying an experimental MHD pump payload.",
    description:
      "Led avionics development for a 2U CubeSat mission, implementing onboard data acquisition and telemetry systems to support MHD pump experiments in microgravity. Designed data storage and processing pipelines to analyze pump efficiency, flow rate, and power consumption, evaluating viability as a spacecraft fluid management system. Funded by LMU Undergraduate Research Stipend.",
    tags: ["Python", "Embedded Systems", "Data Pipelines", "Research"],
    badge: "LMU Research",
    year: "2024",
    status: "completed",
  },
  {
    title: "JesuitApp",
    tagline: "An ongoing mobile community app for the Jesuit House at LMU.",
    description:
      "Built the frontend for a mobile app serving the Jesuit House community at LMU, partnering with Isaiah Pajarillo who handled the backend. Features include absence submissions, guest management, photo uploads, and Mass schedule editing, with an admin panel for community staff. Built with React Native and Expo, with Firebase handling auth, file storage, and real-time data. Demoed to Fr. Eddie Siebert, S.J. and actively used by the community today.",
    tags: ["React Native", "Expo", "Firebase", "Mobile"],
    year: "2024",
    status: "completed",
  },
  {
    title: "Hearing Aid & Sound Research",
    tagline: "A two-stage ML pipeline for real-time stress detection using audio and biometric data.",
    description:
      "Built a two-stage ML pipeline to classify audio inputs and predict stress-induced heart rate elevation, integrating real-time model inference with Arduino hardware for biofeedback. Collected and preprocessed biometric and audio datasets, extracting acoustic features to train and evaluate classification and regression models for stress-response prediction. Funded by LMU Undergraduate Research Stipend.",
    tags: ["Python", "Machine Learning", "Arduino", "Signal Processing"],
    badge: "LMU Research",
    year: "2023",
    status: "completed",
  },
]
