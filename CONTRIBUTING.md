# Contributing to Super Site Master

Thank you for helping improve **Super Site Master**!

## Guiding Principles

1. **Progressive Disclosure First:** Keep `skills/super-site-master/SKILL.md` concise (~120–160 lines). Put deep specifications, checklists, and code recipes in `skills/super-site-master/references/`.
2. **Zero Dependencies for Helpers:** Executable scripts in `skills/super-site-master/scripts/` must run on standard Node.js (`>= 20`, tested in CI on Node 22) without external packages.
3. **Security & Accessibility Are Non-Negotiable:** Every pattern must respect WCAG 2.2 AA, `prefers-reduced-motion`, strict CSP (no `unsafe-inline` scripts), and fail-closed Cloudflare security practices.
4. **No Personal Data or Local Paths:** Never commit machine-specific paths, credentials, or personal emails.

## Before Opening a Pull Request

Run the same checks enforced by CI:
- Verify all relative links in `skills/super-site-master/SKILL.md` resolve to existing files.
- Verify `node --check skills/super-site-master/scripts/generate-favicons.mjs` passes.
- Update `llms.txt` and `README.md` if you add or rename a module.
