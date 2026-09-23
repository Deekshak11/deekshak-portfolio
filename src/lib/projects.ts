import { links } from "./links";

/**
 * Portfolio projects, two proof modes:
 * 1) Snapshot: real PNG (+ optional live)
 * 2) Explained: shadow / retired systems with architecture, hosting, why no UI
 */

export type CaseStudy = {
  id: string;
  period: string;
  name: string;
  outcomeLine: string;
  problem: string;
  role: string;
  build: string;
  result: string;
  tools: string[];
  tag: "AI Agents" | "Automation" | "AI" | "Web" | "n8n";
  hireRank: number;
  featured?: boolean;
  /** Snapshot mode */
  image?: string;
  imageAlt?: string;
  liveUrl?: string;
  githubUrl?: string;
  /** On-site player (local mp4). */
  demoVideoUrl?: string;
  /** External share / resume link (e.g. YouTube). */
  demoYoutubeUrl?: string;
  /** Extra public videos. Opens YouTube. Does not use the local mp4 player. */
  watchLinks?: { label: string; href: string }[];
  /** Labeled proof rows. Business result and the build, kept separate. */
  outcomes?: { label: string; items: string[] }[];
  workflowDownload?: string;
  sourceLabel?: string;
  bullets?: string[];
  /** Explained mode (no single product surface) */
  howItWorks?: string;
  connectedTo?: string;
  hosting?: string;
  whyNoScreenshot?: string;
};

export const caseStudies: CaseStudy[] = [
  // ── Snapshot projects ──────────────────────────────────────────
  {
    id: "business-os",
    period: "2026",
    name: "Business OS",
    outcomeLine:
      "A live multi-agent product. You bring a messy problem; it locks a plan, runs specialist agents, and hands back paste-ready work.",
    problem:
      "Most business AI chat dumps ideas and stops. Teams still need a path from a fuzzy request to an approved plan and real artifacts they can use.",
    role: "Sole builder: product, orchestration, RAG strategist, web UI, and deploy.",
    build:
      "Strategist RAG is grounded in a high-density Hormozi vault (3 books + 12 playbooks) and routes to a Copy specialist on a Copy OS vault (14 vault docs, 112 frameworks, 600+ swipe files). Human plan lock, then specialists draft. FastAPI on Modal, React on Vercel, Chroma retrieval.",
    result:
      "Public demo at app.deekshak.site. Plans cite real frameworks instead of generic LLM fluff. Open it live from this page.",
    tools: ["Grok Build", "RAG", "Multi-agent", "Chroma", "Modal", "Vercel"],
    tag: "AI Agents",
    hireRank: 1,
    featured: true,
    image: "/projects/business-os-live.png",
    imageAlt: "Business OS product UI, strategist chat and pipeline",
    liveUrl: links.businessOs,
    githubUrl: links.repos.businessOs,
    demoVideoUrl: links.demos.businessOs,
    demoYoutubeUrl: links.demos.businessOsYoutube,
    sourceLabel: "Original product · live",
    bullets: [
      "Plan lock and human approval",
      "Dense Hormozi + Copy OS RAG",
      "Specialist agent execution",
      "Clickable production demo",
    ],
  },
  {
    id: "hvac-voice-agent",
    period: "2026",
    name: "HVAC voice agent",
    outcomeLine:
      "Missed HVAC calls become a booked job. After hours, a tonight page or the first morning truck. At lunch, a callback or a held window. Both clocks are on YouTube.",
    problem:
      "A roughly $1M shop already pays for the lead. When lunch, overflow, or after 5pm hits voicemail, the caller dials the next listing. A message does not hold the truck.",
    role: "Built the agent, the booking tools, and both films. Demo shop Sunshine Air, Miami. The dollar figures are the models spoken in the videos, not a closed client P&L.",
    build:
      "Inbound voice agent. If asked, she says she is the after-hours AI, then reads the number back. Emergency path asks about infants, elderly, or medical equipment, logs a $189 tonight fee, and pages on-call. Morning path checks 8–10 or 10–12 through an n8n webhook, writes Google Calendar, and notifies the tech, who calls about 30 minutes out.",
    result:
      "After hours: about 60 calls a month at a ~$450 ticket. Voicemail keeps about 6%. The agent path in the film targets about 28%, roughly $90k a year. Missed calls, lunch included: about 216 real inquiries a year. Voicemail keeps about 17 jobs (~$8k). The agent path keeps about 130 jobs (~$60k).",
    tools: ["Voice agent", "n8n", "Google Calendar", "Tool calls"],
    tag: "AI Agents",
    hireRank: 1.5,
    featured: true,
    image: "/projects/hvac-voice-daytime.png",
    imageAlt:
      "Deekshak beside a whiteboard of the $60,000 missed-call model from the daytime film",
    watchLinks: [
      {
        label: "Daytime, $60k model",
        href: links.demos.voiceAgentDaytime,
      },
      {
        label: "After hours, $94k model",
        href: links.demos.voiceAgentAfterHours,
      },
    ],
    sourceLabel: "Demo shop · YouTube proof",
    outcomes: [
      {
        label: "Business outcome",
        items: [
          "After hours: ~60 calls a month, ~$450 ticket. Voicemail keeps ~6%. The film's agent path targets ~28%, about $90k a year on a $1M shop.",
          "Lunch and overflow: ~30 missed calls a month, ~216 real inquiries a year. Voicemail keeps ~17 jobs (~$8k). The agent path keeps ~130 jobs (~$60k).",
          "The caller gets a fork, not a voicemail: $189 tonight and the on-call tech calls back, or the first morning truck with no after-hours fee.",
        ],
      },
      {
        label: "How it is built",
        items: [
          "She says she is the after-hours AI when asked, then reads the callback number back before the address and the issue.",
          "Emergency: vulnerable occupants, the agreed $189 fee, and an on-call page. The tech note has name, number, address, ZIP, and the problem.",
          "Morning book: n8n checks 8–10 or 10–12, writes the Google Calendar event during the call, and notifies the tech. The tech calls about 30 minutes out.",
        ],
      },
    ],
    bullets: [
      "After hours: ~6% voicemail capture to ~28%",
      "Missed calls: ~17 jobs to ~130 jobs",
      "Live fork, calendar write, tech page",
    ],
  },
  {
    id: "n8n-bdr-engine",
    period: "2025 to 2026",
    name: "AI BDR / GTM Engine",
    outcomeLine:
      "Outbound in one canvas: enrich the agency, scrape Apollo, create Instantly campaigns, verify email.",
    problem:
      "Outbound dies on generic sequences and manual research. Teams want volume without sounding like a robot.",
    role: "Orchestrator for multi-stage GTM and BDR automation on n8n.",
    build:
      "Airtable-backed agency enrichment, Apollo lead scrape, Instantly campaign create, deliverability checks.",
    result:
      "A full GTM machine on one workflow canvas, from research to campaign without a headcount army.",
    tools: ["n8n", "Apollo", "Airtable", "Instantly", "Emailable"],
    tag: "n8n",
    hireRank: 2,
    featured: true,
    image: "/projects/n8n-bdr-gtm.png",
    imageAlt: "n8n canvas for AI BDR and GTM multi-stage workflow",
    githubUrl: links.repos.automationSystems,
    sourceLabel: "n8n · GitHub",
    bullets: [
      "Agency and ICP enrichment",
      "Apollo scrape into Airtable leads",
      "Instantly campaign plus email verify",
    ],
  },
  {
    id: "n8n-email-rag",
    period: "2025 to 2026",
    name: "AI Email + RAG Responder",
    outcomeLine:
      "Inbox in, summarize, classify, draft from your docs, review, then send. Grounded email automation.",
    problem:
      "Support and ops inboxes fill up with the same questions that already live in the docs.",
    role: "Orchestrator: email trigger, vector store, LLM draft path.",
    build:
      "IMAP trigger, Qdrant plus Drive docs, DeepSeek/OpenAI to summarize and classify, then write, review, and send.",
    result:
      "First-pass email handling with replies grounded in company knowledge.",
    tools: ["n8n", "IMAP", "Qdrant", "Google Drive", "OpenAI", "DeepSeek"],
    tag: "n8n",
    hireRank: 3,
    featured: true,
    image: "/projects/n8n-email-rag.png",
    imageAlt: "n8n canvas for AI email summarize, classify, RAG respond",
    githubUrl: links.repos.automationSystems,
    sourceLabel: "n8n · GitHub",
    bullets: [
      "Docs vectorized into Qdrant",
      "Classify and grounded draft",
      "Review step before send",
    ],
  },
  {
    id: "n8n-hubspot-enrich",
    period: "2025 to 2026",
    name: "HubSpot Enrich + Outreach",
    outcomeLine:
      "New CRM contact, scrape social, merge profile data, AI-personalize, send from Gmail.",
    problem:
      "HubSpot contacts show up thin. SDRs burn time researching before they can write a single line.",
    role: "Orchestrator: CRM webhook, social enrich, AI draft, send.",
    build:
      "HubSpot webhook, Twitter/LinkedIn scrapers, parse and merge profile data, LangChain/OpenAI personalized email, Gmail.",
    result: "Every new CRM contact leaves enriched and ready for outreach.",
    tools: ["n8n", "HubSpot", "Phantombuster", "OpenAI", "Gmail"],
    tag: "n8n",
    hireRank: 4,
    featured: true,
    image: "/projects/n8n-hubspot-enrich.png",
    imageAlt: "n8n canvas for HubSpot enrichment and personalized outreach",
    githubUrl: links.repos.automationSystems,
    sourceLabel: "n8n · GitHub",
    bullets: [
      "HubSpot-triggered enrich",
      "Social profile scrape and merge",
      "Personalized Gmail send",
    ],
  },
  {
    id: "n8n-lead-research",
    period: "2025 to 2026",
    name: "AI Lead Research Engine",
    outcomeLine:
      "Sheet of leads in, company research agent, AI sales draft, send when you trigger the link.",
    problem:
      "Lead lists are cheap. Research and personalization are not. Manual ICP work does not scale.",
    role: "Orchestrator: sheets hub, research agent, sales assistant.",
    build:
      "Google Sheets as the source, looped company research with Groq and web search, AI Sales Assistant drafts, webhook send path.",
    result:
      "A repeatable GTM research and intro-email machine that runs from one sheet.",
    tools: ["n8n", "Google Sheets", "Groq", "Web search", "AI Agent"],
    tag: "n8n",
    hireRank: 5,
    featured: true,
    image: "/projects/n8n-lead-research.png",
    imageAlt: "n8n canvas for AI lead research and personalized email",
    githubUrl: links.repos.automationSystems,
    sourceLabel: "n8n · GitHub",
    bullets: [
      "Per-lead company research",
      "AI sales email draft",
      "Sheet-driven send control",
    ],
  },

  // ── Explained projects (shadow / no single UI) ─────────────────
  {
    id: "show-rate-guardian",
    period: "Late 2025",
    name: "Show-Rate Guardian",
    outcomeLine:
      "Revenue protection at the meeting layer. Score no-show risk, pick channel and timing, follow up without someone babysitting every booking.",
    problem:
      "Booked sales calls no-show. Generic reminders ignore risk, timing, and channel. Every missed meeting is revenue you already paid to book.",
    role: "Designed and ran the agent loop (risk, action, log). Runtime was Hermes-based; that agent stack is no longer active.",
    githubUrl: links.repos.showRate,
    build:
      "On booking or calendar event: pull context, score risk with an LLM, choose channel and delay (SMS, email, or call path), send a reminder or offer reschedule, write the outcome to a log or sheet. Human override when the score is messy.",
    result:
      "Maps AI to a number sales already tracks: show rate and protected meeting revenue. Not chatbot engagement.",
    tools: ["Agent runtime (Hermes, retired)", "LLMs", "Calendar APIs", "Messaging channels", "Logs / Sheets"],
    tag: "Automation",
    hireRank: 6,
    featured: true,
    sourceLabel: "Shadow agent · explained",
    bullets: [
      "Risk score drives channel and timing",
      "Multi-channel reminder path",
      "Outcome logged for ops review",
    ],
    howItWorks:
      "This was never meant to be a product people open. It sat behind the calendar. When a meeting was booked, the agent scored how likely the lead was to no-show (history, source, lag to meeting, incomplete data). High risk got earlier or multi-touch reminders; low risk got a light touch. Messages went out through the usual messaging tools, and every decision landed in a run log so ops could audit later.",
    connectedTo:
      "Calendar or booking source, agent runtime, LLM scoring, SMS/email providers, then a spreadsheet or CRM log. Classic ops agent shape: event in, decision out, side effects on channels, no end-user dashboard.",
    hosting:
      "Background agent in a Hermes environment with model APIs and calendar/message integrations. No public URL. Hermes is off my stack now; the design and loop still stand as implementation work.",
    whyNoScreenshot:
      "There was no single product screen. The UI was calendar notifications and messages people already get. Control plane was agent config and logs. After retiring Hermes, there is no live instance to open, so this card explains the architecture instead of faking a mockup.",
  },
  {
    id: "agency-os-antigravity",
    period: "Late 2025 to early 2026",
    name: "Agency OS (Antigravity)",
    outcomeLine:
      "Autonomous outbound factory for Fractional CFOs. Golden Sheet and GDoc cloning at scale on Modal and Google Workspace, quality-first Profit Gap assets.",
    problem:
      "Spray-and-pray outbound kills boutique trust. fCFOs need hyper-personalized magnets and campaigns without a $25k/mo retainer.",
    role: "Built Agency OS with Antigravity agent rules: constitution, memory, production runners, token-volume auth pattern.",
    build:
      "Verified Clone Pattern: clone production-perfect Sheets and GDocs, personalize at scale with a multi-OAuth token pool on Modal volumes. V7 asset generator hard-fails instead of quiet low-quality fallbacks. Batches of 1k+ verified assets.",
    result:
      "Production outbound with SOPs, glass-box telemetry, and agent-operated mass personalization, documented end to end.",
    tools: ["Python", "Modal", "Google Workspace APIs", "Antigravity / OpenCode", "Perplexity"],
    tag: "AI",
    hireRank: 7,
    githubUrl: links.repos.agencyOs,
    sourceLabel: "Full system · GitHub",
    bullets: [
      "Profit Gap / Runway Analysis assets",
      "Modal runners and OAuth volume",
      "AGENTS / MEMORY / STATUS operating system",
    ],
    howItWorks:
      "Antigravity is the agent persona that runs Agency OS. Always read AGENTS, STATUS, and MEMORY before work. Production scripts (modal_verified_runner_turbo, verified_asset_generator) clone golden templates, personalize per lead, and write campaign-ready assets. Auth tokens refresh on a Modal volume shared by runners, never baked into images.",
    connectedTo:
      "Apollo-class lead sources into a Python/Modal factory, out to Google Sheets and Docs, then campaign ESP handoff. Agent skills cover lead generation, asset cloning, and session protocol.",
    hosting:
      "Modal cloud for batch generation; Google Workspace as the asset plane; agent workspace on OpenCode/Antigravity. Public docs and scripts: github.com/Deekshak11/agency-os. Private full backup: Agency_OS.",
    whyNoScreenshot:
      "The product surface is batch jobs, Google assets, and agent context files, not one app window. Open GitHub for architecture, SOPs, and runners. The portfolio explains the system without leaking client lead data.",
  },
  {
    id: "signal-os",
    period: "2026",
    name: "Signal OS / Agentic infrastructure",
    outcomeLine:
      "Always-on agentic infrastructure: Mission Control, Hermes runtime, Hindsight memory, hourly GitHub DR backups. First wedge was Show-Rate Guardian.",
    problem:
      "Solo operators need 24/7 agent ops with memory, skills, and restore-from-wipe resilience. A chat tab that forgets everything is not enough.",
    role: "Designed and operated the Signal OS / Agentic OS stack, Mission Control UI, and backup/restore protocol.",
    build:
      "Docker agent runtime, Mission Control (chat, kanban, memory), Hindsight graph, skill packs, hourly GitHub sync. Harness idea: UI independent of the underlying model and runtime.",
    result:
      "Documented, restorable agentic infrastructure with Show-Rate as the first product skill.",
    tools: ["Hermes", "Docker", "Hindsight", "Mission Control", "GitHub backup"],
    tag: "AI Agents",
    hireRank: 8,
    githubUrl: links.repos.signalOs,
    sourceLabel: "Infrastructure · GitHub",
    bullets: [
      "Mission Control and agent runtime",
      "Hindsight memory graph",
      "Hourly DR backup to GitHub",
    ],
    howItWorks:
      "Signal OS is the always-on layer under product skills. Hermes (or equivalent) runs around the clock. Mission Control surfaces chat, kanban, and memory. Hindsight holds long-term graph memory. Skills like Show-Rate Guardian plug in as operator-facing wedges.",
    connectedTo:
      "Agent runtime, skills (Show-Rate and others), tools and APIs, Hindsight plus session capture, GitHub backup for disaster recovery.",
    hosting:
      "Docker Compose historically on a VPS; public docs on github.com/Deekshak11/signal-os. Full runtime state stays in a private Agentic-OS backup.",
    whyNoScreenshot:
      "Ops surface is Mission Control and agent sessions, often private. Architecture docs and Show-Rate skills on GitHub are the hire-facing proof.",
  },
  {
    id: "automation-foundations",
    period: "2024 to early 2025",
    name: "Automation foundations",
    outcomeLine:
      "Manual ops turned into composable workflows with retries and dead-letters. The boring reliability layer agents need later.",
    problem:
      "Hours lost to routing, notifications, and CRM upkeep. Early automations broke silently when APIs failed.",
    role: "Automation engineer. Design workflows that fail loud and recover.",
    build:
      "n8n / Make / Zapier compositions: triggers, branches, retries, dead-letter paths, notifications on failure. Same discipline later reused for agentic systems.",
    result:
      "Predictable throughput and fewer silent failures. Foundation for every multi-step agent that came after.",
    tools: ["n8n", "Make", "Zapier", "Webhooks", "CRM"],
    tag: "Automation",
    hireRank: 9,
    githubUrl: links.repos.automationSystems,
    sourceLabel: "Ops layer · explained",
    bullets: [
      "Retries and dead-letters",
      "Webhook and CRM plumbing",
      "Reliability before agents",
    ],
    howItWorks:
      "Classic iPaaS automation: event or schedule fires, transform, call systems of record, branch on status, retry transient errors, park poison messages. No LLM required. This is the boring half of production AI that keeps agents from becoming expensive chaos.",
    connectedTo:
      "Forms, CRMs, email, Slack/Teams, sheets, whatever ops already used. Workflows sat between SaaS tools as glue. Humans only touched exceptions.",
    hosting:
      "n8n / Make / Zapier cloud (and later self-hosted n8n patterns). Credentials live in the automation platform, not in a custom app. Many flows were internal with no public domain.",
    whyNoScreenshot:
      "Dozens of small flows, not one flagship UI. Screenshots of client CRMs or private workspaces are not portable. The portable proof is the pattern: retries, dead-letters, explicit failure paths, described here.",
  },
  {
    id: "techyzer",
    period: "2025",
    name: "TechYzer collaboration",
    outcomeLine:
      "Independent GTM and engagement loop for a growth offer: landing, research, content system. Not employment.",
    problem:
      "Fragmented positioning and no reliable path from stranger to qualified interest.",
    role: "Independent collaborator on landing page, GTM research, and a Skool-style content system.",
    build:
      "Conversion landing plus research-backed messaging. Content cadence in community tooling so inbound had a place to land.",
    result:
      "A repeatable path from awareness to qualified interest without a full sales team.",
    tools: ["GTM", "Landing pages", "Skool / community", "Research"],
    tag: "Web",
    hireRank: 10,
    sourceLabel: "Collab · explained",
    bullets: [
      "Positioning and landing",
      "Research-backed messaging",
      "Community engagement loop",
    ],
    howItWorks:
      "Not an agent product. A GTM loop. Research clarified who the offer was for. Landing converted cold traffic. Community and content kept prospects warm and filtered tire-kickers. Independent collaboration, not a W-2 role.",
    connectedTo:
      "Site or landing, analytics, content community, then manual or light-automated follow-up. Optional later glue to CRM and email tools.",
    hosting:
      "Marketing site plus community platform (Skool-class). Standard web hosting. No custom agent backend.",
    whyNoScreenshot:
      "Client and collab surfaces and private community spaces are not ideal portfolio assets without clearance. The hire signal is the GTM loop design, stated clearly.",
  },
  {
    id: "client-sites",
    period: "Mid 2024",
    name: "Client websites + local SEO",
    outcomeLine:
      "Fast AI-assisted marketing sites for SMBs. pantherfitness.in and k2salon.in, with local brand search strength.",
    problem:
      "Local businesses needed findable conversion sites without agency timelines or retainers.",
    role: "Builder: conversion pages, SEO foundations, brand and local intent.",
    build:
      "AI-assisted page generation refined into real marketing sites: structure, copy, local SEO basics, deploy.",
    result:
      "Live properties. Brand searches ranking #1 for those clients in their local context.",
    tools: ["Lovable", "SEO", "Web deploy"],
    tag: "Web",
    hireRank: 11,
    liveUrl: "https://pantherfitness.in",
    sourceLabel: "Live sites",
    bullets: [
      "SMB conversion pages",
      "Local SEO foundations",
      "Live client properties",
    ],
    howItWorks:
      "Standard web delivery, sped up with AI-assisted build tools, then finished as real public sites. Focus was speed-to-live and local discoverability, not a custom backend.",
    connectedTo:
      "Standalone marketing sites. Optional Google Business and analytics. Not wired into the later agent stack.",
    hosting:
      "Public web hosting for each client domain (for example pantherfitness.in). Open live where links still work.",
    whyNoScreenshot:
      "Live sites are the proof. Use Open live. No need for a frozen PNG when the real property is one click away, and client pages change over time.",
  },
];

export const flagship = caseStudies.find((p) => p.id === "business-os")!;

export const featuredGrid = [...caseStudies]
  .filter((p) => p.image)
  .sort((a, b) => a.hireRank - b.hireRank);

export const explainedGrid = [...caseStudies]
  .filter((p) => !p.image)
  .sort((a, b) => a.hireRank - b.hireRank);

export function hasSnapshot(p: CaseStudy): boolean {
  return Boolean(p.image);
}
