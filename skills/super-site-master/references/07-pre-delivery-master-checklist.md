# 07 — Checklist Master Pré-Entrega (Hard Gates HG-01 a HG-08)

Execute esta verificação completa antes de considerar qualquer site, landing page, dashboard ou refactor pronto para entrega. Itens condicionais podem ser marcados como `N/A` com justificativa explícita pelo modo da superfície (`Persuade`, `Operate`, `Read`, `Experience`) ou briefing (`HG-01`).

---

## Bloco A — Direção Visual, Identidade & Motion Condicional (HG-01, HG-03, HG-04, HG-05)
- [ ] A estética, paleta e tipografia servem ao nicho e ao briefing (passou no teste de 2 passes) — sem esqueleto genérico de IA quando o modo pede direção autoral.
- [ ] **Pacote de Favicons & Ícones completo gerado e verificado (`200 OK`):** `favicon.svg` (com `prefers-color-scheme` ou alto contraste), `favicon.ico`, `favicon-32x32.png`, `apple-touch-icon.png` (`180×180`, **opaco**), `icon-192.png` (`any`), `icon-512.png` (`any`), `icon-512-maskable.png` (`maskable`, arte na zona segura de 80%) e `site.webmanifest` (`id`, `lang`, `description`).
- [ ] **Adaptação Multi-Tela & Sistema do Dispositivo (`08`):** `clamp()` fluido de `320px` a `2560px+`, `safe-area-inset-*`, `svh`/`dvh`, `pointer: fine` vs `coarse` (efeitos magnéticos apenas em mouse/trackpad; alvo de toque mínimo `≥ 44×44px`, recomendado `≥ 48×48px` em touch), DPR em Canvas e `prefers-contrast` / `prefers-reduced-motion`.
- [ ] **Motion & Microinterações (`08`, condicional ao modo):** calibrado ao orçamento da superfície (`Persuade`/`Experience` vs `Operate`/`Read`), sem efeitos decorativos injustificados, rodando suave via `transform`/`opacity`/`clip-path` e degradando sob `prefers-reduced-motion`.
- [ ] Nenhum anti-padrão visual sem justificativa explícita do briefing (eyebrow ALL-CAPS repetitivo, cards aninhados, emojis como ícones de UI, texto em gradiente decorativo).
- [ ] Tokens semânticos estruturados em variáveis CSS / `@theme` (zero hex mágico espalhado nos componentes).
- [ ] Mais espaço acima de cada título do que abaixo dele; corpo com medida `60–75ch`; `tabular-nums` em números/preços; `text-wrap: balance` em headings.
- [ ] Superfícies do navegador tematizadas (`::selection`, `focus-visible`, `color-scheme`, `<meta name="theme-color">`, `<select>` legível em dark mode).

## Bloco B — Copywriting, CRO & SEO (P1)
- [ ] Zero `Lorem ipsum`, zero `TODO`, zero números/depoimentos fabricados.
- [ ] Headlines e CTAs em voz ativa dizendo exatamente o que acontece ao clicar; zero clichês de IA (*"revolucione"*, *"eleve ao próximo nível"*).
- [ ] `<html lang="...">`, `<title>` e `<meta name="description">` únicos, `canonical`, Open Graph + Twitter Cards configurados.
- [ ] Hierarquia semântica clara (`h1 → h2 → h3`), landmarks (`header`, `nav`, `main`, `footer`).
- [ ] JSON-LD válido e consistente com o conteúdo visível (com `<` escapado como `\u003c` se dinâmico), `robots.txt` e `sitemap.xml` quando aplicável.

## Bloco C — Acessibilidade WCAG 2.2 AA & UX (HG-02 — Inegociável)
- [ ] Contraste `≥ 4.5:1` (texto normal/placeholders) e `≥ 3:1` (texto grande/ícones UI) em Light e Dark mode.
- [ ] `<button>` para ações e `<a>`/`<Link>` para navegação (zero `<div onClick>`).
- [ ] Todo botão só com ícone tem `aria-label`; todo ícone decorativo tem `aria-hidden="true"`; toda imagem tem `alt` adequado.
- [ ] Todo input tem `<label>`, `name`, `type`/`inputmode`/`autocomplete` corretos, erros inline com foco no primeiro erro e **colagem (`paste`) nunca bloqueada**.
- [ ] Navegação 100% por teclado, Skip Link funcional, `:focus-visible` nítido em todos os controles, modais prendem foco e fecham com `Escape`.
- [ ] Todos os estados implementados: hover, focus-visible, active, disabled, loading (`…`), empty e error acionável.
- [ ] Responsivo sem overflow horizontal de `320px` até ultrawide; alvos de toque mínimos `≥ 44×44px` (`≥ 48×48px` em `pointer: coarse`); `prefers-reduced-motion` respeitado.

## Bloco D — Performance, Engenharia & Core Web Vitals (HG-06, HG-08)
- [ ] Build, TypeScript/typecheck e lint passam com **0 erros**.
- [ ] Operações assíncronas independentes rodam em paralelo com `Promise.all()` / `Promise.allSettled()` (sem waterfalls sequenciais) e sem barrel imports pesados.
- [ ] Imagens otimizadas (AVIF/WebP) com `width`/`height` ou `aspect-ratio` explícitos (`CLS < 0.1`), `fetchpriority="high"` apenas no LCP acima da dobra e `loading="lazy"` abaixo da dobra.
- [ ] Fontes otimizadas (`font-display: swap`, subsetting, sem excesso de pesos); zero `transition: all`; animações apenas em `transform`/`opacity`/`clip-path` ou View Transitions nativas.
- [ ] Listas longas virtualizadas ou com `content-visibility: auto` quando medido como gargalo.
- [ ] Testado renderizado no navegador (desktop + mobile) com critérios determinísticos de prontidão (`load` + seletores visíveis), zero `console.error`, zero `pageerror` e zero 404 de assets.

## Bloco E — Segurança Web & Cloudflare (HG-07 — Bloqueante)
- [ ] **Headers & CSP configurados por stack (`06`):** `script-src` sem `'unsafe-eval'` nem `'unsafe-inline'`, `object-src 'none'`, `base-uri 'none'`, `frame-ancestors 'none'`, `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `COOP`, `CORP`, `Permissions-Policy`.
- [ ] **Zero DOM XSS / Injection:** nenhum sink HTML/JS perigoso com dado não confiável sem sanitização final; URLs dinâmicas validam esquema (`https:`/`http:`/`mailto:`); zero SQL/NoSQL/template/path injection.
- [ ] **Autorização & Dados:** toda rota/Server Action autenticada valida sessão + permissão no servidor; allowlist de campos na entrada (validação de schema) e saída; cookies de sessão com `HttpOnly; Secure; SameSite`.
- [ ] **Anti-Bot (Turnstile ou equivalente):** formulários/endpoints públicos com backend validam o desafio no servidor via `siteverify` checando `success === true`, `action` e `hostname` (sem `localhost` em produção), com timeout e comportamento **fail-closed** (`403`) + reset de widget após envio em SPA.
- [ ] **Cloudflare Workers / Edge / Zero Trust (ou provedor equivalente, quando aplicável):** zero estado mutável global por request em isolates; `CF-Access-Jwt-Assertion` validado via JWKS + `aud`/`iss` em rotas Zero Trust; sem bypass por assets/rotas alternativas; respostas privadas com `Cache-Control: private, no-store`; logs JSON sem PII/segredos; source maps e flags de dev fora de produção.
- [ ] **Segredos limpos:** zero API keys, `TURNSTILE_SECRET` ou credenciais no código-fonte, bundle cliente, logs ou arquivos commitados no git.
