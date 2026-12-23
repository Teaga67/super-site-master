# 08 — Adaptação Multi-Tela / Sistema do Dispositivo & 10 Microinterações Físicas de Elite

> Módulo oficial da **Super Site Master** para responsividade fluida real (320px → 4K), adaptação ao sistema/hardware do usuário e física de microinterações de nível estúdio (Apple / Linear / Stripe craft).

---

## Parte 1 — Adaptação a Diferentes Tamanhos de Tela & Sistema do Dispositivo

Um site profissional **não usa apenas 2 breakpoints fixos (`md:` / `lg:`)**: ele se adapta continuamente à tela, à densidade de pixels, ao método de entrada e às convenções do sistema operacional que está acessando.

### 1.1 Escala Fluida Contínua (`320px` até Ultrawide `2560px+`)
- **Tipografia e espaçamentos fluidos:** use `clamp(min, preferred-vw, max)` para que títulos, paddings de seção e gutters cresçam proporcionalmente sem quebras bruscas entre celulares compactos (`320px`), iPhones/Androids (`390–430px`), tablets (`768–1024px`), laptops (`1280–1440px`) e monitores ultrawide (`1920–2560px`).
- **Container Queries (`@container`)** em componentes complexos (simuladores, barras, cards editoriais, tabelas): o componente adapta seu layout ao próprio espaço disponível, independente da largura total da janela.
- **Unidades modernas de viewport:** use `100svh` / `100dvh` em vez de `100vh` para evitar cortes causados pelas barras dinâmicas do Safari iOS e Chrome Android.
- **Zero overflow horizontal:** teste e garanta `document.documentElement.scrollWidth <= window.innerWidth` de `320px` até `2560px`.

### 1.2 Adaptação ao Sistema Operacional, Hardware & Preferências do Dispositivo

Use Media Queries de capacidade real do dispositivo (**feature detection**, nunca user-agent sniffing frágil):

| Sinal do Dispositivo / OS | Como Detectar (CSS / JS) | Adaptação Obrigatória |
| :--- | :--- | :--- |
| **Mouse / Trackpad vs Toque (iOS/Android)** | `@media (hover: hover) and (pointer: fine)` vs `@media (pointer: coarse)` | **Hover magnético (`Botão ímã`) e efeitos dependentes de cursor só rodam em `pointer: fine`.** Mantenha alvos de toque **≥ 44×44px** como mínimo geral e amplie para **≥ 48×48px** em `pointer: coarse` (celulares/tablets), desativando hover sticky. |
| **Notch, Dynamic Island & Home Indicator (iOS/Android)** | `viewport-fit=cover` + `env(safe-area-inset-top/right/bottom/left)` | Aplique `padding` com `env(safe-area-inset-*)` no header fixo, barras inferiores, drawers e rodapés em modo fullscreen/PWA. |
| **Densidade de Tela (Retina / HiDPI / 3x)** | `Math.min(window.devicePixelRatio || 1, 2)` em `<canvas>` + `srcset`/`sizes` em `<img>` | Escale todo `<canvas>` pelo DPR para linhas cirurgicamente nítidas sem gastar GPU à toa em telas 3x/4x. |
| **Tema do Sistema (macOS/Windows/iOS/Android)** | `@media (prefers-color-scheme: dark)` + `color-scheme: light dark` | Sincronize o tema inicial com o SO (sem flicker), ajustando scrollbars nativas, `<select>`, `<meta name="theme-color">` e controles do navegador. |
| **Movimento Reduzido (Acessibilidade do OS)** | `@media (prefers-reduced-motion: reduce)` | Desative parallax, loops contínuos, molas exageradas e morphs longos; troque por transições instantâneas ou cross-fade sutil mantendo 100% da funcionalidade. |
| **Alto Contraste / Transparência Reduzida** | `@media (prefers-contrast: more)` / `@media (prefers-reduced-transparency: reduce)` | Substitua fundos translúcidos (`backdrop-filter`) por superfícies sólidas e fortaleça bordas e anéis de foco. |
| **Teclado & Atalhos por OS (macOS `⌘` vs Windows/Linux `Ctrl`)** | Detectar plataforma apenas para rótulo visual de atalho (`⌘ K` vs `Ctrl K`) | Aceite **ambos** (`event.metaKey || event.ctrlKey`) no handler para nunca quebrar atalhos. |
| **Orientação (Portrait vs Landscape mobile)** | `@media (orientation: landscape) and (max-height: 500px)` | Reduza altura mínima de Hero e espaçamentos verticais para que o conteúdo principal caiba sem esmagar em celulares deitados. |

---

## Parte 2 — Biblioteca Condicional dos 10 Padrões de Microinterações Físicas

> **Não são obrigatórias em todo site.** Escolha apenas as interações que servem ao fluxo real e ao **modo da superfície** (precedência do briefing — `HG-01` / `HG-05`):

| Modo da Superfície | Orçamento Recomendado | Padrões Mais Adequados |
| :--- | :--- | :--- |
| **Persuade** (Landing / Marketing) | 2 a 4 padrões + 1 protagonista | Progresso contínuo, navbar deslizante, botão ímã (`pointer: fine`), botão→progresso no formulário, skeleton/stagger |
| **Experience** (Portfólio / Showcase) | 3 a 5 padrões | Coreografia editorial, coração líquido, menu da origem, busca suave, botão ímã |
| **Operate** (SaaS / Dashboard / Admin) | 1 a 2 padrões utilitários | Skeleton/stagger, busca suave (`⌘K`/`Ctrl K`), switch elástico, segurar para confirmar em ação destrutiva |
| **Read** (Docs / Blog / Editorial) | 0 a 1 padrão discreto | Progresso de leitura contínuo e busca expansível (zero efeitos decorativos) |

### Parâmetros Numéricos de Referência & Regras de Engenharia
1. **GPU-first (objetivo 60fps em hardware típico):** anime `transform`, `opacity`, `clip-path`, `stroke-dashoffset` e filtros SVG controlados (evite layout thrashing).
2. **Parâmetros base:** assentamento exponencial `cubic-bezier(0.16, 1, 0.3, 1)` (`260–460ms`), mola elástica `cubic-bezier(0.34, 1.56, 0.64, 1)` (`380–500ms`), atração magnética máxima `6–10px`, `hold-to-confirm` `1000–1200ms`, stagger `40–60ms` com teto de `300ms`.
3. **100% acessível por teclado e toque:** nunca prenda uma ação exclusivamente ao mouse e degrada graciosamente sob `prefers-reduced-motion: reduce`.
4. **Compatível com CSP estrita (`06`):** zero `eval`, zero handlers inline `onclick=`, zero atributos `style="..."` escritos no HTML (use classes CSS, CSSOM `el.style.transform` e `<svg><defs><filter>`).

---

### 1. Botão de Ligar que Estica (*Elastic Stretch Toggle / Switch*)
- **Sensação:** Ao pressionar (`:active`) ou alternar, o círculo/knob não apenas desliza — ele **alonga horizontalmente** na direção do movimento e ganha elasticidade/mola antes de assentar no estado ligado ou desligado.
- **Implementação recomendada:**
  - Use `<button role="switch" aria-checked="true|false">` (ou `<input type="checkbox" role="switch">`).
  - No trajeto / `:active`, aplique expansão elástica do knob (`width` ou `scaleX(1.32)` com `transform-origin` alternando esquerda/direita) combinada a `transition: transform 420ms cubic-bezier(0.34, 1.56, 0.64, 1)`.
  - Mantenha contraste ≥ 3:1 na trilha e no knob em ambos os estados.

### 2. Segurar para Confirmar (*Hold-to-Confirm*)
- **Sensação:** Ações destrutivas ou críticas exigem manter o clique, toque ou tecla (`Space`/`Enter`) pressionado por `1000ms–1400ms` enquanto um preenchimento contínuo ou anel SVG avança de `0% → 100%` e só dispara a ação ao completar; soltar antes reverte suavemente para `0%`.
- **Implementação recomendada:**
  - Escute `pointerdown`, `pointerup`, `pointerleave`, `pointercancel` + `keydown`/`keyup` (`Space`/`Enter`).
  - Atualize o progresso via `requestAnimationFrame` em `transform: scaleX(p)` ou `stroke-dashoffset` (60fps, zero reflow).
  - Anuncie o resultado em `aria-live="polite"` e forneça feedback tátil visual (micro-pulso de confirmação).

### 3. Botão Ímã (*Magnetic Button*)
- **Sensação:** Em dispositivos com mouse/trackpad (`pointer: fine`), o botão detecta a proximidade do cursor dentro de um raio de atração e puxa sutilmente em direção ao ponteiro (deslocamento limitado a `6–12px`, texto interno deslocando `1.3×` menos para profundidade), retornando com mola ao sair.
- **Implementação recomendada:**
  - **Obrigatório:** ativar somente quando `window.matchMedia('(hover: hover) and (pointer: fine)').matches && !prefersReducedMotion`.
  - Use `transform: translate3d(dx, dy, 0)` com amortecimento e retorno em `cubic-bezier(0.34, 1.56, 0.64, 1)`.

### 4. Navbar que Vai Deslizando (*Sliding Active Navbar + ScrollSpy*)
- **Sensação:** O indicador ativo (pílula de fundo ou sublinhado) **desliza continuamente** entre os itens da navegação tanto ao clicar/focar quanto automaticamente ao rolar entre seções da página — nunca pisca ou salta seco.
- **Implementação recomendada:**
  - Um único elemento `<span class="nav-indicator" aria-hidden="true">` posicionado via `transform: translateX(x)` e `width: w` medidos com `getBoundingClientRect()` relativo ao `<nav>`.
  - Combine com `IntersectionObserver` (ScrollSpy) para mover o indicador conforme a seção visível muda e recalcule em `ResizeObserver` / `resize`.

### 5. Botão que Vira Barra de Progresso (*Morphing Progress Button*)
- **Sensação:** Ao ser clicado (envio de formulário, download, publicação), o próprio botão **encolhe/morfoseia no mesmo lugar** em uma barra de progresso fluida (zero CLS / zero salto de layout!) e ao concluir expande para estado de sucesso (`✓ Concluído`) antes de retornar.
- **Implementação recomendada:**
  - Preserve a altura da linha do contêiner (`min-height`) para zero Layout Shift.
  - Use `data-state="idle | loading | success | error"`: no estado `loading`, transicione `height`/`border-radius` ou preencha a trilha interna com `scaleX(0 → 1)` e texto acessível `sr-only` / `aria-busy="true"`.

### 6. Carregamento de Conteúdo (*Staggered Reveal + Smooth Skeleton*)
- **Sensação:** Em vez de blocos aparecerem duros ou estourados de uma vez, exiba **skeletons suaves** com shimmer leve enquanto os dados carregam e revele os itens reais em **stagger escalonado** (`40ms–70ms` entre irmãos) com curva exponencial.
- **Implementação recomendada:**
  - Skeletons devem espelhar a geometria exata do conteúdo real (evitando CLS quando o conteúdo entra).
  - Limite o atraso máximo de stagger (`Math.min(index * 55, 330)ms`) para listas grandes nunca parecerem lentas.

### 7. Menu que Nasce de um Botão (*Origin-Expanding Menu*)
- **Sensação:** Ao clicar no botão gatilho, o menu/popover **nasce exatamente da posição e proporção daquele botão** (`transform-origin` ancorado ao canto do gatilho + `scale` + `clip-path` + fade dos itens em micro-stagger) e recolhe de volta para o mesmo ponto ao fechar.
- **Implementação recomendada:**
  - Use `aria-expanded`, `aria-controls`, fechamento por `Escape`, clique fora e foco automático no primeiro item; devolva o foco ao botão ao fechar.
  - Defina `transform-origin` exatamente no canto onde o botão está ancorado (ex: `top right` para menu no canto superior direito).

### 8. Busca que Abre Suave (*Smooth Expanding Search*)
- **Sensação:** Um botão de lupa discreto expande suavemente em um campo de pesquisa completo, revela o `<input>` e foca o cursor com interpolação fluida, **sem empurrar nem desarrumar os itens vizinhos** da barra.
- **Implementação recomendada:**
  - Use um contêiner com largura/overlay ancorado à direita (ou `grid-template-columns` / `clip-path` sobre trilho reservado) para que abrir a busca nunca provoque reflow nos links da navbar.
  - Suporte atalho `⌘K`/`Ctrl+K`, feche com `Escape` limpando ou preservando o foco no botão gatilho, e exiba resultados filtrados com skeleton/stagger suave.

### 9. Progresso que Acompanha (*Continuous Scroll & Flow Progress*)
- **Sensação:** Um indicador fino e contínuo no topo da tela acompanha exatamente a rolagem da página em tempo real (`transform: scaleX(0..1)` em GPU), opcionalmente combinado a um trilho de progresso nas etapas de um processo/formulário.
- **Implementação recomendada:**
  - Atualize com `requestAnimationFrame` + listener `{ passive: true }` (ou CSS Scroll-Driven `animation-timeline: scroll()` com fallback JS).

### 10. Coração de Líquido (*Gooey Liquid Heart / Like*)
- **Sensação:** Ao curtir/favoritar, o ícone reage como **fluido orgânico**: gotículas/ondas emergem do coração através de um filtro SVG **gooey (`feGaussianBlur` + `feColorMatrix` de alto contraste alpha)** criando fusão líquida real (*metaball*) combinada a um squash-and-stretch elástico no coração.
- **Implementação recomendada:**
  - Defina um `<svg class="sr-only"><defs><filter id="liquid-goo">…</filter></defs></svg>` reutilizável (100% compatível com CSP estrita!).
  - Use `<button aria-pressed="true|false" aria-label="Favoritar …">` para total acessibilidade; ao ativar, dispare gotas orbitais que se separam e reabsorvem organicamente + preenchimento líquido subindo por `clip-path`.
  - Sob `prefers-reduced-motion: reduce`, alterne apenas o preenchimento instantâneo sem explosão de partículas.

---

## Parte 3 — Leis de Física de Motion & Padrões Complementares de Produto

### 5 Leis Práticas de Motion (Evitam Animações "Duras" ou Irritantes)
1. **Duração proporcional à distância:** micro-estados (`120–180ms`), popovers/abas (`220–320ms`), drawers/modais (`300–420ms`). Nunca use a mesma duração para tudo.
2. **Easing assimétrico:** entradas decididas que desaceleram suavemente (*ease-out*); saídas mais rápidas que entradas (*ease-in* ou `0.7×` da duração de entrada).
3. **Interruptibilidade total:** se o usuário clicar, rolar ou fechar no meio de uma transição, a animação reverte imediatamente a partir do ponto atual — nunca trava a UI.
4. **Exit animation antes de desmontar:** dê saída suave a modais, toasts e itens excluídos (colapso vertical limpo) antes de removê-los do DOM.
5. **Sem spinner abaixo de `200ms`:** respostas abaixo do Limiar de Doherty (`< 400ms`) dispensam indicadores piscando; acima disso, use skeleton ou progresso determinado.

### Padrões Complementares de Alto Uso (Escolha Sob Demanda)
- **11. Feedback de erro com tremor horizontal (*shake*):** deslocamento curto (`±6px`, `320ms`) em campo/modal inválido acompanhado de mensagem inline acessível (`aria-invalid="true"`).
- **12. Botão copiar → check temporário:** troca suave de ícone para `✓ Copiado` por `1.8s` + anúncio `aria-live="polite"`.
- **13. Undo Toast com barra regressiva:** toast de ação reversível (excluir/arquivar) com barra de tempo que **pausa no hover/foco** e permite desfazer em 1 clique.
- **14. Scroll fade mask:** máscara CSS (`mask-image: linear-gradient(...)`) nas bordas de listas/carrosséis roláveis sinalizando que há mais conteúdo.
- **15. Tooltip com *intent delay*:** pequeno atraso (`250–350ms`) ao abrir para não piscar ao cruzar o mouse, abertura instantânea ao mover entre tooltips vizinhos e fechamento com `Escape`.
- **16. Header inteligente no scroll:** *shrinking navbar* ou ocultação suave ao descer e retorno imediato ao subir (preservando acesso no topo e no foco de teclado).
- **17. Checkbox com traço SVG animado (`stroke-dashoffset`)** e **Radio com ponto interno elástico** para formulários de alta percepção tátil.
- **18. Feedback imediato de pressionamento (`active: scale(0.97)`)** em botões e controles táteis.
