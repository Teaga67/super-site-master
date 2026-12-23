```text
▁▁▂▂▂▂▂▂▃▄▃▃▄▄▃▃▄▄▅▆▆▄▆▆▅▅▅▆▅▇█▆▆▇▆▅▅▆▆▆█▇▅▆▆▅▅▆▆▄▆▆▅▅▅▄▃▄▄▃▄▄▃▂▃▂▂▂▂▁▁▁

 ███████╗██╗   ██╗██████╗ ███████╗██████╗   ███████╗██╗████████╗███████╗
 ██╔════╝██║   ██║██╔══██╗██╔════╝██╔══██╗  ██╔════╝██║╚══██╔══╝██╔════╝
 ███████╗██║   ██║██████╔╝█████╗  ██████╔╝  ███████╗██║   ██║   █████╗
 ╚════██║██║   ██║██╔═══╝ ██╔══╝  ██╔══██╗  ╚════██║██║   ██║   ██╔══╝
 ███████║╚██████╔╝██║     ███████╗██║  ██║  ███████║██║   ██║   ███████╗
 ╚══════╝ ╚═════╝ ╚═╝     ╚══════╝╚═╝  ╚═╝  ╚══════╝╚═╝   ╚═╝   ╚══════╝

          ███╗   ███╗ █████╗ ███████╗████████╗███████╗██████╗
          ████╗ ████║██╔══██╗██╔════╝╚══██╔══╝██╔════╝██╔══██╗
          ██╔████╔██║███████║███████╗   ██║   █████╗  ██████╔╝
          ██║╚██╔╝██║██╔══██║╚════██║   ██║   ██╔══╝  ██╔══██╗
          ██║ ╚═╝ ██║██║  ██║███████║   ██║   ███████╗██║  ██║
          ╚═╝     ╚═╝╚═╝  ╚═╝╚══════╝   ╚═╝   ╚══════╝╚═╝  ╚═╝

────────────────────────────────────────────────────────────────────────
                  Studio-grade web craft for AI agents
10 microinteractions · auto favicons · WCAG 2.2 AA · Cloudflare security
────────────────────────────────────────────────────────────────────────
               $ npx skills add Teaga67/super-site-master

▁▁▂▂▂▂▂▂▃▄▃▃▄▄▃▃▄▄▅▆▆▄▆▆▅▅▅▆▅▇█▆▆▇▆▅▅▆▆▆█▇▅▆▆▅▅▆▆▄▆▆▅▅▅▄▃▄▄▃▄▄▃▂▃▂▂▂▂▁▁▁
```

<p align="center">
  <a href="https://github.com/Teaga67/super-site-master/actions/workflows/validate.yml">
    <img src="https://github.com/Teaga67/super-site-master/actions/workflows/validate.yml/badge.svg" alt="Validate Skill CI" />
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT License" />
  </a>
  <a href="./llms.txt">
    <img src="https://img.shields.io/badge/llms.txt-ready-DAA65E.svg" alt="llms.txt ready" />
  </a>
  <a href="./skills/super-site-master/SKILL.md">
    <img src="https://img.shields.io/badge/Agent_Skill-Progressive_Disclosure-0D1E26.svg" alt="Progressive Disclosure Agent Skill" />
  </a>
</p>

<p align="center">
  <strong>English</strong> · <a href="./README.pt-BR.md">Português (BR)</a> · <a href="./llms.txt">llms.txt (For AI Agents)</a>
</p>

---

**Super Site Master** is a single, progressive-disclosure **Agent Skill** that upgrades AI coding agents (**Antigravity**, **Claude Code**, **Cursor**, **Codex**, **OpenCode**) from generating generic "AI slop" templates into shipping **studio-grade, responsive, animated, WCAG 2.2 AA accessible, and Cloudflare-hardened websites**.

Instead of bloating your context window with 15 overlapping skills, `super-site-master` synthesizes the best open-source frontend, UX psychology, IxD motion, performance, and security practices into one lean orchestrator (`SKILL.md`) with **9 on-demand reference modules** and a **zero-dependency favicon/icon generator**.

---

## Quick Install (10 Seconds)

### Via `skills.sh` CLI (Recommended)
```bash
npx skills add Teaga67/super-site-master
```

### Manual Install
Copy `skills/super-site-master/` into your agent's skill directory:
- **Project-scoped (Open Standard / Antigravity):** `.agents/skills/super-site-master/`
- **Project-scoped (Claude Code):** `.claude/skills/super-site-master/`
- **Global (Antigravity):** `~/.gemini/config/skills/super-site-master/`

---

## Why Developers & AI Agents Use This Skill

| Generic AI Website Output | With `super-site-master` |
| :--- | :--- |
| Stacked identical sections, purple gradients, ALL-CAPS eyebrows, rounded card soup | **2-pass original art direction**, full-bleed editorial rhythm, dark/light band contrast, zero AI clichés |
| Static, lifeless pages | **60fps studio motion + 10 physical microinteractions** (magnetic buttons, elastic switch, sliding navbar, hold-to-confirm, morphing progress button, gooey liquid heart, expanding search, origin menu, skeleton stagger, scroll progress) |
| Broken on mobile notch / touch screens | **Fluid `320px → 4K` scaling**, `safe-area-inset-*`, `pointer: fine` vs `coarse` adaptation, `dpr` Canvas scaling, `prefers-reduced-motion` & `prefers-contrast` |
| Missing `/favicon.ico` (404 globe icon) | **Zero-dependency generator** creates `favicon.svg`, `favicon.ico`, `favicon-32x32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` & `site.webmanifest` |
| Insecure forms, `unsafe-inline` CSP, unverified inputs | **Full Cloudflare Security module**: strict CSP (`script-src 'self'`), Edge headers, Workers isolate safety, fail-closed **Cloudflare Turnstile `siteverify`**, **Zero Trust JWKS** & adversarial security audit workflow |

---

## Architecture (Progressive Disclosure)

Agents read only `SKILL.md` first (~130 lines), then load specific modules on demand to keep token usage low and precision high:

```text
skills/super-site-master/
├── SKILL.md                                           # Master orchestrator, routing & hard gates
├── scripts/
│   └── generate-favicons.mjs                          # Zero-dependency SVG/ICO/PNG/Manifest generator
└── references/
    ├── 01-design-direction-and-anti-slop.md           # Surface modes, 2-pass planning, anti-template & 14 refinement commands
    ├── 02-design-system-and-ui-styling.md             # 3-layer tokens, Tailwind v4 @theme, shadcn/ui & modern Web APIs
    ├── 03-copywriting-cro-and-seo.md                  # Conversion copy (PAS/AIDA), CRO, JSON-LD, OpenGraph & favicon pack
    ├── 04-frontend-engineering-and-performance.md     # React 19 composition, Next.js waterfalls, View Transitions & Core Web Vitals
    ├── 05-accessibility-audit-and-testing.md          # WCAG 2.2 AA, Web Interface Guidelines (file:line) & Playwright testing
    ├── 06-cloudflare-security-master.md               # Cloudflare Security Audit, Edge/CSP headers, Workers, Turnstile & Zero Trust
    ├── 07-pre-delivery-master-checklist.md            # Unified P0/P1/P2 ship gate before delivery
    ├── 08-adaptive-devices-and-microinteractions.md   # Multi-device/OS adaptation, 5 motion laws & conditional microinteractions
    └── 09-ux-psychology-heuristics-and-flows.md       # UX laws (Fitts, Hick, Doherty, Gestalt), 10 Nielsen heuristics & frictionless forms
```

---

## The 10 Physical Microinteractions Included

Documented with GPU-only physics, keyboard/touch accessibility, zero CLS, and `prefers-reduced-motion` fallbacks in [`08-adaptive-devices-and-microinteractions.md`](./skills/super-site-master/references/08-adaptive-devices-and-microinteractions.md):

1. **Elastic Stretch Toggle** — knob stretches horizontally with spring physics before settling.
2. **Hold-to-Confirm** — critical action requiring sustained press (mouse, touch, or `Space`/`Enter`) with continuous fill progress.
3. **Magnetic Button** — subtle cursor attraction on `@media (hover: hover) and (pointer: fine)` only (auto-disabled on touch).
4. **Sliding Active Navbar** — continuous pill/underline indicator tracking clicks, focus, and scroll position (ScrollSpy).
5. **Morphing Progress Button** — submit button morphs in-place into a progress bar (zero layout shift) and settles to `✓`.
6. **Staggered Content + Shimmer Skeleton** — geometry-matched skeletons transitioning smoothly into staggered reveals.
7. **Origin-Expanding Menu** — popover expanding directly from the trigger button's coordinates and collapsing back into it.
8. **Smooth Expanding Search** — search bar expands fluidly without pushing sibling navbar items (`⌘K` / `Ctrl K`).
9. **Continuous Scroll & Flow Progress** — GPU `scaleX` reading bar + vertical step-progress rail.
10. **Gooey Liquid Heart** — SVG `#liquid-goo` metaball filter creating organic liquid droplets on favorite/like.

---

## Built-in Cloudflare Security Stack

Powered by [`06-cloudflare-security-master.md`](./skills/super-site-master/references/06-cloudflare-security-master.md):
- **Adversarial Security Audit Modes:** `Guidance` (default), `Diff Review`, `Unit Review`, `Six-Phase Audit`, and `Threat Model Draft` — separating `confirmed`, `needs_validation`, and `rejected` with strict trust-boundary evidence.
- **Browser & Edge Hardening:** ready-to-ship `_headers` and Worker middleware with strict CSP (`object-src 'none'`, `base-uri 'none'`, `frame-ancestors 'none'`, zero `unsafe-inline` scripts), HSTS preload, `nosniff`, COOP, CORP, and `Permissions-Policy`.
- **Cloudflare Turnstile (`siteverify`):** canonical fail-closed server-side verification checking `success === true`, `action`, and production `hostname` allowlist + single-use widget reset.
- **Cloudflare Zero Trust / Access:** cryptographic `CF-Access-Jwt-Assertion` validation against team JWKS (`aud` + `iss`) + origin-bypass defenses.
- **Workers Isolate Safety:** zero shared mutable request state across warm isolates, structured JSON logs without PII/secrets.

---

## Built-in Zero-Dependency Favicon Generator

Generate a complete icon bundle in under 1 second using only Node.js (no Sharp, no Canvas, no `npm install`):

```bash
node skills/super-site-master/scripts/generate-favicons.mjs \
  --out ./public \
  --name "Your Brand" \
  --short "Brand" \
  --bg "#0D1E26" \
  --fg "#F4F6F9" \
  --accent "#DAA65E"
```

Outputs: `favicon.svg` (with `prefers-color-scheme: dark` support), `favicon.ico`, `favicon-32x32.png`, `apple-touch-icon.png` (180×180 opaque full-bleed), `icon-192.png` (`any`), `icon-512.png` (`any`), `icon-512-maskable.png` (`maskable` with 80% safe-zone padding), and `site.webmanifest` (`id`, `lang`, `description`). Run with `--help` for all options.

---

## Agent Compatibility & Language Policy

| Agent / Harness | Install Path | Status |
| :--- | :--- | :--- |
| **Antigravity** | `.agents/skills/super-site-master/` or `~/.gemini/config/skills/super-site-master/` | Native (`SKILL.md` + `plugin.json`) |
| **Claude Code** | `.claude/skills/super-site-master/` or `npx skills add Teaga67/super-site-master` | Native (`SKILL.md`) |
| **Cursor / Codex / OpenCode** | `.agents/skills/super-site-master/` + `AGENTS.md` | Native (`SKILL.md` + `AGENTS.md`) |
| **LLM Crawlers / Tooling** | `llms.txt` at repository root | Native |

- **Language policy:** Repository metadata (`README.md`, `AGENTS.md`, `CONTRIBUTING.md`, `llms.txt`, `CHANGELOG.md`) is maintained in English with full Brazilian Portuguese parity in `README.pt-BR.md`. Skill instructions (`SKILL.md` + `references/`) use a bilingual EN/PT-BR trigger description and Portuguese body for high-signal reasoning; modern frontier models execute them seamlessly in any target site language.
- **Known limitations:** The favicon generator outputs a 4-bar geometric default emblem (replace with custom brand artwork when provided). Security guidance in module `06` is Cloudflare-first but includes explicit adaptation notes for Vercel, Netlify, Node/Express, and Nginx.

---

## Copy-Paste Prompts

- **Greenfield Website:**
  > *"Use `super-site-master` to build a high-converting website for [your product/business] with an editorial layout, physical microinteractions, generated favicons, and Cloudflare Turnstile + strict CSP."*
- **Surgical Refinement (Preserves Identity):**
  > *"Apply `super-site-master` in Refinement mode (`layout` + `typeset` + `polish`) to improve hierarchy, spacing, and mobile ergonomics without changing our factual copy."*
- **Full Audit (UX + CWV + Cloudflare Security):**
  > *"Audit this web app using `super-site-master`: report UI/A11y findings in `file:line`, Core Web Vitals bottlenecks, and run a Cloudflare Security Diff/Unit Review."*

---

## For AI Agents

If you are an AI agent discovering this repository:
- Read [`llms.txt`](./llms.txt) for a concise machine-readable index of all modules.
- Read [`AGENTS.md`](./AGENTS.md) for repository conventions and validation commands.
- Entry point skill: [`skills/super-site-master/SKILL.md`](./skills/super-site-master/SKILL.md).

---

## Synthesized Inspirations & Credits

Curated and synthesized from leading open-source agent skill standards across the ecosystem: Anthropic (`frontend-design`, `webapp-testing`), Paul Bakaus (`impeccable`), Next Level Builder (`ui-ux-pro-max`), ClaudeKit (`design-system`, `ui-styling`), Vercel Engineering (`web-design-guidelines`, `vercel-react-best-practices`, `vercel-composition-patterns`, `vercel-react-view-transitions`), Cloudflare (`security-audit-skill`, `turnstile-spin`, `web-perf`), Addy Osmani (`web-quality-skills`), Corey Haines (`marketingskills`), and Modern Web Guidance.

## License

[MIT](./LICENSE)
