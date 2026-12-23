# 09 — Psicologia de UX, Heurísticas de Nielsen, Arquitetura de Fluxos & Formulários Avançados

> **Síntese operacional** baseada em leis clássicas de UX, 10 Heurísticas de Nielsen, arquitetura de informação, padrões de formulários sem atrito e ética anti-dark patterns.

---

## 1. Leis de UX & Psicologia Aplicada (Decisões de Interface)

Use estas leis para fundamentar hierarquia, densidade, navegação e velocidade percebida:

| Lei / Princípio | Aplicação Prática em Interfaces |
| :--- | :--- |
| **Lei de Fitts** | Alvos frequentes devem ser grandes e próximos da zona natural do cursor ou do polegar (*thumb zone* em mobile). Distancie ações destrutivas das ações comuns. |
| **Lei de Hick** | Mais opções simultâneas aumentam o tempo de decisão. Limite menus principais, abas (≤ 5–7) e planos; use divulgação progressiva para opções avançadas. |
| **Lei de Jakob** | Usuários passam a maior parte do tempo em outros sites: preserve convenções estabelecidas (logo à esquerda → home, ações globais à direita, comportamento previsível do botão Voltar). |
| **Limiar de Doherty (< 400ms)** | Respostas abaixo de `400ms` mantêm o fluxo cognitivo. Use **Optimistic UI** (com rollback suave em erro) e esqueletos no formato real quando o servidor demorar. |
| **Lei de Miller & Chunking** | Quebre formulários longos, tabelas e textos densos em blocos escaneáveis de 3–5 itens relacionados. |
| **Leis da Gestalt** | Agrupe por **Proximidade** e **Região Comum** (fundo sutil) antes de encher a tela de bordas/divisórias; elementos que se movem juntos indicam **Destino Comum**. |
| **Efeito Von Restorff** | Apenas **uma** ação primária por visão deve carregar o maior destaque visual; se tudo grita, nada se destaca. |
| **Regra do Pico-Fim** | Capriche no momento principal de valor (*aha moment*) e no fechamento do fluxo (confirmação clara, número de protocolo, próximo passo sugerido). |
| **Princípio MAYA** | *Most Advanced Yet Acceptable*: combine identidade autoral com padrões imediatamente reconhecíveis pelo usuário. |
| **Gradiente de Meta & Progresso Dotado** | Em fluxos multi-etapas (onboarding, checkout, wizard), mostre progresso real desde o passo 1 para aumentar conclusão. |
| **Ética Anti-Dark Patterns** | Proibido *confirmshaming*, falsas urgências/contadores regressivos falsos, taxas surpresa no checkout e cancelamento escondido (*roach motel*). Consentimento de cookies com recusa tão fácil quanto o aceite. |

---

## 2. Revisão Heurística (As 10 Heurísticas de Nielsen)

Ao auditar ou revisar um fluxo completo (`Audit` / `Critique`), valide cada ponto:

1. **Visibilidade do status do sistema:** o usuário sempre sabe o que está acontecendo (*"Salvando…" → "Salvo às 14:32"*, progresso determinado, indicador offline/reconexão).
2. **Correspondência com o mundo real:** vocabulário do usuário, formatos locais (`Intl.*`), zero códigos crus (`"Error 500 null"`).
3. **Controle e liberdade:** **Undo (Desfazer)** com toast regressivo preferível a modais intrusivos; saída clara com `Escape`; cancelar uploads/tarefas longas; lixeira antes de exclusão definitiva.
4. **Consistência e padrões:** mesma ação = mesmo verbo e mesmo visual em todo o app; ordem consistente de botões (`Cancelar` vs ação principal).
5. **Prevenção de erros:** restrições (*constraints*), defaults inteligentes, resumo editável antes de ações irreversíveis, aviso de alterações não salvas ao sair.
6. **Reconhecimento em vez de memorização:** labels persistentes (nunca só placeholder), busca com recentes/sugestões, breadcrumbs e atalhos visíveis (`<kbd>`).
7. **Flexibilidade e eficiência:** Command Palette (`⌘K` / `Ctrl+K`), atalhos de teclado (`?` para ajuda) e navegação rápida para *power users* sem poluir iniciantes.
8. **Estética e minimalismo:** design orientado ao conteúdo (*chrome* mínimo); remova qualquer elemento que não ajude na decisão ou tarefa.
9. **Diagnóstico e recuperação de erros:** toda mensagem de erro diz **o que houve**, **por quê** (em linguagem humana) e **como resolver** (com botão de *Tentar novamente* em falha de rede).
10. **Ajuda contextual:** dicas curtas (*helper text*, exemplos de formato) no ponto exato da dúvida, sem obrigar o usuário a ler manual.

> **Teste de 5 segundos:** na primeira dobra, um visitante novo consegue responder em 5 segundos *o que é*, *para quem é* e *qual é o próximo passo*?

---

## 3. Arquitetura de Informação, Navegação & Fluxos sem Becos sem Saída

- **Regra dos 3 sinais:** toda tela responde claramente: **Onde estou?** (estado ativo + `<title>` sincronizado), **Para onde posso ir?** (navegação rasa ≤ 3–4 níveis) e **Como volto?** (breadcrumb / Voltar preservando posição de scroll).
- **Sem becos sem saída:** toda página `404` oferece busca, atalhos principais e retorno à home; toda conclusão de tarefa sugere o próximo passo lógico.
- **Estado na URL:** mantenha filtros, busca, aba ativa e ordenação em query params (links compartilháveis e botão Voltar previsível), com botão *"Limpar todos os filtros"* quando ativo.
- **Os 4 Tipos de Empty States (sempre acionáveis):**
  1. **Primeiro uso:** explica o valor da tela e oferece 1 CTA direto para criar o primeiro item (ou template pronto).
  2. **Busca/filtro sem resultado:** sugere termos alternativos e botão para limpar filtros.
  3. **Erro de carregamento:** explica em linguagem simples e oferece botão *"Tentar novamente"* (e canal de suporte se bloqueante).
  4. **Tudo concluído (*Inbox Zero*):** confirmação limpa e discreta sem ruído.
- **Resiliência de sessão e rede:** em sessão expirada, abra modal de re-login sem perder o formulário preenchido; sinalize perda de conexão e reconexão automaticamente.

---

## 4. Formulários Sem Atrito & Feedback de Alta Precisão

Complementa as regras de acessibilidade (`05`) com práticas avançadas de conversão e ergonomia:

- **Timing de validação:** valide inline ao sair do campo (`onBlur`) — nunca grite erro enquanto o usuário ainda está digitando a primeira letra — e **limpe o erro em tempo real** assim que o valor ficar válido.
- **Preservação total de dados:** nunca limpe o formulário se o envio falhar; em formulários longos, use auto-save de rascunho local e exiba resumo de erros no topo com links para os campos.
- **Coluna única em formulários longos:** use lado a lado apenas para pares curtos intimamente ligados (ex.: `Cidade / UF`, `Validade / CVV`). Marque campos **opcionais** em vez de poluir todos os obrigatórios com asteriscos.
- **Entradas inteligentes:**
  - Aceite colar dados com espaços/traços/pontos (telefone, CPF, CEP, cartão) e normalize automaticamente; nunca bloqueie `paste`.
  - Em campos **OTP (código de verificação)**, implemente *auto-advance* entre dígitos e permita colar o código inteiro no primeiro campo.
  - Em **senhas**, mostre requisitos *antes* de digitar com checks ao vivo, botão de revelar/ocultar, suporte a gerenciadores de senha (`autocomplete="new-password"`) e aviso de `Caps Lock`.
  - Em **datas de nascimento**, evite date pickers que obriguem 100 cliques para mudar o ano; aceite digitação direta ou seletores rápidos.
- **Disciplina de feedback de espera e confirmação:**
  - **Não exiba spinner para operações `< 200ms`** (evita flash visual irritante).
  - Para esperas `> 3s`, troque spinner genérico por barra de progresso determinada ou etapa atual + botão de cancelar.
  - **Toasts:** sucesso some em `3–5s` (pausando o timer no hover); erros permanecem visíveis até ação/leitura; para exclusões reversíveis, prefira **Undo toast com barra regressiva** em vez de modal bloqueante.
  - **Botões desabilitados:** quando precisar desabilitar uma ação crítica, explique o motivo em texto/tooltip acessível.
  - **Indicador de caracteres:** exiba contador apenas quando o usuário se aproximar do limite (≥ 75%), e permita colar texto longo avisando o excesso em vez de cortar silenciosamente.
