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
                  Design de estúdio para agentes de IA
10 microinterações · favicons auto · WCAG 2.2 AA · segurança Cloudflare
────────────────────────────────────────────────────────────────────────
               $ npx skills add Teaga67/super-site-master

▁▁▂▂▂▂▂▂▃▄▃▃▄▄▃▃▄▄▅▆▆▄▆▆▅▅▅▆▅▇█▆▆▇▆▅▅▆▆▆█▇▅▆▆▅▅▆▆▄▆▆▅▅▅▄▃▄▄▃▄▄▃▂▃▂▂▂▂▁▁▁
```

<p align="center">
  <a href="https://github.com/Teaga67/super-site-master/actions/workflows/validate.yml">
    <img src="https://github.com/Teaga67/super-site-master/actions/workflows/validate.yml/badge.svg" alt="Validate Skill CI" />
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="Licença MIT" />
  </a>
  <a href="./llms.txt">
    <img src="https://img.shields.io/badge/llms.txt-ready-DAA65E.svg" alt="llms.txt pronto" />
  </a>
  <a href="./skills/super-site-master/SKILL.md">
    <img src="https://img.shields.io/badge/Agent_Skill-Progressive_Disclosure-0D1E26.svg" alt="Agent Skill Progressive Disclosure" />
  </a>
</p>

<p align="center">
  <a href="./README.md">English</a> · <strong>Português (BR)</strong> · <a href="./llms.txt">llms.txt (Para Agentes de IA)</a>
</p>

---

**Super Site Master** é uma **Agent Skill** modular em padrão de **Progressive Disclosure** que eleva agentes de IA (**Antigravity**, **Claude Code**, **Cursor**, **Codex** e **OpenCode**) de templates genéricos ("AI slop") para entregas de **nível estúdio: layout autoral, adaptação multi-dispositivo, microinterações físicas calibradas ao modo da superfície, favicons automáticos, WCAG 2.2 AA e blindagem de Segurança Cloudflare**.

---

## Instalação Rápida (10 Segundos)

### Via CLI (`skills.sh` — Recomendado)
```bash
npx skills add Teaga67/super-site-master
```

### Instalação Manual
Copie `skills/super-site-master/` para o diretório de skills do seu agente:
- **Por projeto (Padrão Aberto / Antigravity):** `.agents/skills/super-site-master/`
- **Por projeto (Claude Code):** `.claude/skills/super-site-master/`
- **Global (Antigravity):** `~/.gemini/config/skills/super-site-master/`

---

## Antes vs. Com `super-site-master`

| Saída Genérica de IA | Com `super-site-master` |
| :--- | :--- |
| Seções empilhadas idênticas, gradientes roxos, eyebrows ALL-CAPS, sopa de cards arredondados | **Direção de arte em 2 passes**, ritmo editorial com contraste de bandas, zero clichês de IA, precedência do briefing (`HG-01`) |
| Páginas estáticas ou animadas sem critério | **Biblioteca condicional de 10 microinterações físicas** com orçamento por superfície (`Persuade`, `Operate`, `Read`, `Experience`) |
| Quebra em notch de iPhone ou tela touch | **Escala fluida `320px → 4K`**, `safe-area-inset-*`, `pointer: fine` vs `coarse`, alvos `≥ 44×44px` (`≥ 48×48px` em touch) e `prefers-reduced-motion` |
| 404 em `/favicon.ico` ou cantos pretos no iOS | **Gerador zero-dependency** produz `favicon.svg` (dark/light), `favicon.ico`, `apple-touch-icon.png` opaco, `icon-512-maskable.png` (zona segura 80%) e `site.webmanifest` completo |
| Formulários abertos a spam, CSP frágil ou `unsafe-inline` | **Stack de Segurança Cloudflare** (perfis de CSP por stack, Turnstile `siteverify` fail-closed, Zero Trust JWKS, Workers isolation + adaptações fora da Cloudflare) |

---

## Os 9 Módulos + Gerador de Favicons

| Módulo | O que cobre |
| :--- | :--- |
| [SKILL.md](./skills/super-site-master/SKILL.md) | Orquestrador enxuto, roteamento Greenfield / Refinement / Redesign / Audit e Hard Gates estáveis (`HG-01` a `HG-08`). |
| [01 — Direção de Arte & Anti-Template](./skills/super-site-master/references/01-design-direction-and-anti-slop.md) | 4 modos de superfície, planejamento em 2 passes, Craft Floor e 14 comandos cirúrgicos de refinamento. |
| [02 — Design System & Web APIs](./skills/super-site-master/references/02-design-system-and-ui-styling.md) | Tokens em 3 camadas, Tailwind v4 `@theme`, shadcn/ui, dark mode semântico, `<dialog>`, Popover e Container Queries. |
| [03 — Copywriting, CRO & SEO](./skills/super-site-master/references/03-copywriting-cro-and-seo.md) | Frameworks PAS/AIDA, copy sem clichês de IA, JSON-LD seguro, Open Graph, `canonical` e pacote de favicons. |
| [04 — Engenharia Frontend & CWV](./skills/super-site-master/references/04-frontend-engineering-and-performance.md) | Regras React/Next.js, composição React 19, View Transitions nativas e Core Web Vitals (laboratório vs. campo). |
| [05 — Acessibilidade & Playwright](./skills/super-site-master/references/05-accessibility-audit-and-testing.md) | WCAG 2.2 AA, Web Interface Guidelines (`file:line`), `axe-core` + testes manuais e Playwright determinístico. |
| [06 — Segurança Cloudflare Master](./skills/super-site-master/references/06-cloudflare-security-master.md) | Cloudflare Security Audit multi-modo, perfis de CSP por stack, Workers isolation, **Turnstile `siteverify` fail-closed**, **Zero Trust JWKS** e uso fora da Cloudflare. |
| [07 — Checklist Pré-Entrega](./skills/super-site-master/references/07-pre-delivery-master-checklist.md) | Portão final unificado (`HG-01` a `HG-08`) antes de concluir qualquer entrega. |
| [08 — Dispositivos & Microinterações](./skills/super-site-master/references/08-adaptive-devices-and-microinteractions.md) | Adaptação multi-tela/OS, 5 leis de física de motion e biblioteca condicional de microinterações com orçamento por superfície. |
| [09 — Psicologia UX, Nielsen & Fluxos](./skills/super-site-master/references/09-ux-psychology-heuristics-and-flows.md) | Leis de UX (Fitts, Hick, Jakob, Doherty, Gestalt, Anti-Dark Patterns), 10 Heurísticas de Nielsen, 4 Empty States e formulários sem atrito. |
| [scripts/generate-favicons.mjs](./skills/super-site-master/scripts/generate-favicons.mjs) | Gerador zero-dependency em Node.js de 8 artefatos de favicon/PWA (com `--help` e validação estrita de CLI). |

---

## Biblioteca Condicional das 10 Microinterações Físicas

1. **Botão de ligar que estica** — knob alonga com mola antes de assentar.
2. **Segurar para confirmar** — ação crítica por clique, toque ou `Space`/`Enter` com progresso contínuo.
3. **Botão ímã** — atração sutil apenas em `@media (hover: hover) and (pointer: fine)`.
4. **Navbar que vai deslizando** — indicador contínuo acompanhando clique, foco e scroll (ScrollSpy).
5. **Botão que vira barra de progresso** — morph no mesmo lugar (zero CLS) até `✓`.
6. **Carregamento de conteúdo** — skeleton shimmer + entrada escalonada (*stagger*).
7. **Menu que nasce de um botão** — popover expandindo direto da origem do gatilho.
8. **Busca que abre suave** — expansão fluida sem empurrar vizinhos (`⌘K` / `Ctrl K`).
9. **Progresso que acompanha** — barra de leitura contínua em GPU (`scaleX`) + trilho de etapas.
10. **Coração de líquido** — filtro SVG `#liquid-goo` criando gotas orgânicas ao favoritar.

---

## Stack de Segurança Cloudflare Integrada

- **Auditoria Adversarial Multi-Modo:** `Guidance`, `Diff Review`, `Unit Review`, `Six-Phase Audit` e `Threat Model Draft`, separando `confirmed`, `needs_validation` e `rejected`.
- **Perfis de CSP por Stack:** estático, SPA e SSR/Workers com nonce por requisição, diferenciando `script-src` e `style-src` + `Content-Security-Policy-Report-Only`.
- **Cloudflare Turnstile (`siteverify`):** validação canônica *fail-closed* no servidor (`success`, `action`, `hostname`), deixando claro que não substitui autenticação/rate limiting.
- **Zero Trust / Access & Workers:** validação criptográfica JWKS (`CF-Access-Jwt-Assertion`) e zero estado global mutável entre requisições em isolates.
- **Multi-Plataforma:** inclui guia prático de adaptação para Vercel, Netlify, Node/Express e Nginx.

---

## Gerador de Favicons Zero-Dependency

```bash
node skills/super-site-master/scripts/generate-favicons.mjs \
  --out ./public \
  --name "Nome da Marca" \
  --short "Marca" \
  --lang "pt-BR" \
  --bg "#0D1E26" \
  --fg "#F4F6F9" \
  --accent "#DAA65E"
```

Gera 8 arquivos prontos: `favicon.svg` (com suporte `prefers-color-scheme: dark`), `favicon.ico`, `favicon-32x32.png`, `apple-touch-icon.png` (180×180 opaco), `icon-192.png` (`any`), `icon-512.png` (`any`), `icon-512-maskable.png` (`maskable`, área segura de 80%) e `site.webmanifest` (`id`, `lang`, `description`). Use `--help` para listar todas as opções.

---

## Prompts Prontos para Copiar e Colar

- **Site do Zero (Greenfield):**
  > *"Use `super-site-master` para criar uma landing page de alta conversão para [seu negócio], com direção editorial, microinterações adequadas ao modo Persuade, favicons gerados e Cloudflare Turnstile + CSP estrita."*
- **Refinamento Cirúrgico (Preserva Identidade):**
  > *"Aplique `super-site-master` no modo Refinement (`layout` + `typeset` + `polish`) para melhorar hierarquia, espaçamento e mobile sem alterar nosso copy factual."*
- **Auditoria Completa (UX + CWV + Segurança):**
  > *"Audite este projeto com `super-site-master`: liste problemas de UI/A11y no formato `file:line`, gargalos de Core Web Vitals e rode uma Cloudflare Security Diff Review."*

---

## Para Agentes de IA & Compatibilidade

- Leia [`llms.txt`](./llms.txt) para o índice legível por máquina de todos os módulos.
- Leia [`AGENTS.md`](./AGENTS.md) para invariantes do repositório e comandos de verificação.
- Ponto de entrada da skill: [`skills/super-site-master/SKILL.md`](./skills/super-site-master/SKILL.md).

| Agente / Plataforma | Caminho de Instalação | Status |
| :--- | :--- | :--- |
| **Antigravity** | `.agents/skills/super-site-master/` ou `~/.gemini/config/skills/super-site-master/` | Nativo (`SKILL.md` + `plugin.json`) |
| **Claude Code** | `.claude/skills/super-site-master/` ou `npx skills add Teaga67/super-site-master` | Nativo (`SKILL.md`) |
| **Cursor / Codex / OpenCode** | `.agents/skills/super-site-master/` + `AGENTS.md` | Nativo (`SKILL.md` + `AGENTS.md`) |

---

## Licença

[MIT](./LICENSE)
