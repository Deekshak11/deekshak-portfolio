import { links } from "./links";

/**
 * Portfolio projects — two proof modes:
 * 1) Snapshot: real PNG (+ optional live)
 * 2) Explained: shadow / retired systems — architecture + hosting + why no UI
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
  demoVideoUrl?: string;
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
      "Live multi-agent product: vague problem → plan lock → specialist agents → paste-ready outputs.",
    problem:
      "Business teams get AI chat that dumps ideas — no path from messy request to approved plan and executable artifacts.",
    role: "Sole builder — product, orchestration, RAG strategist, web UI, deploy.",
    build:
      "Strategist RAG → structured plan + human approval → Copy/Builder specialists → real drafts. FastAPI/Modal + React on Vercel.",
    result: "Public demo at app.deekshak.site — open it live from this page.",
    tools: ["Grok Build", "RAG", "Multi-agent", "Modal", "Vercel"],
    tag: "AI Agents",
    hireRank: 1,
    featured: true,
    image: "/projects/business-os-live.png",
    imageAlt: "Business OS product UI — strategist chat and pipeline",
    liveUrl: links.businessOs,
    githubUrl: links.repos.businessOs,
    sourceLabel: "Original product · live",
    bullets: [
      "Plan lock + human approval",
      "Specialist agent execution",
      "Clickable production demo",
    ],
  },
  {
    id: "n8n-bdr-engine",
    period: "2025 – 2026",
    name: "AI BDR / GTM Engine",
    outcomeLine:
      "End-to-end outbound OS: agency enrich → Apollo scrape → Instantly campaign → email verify.",
    problem:
      "Outbound dies on generic sequences and manual research. Teams need volume with real personalization.",
    role: "Orchestrator — multi-stage GTM/BDR automation on n8n.",
    build:
      "Airtable-backed agency enrichment, Apollo lead scrape, Instantly campaign create, deliverability verification.",
    result:
      "Full GTM machine in one workflow canvas — research to campaign without a headcount army.",
    tools: ["n8n", "Apollo", "Airtable", "Instantly", "Emailable"],
    tag: "n8n",
    hireRank: 2,
    featured: true,
    image: "/projects/n8n-bdr-gtm.png",
    imageAlt: "n8n canvas — AI BDR / GTM multi-stage workflow",
    githubUrl: links.repos.automationSystems,
    sourceLabel: "n8n · GitHub",
    bullets: [
      "Agency + ICP enrichment",
      "Apollo scrape → Airtable leads",
      "Instantly campaign + email verify",
    ],
  },
  {
    id: "n8n-email-rag",
    period: "2025 – 2026",
    name: "AI Email + RAG Responder",
    outcomeLine:
      "Inbox → summarize → classify → RAG draft → review → send — grounded email automation.",
    problem:
      "Support and ops inboxes bury teams in repetitive questions that already live in docs.",
    role: "Orchestrator — email trigger, vector store, LLM draft path.",
    build:
      "IMAP trigger, Qdrant + Drive docs, DeepSeek/OpenAI summarize & classify, write + review + send.",
    result:
      "First-pass email handling with company-knowledge-grounded replies.",
    tools: ["n8n", "IMAP", "Qdrant", "Google Drive", "OpenAI", "DeepSeek"],
    tag: "n8n",
    hireRank: 3,
    featured: true,
    image: "/projects/n8n-email-rag.png",
    imageAlt: "n8n canvas — AI email summarize, classify, RAG respond",
    githubUrl: links.repos.automationSystems,
    sourceLabel: "n8n · GitHub",
    bullets: [
      "Docs vectorized to Qdrant",
      "Classify + grounded draft",
      "Review step before send",
    ],
  },
  {
    id: "n8n-hubspot-enrich",
    period: "2025 – 2026",
    name: "HubSpot Enrich + Outreach",
    outcomeLine:
      "CRM contact → Phantombuster social scrape → merge → AI personalize → Gmail send.",
    problem:
      "HubSpot contacts arrive thin. SDRs burn time researching before they can write one line.",
    role: "Orchestrator — CRM webhook → social enrich → AI draft → send.",
    build:
      "HubSpot webhook, Twitter/LinkedIn scrapers, parse/merge profile data, LangChain/OpenAI personalized email, Gmail.",
    result: "Every new CRM contact leaves enriched and outreach-ready.",
    tools: ["n8n", "HubSpot", "Phantombuster", "OpenAI", "Gmail"],
    tag: "n8n",
    hireRank: 4,
    featured: true,
    image: "/projects/n8n-hubspot-enrich.png",
    imageAlt: "n8n canvas — HubSpot enrichment and personalized outreach",
    githubUrl: links.repos.automationSystems,
    sourceLabel: "n8n · GitHub",
    bullets: [
      "HubSpot-triggered enrich",
      "Social profile scrape + merge",
      "Personalized Gmail send",
    ],
  },
  {
    id: "n8n-lead-research",
    period: "2025 – 2026",
    name: "AI Lead Research Engine",
    outcomeLine:
      "Sheets leads → company research agent → AI sales draft → send-link trigger.",
    problem:
      "Lead lists are cheap; research and personalization are not. Manual ICP work does not scale.",
    role: "Orchestrator — sheets hub, research agent, sales assistant.",
    build:
      "Google Sheets source, looped company research with Groq + web search, AI Sales Assistant drafts, webhook send path.",
    result:
      "Repeatable GTM research + intro email machine from one sheet.",
    tools: ["n8n", "Google Sheets", "Groq", "Web search", "AI Agent"],
    tag: "n8n",
    hireRank: 5,
    featured: true,
    image: "/projects/n8n-lead-research.png",
    imageAlt: "n8n canvas — AI lead research and personalized email",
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
      "Agentic revenue protection at the meeting layer — score no-show risk, pick channel & timing, follow up without a human babysitter.",
    problem:
      "Booked sales calls no-show. Generic reminders ignore risk, timing, and channel. Every missed meeting is protected revenue gone.",
    role: "Designed and ran the agent loop (risk → action → log). Runtime was Hermes-based; that agent stack is no longer active.",
    githubUrl: links.repos.showRate,
    build:
      "On booking (or calendar event): pull context → LLM risk score → choose channel/delay (SMS/email/call path) → send reminder or offer reschedule → write outcome back to a log/sheet. Human override path when score is ambiguous.",
    result:
      "Maps AI directly to a number sales already tracks: show rate / protected meeting revenue — not “chatbot engagement.”",
    tools: ["Agent runtime (Hermes, retired)", "LLMs", "Calendar APIs", "Messaging channels", "Logs / Sheets"],
    tag: "Automation",
    hireRank: 6,
    featured: true,
    sourceLabel: "Shadow agent · explained",
    bullets: [
      "Risk score → channel & timing",
      "Multi-channel reminder path",
      "Outcome logged for ops review",
    ],
    howItWorks:
      "This system was never meant to be a product people “open.” It sat behind the calendar. When a meeting was booked, the agent scored how likely the lead was to no-show (history, lead source, lag to meeting, incomplete data). High risk → earlier or multi-touch reminders; low risk → light touch. Messages were drafted/sent through messaging integrations; every decision was written to a run log so ops could audit later.",
    connectedTo:
      "Calendar / booking source → agent runtime → LLM scoring → SMS/email (or similar) providers → spreadsheet or CRM log. Same pattern as production ops agents: event in, decision out, side effects on channels, no end-user dashboard.",
    hosting:
      "Ran as a background agent (Hermes agent environment + model APIs + calendar/message integrations). Not a public URL. Hermes has since been removed from my stack; the design and loop still stand as implementation work.",
    whyNoScreenshot:
      "There was no single product screen. The “UI” was calendar notifications and messages recipients already use. The control plane was agent config + logs. After retiring Hermes, there is no live instance to open — so this card is an architecture explanation, not a fake mockup.",
  },
  {
    id: "agency-os-antigravity",
    period: "Late 2025 – early 2026",
    name: "Agency OS (Antigravity)",
    outcomeLine:
      "Autonomous outbound factory for Fractional CFOs — Golden Sheet/GDoc cloning at scale on Modal + Google Workspace, quality-first “Profit Gap” assets.",
    problem:
      "Spray-and-pray outbound destroys boutique trust. fCFOs need hyper-personalized magnets and campaigns without $25k/mo retainers.",
    role: "Built Agency OS with Antigravity agent rules — constitution, memory, production runners, token-volume auth pattern.",
    build:
      "Verified Clone Pattern: clone production-perfect Sheets + GDocs, personalize at scale with multi-OAuth token pool on Modal volumes. V7 asset generator hard-fails instead of silent low-quality fallbacks. Batches of 1k+ verified assets.",
    result:
      "Production outbound system with SOPs, glass-box telemetry, and agent-operated mass personalization — documented end-to-end.",
    tools: ["Python", "Modal", "Google Workspace APIs", "Antigravity / OpenCode", "Perplexity"],
    tag: "AI",
    hireRank: 7,
    githubUrl: links.repos.agencyOs,
    sourceLabel: "Full system · GitHub",
    bullets: [
      "Profit Gap / Runway Analysis assets",
      "Modal runners + OAuth volume",
      "AGENTS / MEMORY / STATUS operating system",
    ],
    howItWorks:
      "Antigravity is the agent persona that runs Agency OS: always read AGENTS → STATUS → MEMORY before work. Production scripts (modal_verified_runner_turbo, verified_asset_generator) clone golden templates, apply lead-specific personalization, write campaign-ready assets. Auth tokens refresh on a Modal volume shared by runners — never baked into images.",
    connectedTo:
      "Apollo-class lead sources → Python/Modal factory → Google Sheets + Docs → campaign ESP handoff. Agent skills cover lead-generation, asset-cloning, session-protocol.",
    hosting:
      "Modal cloud for batch generation; Google Workspace as asset plane; agent workspace on OpenCode/Antigravity. Public docs + scripts: github.com/Deekshak11/agency-os. Private full backup: Agency_OS.",
    whyNoScreenshot:
      "The product surface is batch jobs, Google assets, and agent context files — not one app window. Open GitHub for architecture, SOPs, and runners; portfolio explains the system without leaking client lead data.",
  },
  {
    id: "signal-os",
    period: "2026",
    name: "Signal OS / Agentic infrastructure",
    outcomeLine:
      "Always-on agentic infrastructure — Mission Control, Hermes runtime, Hindsight memory, hourly GitHub DR backups. First wedge: Show-Rate Guardian.",
    problem:
      "Solo operators need 24/7 agent ops with memory, skills, and restore-from-wipe resilience — not a chat tab that forgets everything.",
    role: "Designed and operated Signal OS / Agentic OS stack; Mission Control UI; backup/restore protocol.",
    build:
      "Docker agent runtime + Mission Control (chat, kanban, memory) + Hindsight graph + skill packs + hourly GitHub sync. Harness vision: UI independent of underlying model/runtime.",
    result:
      "Documented, restorable agentic infrastructure with Show-Rate as the first product skill wedge.",
    tools: ["Hermes", "Docker", "Hindsight", "Mission Control", "GitHub backup"],
    tag: "AI Agents",
    hireRank: 8,
    githubUrl: links.repos.signalOs,
    sourceLabel: "Infrastructure · GitHub",
    bullets: [
      "Mission Control + agent runtime",
      "Hindsight memory graph",
      "Hourly DR backup to GitHub",
    ],
    howItWorks:
      "Signal OS is the always-on layer under product skills. Hermes (or equivalent) runs 24/7; Mission Control surfaces chat, kanban, and memory; Hindsight stores long-term graph memory; skills like Show-Rate Guardian plug in as operator-facing wedges.",
    connectedTo:
      "Agent runtime → skills (Show-Rate, etc.) → tools/APIs → Hindsight + session capture → GitHub backup for disaster recovery.",
    hosting:
      "Docker Compose historically on VPS; public docs on github.com/Deekshak11/signal-os. Full runtime state stays in private Agentic-OS backup.",
    whyNoScreenshot:
      "Ops surface is Mission Control + agent sessions, often private. Architecture docs and Show-Rate skills on GitHub are the hire-facing proof.",
  },
  {
    id: "automation-foundations",
    period: "2024 – Early 2025",
    name: "Automation foundations",
    outcomeLine:
      "Manual ops → composable workflows with retries and dead-letters — the boring reliability layer agents need later.",
    problem:
      "Hours lost to routing, notifications, CRM upkeep. Early automations broke silently when APIs failed.",
    role: "Automation engineer — design workflows that fail loud and recover.",
    build:
      "n8n / Make / Zapier compositions: triggers, branches, retries, dead-letter paths, notifications on failure. Same discipline later reused for agentic systems.",
    result:
      "Predictable throughput and fewer silent failures — foundation for every multi-step agent that came after.",
    tools: ["n8n", "Make", "Zapier", "Webhooks", "CRM"],
    tag: "Automation",
    hireRank: 8,
    githubUrl: links.repos.automationSystems,
    sourceLabel: "Ops layer · explained",
    bullets: [
      "Retries + dead-letters",
      "Webhook / CRM plumbing",
      "Reliability before agents",
    ],
    howItWorks:
      "Classic iPaaS automation: event or schedule fires → transform → call systems of record → branch on status → retry transient errors → park poison messages. No LLM required. This is the “boring half” of production AI that keeps agents from becoming expensive chaos.",
    connectedTo:
      "Forms, CRMs, email, Slack/Teams, sheets — whatever ops already used. Workflows sat between SaaS tools as glue; humans only touched exceptions.",
    hosting:
      "n8n / Make / Zapier cloud (and later self-hosted n8n patterns). Credentials in the automation platform, not in a custom app. Many flows were internal — no public domain.",
    whyNoScreenshot:
      "Dozens of small flows, not one flagship UI. Screenshots of client CRMs or private workspaces are not portable. The portable proof is the pattern: retries, dead-letters, explicit failure paths — described here.",
  },
  {
    id: "techyzer",
    period: "2025",
    name: "TechYzer collaboration",
    outcomeLine:
      "Independent GTM + engagement loop for a growth offer — landing, research, content system (not employment).",
    problem:
      "Fragmented positioning and no reliable path from stranger → qualified interest.",
    role: "Independent collaborator — landing page, GTM research, Skool-style content system.",
    build:
      "Conversion landing + research-backed messaging; content cadence in community/platform tooling so inbound had a place to land.",
    result:
      "Repeatable path from awareness to qualified interest without a full sales team.",
    tools: ["GTM", "Landing pages", "Skool / community", "Research"],
    tag: "Web",
    hireRank: 9,
    sourceLabel: "Collab · explained",
    bullets: [
      "Positioning + landing",
      "Research-backed messaging",
      "Community engagement loop",
    ],
    howItWorks:
      "Not an agent product — a GTM loop. Research clarified who the offer was for; landing converted cold traffic; community/content kept prospects warm and filtered tire-kickers. Independent collaboration, not a W-2 role.",
    connectedTo:
      "Site / landing → analytics → content community → manual or light-automated follow-up. Optional later glue to CRM/email tools.",
    hosting:
      "Marketing site + community platform (Skool-class). Standard web hosting; no custom agent backend.",
    whyNoScreenshot:
      "Client/collab surfaces and private community spaces aren’t ideal portfolio assets without clearance. The hire signal is the GTM loop design, stated clearly.",
  },
  {
    id: "client-sites",
    period: "Mid 2024",
    name: "Client websites + local SEO",
    outcomeLine:
      "Fast AI-assisted marketing sites for SMBs — pantherfitness.in & k2salon.in with local brand search strength.",
    problem:
      "Local businesses needed findable conversion sites without agency timelines or retainers.",
    role: "Builder — conversion pages, SEO foundations, brand + local intent.",
    build:
      "AI-assisted page generation refined into real marketing sites: structure, copy, local SEO basics, deploy.",
    result:
      "Live properties; brand searches ranking #1 for those clients in their local context.",
    tools: ["Lovable", "SEO", "Web deploy"],
    tag: "Web",
    hireRank: 10,
    liveUrl: "https://pantherfitness.in",
    sourceLabel: "Live sites",
    bullets: [
      "SMB conversion pages",
      "Local SEO foundations",
      "Live client properties",
    ],
    howItWorks:
      "Standard web delivery accelerated with AI-assisted build tools, then finished as real public sites. Focus was speed-to-live and local discoverability, not custom backend systems.",
    connectedTo:
      "Standalone marketing sites; optional Google Business / analytics. Not wired into the later agent stack.",
    hosting:
      "Public web hosting for each client domain (e.g. pantherfitness.in). Open live where links remain valid.",
    whyNoScreenshot:
      "Live sites are the proof — use Open live. Portfolio doesn’t need a frozen PNG when the real property is one click away (and client pages change over time).",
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
