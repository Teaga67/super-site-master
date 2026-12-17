# 03 — Copywriting de Conversão, CRO de Landing Pages & SEO Técnico

> **Fontes sintetizadas:** `coreyhaines31/marketingskills` (Copywriting, Page CRO, SEO Audit), `addyosmani/web-quality-skills` (SEO & Best Practices) e UX Writing de `frontend-design` / `impeccable`.

---

## 1. UX Writing & Copywriting Sem Clichê de IA

Palavras existem para ajudar o visitante a entender e agir — nunca como decoração.

### Regras de Escrita
- **Escreva na língua do usuário final:** diga *"Gerenciar notificações"*, não *"Configurar webhooks"*.
- **Voz ativa e verbos concretos:** o CTA descreve exatamente o que acontece ao clicar (*"Salvar chave de API"*, *"Criar conta gratuita"*, *"Agendar diagnóstico"* — nunca *"Enviar"* ou *"Continuar"* vago).
- **Consistência de vocabulário:** se o botão diz *"Publicar"*, o toast diz *"Publicado"*.
- **Erros orientam, não pedem desculpas genéricas:** explique **o que falhou** e **como resolver** (*"O e-mail precisa incluir um domínio válido, como nome@empresa.com"* em vez de *"Oops! Algo deu errado."*).
- **Empty states convidam à ação:** mostre o propósito da tela e um único CTA direto para criar o primeiro item.
- **Zero jargão vazio de IA:** elimine *"revolucione"*, *"eleve ao próximo nível"*, *"solução inovadora ponta a ponta"*, *"otimize seu fluxo de trabalho"*, *"potencialize seus resultados"*. Substitua por **benefício concreto, mecanismo claro e prova real**.
- **Nunca invente números, prêmios ou depoimentos falsos:** se o cliente não forneceu prova social real, use demonstração de produto, garantia transparente ou arquitetura verificável — ou peça os dados reais ao cliente.

### Frameworks de Conversão
- **Value Proposition Clarity (Acima da Dobra):** O que é + para quem é + qual resultado concreto entrega (em ≤ 12 palavras no `<h1>`, detalhado em 1–2 frases no subtítulo).
- **PAS (Problem → Agitate → Solve):** ideal para páginas de vendas, serviços B2B e SaaS com dor operacional clara.
- **AIDA / StoryBrand:** Atenção (headline clara) → Interesse (mecanismo/demo) → Desejo (prova concreta + redução de risco) → Ação (CTA inequívoco).

---

## 2. Arquitetura de Landing Page de Alta Conversão (CRO)

Para páginas no modo **Persuade**, garanta que cada dobra responda à dúvida seguinte do visitante sem criar atrito:

1. **Above the Fold (Hero):**
   - Headline específica + subtítulo claro + 1 CTA primário de alto contraste (+ 1 secundário discreto se necessário, ex: *"Ver demonstração"*).
   - Evidência visual real do produto/serviço (screenshot de produto, demo interativa, foto autoral) — nunca ilustração genérica desconectada.
   - Micro-redutor de risco próximo ao CTA (*"Sem cartão de crédito"*, *"Cancelamento em 1 clique"*, *"Resposta em até 2h"* — apenas se verdadeiro).
2. **Prova & Credibilidade:** logos reais, estudo de caso concreto, antes/depois verificável ou demonstração técnica transparente.
3. **Como Funciona / Valor por Benefício:** 3 passos ou blocos estruturados (não em grade idêntica repetitiva de cards). Mostre o mecanismo, não apenas adjetivos.
4. **Quebra de Objeções (FAQ / Garantia / Comparação):** responda às 4–6 dúvidas reais que travam a decisão (preço, prazo, segurança, suporte, compatibilidade).
5. **CTA Final Limpo:** reforço direto da promessa + ação clara + rodapé organizado com links úteis, contato real e políticas (Privacidade/Termos).

### Boas Práticas de Conversão em Formulários
- Peça apenas os campos estritamente necessários (cada campo extra reduz conversão).
- Mantenha o botão de envio habilitado até o disparo; mostre estado de envio (`"Enviando…"`).
- Em fluxos com backend público, proteja contra spam com **Cloudflare Turnstile** invisível/managed (ver módulo `06`) sem degradar a UX com CAPTCHAs irritantes.

---

## 3. SEO Técnico & Semântica (Padrão Lighthouse 100)

Todo site público deve entregar estes fundamentos no código-fonte:

### HTML Semântico & Estrutura
- `<html lang="pt-BR">` (ou idioma real do conteúdo) e `<meta name="viewport" content="width=device-width, initial-scale=1">`. **Nunca use `user-scalable=no` ou `maximum-scale=1`.**
- Exatamente um `<h1>` principal por página; hierarquia lógica `h1 → h2 → h3` sem pular níveis por estética.
- Landmarks reais: `<header>`, `<nav>`, `<main>`, `<article>`/`<section>`, `<footer>`.
- Links descritivos (*"Ver plano Enterprise"*, não *"Clique aqui"* ou *"Saiba mais"* solto).
- Marque nomes de marca, comandos e identificadores técnicos com `translate="no"` quando apropriado.

### Metadados, Favicons, Social Sharing & Canônicas

Todo site deve gerar e vincular o **Pacote Completo de Favicons & App Icons** (nunca deixar `/favicon.ico` retornar `404` ou exibir o globo padrão do navegador):

```html
<title>Título Específico da Página — Marca</title>
<meta name="description" content="Resumo claro entre 140 e 160 caracteres com proposta de valor real." />
<link rel="canonical" href="https://seudominio.com/rota" />

<!-- Favicons & App Icons (gerar todos os arquivos reais em /public) -->
<link rel="icon" href="/favicon.ico" sizes="32x32" />
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
<link rel="manifest" href="/site.webmanifest" />

<!-- Open Graph & Twitter -->
<meta property="og:type" content="website" />
<meta property="og:title" content="Título Específico da Página — Marca" />
<meta property="og:description" content="Descrição objetiva para compartilhamento." />
<meta property="og:url" content="https://seudominio.com/rota" />
<meta property="og:image" content="https://seudominio.com/og-image.png" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta name="twitter:card" content="summary_large_image" />
```

### Dados Estruturados (JSON-LD)
Inclua JSON-LD válido e fiel ao conteúdo visível da página (nunca marque dados invisíveis ou falsos):
- `Organization` / `LocalBusiness` (home e institucional)
- `WebSite` / `BreadcrumbList` (navegação)
- `SoftwareApplication` / `Product` / `Offer` (SaaS e e-commerce)
- `Article` / `BlogPosting` (conteúdo editorial)
- `FAQPage` (quando houver seção real de perguntas frequentes)

> **Segurança em JSON-LD:** ao serializar dados dinâmicos dentro de `<script type="application/ld+json">`, escape `<` como `\u003c` (evita quebra de tag `</script>` / XSS).

### Rastreabilidade & Indexação
- Forneça `robots.txt` (sem bloquear CSS/JS essenciais nem indexar `/admin`, `/api`, `/preview`) e `sitemap.xml` atualizado com URLs canônicas.
- Garanta SSR ou SSG/prerender para páginas públicas que dependem de tráfego orgânico (evite SPA vazia que só renderiza após fetch cliente).
- Evite URLs duplicadas (trailing slash consistente, redirecionamento `301` de `http → https` e `www ↔ apex`).
- Formate datas, moedas e números via `Intl.DateTimeFormat` e `Intl.NumberFormat`.
