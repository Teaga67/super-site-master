# 02 — Design System (3 Camadas), UI Styling & Web APIs Modernas

> **Fontes sintetizadas:** `design-system` (ClaudeKit), `ui-styling` (Tailwind v4 + shadcn/ui + Radix UI) e `modern-web-guidance`.

---

## 1. Arquitetura de Tokens em 3 Camadas

Nunca espalhe hexadecimais, tamanhos mágicos ou fontes hardcoded dentro de componentes. Estruture sempre em **3 camadas**:

```text
Camada 1: Primitivos (valores brutos da paleta e escala)
    ↓
Camada 2: Semânticos (propósito + suporte nativo a Light/Dark Mode)
    ↓
Camada 3: Componentes (overrides específicos por componente)
```

### Exemplo Canônico (CSS Variables + Tailwind CSS v4 `@theme`)

```css
/* 1. Primitivos */
:root {
  --raw-ink-950: oklch(0.16 0.015 255);
  --raw-ink-700: oklch(0.38 0.015 255);
  --raw-surface-50: oklch(0.985 0.004 255);
  --raw-surface-100: oklch(0.955 0.006 255);
  --raw-accent-600: oklch(0.55 0.20 250);
  --raw-accent-700: oklch(0.47 0.20 250);
  --raw-danger-600: oklch(0.57 0.22 25);

  /* 2. Semânticos (Light padrão) */
  color-scheme: light;
  --bg-canvas: var(--raw-surface-50);
  --bg-elevated: var(--raw-surface-100);
  --fg-primary: var(--raw-ink-950);
  --fg-secondary: var(--raw-ink-700);
  --accent: var(--raw-accent-600);
  --accent-hover: var(--raw-accent-700);
  --accent-fg: oklch(0.99 0 0);
  --border-subtle: oklch(0.88 0.008 255);
  --danger: var(--raw-danger-600);

  /* 3. Componente */
  --btn-primary-bg: var(--accent);
  --btn-primary-bg-hover: var(--accent-hover);
  --btn-primary-fg: var(--accent-fg);
  --radius-control: 0.5rem;
  --radius-card: 0.75rem;
}

.dark {
  color-scheme: dark;
  --bg-canvas: oklch(0.14 0.014 255);
  --bg-elevated: oklch(0.19 0.016 255);
  --fg-primary: oklch(0.96 0.005 255);
  --fg-secondary: oklch(0.75 0.012 255);
  --border-subtle: oklch(0.28 0.014 255);
}

/* Tailwind CSS v4 */
@theme inline {
  --color-canvas: var(--bg-canvas);
  --color-elevated: var(--bg-elevated);
  --color-ink: var(--fg-primary);
  --color-muted: var(--fg-secondary);
  --color-accent: var(--accent);
  --color-border: var(--border-subtle);
  --font-display: var(--font-heading), system-ui, sans-serif;
  --font-sans: var(--font-body), system-ui, sans-serif;
}
```

### Regras de Dark Mode, Elevação & Precisão Óptica
- Defina `color-scheme: dark` em `<html>` no tema escuro (corrige scrollbars, controles nativos e inputs).
- **Elevação no Dark Mode:** comunique profundidade por **superfícies progressivamente mais claras** e bordas translúcidas sutis (`rgba` branco) — não por sombras pretas pesadas. Dessature cores vibrantes no dark mode para evitar vibração ocular.
- **Sombras em 2 camadas:** combine *key light* (sombra curta/nítida) + *ambient light* (sombra ampla/suave) levemente tingidas pela matiz do fundo.
- **Texto sobre imagens:** aplique sempre um *scrim* (gradiente escuro sutil) garantindo contraste ≥ 4.5:1 independente da foto.
- **Fórmula de raio aninhado:** `raio_interno = max(0, raio_externo - padding)` — evita cantos visualmente "beliscados" entre container e filhos.
- **Alinhamento óptico & CSS lógico:** ajuste ícones assimétricos (ex.: triângulo *play* `+1–2px` à direita), alinhe colunas numéricas de tabelas à direita com `tabular-nums`, documente escala fixa de `z-index` e prefira propriedades CSS lógicas (`margin-inline`, `padding-block`) para prontidão i18n/RTL.
- Sincronize `<meta name="theme-color">` com `--bg-canvas` e defina `background-color` e `color` explícitos em `<select>` nativos (evita dropdown ilegível no Windows Dark Mode).
- Evite flicker de hidratação no tema: use script externo síncrono (compatível com CSP `script-src 'self'`) ou nonce/hash.

---

## 2. Especificação Completa de Componentes & Estados

Todo componente interativo deve especificar explicitamente seus estados:

| Estado | Obrigatório garantir |
| :--- | :--- |
| **Default** | Contraste `≥ 4.5:1`, hierarquia clara, hit target `≥ 44×44px` em mobile. |
| **Hover** | Aumento perceptível de contraste/superfície (não apenas opacidade fraca). |
| **Focus-visible** | Anel claro (`focus-visible:outline-2 focus-visible:outline-offset-2` ou `focus-visible:ring-2`). Nunca `outline-none` sem substituto. |
| **Active** | Resposta tátil imediata (leve depressão ou mudança de tom). |
| **Disabled** | Semântica nativa (`disabled` ou `aria-disabled`), sem roubar foco acidentalmente. |
| **Loading** | Botão preserva largura para evitar layout shift, exibe spinner e texto com reticências tipográficas (`"Salvando…"`). |
| **Empty & Error** | Estado vazio com ação clara; erro inline com explicação do problema e como resolver. |

### Stack Recomendada (Tailwind CSS v4 + shadcn/ui + Radix UI)
- Use primitivas acessíveis (**Radix UI / Base UI / React Aria** via `shadcn/ui`) para Dialogs, Popovers, Menus, Tabs, Accordions, Select, Command Palette e Tooltips — nunca reimplemente focus trap e navegação por setas na mão.
- Composição utilitária: evite `@apply` excessivo e nomes de classes dinâmicos concatenados (`bg-${color}-500` quebra o tree-shaking do Tailwind; mapeie em objetos estáticos).
- Atenção à especificidade CSS: mantenha resets e padrões base dentro de `@layer base` para não conflitar com utilitários de padding/margin.

---

## 3. Web Platform Moderna (Antes de Instalar Bibliotecas)

Priorize recursos nativos **Baseline Widely Available** do HTML, CSS e JS antes de adicionar dependências pesadas (verifique fallbacks apenas para recursos recém-chegados se o projeto exigir suporte legado):

| Necessidade | Padrão Moderno Nativo | Evite |
| :--- | :--- | :--- |
| **Modais / Confirmações** | `<dialog>` com `showModal()`, `::backdrop` e `closedby` (ou Radix Dialog para fluxos complexos) | `div` com `z-index: 9999` sem focus trap ou `inert` |
| **Popovers / Menus leves** | Popover API (`popover="auto"`, `popovertarget`) + `@starting-style` para entrada suave | JS manual de `document.addEventListener('click')` |
| **Responsividade de componente** | CSS Container Queries (`container-type: inline-size`, `@container`) | Media queries globais quebrando componentes reutilizáveis |
| **Tipografia limpa** | `text-wrap: balance` em headings, `text-wrap: pretty` em parágrafos, `font-variant-numeric: tabular-nums` | `<br>` hardcoded para quebrar títulos |
| **Listas e seções longas** | `content-visibility: auto; contain-intrinsic-size: auto 500px;` | Renderizar 1.000 nós fora da viewport sem contenção |
| **Scroll e Modais** | `overscroll-behavior: contain` em drawers/modais; `scroll-margin-top` em âncoras com header fixo | Scroll vazar para o `<body>` atrás do modal |
| **Safe Areas (Mobile)** | `env(safe-area-inset-top/bottom/left/right)` + unidades `dvh`/`svh` em vez de `100vh` | Hero cortado pela barra de endereço mobile |
| **Formulários & Validação** | Atributos nativos (`type="email|tel|url"`, `inputmode`, `autocomplete`, `enterkeyhint`) + validação com Zod/React Hook Form | `type="text"` para tudo ou bloquear colagem (`onPaste`) |
| **Datas, Números & Moedas** | `Intl.DateTimeFormat`, `Intl.NumberFormat`, `Intl.RelativeTimeFormat` | `moment.js` ou formatação manual hardcoded |
| **Transições de Estado/Rota** | View Transition API (`document.startViewTransition` / `<ViewTransition>` no React 19.3+ / Next.js) | Bibliotecas pesadas só para fade entre páginas |
| **Cores perceptualmente uniformes** | `oklch()` e `color-mix(in oklch, ...)` para variações de hover/tint/borda | Escurecer/clarear hex no olhômetro quebrando contraste |
| **CSS Nesting & `:has()`** | CSS Nesting nativo e `:has()` para estilizar pais com base em filhos (`form:has(:invalid)`) | JS só para adicionar classe no container pai |

### Cuidados de Adaptação em Frameworks (React / Next.js / SSR)
- Proteja acessos a `window`, `document` e `HTMLElement` em ambientes SSR.
- Gere IDs únicos por instância com `useId()` (para `htmlFor`, `aria-describedby`, `popover`, `anchor-name`).
- Mantenha `:root` e `@starting-style` no escopo global (fora de CSS Modules com escopo restrito).
- Ao usar `showModal()` em `<dialog>`, acione via `ref` em efeito sincronizado com o estado.
