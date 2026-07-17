# Employer-hire plan (site + GitHub + LinkedIn + demos)

**Target:** remote AI implementation / automation engineering roles (employer hire).  
**Not:** freelance client acquisition tone.

Recruiters often open **LinkedIn → GitHub** before or instead of a portfolio. All three surfaces must tell the same story with the same production proof.

---

## North star (same everywhere)

> **I ship production AI systems** — multi-agent orchestration, RAG, automation — that turn vague ops/GTM problems into reliable workflows. Flagship: **Business OS** (live).

---

## Phase A — Portfolio site

| # | Change | Status |
|---|--------|--------|
| A1 | Reorder: Hero → Featured → Work → About → Skills → Process → Why → Contact | Done |
| A2 | Employer hero: role + outcome + CTAs | Done |
| A3 | Flagship case study + **product snapshot** + Live | Done |
| A4 | **Show-first cards** (Gabriel-style): image, View snapshot, Live / n8n template | Done |
| A4b | 4 high-ROI **community n8n** systems + Business OS images in `/public/projects` | Done |
| A5 | About: short hire story | Done |
| A6 | Skills after proof | Done |
| A7 | Contact: employer CTA | Done |
| A8 | `links.ts` + `projects.ts` | Done |
| A9 | Deploy | Ongoing |

### n8n proof (orchestrator positioning)

Public community templates — free for anyone; portfolio shows orchestration of highest-ROI patterns:

1. AI BDR/GTM engine (real n8n canvas screenshot)  
2. AI Email + RAG responder  
3. HubSpot enrich + outreach  
4. AI lead research engine  

Honesty: labeled “Community template · free on n8n.io”.

**Copy rules:** first person · outcomes · no “passionate” · no skill bars · proof before personality.

---

## Phase B — Demo videos (same URL on site + GH + LI)

Record once, link everywhere.

| Project | Loom (fill when ready) | Script (60–90s) |
|---------|------------------------|-----------------|
| Business OS | `links.demos.businessOs` | Problem → chat/plan → approve → specialist outputs → live URL |
| Show-Rate Guardian | `links.demos.showRate` | No-show risk → score → channels → outcome metric framing |
| Lead gen pipeline | `links.demos.leadGen` | Source → enrich → personalize → deliver |

**Until Loom is ready:** site shows Live + GitHub; video button hidden if URL empty.

**Action for you:** record Looms, paste URLs into `src/lib/links.ts`.

---

## Phase C — GitHub (harsh truth channel)

| # | Task | Notes |
|---|------|--------|
| C1 | Create/confirm public repos | `business-os`, automation workflows, portfolio if public |
| C2 | **Secret scrub before every push** | Never commit `.env`, API keys, tokens, client data |
| C3 | `.gitignore` hardened | `.env*`, keys, chroma dumps, `node_modules`, dist |
| C4 | Pre-push check | `git secrets` / ripgrep for `sk-`, `api_key`, `BEGIN PRIVATE` |
| C5 | Professional README per repo | Problem · Architecture · Stack · Demo · Loom · How to run (no secrets) |
| C6 | Pin 3–4 production repos | Best first = Business OS |
| C7 | Profile README | Same one-line positioning as hero; links to site + demos |
| C8 | Clean junk | Unpin tutorials, empty forks, stale half-repos |

**Secret policy**

- Secrets only in `.env` / host env (Vercel, Modal) — never in repo history.
- If a key was ever committed: **rotate key**, then purge history (`git filter-repo`) before public.
- Workflow JSONs: strip credentials; use placeholders.

**Repo priority**

1. `business-os` — full product (apps/web + services/api), public-safe
2. `show-rate-guardian` (or workflows folder) — agentic automation
3. `lead-gen-pipeline` — outbound automation
4. Optional: portfolio site repo

---

## Phase D — LinkedIn (harsh truth channel)

| Field | Content |
|-------|---------|
| Headline | `AI Implementation Engineer · Multi-agent systems · RAG · Production automation` |
| About | Same story as site About (short); end with deekshak.site + app.deekshak.site |
| Featured | 1) Portfolio 2) Business OS live 3) Loom demo 4) Top GitHub repo |
| Experience | Impact bullets, not task lists |
| Open to work | Remote · AI Implementation / Automation / ML Ops adjacent |

Update Featured and headline **after** site + GitHub links are live.

---

## Phase E — Consistency checklist

Before applications:

- [ ] Hero line matches LinkedIn headline intent  
- [ ] Same 3–4 projects on site, GitHub pins, LinkedIn Featured  
- [ ] Every “Live” link works  
- [ ] Every “Demo video” is the same Loom URL on all three  
- [ ] No secrets in any public repo (`rg` scan)  
- [ ] Resume PDF (optional) links to same projects  

---

## Order of execution

1. **Site structure + copy** (this sprint)  
2. **GitHub:** scrub secrets → public Business OS + READMEs → pin  
3. **Record Looms** → fill `links.ts` → redeploy site  
4. **LinkedIn** headline / About / Featured  
5. Apply with one proof link pack: site · GH · Loom  

---

## Canonical links file

Edit once: `src/lib/links.ts`  
Projects: `src/lib/projects.ts`
