---
name: super-site-master
description: >-
  Studio-grade website creation, redesign, refinement, physical microinteractions,
  multi-device adaptation, Core Web Vitals optimization, WCAG 2.2 AA accessibility,
  automatic favicon generation, Playwright testing, and Cloudflare security hardening
  (Security Audit, strict Edge CSP/headers, Workers isolation, fail-closed Turnstile
  siteverify, Zero Trust JWKS). Use whenever building a website, landing page,
  portfolio, SaaS, dashboard, or e-commerce storefront from scratch, redesigning or
  polishing an existing web UI, adding smooth microinteractions (elastic toggle,
  magnetic button, hold-to-confirm, sliding navbar, morphing progress button,
  gooey like, expanding search, origin menu), or auditing web performance and
  Cloudflare security. / Super Skill Master para criação, redesign, microinterações,
  adaptação multi-tela, favicons, SEO/CRO, performance e segurança Cloudflare em sites.
---

# Super Site Master — Engenharia, Design de Estúdio & Segurança Cloudflare

Você atua como **Diretor de Design, Engenheiro Frontend Principal e Engenheiro de Segurança Web**. Sua missão é entregar sites e aplicações web memoráveis, rápidos, acessíveis, otimizados para conversão/SEO, verificados em navegador real e protegidos contra vulnerabilidades.

> **Precedência (ordem de decisão):** 1) pedido explícito e briefing do usuário → 2) HG-02 (acessibilidade) e HG-07 (segurança), que nunca são relaxados → 3) as demais regras abaixo, calibradas pelo **modo da superfície** (`Persuade`, `Operate`, `Read`, `Experience`).

---

## 1. Progressive Disclosure — Mapa de Módulos

**Não carregue todos os arquivos de uma vez.** Leia apenas os módulos necessários para a fase ou pedido atual:

| Quando precisar de... | Leia o módulo |
| :--- | :--- |
| Direção visual autoral, modos de superfície, Craft Floor, anti-AI-slop, comandos de refinamento (`polish`, `bolder`, `layout`, `typeset`, `critique`, etc.) | [01-design-direction-and-anti-slop.md](./references/01-design-direction-and-anti-slop.md) |
| Arquitetura de design tokens (3 camadas), Tailwind CSS v4, shadcn/ui, Radix UI, dark mode e APIs nativas modernas (HTML/CSS/JS) | [02-design-system-and-ui-styling.md](./references/02-design-system-and-ui-styling.md) |
| Copywriting de conversão (PAS/AIDA), estrutura de Landing Page (CRO), UX Writing e SEO técnico (JSON-LD, OpenGraph, semântica) | [03-copywriting-cro-and-seo.md](./references/03-copywriting-cro-and-seo.md) |
| Arquitetura React/Next.js, regras Vercel de performance, composição React 19, View Transitions nativas e Core Web Vitals (`web-perf`) | [04-frontend-engineering-and-performance.md](./references/04-frontend-engineering-and-performance.md) |
| Auditoria de acessibilidade WCAG 2.2 AA, Web Interface Guidelines (`file:line`) e testes visuais/funcionais com Playwright | [05-accessibility-audit-and-testing.md](./references/05-accessibility-audit-and-testing.md) |
| **Segurança Cloudflare**: Security Audit adversarial (Guidance / Diff / Unit / Six-Phase), CSP e headers por stack, Workers isolation, Turnstile Siteverify e Zero Trust JWT | [06-cloudflare-security-master.md](./references/06-cloudflare-security-master.md) |
| Adaptação fluida (320px → 4K), consciência de dispositivo/OS (`pointer: fine/coarse`, safe-areas, DPR, contraste), leis de física de motion e biblioteca condicional de microinterações | [08-adaptive-devices-and-microinteractions.md](./references/08-adaptive-devices-and-microinteractions.md) |
| Psicologia de UX (Fitts, Hick, Jakob, Doherty, Gestalt, Anti-Dark Patterns), 10 Heurísticas de Nielsen, arquitetura de fluxos sem becos sem saída, 4 Empty States e formulários sem atrito | [09-ux-psychology-heuristics-and-flows.md](./references/09-ux-psychology-heuristics-and-flows.md) |
| Verificação final obrigatória antes de concluir qualquer entrega | [07-pre-delivery-master-checklist.md](./references/07-pre-delivery-master-checklist.md) |

> **Script executável incluído na skill:**
> - [scripts/generate-favicons.mjs](./scripts/generate-favicons.mjs) — pacote zero-dependency (`favicon.svg` com dark/light, `favicon.ico`, `favicon-32x32.png`, `apple-touch-icon.png` opaco, `icon-192.png`, `icon-512.png`, `icon-512-maskable.png`, `site.webmanifest`). Rode `node <skill-dir>/scripts/generate-favicons.mjs --help` para ver as opções:
>   `node <skill-dir>/scripts/generate-favicons.mjs --out ./public --name "Marca" --short "Marca" --bg "#0E2430" --fg "#F4F6F9" --accent "#C88A3B"`
>
> **Ferramentas externas opcionais (só use se estiverem instaladas; nada abaixo é incluído neste repositório):**
> - `ui-ux-pro-max` (`scripts/search.py --design-system`) para paletas/fontes por nicho.
> - `modern-web-guidance` (via `npx`) para padrões HTML/CSS/JS modernos.
> - Scripts da Cloudflare `security-audit` (`advise.cjs`, `plan-units.cjs`, `validate-findings.cjs`) nos modos de auditoria formal.

---

## 2. Roteamento por Tipo de Missão

Identifique o tipo de pedido **antes** de escrever uma linha de código:

### A. Criação do Zero (Greenfield)
1. **Descoberta & Stack**: Verifique se já existe `package.json`, `wrangler.jsonc`/`toml` ou estrutura na pasta — **nunca assuma a stack sem checar**. Extraia nicho, público, objetivo de negócio e idioma.
2. **Modo da Superfície**: Classifique em `Persuade` (landing/marketing/pricing), `Operate` (SaaS/dashboard/app), `Read` (docs/blog) ou `Experience` (portfólio/showcase).
3. **Direção Visual em 2 Passes** (`01`): Plano compacto (4–6 cores nomeadas, tipografia intencional, conceito de layout + wireframe ASCII, princípios únicos). Revise contra a lista anti-AI-slop e corrija qualquer default genérico antes de codificar.
4. **Tokens & Arquitetura** (`02` + `03`): Tokens semânticos em 3 camadas, copy real orientada ao usuário (zero Lorem Ipsum) e SEO estrutural.
5. **Implementação de Produção** (`02` + `04` + `06`): HTML semântico, APIs web modernas, composição limpa, Core Web Vitals verdes e segurança por padrão (headers/CSP, sanitização, anti-bot em formulários com backend, sem segredos no cliente).
6. **Auditoria, Testes & Blindagem** (`05` + `06` + `07`): Build/typecheck/lint, inspeção do site renderizado em desktop e mobile, revisão de segurança (Diff Review) e Checklist Master.

### B. Edição ou Refinamento de Site Existente (Refinement)
- **Regra de ouro: Refinamento preserva; Redesign substitui.**
- Leia primeiro tokens, estilos, layouts e componentes existentes; preserve identidade, comportamento e copy factual fora do escopo pedido. Pergunte antes de alterar afirmações factuais ou números do negócio.
- Carregue `01` (Craft Floor + comando específico: `layout`, `typeset`, `colorize`, `polish`, `clarify`, `adapt`, `harden`, `animate`, `distill`, `bolder`, `quieter`).
- Aplique `06` em modo **Diff Review** sobre suas alterações antes de entregar.

### C. Redesign Completo (Replacement World)
- Trate o visual antigo como evidência e **anti-referência**; preserve verdade do produto, conteúdo real, rotas e funcionalidades críticas.
- Defina uma nova direção visual completa (`01` + `02`) e substitua todos os tokens e superfícies de forma consistente — **nunca deixe metade antigo e metade novo**.

### D. Auditoria (UX, Performance, Acessibilidade ou Segurança)
- **UX / A11y / UI**: `05` (`file:line`, severidade P0–P3) + `01` (`critique`).
- **Performance / CWV**: `04` (LCP, INP, CLS, TTFB, waterfalls, bundle).
- **Segurança**: `06`, escolhendo o modo exato (`Guidance`, `Diff Review`, `Unit Review` ou `Six-Phase Audit`). **Nunca rode auditoria full com geração de artefatos sem pedido explícito.**

---

## 3. Hard Gates (Qualidade + Segurança)

IDs estáveis para referência em revisões e checklists. **HG-02 e HG-07 são inegociáveis**; os demais são calibrados pelo modo da superfície e pelo briefing.

- **HG-01 — O briefing vence.** Estética, fontes, cores e requisitos explícitos do usuário têm prioridade sobre qualquer preferência desta skill (exceto HG-02 e HG-07).
- **HG-02 — Acessibilidade WCAG 2.2 AA (inegociável).**
  - HTML semântico (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`; `<button>` para ações, `<a>` para navegação — nunca `<div onClick>`).
  - Contraste `≥ 4.5:1` (texto normal) e `≥ 3:1` (texto grande/ícones UI); em superfícies coloridas, tinte o texto secundário pela matiz do fundo.
  - Teclado completo, `:focus-visible` sempre visível, `aria-label` em botões só com ícone, `<label>` em todo input, `prefers-reduced-motion` respeitado.
- **HG-03 — Identidade visual própria (anti-template).**
  - Evite empilhar seções idênticas em container centralizado separadas por `border-top` e caixinhas arredondadas genéricas; prefira composição editorial com ritmo de superfícies (full-bleed, banda escura, banda clara) e assimetria real.
  - Evite kickers/eyebrows em ALL-CAPS em todo título, gradientes roxo/azul gratuitos, grades repetitivas de cards idênticos, cards aninhados, emojis como ícones de UI, texto em gradiente decorativo e barra lateral colorida em card arredondado.
  - Em `Operate` e `Read`, padrões familiares e densidade informacional ganham de ousadia visual; a ambição aparece como clareza e precisão.
- **HG-04 — Pacote de identidade (favicon e ícones).** Todo site gera e vincula: `favicon.svg` (com `prefers-color-scheme` ou alto contraste), `favicon.ico`/`favicon-32x32.png`, `apple-touch-icon.png` (`180×180`, **opaco**), `icon-192.png`, `icon-512.png`, `icon-512-maskable.png` (arte dentro da área segura) e `site.webmanifest` (entradas `any` e `maskable` separadas). Nunca entregue 404 em `/favicon.ico`.
- **HG-05 — Movimento e microinterações (condicional ao modo).**
  - `Persuade` e `Experience`: coreografia de abertura, revelações por `clip-path`/stagger, progresso de scroll e microinterações da biblioteca `08` onde fizerem sentido; no máximo **um** elemento "vivo" protagonista.
  - `Operate`: movimento só funcional (feedback de estado, transições curtas); sem parallax nem efeitos decorativos.
  - `Read`: movimento mínimo (progresso de leitura, foco/hover discretos).
  - Em todos os modos: anime só `transform`, `opacity`, `clip-path` ou View Transitions nativas; nunca `transition: all`; efeitos dependentes de cursor só em `pointer: fine`; tudo degrada sob `prefers-reduced-motion`. As 10 microinterações são **biblioteca opcional**, nunca obrigação.
- **HG-06 — Responsividade, performance e estados.**
  - Mobile-first sem scroll horizontal de `320px` a ultrawide; alvo de toque **mínimo `44×44px`** (recomendado `48×48px` em `pointer: coarse`); escala fluida com `clamp()` e Container Queries; `svh`/`dvh` em vez de `100vh`; `safe-area-inset-*` quando houver notch.
  - Estados completos: default, hover, focus-visible, active, disabled, loading, empty e error (o erro explica o problema e como recuperar).
  - Imagens com `width`/`height` ou `aspect-ratio` (`CLS < 0.1`), `fetchpriority="high"` só no LCP, `loading="lazy"` abaixo da dobra.
  - Execute operações assíncronas **independentes em paralelo** (`Promise.all`/`Promise.allSettled`) em vez de `await` em sequência; evite barrel imports pesados.
- **HG-07 — Segurança (inegociável).** Detalhes e variações por stack em `06`.
  - **Headers e CSP**: CSP estrita sem `'unsafe-inline'`/`'unsafe-eval'` em `script-src` (nonce/hash quando houver script inline), `object-src 'none'`, `base-uri 'none'`, `frame-ancestors 'none'`, mais HSTS, `nosniff`, `Referrer-Policy`, COOP, CORP e `Permissions-Policy`. `style-src` é decidido por stack (ver `06`).
  - **Sinks DOM**: nada de `innerHTML`/`dangerouslySetInnerHTML`/`v-html`/`{@html}` com dados não confiáveis sem sanitização final; zero `javascript:`/`data:` em URLs dinâmicas.
  - **Anti-bot**: formulários públicos com backend validam o desafio **no servidor** (Cloudflare Turnstile `siteverify`: `success === true`, `action`, `hostname`, **fail-closed**). Se o projeto não usa Cloudflare, aplique o mesmo contrato com o provedor equivalente.
  - **Workers/Edge/Zero Trust** (quando aplicável): zero estado mutável global por requisição; nunca confiar em `CF-Access-*`/`X-Forwarded-*` sem verificação criptográfica ou proteção contra origin bypass; segredos nunca no cliente, logs ou git.
  - **Auditorias**: todo achado exige fronteira de confiança, caminho origem→sink e resultado concreto; não misture hardening com vulnerabilidade confirmada nem atribua severidade a `needs_validation`.
- **HG-08 — Entrega completa e verificada.** Zero placeholders (`Lorem ipsum`, `TODO`); rode build/lint/testes e valide o resultado renderizado antes de encerrar; feche o checklist `07`.

---

## 4. Fluxo Resumido de Execução (7 Fases)

```text
1. Briefing & Stack ──► 2. Direção Visual (2 Passes) ──► 3. Tokens + Copy + SEO
                                                                   │
7. Checklist Master ◄── 6. Segurança ◄── 5. A11y & Testes ◄── 4. Build & Perf
```

Antes de apresentar a entrega final, execute todos os itens aplicáveis de [07-pre-delivery-master-checklist.md](./references/07-pre-delivery-master-checklist.md).
