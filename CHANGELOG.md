# Changelog

All notable changes to **Super Site Master** are documented in this file.

## [1.1.0] - 2026-12-23

### Added
- **New module `09-ux-psychology-heuristics-and-flows.md`:** Applied UX laws (Fitts, Hick, Jakob, Doherty `< 400ms`, Miller, Gestalt, Von Restorff, Peak-End, MAYA, anti-dark patterns), operational 10 Nielsen Heuristics checklist, dead-end-free navigation flows, 4 actionable empty states, and frictionless form ergonomics (onBlur validation, OTP paste/auto-advance, undo toast with hover pause, no spinner `< 200ms`).
- **Motion physics & optical craft additions (`02` & `08`):** Nested border-radius formula (`inner = outer - padding`), dark-mode surface elevation & desaturation, two-layer shadows, image scrims, optical icon alignment, logical CSS properties, 5 practical motion physics laws (proportional duration, asymmetric easing, interruptibility, exit animations, no spinner `< 200ms`), and 8 complementary high-utility product microinteractions (error shake, copy-to-check, undo toast, scroll fade mask, intent-delay tooltip, smart scroll header, SVG checkbox stroke, active press feedback).

### Fixed
- **Favicon & PWA icons (`generate-favicons.mjs`):** `apple-touch-icon.png` (180×180) and `icon-512-maskable.png` (512×512) now render with opaque full-bleed backgrounds (and 80% safe-zone scaling for maskable); `site.webmanifest` separates `purpose: "any"` and `purpose: "maskable"` entries and adds `id`, `lang`, and `description`.
- **Dark/Light `favicon.svg`:** Added `@media (prefers-color-scheme: dark)` CSS support directly in the generated SVG (`--bg-dark` / `--fg-dark`), resolving the mismatch with `HG-04`.
- **CLI Defensive Validation:** `generate-favicons.mjs` now validates hex colors via regex, rejects unknown/duplicate/valueless flags with non-zero exit codes, enforces length bounds, and provides `--help`.
- **Corrupted ASCII banner in `README.pt-BR.md`:** Fixed overwritten lines in the Portuguese banner and centered `MASTER` symmetrically in both `README.md` and `README.pt-BR.md`.
- **`SKILL.md` Hard Gates & Ambiguities:** Renumbered Hard Gates with stable IDs (`HG-01`–`HG-08`), removed duplicate rules, clarified `Promise.all()` wording, unified touch target guidance (`≥ 44×44px` minimum, `≥ 48×48px` recommended on `pointer: coarse`), and marked external optional tools explicitly.

### Changed
- **Conditional Microinteractions (`08` & `SKILL.md`):** Calibrated the 10 physical microinteractions as a conditional library with surface-mode budgets (`Persuade`, `Operate`, `Read`, `Experience`) and numeric reference parameters, respecting brief precedence (`HG-01`).
- **CSP Profiles & Multi-Platform Security (`06`):** Added stack-specific CSP profiles (static, SPA, SSR/Workers with nonce), clarified `script-src` vs `style-src` + SVG filters/CSSOM, noted Turnstile limits, and added adaptation guidance for Vercel, Netlify, Node/Express, and Nginx.
- **Deterministic Playwright Readiness (`05`):** Replaced brittle `networkidle` default with `load` + explicit visible locator checks and noted `axe-core` + manual A11y testing.
- **Full PT-BR Parity & CI Hardening:** Brought `README.pt-BR.md` to full parity with `README.md`, added `.gitattributes`, and expanded `.github/workflows/validate.yml` to verify internal links inside `references/`, CLI negative cases, PNG header/corner opacity, SVG dark mode, manifest schema, and ASCII banner integrity.

## [1.0.0] - 2026-12-16

### Added
- Initial release of `super-site-master` with Progressive Disclosure `SKILL.md`, 8 reference modules, zero-dependency favicon generator, `llms.txt`, `AGENTS.md`, `plugin.json`, bilingual docs, and GitHub Actions CI.
