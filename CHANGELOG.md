# Changelog

All notable changes to **Super Site Master** are documented in this file.

## [1.0.0] - 2026-12-16

### Added
- Core Progressive Disclosure skill orchestrator (`skills/super-site-master/SKILL.md`) with 7-phase workflow and Hard Gates.
- 8 specialized reference modules covering anti-AI-slop art direction, 3-layer design systems, CRO/SEO, React/Next.js + Core Web Vitals, WCAG 2.2 AA + Playwright testing, full **Cloudflare Security** (`security-audit`, strict Edge CSP/headers, Workers isolation, fail-closed Turnstile `siteverify`, Zero Trust JWKS), unified pre-delivery checklist, and multi-device adaptation + 10 physical microinteractions.
- Zero-dependency Node.js favicon & PWA app icon pack generator (`scripts/generate-favicons.mjs`).
- AI agent discovery layer (`llms.txt`, `AGENTS.md`, `plugin.json`) and bilingual documentation (`README.md` + `README.pt-BR.md`).
- Automated GitHub Actions CI (`validate.yml`) verifying frontmatter, links, favicon generator execution, and PII/secret hygiene.
