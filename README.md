# Super Site Master

**Super Skill Master** para agentes de IA (Antigravity, Claude Code, Cursor, Codex e OpenCode) focada em **criação, redesign, refinamento, microinterações físicas, adaptação multi-dispositivo, performance e blindagem de segurança Cloudflare** para sites e aplicações web modernas.

Construída no padrão de **Progressive Disclosure** (`SKILL.md` conciso + 8 módulos sob demanda + script executável zero-dependency) a partir da curadoria das melhores skills open-source do ecossistema.

---

## Instalação Rápida

### Via CLI (`skills.sh`)
```bash
npx skills add Teaga67/super-site-master
```

### Instalação Manual (Global ou por Projeto)
Copie a pasta `skills/super-site-master/` para:
- **Por projeto (padrão aberto / Antigravity):** `.agents/skills/super-site-master/`
- **Por projeto (Claude Code):** `.claude/skills/super-site-master/`
- **Global no Antigravity:** `~/.gemini/config/skills/super-site-master/`

---

## O que esta Skill Entrega

| Pilar | Referências Sintetizadas | Capacidades Principais |
| :--- | :--- | :--- |
| **Direção de Arte & Anti-Template** | `frontend-design` (Anthropic), `impeccable` (Paul Bakaus), `ui-ux-pro-max` | 4 modos de superfície (`Persuade`, `Operate`, `Read`, `Experience`), planejamento em 2 passes, quebra de esqueleto genérico de IA, Craft Floor e 14 comandos cirúrgicos de refinamento. |
| **Design System & Web APIs Modernas** | `design-system`, `ui-styling`, `modern-web-guidance` | Tokens em 3 camadas (`Primitivo → Semântico → Componente`), Tailwind CSS v4 (`@theme`), shadcn/ui + Radix, dark mode semântico, `<dialog>`, Popover API, Container Queries e `oklch`. |
| **Favicons & App Icons (Automático)** | `scripts/generate-favicons.mjs` | Gerador zero-dependency em Node.js produzindo `favicon.svg`, `favicon.ico`, `favicon-32x32.png`, `apple-touch-icon.png` (`180×180`), `icon-192.png`, `icon-512.png` e `site.webmanifest`. |
| **Adaptação Multi-Tela & 10 Microinterações** | Módulo `08` | Escala fluida `320px → 4K`, `safe-area-inset-*`, `pointer: fine` vs `coarse`, DPR em Canvas + 10 padrões físicos: switch elástico, segurar para confirmar, botão ímã, navbar deslizante (ScrollSpy), botão→barra de progresso, skeleton + stagger, menu da origem, busca expansível, progresso contínuo e coração líquido (gooey SVG). |
| **Copywriting, CRO & SEO Técnico** | `marketingskills` (Corey Haines), `web-quality-skills` (Addy Osmani) | Copy sem clichês de IA, frameworks PAS/AIDA, CRO de landing pages, HTML semântico, JSON-LD seguro, Open Graph, `canonical`, `robots.txt` e `sitemap.xml`. |
| **Engenharia Frontend & Core Web Vitals** | `vercel-react-best-practices`, `vercel-composition-patterns`, `vercel-react-view-transitions`, `web-perf` (Cloudflare) | Eliminação de waterfalls, otimização de bundle, composição React 19, `<ViewTransition>` nativo e metas CWV (`LCP < 2.5s`, `INP < 200ms`, `CLS < 0.1`, `TTFB < 800ms`). |
| **Acessibilidade WCAG 2.2 AA & Testes** | `web-design-guidelines` (Vercel Labs), `webapp-testing` (Anthropic) | Auditoria `file:line`, teclado completo, foco visível, formulários acessíveis e protocolo de verificação renderizada via Playwright. |
| **Segurança Cloudflare (Integrada)** | `cloudflare/security-audit-skill`, `turnstile-spin`, Edge & Zero Trust | Auditoria adversarial multi-modo (`Guidance`, `Diff Review`, `Unit Review`, `Six-Phase Audit`), headers & CSP estrita (`script-src 'self'`), isolamento de Workers Isolates, **Cloudflare Turnstile** (`siteverify` fail-closed) e validação JWKS do **Cloudflare Access (Zero Trust)**. |

---

## Estrutura do Repositório

```text
.
├── README.md
├── LICENSE
├── SECURITY.md
├── .github/workflows/validate.yml
└── skills/
    └── super-site-master/
        ├── SKILL.md
        ├── scripts/
        │   └── generate-favicons.mjs
        └── references/
            ├── 01-design-direction-and-anti-slop.md
            ├── 02-design-system-and-ui-styling.md
            ├── 03-copywriting-cro-and-seo.md
            ├── 04-frontend-engineering-and-performance.md
            ├── 05-accessibility-audit-and-testing.md
            ├── 06-cloudflare-security-master.md
            ├── 07-pre-delivery-master-checklist.md
            └── 08-adaptive-devices-and-microinteractions.md
```

---

## Gerador de Favicons Incluído

```bash
node skills/super-site-master/scripts/generate-favicons.mjs \
  --out ./public \
  --name "Nome da Marca" \
  --short "Marca" \
  --bg "#0D1E26" \
  --fg "#F4F6F9" \
  --accent "#C88A3B"
```

---

## Licença

[MIT](./LICENSE)
