# 01 — Direção de Arte, Modos de Superfície, Craft Floor & Anti-AI-Slop

> **Fontes sintetizadas:** `frontend-design` (Anthropic), `impeccable` (Paul Bakaus) e `ui-ux-pro-max` (Next Level Builder).

---

## 1. Fundamente o Design no Assunto Real

A estética nasce do domínio do produto, dos materiais do seu mundo e do seu vocabulário visual — nunca de um template neutro.
- Se o briefing não especificar o produto/audiência, proponha um sujeito concreto, público-alvo e objetivo principal e confirme.
- Escolha **tema claro ou escuro pelo cenário físico de uso** (quem usa, onde está, luz ambiente) — não por clichê de categoria.
- **O briefing sempre vence:** se o usuário fixar uma estética, fonte, paleta ou referência, siga exatamente.

---

## 2. Modos de Superfície (Surface Modes)

Escolha o modo pela **superfície solicitada**, não apenas pela empresa:

| Modo | Superfícies típicas | Ambição e Foco |
| :--- | :--- | :--- |
| **Persuade** | Landing pages, marketing, pricing, lançamento | Máximo compromisso visual e narrativo; o visitante decide e age. Use imagem/demonstração real de alto impacto no Hero. |
| **Operate** | SaaS, dashboards, CRMs, ferramentas internas | Precisão, escaneabilidade, densidade adequada e padrões familiares. Ambição aparece como clareza operacional e zero atrito. |
| **Read** | Documentação, blogs, editoriais, relatórios | Compreensão em primeiro lugar; ritmo tipográfico confortável, hierarquia límpida e navegação previsível. |
| **Experience** | Portfólios, galerias, showcases criativos | A obra/artefato lidera e a interface (chrome) recua. |

### Design Dials (Calibração Opcional 1–10)
- **Variance (1–10):** `1–3` centrado/minimalista → `4–7` equilibrado/moderno → `8–10` assimétrico/editorial/bento/brutalista.
- **Motion (1–10):** `1–3` microinterações sutis → `4–7` scroll/stagger equilibrado → `8–10` coreografia autoral (um momento protagonista).
- **Density (1–10):** `1–3` arejado (marketing, 24–96px) → `4–7` padrão (16–64px) → `8–10` denso (dashboards/ops, 8–32px, app-shell sem blur pesado).

---

## 3. Processo Obrigatório em 2 Passes (Antes de Codificar)

### Passe 1 — Plano Visual Compacto
Antes de criar arquivos de código, defina:
1. **Paleta (4–6 cores nomeadas em hex/oklch):** fundo principal, superfície elevada, texto primário, texto secundário, acento principal e borda/divisória.
2. **Tipografia:** 1 família versátil ou 2 famílias claramente distintas (display + corpo). Nunca dependa de fontes genéricas de sistema como voz display sem justificativa.
3. **Conceito de Layout + Wireframe ASCII:** descreva em 1 frase a estrutura da página e desenhe a hierarquia (incluindo alinhamento: esquerda, centralizado ou editorial assimétrico).
4. **Elemento Memorável:** defina **um único ponto focal** (Hero, demo interativa, composição tipográfica, ilustração/fotografia ou transição) que torna a página inconfundível.

### Passe 2 — Teste de Originalidade (Anti-Default Check)
Releia o plano e pergunte: *"Se eu recebesse um briefing parecido de outro nicho, eu geraria exatamente isso?"*
- Se sim, **revise a peça genérica** (troque paleta, estrutura do Hero ou composição de seções) antes de codificar.
- Regra de Coco Chanel: antes de entregar, olhe para a interface e **remova um ornamento desnecessário**.

---

## 4. Quebrando o Esqueleto de Template de IA & Lista de Banimentos

### Por que sites feitos por IA parecem "de IA" (e como quebrar isso)
Mesmo sem gradiente roxo, um site ainda denuncia IA quando segue o **esqueleto monótono de template**:
- Header branco genérico → Hero 50/50 com foto numa caixa arredondada → 5 seções idênticas da mesma cor empilhadas dentro de `max-width: 1200px` separadas por `border-top` cinza → formulários e widgets presos em "caixinhas brancas com `border-radius: 14px` e `box-shadow` suave".

**Como construir layout de estúdio real:**
1. **Hero cinematográfico com autoridade:** abra em tela cheia (`min-height: 92svh` a `100svh`) com fotografia/visual sangrado (full-bleed) ou split assimétrico sem borda de card, tipografia monumental (`clamp(3rem, 7vw, 6.5rem)`), navegação limpa que se transforma no scroll e hierarquia inequívoca.
2. **Ritmo de contraste entre bandas:** alterne seções full-bleed, superfícies escuras profundas (alto impacto) e superfícies claras editoriais — nunca pinte toda a página de um cinza/branco uniforme.
3. **Fotografia e visualização real nas obras/recursos:** em vez de listas secas só de texto, use galeria editorial assimétrica com imagens de proporção generosa, revelação suave no hover e dados técnicos sobrepostos com elegância.
4. **Geometria intencional:** use cantos vivos/arquitetônicos (`0px` a `4px`) ou raios coerentes com a marca — evite arredondar tudo igualmente em `12px–16px` como kit SaaS padrão.

### Defeitos Objetivos (Inegociáveis — HG-02 / HG-04)
- **Entregar site sem favicon e pacote de ícones** (`favicon.svg` com `prefers-color-scheme`, `favicon.ico`/PNGs, `apple-touch-icon.png` opaco, `icon-512-maskable.png`, `site.webmanifest`).
- **Símbolos carregados/extremistas** como ornamento.
- **Violações de acessibilidade** (contraste insuficiente, foco removido sem substituto, semântica quebrada).

### Anti-Padrões Visuais (Evitar por padrão — só usar com justificativa explícita do briefing ou sistema de design)
- **Kicker / eyebrow em ALL-CAPS acima de todo título** (ex: `OUR FEATURES` acima de `H2`). Por padrão, deixe o título trabalhar sozinho.
- **Cards aninhados dentro de cards.**
- **Emojis ou glifos Unicode como ícones de UI.** Prefira biblioteca vetorial consistente (`lucide-react`, Heroicons, Phosphor ou SVG autoral com mesmo stroke/weight).

### Clichês de IA (Recuse por padrão — só use se o briefing exigir explicitamente)
1. **Fundo creme quente (`#F4F1EA`) + serifa alta + acento terracota (`#D97757`)** repetido em todo projeto.
2. **Fundo quase preto (`#0B0B0B`/`#111`) + acento verde-ácido ou roxo/ciano neon** sem relação com o produto.
3. **Kit SaaS genérico:** tudo picotado em cards arredondados idênticos de ícone + título + parágrafo com a mesma sombra cinza (`rgba(0,0,0,.1)`) e lavagens de gradiente decorativas.
4. **Hero métrico automático:** número gigante + sublabel + 3 estatísticas + badge com gradiente sem que o assunto peça isso.
5. **Tiques tipográficos de IA:** destacar uma única palavra no título em itálico/cor diferente; strings separadas por pontos médios (`A · B · C`); rótulos `PALAVRA — fragmento`; setas `→` coladas em todos os botões; monospace usado como "fantasia técnica" fora de código/dados.
6. **Numeração decorativa (`01 / 02 / 03`)** quando o conteúdo não é uma sequência real.
7. **Texto em gradiente**, **glass/blur meramente decorativo**, **barra colorida em um lado de card arredondado** (`border-l-4` em caixa arredondada), **sombras duras (`4px 4px 0`)** fora de um mundo genuinamente neobrutalista.
8. **Fade-and-slide-up idêntico em todas as seções** e `hover:scale` em cada card.

---

## 5. Craft Floor (Piso Mecânico de Qualidade)

Aplique silenciosamente em **toda criação ou edição de UI**:

- **Contraste:** texto normal/placeholder `≥ 4.5:1`, texto grande e ícones funcionais `≥ 3:1`. Em fundos coloridos, derive o texto secundário da matiz do fundo ou do texto principal — nunca use cinza morto.
- **Profundidade:** sombras reais têm deslocamento (`y-offset`) e blur suave; halos coloridos com offset zero são decoração barata.
- **Espaçamento:** grupos relacionados próximos, seções separadas generosamente, **sempre mais espaço acima de um título do que abaixo dele** (lei da proximidade).
- **Tipografia:**
  - Medida de leitura (corpo): `60–75ch` (nunca linhas > 80 caracteres). Serifas aceitam linha um pouco mais larga e `line-height` ligeiramente maior.
  - Display máximo disciplinado (`≤ 6rem`), `letter-spacing` com piso de `-0.04em`, `text-wrap: balance` em headings, `font-variant-numeric: tabular-nums` em números/tabelas/preços.
- **Movimento de Nível Estúdio (Vivo, Físico e Profissional):**
  - **Não entregue página estática/morta.** Um site de nível agência respira e responde ao visitante com coreografia deliberada:
    1. **Coreografia de abertura no Hero:** revelação escalonada por linha/bloco com `clip-path` / `translateY` em curva exponencial (`cubic-bezier(0.16, 1, 0.3, 1)`) e ken-burns/zoom sutil na mídia principal.
    2. **Motion orientado ao scroll:** barra de progresso fina no topo, transição de header transparente → translúcido ao rolar, revelação suave de blocos/imagens (`IntersectionObserver` ou CSS Scroll-Driven Animations), linhas divisórias que se desenham (`scaleX(0 → 1)`) e números-chave animados (`tabular-nums`) ao entrar em vista.
    3. **Microinterações físicas:** indicador deslizante (*sliding pill*) em abas/filtros, hover editorial com zoom suave em fotografia (`scale(1.04)` em `700ms`), preenchimento deslizante em botões e transições de rota/tema via View Transition API.
    4. **Elemento vivo de domínio (quando aplicável):** Canvas/SVG em 60fps (ondas, partículas sutis, gráficos dinâmicos, previews interativos) que reage em tempo real ao usuário.
  - **Disciplina de performance e acessibilidade:** anime apenas `transform`, `opacity`, `clip-path`, `filter`; desative/reduza tudo graciosamente sob `@media (prefers-reduced-motion: reduce)`.
  - **Proibido o "AI fade-up genérico":** não aplique o mesmo `opacity:0; translateY(20px)` sem ritmo em 20 caixinhas iguais — varie o tratamento (máscara em imagens, linha `scaleX` em separadores, stagger curto em títulos, elemento vivo no protagonista).
- **Superfícies do navegador:** estilize `::selection`, `caret-color`, scrollbars, `focus-visible` rings e `text-underline-offset` com a paleta do projeto.
- **Estados completos:** hover, focus-visible, active, disabled, loading, empty e error testados com texto real (curto, médio e longo).

---

## 6. Matriz de Prioridades UI/UX (1 → 10)

Ao projetar ou revisar, resolva nesta ordem de impacto:
1. **Acessibilidade (CRÍTICO):** contraste, semântica, teclado, labels, `alt`.
2. **Toque & Interação (CRÍTICO):** alvos `≥ 44×44px`, espaçamento `≥ 8px` entre alvos, feedback de loading/ação, nunca depender só de hover.
3. **Performance (ALTO):** WebP/AVIF, lazy loading abaixo da dobra, dimensões reservadas (`CLS < 0.1`).
4. **Coerência de Estilo (ALTO):** alinhamento ao nicho, ícones SVG uniformes, consistência visual.
5. **Layout & Responsividade (ALTO):** mobile-first, sem scroll horizontal, sem larguras fixas rígidas em `px`, zoom permitido.
6. **Tipografia & Cor (MÉDIO):** base `≥ 16px`, `line-height` ~`1.5`, tokens semânticos (zero hex solto em componente).
7. **Animação (MÉDIO):** duração contextual (saída mais rápida que entrada), continuidade espacial, `prefers-reduced-motion`.
8. **Formulários & Feedback (MÉDIO):** label visível, erro inline ao lado do campo, foco no primeiro erro, disclosure progressivo.
9. **Navegação (ALTO):** hierarquia clara, nav mobile `≤ 5` itens, estado refletido na URL (deep linking).
10. **Gráficos & Dados (BAIXO/MÉDIO):** legendas, tooltips legíveis, nunca depender só de cor para diferenciar séries.

---

## 7. Playbooks Cirúrgicos de Refinamento

Quando o usuário pedir ajustes específicos em um site existente, aplique o foco exato abaixo sem quebrar o restante:

| Comando / Intenção | Ação cirúrgica |
| :--- | :--- |
| **`shape`** | Planejar UX/fluxo/wireframe antes de codificar uma nova tela. |
| **`critique`** | Crítica de design como diretor sênior: hierarquia, ritmo, coerência, impacto emocional e fricção UX (priorizado P0–P3). |
| **`polish`** | Passada final de acabamento: alinhamento pixel-perfect, espaçamentos, estados hover/focus, microcopy, consistência de bordas/raios. |
| **`layout`** | Corrigir ritmo vertical, proporções de grid, respiro, lei da proximidade e eliminação de agrupamentos confusos. |
| **`typeset`** | Elevar escala tipográfica, pesos, `line-height`, `measure` (`65–75ch`), `tabular-nums`, hierarquia semântica e fontes. |
| **`colorize`** | Introduzir cor com propósito (60-30-10 ou acento estratégico), removendo lavagens cinzentas e corrigindo contraste. |
| **`bolder`** | Tirar uma interface tímida/genérica da zona segura: mais contraste de escala, composição mais decidida, ponto focal forte. |
| **`quieter`** | Acalmar uma interface barulhenta: reduzir gradientes, bordas, sombras, cores concorrentes e ruído visual. |
| **`distill`** | Cortar complexidade pela metade: remover elementos redundantes, simplificar fluxos e deixar apenas o essencial. |
| **`clarify`** | Reescrever labels, CTAs, estados vazios e mensagens de erro para clareza imediata e voz ativa. |
| **`adapt`** | Refinar responsividade (mobile 320–430px, tablet, desktop, ultrawide, `safe-area-inset-*`, orientação e touch). |
| **`harden`** | Tratar edge cases de produção: textos muito longos (`truncate`/`min-w-0`), listas vazias, erros de rede, i18n, RTL e estados lentos. |
| **`animate`** | Adicionar transições intencionais (View Transitions, microinterações com física/easing natural, `prefers-reduced-motion`). |
| **`onboard`** | Desenhar first-run experience e empty states acionáveis que convidam o usuário ao primeiro sucesso. |
