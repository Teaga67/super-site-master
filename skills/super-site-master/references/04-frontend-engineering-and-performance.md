# 04 — Engenharia Frontend, React/Next.js, View Transitions & Core Web Vitals

> **Fontes sintetizadas:** `vercel-react-best-practices`, `vercel-composition-patterns` (React 19), `vercel-react-view-transitions` (Vercel Engineering) e `web-perf` (Cloudflare).

---

## 1. Prioridades de Performance React / Next.js (Vercel Engineering)

Aplique na ordem de maior impacto real:

### Prioridade 1 — Eliminar Waterfalls (CRÍTICO)
- **Paralelize operações independentes:** use `Promise.all()` (ou `Promise.allSettled()`) em vez de `await` sequenciais. Preserve dependências reais, limite concorrência em lotes grandes para não sobrecarregar APIs/bancos e trate falhas conforme a criticidade.
- **Inicie promises cedo, aguarde tarde:** dispare fetches independentes no início da rota/loader antes de validar etapas síncronas ou branches independentes.
- **Adie `await` para o branch que realmente precisa:** cheque condições síncronas baratas antes de aguardar chamadas remotas.
- **Streaming com `<Suspense>`:** envolva seções lentas em fronteiras `<Suspense>` para liberar o shell imediato sem bloquear o LCP.

### Prioridade 2 — Otimização de Bundle (CRÍTICO)
- **Zero barrel imports pesados:** use imports públicos diretos ou `optimizePackageImports` (Next.js) / tree-shaking nativo do bundler em vez de puxar bibliotecas inteiras (`lodash`, `moment`, ícones em bloco). Evite caminhos internos não documentados de `node_modules`.
- **Dynamic imports para blocos pesados:** carregue editores, mapas, gráficos pesados e modais raros sob demanda (`next/dynamic` / `React.lazy`).
- **Adie scripts de terceiros:** carregue analytics, widgets de chat e tracking após hidratação e somente respeitando consentimento.
- **Preload por intenção:** pré-carregue chunks/rotas críticas em `onMouseEnter`/`onFocus` quando fizer sentido.

### Prioridade 3 — Performance Server-Side / RSC / SSR (ALTO)
- **Autentique Server Actions como rotas de API:** toda Server Action e Route Handler deve validar sessão e autorização dentro da própria função — nunca confie apenas em esconder o botão na UI.
- **Minimize a serialização RSC → Client:** passe apenas os campos primitivos necessários nas props de Client Components, nunca o registro completo do banco.
- **Zero estado mutável global por requisição:** nunca armazene dados de usuário/tenant em variáveis module-level em SSR, RSC ou Cloudflare Workers.
- **Deduplicação e cache:** use `React.cache()` por requisição e `after()` para telemetria/logs não bloqueantes.

### Prioridade 4 & 5 — Re-renders e Rendering (MÉDIO)
- **Derive estado no render, nunca em `useEffect`:** se um valor pode ser calculado de props/state, calcule diretamente.
- **Coloque lógica de interação nos event handlers**, não em efeitos reativos em cadeia.
- **Não defina componentes dentro de outros componentes** (causa remontagem completa a cada render).
- **Use `startTransition` / `useDeferredValue`** para filtros/buscas pesados mantendo o input instantâneo (INP baixo).
- **Use `ref` para valores transitórios frequentes** (posição de scroll, timers, ponteiro) e passive listeners em scroll/touch.
- **Listas grandes (> 50 itens):** virtualize (`virtua` / `@tanstack/react-virtual`) ou aplique `content-visibility: auto`.
- **Evite leituras de layout no meio de escritas DOM** (`getBoundingClientRect`, `offsetHeight`, `scrollTop` causando forced reflow).

---

## 2. Padrões de Composição Escalável (React 19+)

Evite componentes monolíticos entupidos de props booleanas (`isCompact`, `hasFooter`, `showAvatar`, `isBordered`):

1. **Compound Components + Contexto Compartilhado:** exponha subcomponentes composáveis (`Card`, `Card.Header`, `Card.Body`, `Card.Actions`) em vez de 15 boolean props.
2. **Variantes Explícitas:** prefira componentes ou variantes nomeadas claras (`PrimaryButton`, `DestructiveDialog`) quando o comportamento diverge.
3. **Composição por `children` em vez de `renderX` props** sempre que possível.
4. **Desacople o provedor de estado:** o Provider conhece o mecanismo de estado e expõe uma interface limpa `{ state, actions, meta }` para os filhos.
5. **React 19+:** passe `ref` diretamente como prop (dispense `forwardRef`) e use `use()` quando apropriado.

---

## 3. Animações Nativas com View Transitions (`<ViewTransition>`)

Use a View Transition API nativa (`document.startViewTransition` ou `<ViewTransition>` disponível no React 19.3+ / Next.js App Router — sempre verifique a versão instalada no projeto e forneça degradação graciosa em navegadores sem suporte) para comunicar **continuidade espacial** — se não consegue articular o que a transição comunica, não anime:

| Contexto | Padrão Recomendado |
| :--- | :--- |
| **Navegação hierárquica (lista → detalhe)** | `<ViewTransition>` com `addTransitionType('nav-forward' / 'nav-back')` e slide direcional + shared element `name` único (`item-${id}`) |
| **Navegação lateral (abas)** | Cross-fade sutil ou `default="none"` (nunca slide direcional que finja profundidade) |
| **Suspense reveal** | `enter` / `exit` com classes CSS dedicadas |
| **Reordenação de listas** | `<ViewTransition key={item.id}>` em cada item dentro de `startTransition` |
| **Atualização silenciosa / revalidação** | `default="none"` |

- **Regra crítica de posicionamento:** `<ViewTransition>` precisa vir **antes** dos nós DOM que envolve para ativar `enter`/`exit`.
- **Acessibilidade obrigatória:** sempre desative ou reduza para fade instantâneo sob `@media (prefers-reduced-motion: reduce)`.

---

## 4. Core Web Vitals & Auditoria `web-perf` (Cloudflare)

### Metas de Produção (Laboratório vs. Campo — Bom / Precisa Melhorar / Ruim)

> **Disciplina de medição:** diferencie sempre métricas de **laboratório** (Lighthouse/DevTools local) de dados de **campo** (CrUX/RUM). Nunca declare *"Core Web Vitals verdes"* sem registrar dispositivo, rede, rota e data da medição. Aplique `fetchpriority`, `loading="lazy"` e `content-visibility` com critério (não mecanicamente), medindo antes e depois.

| Métrica | Bom (Meta) | Limite Máximo | Principais Vilões |
| :--- | :--- | :--- | :--- |
| **LCP** (Largest Contentful Paint) | **< 2.5s** | 4.0s | Imagem hero sem `fetchpriority="high"`, TTFB alto, CSS/JS bloqueante, imagem pesada PNG/JPG sem AVIF/WebP |
| **INP** (Interaction to Next Paint) | **< 200ms** | 500ms | Tarefas longas > 50ms na main thread, re-renders pesados ao digitar/clicar, terceiros síncronos |
| **CLS** (Cumulative Layout Shift) | **< 0.1** | 0.25 | Imagens/vídeos/ads sem `width`/`height` ou `aspect-ratio`, fontes sem fallback métrico, banners injetados no topo |
| **TTFB** (Time to First Byte) | **< 800ms** | 1.8s | Queries seriais sem cache, ausência de CDN/Edge, SSR lento sem streaming |
| **FCP** (First Contentful Paint) | **< 1.8s** | 3.0s | Cadeias de CSS `@import`, fontes bloqueando texto (`font-display: swap` ausente) |

### Checklist de Otimização Concreta
- **Imagens:** formatos AVIF/WebP, `srcset`/`sizes` responsivos, `width`/`height` explícitos, `fetchpriority="high"` apenas na imagem LCP acima da dobra, `loading="lazy"` no restante.
- **Vídeos vs GIF:** substitua GIFs animados por `<video autoplay muted loop playsinline>` (MP4/WebM) com pôster estático e pausa sob `prefers-reduced-motion`.
- **Fontes:** self-host ou `next/font` com subsetting (`latin`), `font-display: swap`, no máximo 2 famílias e pesos realmente usados; `<link rel="preload" as="font" crossorigin>` apenas para a fonte crítica do Hero.
- **Rede & Cache:** `<link rel="preconnect">` apenas para origens realmente usadas no carregamento inicial; assets com hash imutável (`Cache-Control: public, max-age=31536000, immutable`); HTML dinâmico com revalidação adequada (`no-store` para conteúdo privado autenticado).
- **Build de Produção:** minificação ativa (SWC/esbuild/Terser), compressão Brotli/Gzip, tree-shaking verificado e **source maps desabilitados ou restritos fora de rotas públicas em produção**.
- **Regra de auditoria `web-perf`:** seja específico e quantifique impacto (*"converter `hero.png` de 620 KB para WebP/AVIF economiza ~480 KB no LCP"* — nunca *"otimize imagens"*). Se um recurso tiver 0ms de impacto real, não crie ruído.
