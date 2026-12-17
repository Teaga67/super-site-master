# AGENTS.md

Instructions for AI coding agents inspecting, installing, or contributing to **Super Site Master**.

## Skill Discovery

- Primary skill entrypoint: `skills/super-site-master/SKILL.md`
- Machine-readable module map: `llms.txt`
- Progressive disclosure: read `skills/super-site-master/SKILL.md` first, then load only the specific reference files under `skills/super-site-master/references/` relevant to the user's request.
- Zero-dependency favicon generator: `skills/super-site-master/scripts/generate-favicons.mjs`

## Repository Invariants

1. Keep `skills/super-site-master/SKILL.md` lean and scannable; move bulky recipes and checklists to `references/`.
2. Never add external npm dependencies to `scripts/generate-favicons.mjs`.
3. Every UI/motion pattern added must preserve WCAG 2.2 AA, keyboard/touch operability, `prefers-reduced-motion`, and strict CSP compatibility (no inline `onclick=` or `style=` attributes).
4. Never commit personal data, local filesystem paths, credentials, or secrets.

## Verification Commands

```bash
node --check skills/super-site-master/scripts/generate-favicons.mjs
node skills/super-site-master/scripts/generate-favicons.mjs --out /tmp/favicon-check --name "Test" --short "Test" --bg "#0D1E26" --fg "#F4F6F9" --accent "#DAA65E"
```
