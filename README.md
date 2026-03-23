# MARA Alpha

MARA is an Autonomous Marketing Department - a system of specialized AI agents working together to plan, create, distribute, and optimize content.

---

## 🚀 Concept

MARA operates as a marketing system, not a tool:

Strategy → Content → Distribution → Analysis → Loop

Instead of using software, users “hire” agents that perform specific marketing roles.

---

## 🧠 Current Version

**v0.1 - Marketing Loop Interface**

- Visual marketing flow (Strategist → Content → Distribution → Analyst)
- Brand Brain (global system input)
- Content Agent V1 for ALGA-focused content generation

---

## 🎯 Current Focus

- Content Agent V1 (in development)
- Brand Brain injection into outputs
- Structured multi-platform content generation

---

## 🛠 Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- OpenAI Responses API

---

## 📦 Status

Internal MVP - actively evolving

This version is used daily to test and refine the system before scaling.

---

## 🔮 Vision

MARA is designed to become a system that:

- Understands a business
- Creates marketing strategy
- Produces content
- Distributes it
- Learns from results
- Improves continuously

All with minimal human input.

---

## ⚡ Philosophy

MARA is not a content generator.

It is a system that learns how to grow a business through content.

---

## Local Setup

1. Copy `.env.example` to `.env.local`
2. Set `OPENAI_API_KEY`
3. Run `npm run dev`

The Content Agent now generates ALGA-focused LinkedIn, YouTube, and Substack drafts aimed at free trial signups.

---

## Environment Setup

Create a `.env.local` file:

```bash
OPENAI_API_KEY=your_openai_api_key_here
```

For production (Vercel), add the same variable in Project Settings -> Environment Variables.
