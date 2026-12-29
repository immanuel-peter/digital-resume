# Immanuel Peter

**CS & Physics @ University of Chicago '28 · Member of Technical Staff Intern @ Tensormesh**

Portfolio and technical blog at [ipeter.dev](https://ipeter.dev). Built for engineers and recruiters who want to understand what I build and how I think.

---

## Quick links

| | |
|---|---|
| **Resume** | [resume.pdf](https://ipeter.dev/resume.pdf) |
| **Site** | [ipeter.dev](https://ipeter.dev) |
| **LinkedIn** | [linkedin.com/in/immanuel-peter](https://www.linkedin.com/in/immanuel-peter/) |
| **GitHub** | [github.com/immanuel-peter](https://github.com/immanuel-peter) |
| **Email** | hello@ipeter.dev |

---

## What this site includes

- **Portfolio homepage** — Minimal single page: work, experience, open source, and education, with live Hugging Face download counts
- **ImmanuelAI** — Embedded chat widget powered by the OpenAI Responses API for Q&A about my background and work
- **Technical blog**
  - [Past the Projector](https://ipeter.dev/blog/past-the-projector) — It learns the word, but forgets where it is
  - [Late ≠ last](https://ipeter.dev/blog/late-not-last) — Do spatial questions want a middle layer?
  - [Vision Tower Bench](https://ipeter.dev/blog/vision-tower-bench) — Choosing a vision tower for a text-only LLM
- **[llms.txt](https://ipeter.dev/llms.txt)** — LLM-friendly site summary for discovery

---

## Experience snapshot

| Role | Company | Dates |
|------|---------|-------|
| MTS Intern | Tensormesh (LMCache team) | March 2026 – present |
| Open Source Contributor | Meta (Pyrefly) | Oct 2025 |
| Software Engineer Intern | Quantum Rings | Jun–Aug 2025 |
| Volunteer Tutor | Schoolhouse.world | 2021–present |

At Quantum Rings: 19 PRs, 43 contributions, schema refactors, telemetry aggregation (AWS SQS + TypeORM), queue-driven execution processing, and full-stack admin dashboards (NestJS, Next.js, Recharts).

---

## Notable projects

| Project | Description | Stack |
|---------|-------------|-------|
| **Hostess** | Docker Compose for Production | Go, Gin, Cobra, Kubernetes, PostgreSQL, Pulumi, Docker, Next.js |
| **Redis Operator** | Kubernetes operator for Redis (standalone, sentinel, cluster) with fencing-first failover | Go, Kubernetes, Redis, Helm, Prometheus |
| **AutoMoE** | MoE-based self-driving system for CARLA | Python, PyTorch, DDP, CUDA, CARLA, Hugging Face |
| **Matchbox** | AI-powered research matching platform | Next.js, FastAPI, ChromaDB, GCP, OpenAI API |
| **Grok Review** | Streaming GitHub PR code review with Grok 4 | Next.js, TypeScript, GitHub API, xAI API |

---

## Tech stack (this site)

- **Next.js 15**, **React 19**, **TypeScript**, **Tailwind CSS**
- **OpenAI Responses API** — embedded AI assistant
- **react-markdown** + **remark-gfm** — assistant rendering

---

## Main routes

| Route | Description |
|-------|-------------|
| `/` | Homepage portfolio |
| `/blog` | Technical writing index |
| `/blog/vision-tower-bench` | Vision Tower Bench report |
| `/blog/late-not-last` | Late ≠ last post |
| `/blog/past-the-projector` | Past the Projector post |
| `/resume.pdf` | Downloadable resume |
| `/llms.txt` | LLM-friendly site summary |
| `/api/chat` | Server route for ImmanuelAI |
| `/api/huggingface-dataset` | Hugging Face dataset download counts |
