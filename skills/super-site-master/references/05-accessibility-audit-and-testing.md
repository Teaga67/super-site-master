# 05 — Acessibilidade (WCAG 2.2 AA), Web Interface Guidelines & Testes com Playwright

> **Fontes sintetizadas:** `web-design-guidelines` (Vercel Labs), `impeccable/audit` e `webapp-testing` (Anthropic).

---

## 1. Web Interface Guidelines (Auditoria Técnica)

Revise todos os arquivos de UI contra estes critérios antes de finalizar:

### Acessibilidade & Semântica
- Botões somente com ícone exigem `aria-label` descritivo.
- Ícones decorativos exigem `aria-hidden="true"`.
- `<button type="button|submit">` para ações; `<a>`/`<Link>` para navegação (suporta Cmd/Ctrl+clique e clique do meio) — **nunca `<div onClick>` ou `<span onClick>`**.
- Todo controle de formulário exige `<label htmlFor="...">` clicável ou `aria-label`.
- Imagens informativas exigem `alt` descritivo; imagens puramente decorativas exigem `alt=""`.
- Atualizações assíncronas (toasts, erros de formulário, contadores ao vivo) exigem `aria-live="polite"` (ou `role="alert"` para erros críticos).
- Inclua **Skip Link** (*"Pular para o conteúdo principal"*) visível ao focar com `Tab`.
- Headings com âncora exigem `scroll-margin-top` compensando header sticky.
- Mídia com áudio/vídeo informativo exige legendas/transcrição; controles acessíveis por teclado.

### Estados de Foco & Teclado
- Todo elemento interativo exibe foco nítido via `:focus-visible` (`focus-visible:ring-2` ou `outline`).
- **Nunca** use `outline: none` / `outline-none` sem substituto visível equivalente.
- Use `:focus-within` para controles compostos; headers/footers sticky ou overlays nunca podem cobrir o elemento focado.
- Modais e drawers prendem foco dentro enquanto abertos, fecham com `Escape` e devolvem o foco ao gatilho ao fechar.

### Formulários
- Defina `name`, `autocomplete` correto (`email`, `given-name`, `current-password`, `one-time-code`, etc.), `type` e `inputmode` apropriados.
- **Nunca bloqueie colagem (`onPaste` com `preventDefault`)** — quebra gerenciadores de senha e acessibilidade.
- Desative `spellCheck={false}` em e-mails, códigos, usernames e chaves.
- Checkboxes e radios compartilham uma única área clicável com seu label (sem zonas mortas).
- Erros aparecem inline ao lado do campo e o foco move para o primeiro campo com erro ao submeter.
- Placeholders terminam com `…` e mostram exemplo de formato, nunca substituem `<label>`.
- Ações destrutivas exigem confirmação explícita ou janela de desfazer (*Undo*).

### Tipografia, Conteúdo & Overflow
- Use reticências tipográficas `…` (não `...`) em estados de carregamento (`"Carregando…"`).
- Espaços não-quebráveis (`&nbsp;`) em unidades e atalhos (`10&nbsp;MB`, `⌘&nbsp;K`).
- Containers de texto lidam com entradas extremas (`truncate`, `line-clamp-*`, `break-words`); filhos flex com texto truncado exigem `min-w-0`.
- Teste nomes muito longos, strings vazias e listas vazias.

### Toque, Gestos & Safe Areas
- `touch-action: manipulation` em controles interativos (elimina atraso de duplo toque).
- `overscroll-behavior: contain` em modais, drawers e sheets.
- Todo gesto de arrastar/deslizar/pinça possui alternativa por clique/toque e teclado.
- `autoFocus` apenas quando estritamente útil em desktop — evite em mobile (abre o teclado cobrindo a tela).
- Layouts full-bleed respeitam `env(safe-area-inset-*)`.

### Hidratação & Estado na URL
- Nunca renderize `new Date()`, `Math.random()` ou leitura de `window`/`localStorage` diretamente no primeiro render SSR sem proteção de hidratação.
- Inputs controlados com `value` sempre têm `onChange` (ou usam `defaultValue`).
- Filtros, abas, ordenação e paginação refletem na URL (query params) para permitir compartilhar link e usar o botão Voltar.

---

## 2. Formato de Saída para Auditorias de UI

Ao auditar código existente, agrupe por arquivo em formato direto `arquivo:linha` priorizado por severidade (`P0` crítico → `P3` polimento):

```text
## src/components/Header.tsx
- [P0] src/components/Header.tsx:42 — botão de menu só com ícone sem aria-label
- [P1] src/components/Header.tsx:67 — transition: all → liste propriedades explícitas (transform, opacity)

## src/components/SignupForm.tsx
- [P0] src/components/SignupForm.tsx:19 — input de e-mail sem <label> associado
- [P1] src/components/SignupForm.tsx:54 — onPaste bloqueado com preventDefault()

## src/components/Card.tsx
- ✓ pass
```

---

## 3. Protocolo de Testes Reais no Navegador (Playwright / `webapp-testing`)

Nunca confie apenas em ler o código: **valide a página renderizada em navegador real**.

### Fluxo "Reconnaissance-then-Action"
1. **Suba o servidor local** (ex: `npm run dev` / `npm run preview`, ou `with_server.py` se disponível) e aguarde a porta ficar pronta.
2. **Use critérios determinísticos de prontidão** (evite depender cegamente de `networkidle`, que falha ou dá timeout em apps com WebSockets, SSE, analytics ou polling):
   - Navegue com `wait_until="load"` (ou `"domcontentloaded"` em SPAs) e aguarde explicitamente o marcador real da tela estar visível (`page.locator("main h1").wait_for(state="visible")` ou `expect(...)`). Use `networkidle` apenas em páginas estáticas simples sem conexões persistentes.
   - Em testes determinísticos, bloqueie ou mocke scripts/APIs externos.
3. **Inspecione em múltiplos viewports:**
   - Mobile: `390×844` (e checar `320px` mínimo sem overflow horizontal: `document.documentElement.scrollWidth <= window.innerWidth`).
   - Tablet: `768×1024`.
   - Desktop: `1440×900`.
4. **Capture evidências e verifique acessibilidade (automática + manual):**
   - Zero erros em `console.error` e zero exceções em `pageerror`.
   - Zero respostas `4xx`/`5xx` inesperadas em assets/API.
   - Combine varredura automática (`axe-core` / Playwright `@axe-core/playwright`, quando instalado) com validação manual de teclado (`Tab`, `Escape`), foco visível, zoom/reflow e leitor de tela nos fluxos críticos — automação sozinha não comprova conformidade WCAG completa.

### Template Mínimo de Verificação (Python Playwright)
```python
from playwright.sync_api import sync_playwright

VIEWPORTS = [
    ("mobile", 390, 844),
    ("desktop", 1440, 900),
]

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    for name, w, h in VIEWPORTS:
        page = browser.new_page(viewport={"width": w, "height": h})
        errors = []
        page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
        page.on("pageerror", lambda exc: errors.append(str(exc)))

        page.goto("http://localhost:5173", wait_until="load", timeout=15000)
        page.locator("main").wait_for(state="visible", timeout=10000)
        overflow = page.evaluate("document.documentElement.scrollWidth > window.innerWidth")
        assert not overflow, f"Overflow horizontal detectado em {name} ({w}x{h})"
        assert not errors, f"Erros de console/runtime em {name}: {errors}"

        page.screenshot(path=f"verify-{name}.png", full_page=True)
    browser.close()
```

*(Observação para ambiente Windows sandboxed: se precisar testar um servidor local no mesmo comando, inicie o processo, execute a verificação Playwright/curl e encerre o processo no final do comando para não deixar portas presas.)*
