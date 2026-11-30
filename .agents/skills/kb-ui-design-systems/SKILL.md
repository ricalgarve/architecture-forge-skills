---
name: kb-ui-design-systems
description: Estruture Design Systems com tokens em 3 camadas (Primitive → Semantic → Component), estilos visuais (Glassmorphism, Bento Grid, Minimalismo Editorial, Dark Technical, Neobrutalismo, Soft Tactile), padrões de layout (App Shell, Master-Detail, Bento, Stepper, Canvas + HUD), descoberta interativa explicando opções ao usuário, cobertura de estados de UI, acessibilidade WCAG/teclado e ergonomia de formulários. Ative ao criar interfaces, escolher layout/estilo visual, estruturar tokens ou auditar acessibilidade e UI genérica (design system, design tokens, glassmorphism, bento grid, neobrutalism, minimalism, layout patterns, app shell, master-detail, WCAG, accessibility, UI states, microcopy). Guia a geração de código ou grava relatório de auditoria (somente leitura) em .arc_forge_reports/.
license: MIT
metadata:
  author: "Richard"
  source: "Consolidado de nextlevelbuilder/ui-ux-pro-max-skill (design-system — MIT), vercel-labs/agent-skills (web-design-guidelines — MIT) e princípios destilados de anthropics/skills (frontend-design — Apache-2.0)"
  category: "design-systems-and-ui"
  mode: "dual-build-and-audit"
---

# Design Systems, Estilos Visuais, Padrões de Layout e Acessibilidade

## Quando usar
- **Modo Construção:** Ative (em qualquer stack frontend — React, Next.js, Angular, HTML/CSS/jQuery) ao definir arquitetura de Design Tokens (`Primitive → Semantic → Component`), escolher estilo visual e padrão de layout com o usuário, criar temas claro/escuro, especificar estados de componentes ou construir formulários acessíveis.
- **Modo Auditoria (Somente Leitura):** Ative ao revisar UI buscando hex/px soltos fora de tokens, `div` clicável sem semântica, falta de `:focus-visible` ou `prefers-reduced-motion`, *Glassmorphism* ilegível ou sem *fallback*, ausência de estados `loading`/`empty`/`error`, formulários sem `<label>`/erro inline ou clichês visuais genéricos, gravando em `.arc_forge_reports/kb-ui-design-systems.md`.
- **NÃO use** para arquitetura interna de estado/componentes por framework: use `kb-frontend-architecture` (React/Next.js), `kb-angular-architecture` (Angular) ou `kb-web-vanilla-jquery` (HTML5/Vanilla JS/jQuery).

## Princípios e Fundamentos
1. **Arquitetura de Design Tokens em 3 Camadas:** Estruture estilos em **Primitive** (valores brutos: `--raw-neutral-950`) → **Semantic** (intenção de uso: `--surface-page`, `--text-primary`, `--status-danger`, suportando *light/dark* sem tocar componentes) → **Component** (`--btn-primary-bg`), eliminando valores mágicos soltos (`design-system`).
2. **Alinhamento Interativo de Estilo e Layout (Perguntar antes de construir):** No **Modo Construção**, se o usuário pedir uma nova interface sem especificar **estilo visual** ou **layout estrutural**, **questione-o antes de codificar**: apresente de 3 a 5 opções adequadas ao domínio, indicando 1 recomendada e **explicando em 1 frase clara o que é cada opção e seu trade-off** (`frontend-design`).
3. **Direção visual ancorada no domínio e contenção (*Anti-Slop*):** Defina paleta intencional (4–6 cores base), tipografia (1–2 famílias distintas, linhas <80 caracteres) e hierarquia ligadas ao produto real; concentre ousadia em um ponto focal e evite clichês de template (cartões idênticos com gradiente roxo decorativo, rótulos ALL-CAPS acima de todo título, numeração `01/02/03` sem sequência real, animações genéricas em todo card) (`frontend-design`).
4. **Cobertura integral de Estados de UI:** Todo componente interativo e fluxo assíncrono deve contemplar explicitamente os estados `default`, `hover`, `focus-visible`, `active`, `disabled`, `loading`, `empty` (convite claro à ação) e `error` (causa objetiva + recuperação) (`design-system`; `web-design-guidelines`).
5. **Semântica HTML, Teclado e Movimento Reduzido:** Use `<button>` para ações e `<a href>` para navegação (jamais `<div onClick>`), mantenha anel `:focus-visible` contrastado, respeite contraste WCAG AA (≥ 4.5:1 em texto normal) e encapsule animações em `@media (prefers-reduced-motion: reduce)` usando apenas `transform`/`opacity` (`web-design-guidelines`).
6. **Ergonomia de Formulários e Microcopy Ativa:** Associe `<label>` a todo controle, conecte erros inline via `aria-invalid` e `aria-describedby`, foque o primeiro erro ao submeter, previna duplo envio e mantenha consistência literal do botão à confirmação ("Publicar relatório" → "Relatório publicado", nunca "Submit" genérico) (`frontend-design`; `web-design-guidelines`).
7. ⚠️ **Contexto operacional vs. efeito visual:** Em *backoffice*/ERPs/tabelas densas, priorize clareza e padrões familiares sobre efeitos pesados. Ao usar **Glassmorphism**, garanta contraste ≥ 4.5:1 com camada de tinta base, forneça `@supports not (backdrop-filter: blur(1px))` e `@media (prefers-reduced-transparency: reduce)` com fundo sólido, e nunca aplique `blur` em dezenas de cards roláveis (`frontend-design`; `web-design-guidelines`).

## Padrões e Blueprints de Construção
- **Catálogo de Estilos Visuais (para apresentar e explicar ao usuário quando não definido):**
  - **Minimalismo Editorial / Swiss Grid:** fundo limpo de alto contraste, tipografia forte, bordas sutis (`1px`) e amplo espaço em branco — ideal para SaaS B2B, finanças e produtividade.
  - **Glassmorphism (Vidro Fosco Translúcido):** painéis semitransparentes com desfoque de fundo (`backdrop-filter: blur(12px–16px)`) e borda luminosa sutil (`1px solid rgba(...)`) criando profundidade em camadas — ideal para overlays, painéis flutuantes, mídia e dashboards modernos (exige camada de tinta para contraste + fallback sólido).
  - **Bento Grid Modular:** grade assimétrica de cartões retangulares de tamanhos variados agrupando resumos, métricas e ações — excelente para visões gerais, painéis executivos e vitrines de produto.
  - **Dark Technical (Sóbrio de Alta Precisão):** camadas escuras graduais (`#0b0f17` → `#131b2e`), divisórias sutis, números tabulares (`tabular-nums`) e um único acento cromático — ideal para ferramentas dev, IA, observabilidade e segurança.
  - **Neobrutalismo:** bordas sólidas marcadas (`2px–3px`), sombras duras deslocadas sem desfoque (`4px 4px 0`), cores chapadas vibrantes e tipografia expressiva — ideal para produtos criativos, marcas autorais e campanhas.
  - **Soft Tactile (Superfície Tátil Acessível):** relevo suave de luz/sombra **sempre combinado a borda com contraste ≥ 3:1** (evitando a baixa legibilidade do neumorfismo puro) — útil em players, controles IoT e apps de bem-estar.
- **Catálogo de Padrões de Layout Estrutural (para alinhar com o usuário):**
  - **App Shell (Sidebar + Topbar + Área de Trabalho):** navegação persistente para sistemas SaaS, ERPs e portais administrativos.
  - **Split-Screen / Master-Detail:** lista filtrável à esquerda + painel de detalhes/edição à direita sem trocar de página (CRM, caixa de entrada, triagem).
  - **Bento / Dashboard Analítico:** mosaico hierárquico de KPIs no topo + gráficos e tabelas acionáveis abaixo.
  - **Single-Column Editorial / Stepper Focado:** coluna única centrada ou passo a passo guiado para checkout, formulários longos e leitura.
  - **Canvas Full-Viewport + HUD Flutuante:** área principal ocupando 100% da tela com controles/painéis flutuantes (comum com *Glassmorphism* em mapas, editores e interfaces de IA).
- **Mapeamento Problema → Padrão:**
  - Usuário pediu "crie uma tela/dashboard" sem dizer visual nem estrutura → **Questionar com 3–5 opções explicadas (estilo + layout) + recomendação** (`frontend-design`).
  - Cores hex e margens repetidas direto nos componentes → **Tokens em 3 Camadas (Primitive → Semantic → Component)** (`design-system`).
  - Painel Glassmorphism ilegível sobre imagem/gradiente → **Camada de tinta semitransparente + fallback `@supports` + `prefers-reduced-transparency`** (`web-design-guidelines`).
  - Tela em branco ou spinner infinito sem saída → **Matriz explícita Loading / Empty / Error com ação de recuperação** (`web-design-guidelines`).
  - `<div onClick={save}>Salvar</div>` inacessível por teclado → **`<button type="button">` nativo + `:focus-visible`** (`web-design-guidelines`).
- **Checklist de Gate (antes de entregar tela ou componente visual):**
  1. O estilo visual e o layout estrutural foram confirmados (ou explicitamente solicitados pelo usuário)?
  2. Cores, espaçamentos e efeitos (incluindo *Glassmorphism*) consomem tokens e mantêm contraste WCAG AA com fallback?
  3. Todos os estados (`focus-visible`, `disabled`, `loading`, `empty`, `error`) estão tratados e navegáveis por teclado?
- **Referências Canônicas (carregar apenas ao implementar código no Modo Construção):**
  - Leia [references/three_layer_tokens.css](references/three_layer_tokens.css) para tokens CSS em 3 camadas (*Primitive → Semantic Light/Dark → Component*), foco acessível e `prefers-reduced-motion`.
  - Leia [references/ui_styles_and_layouts.css](references/ui_styles_and_layouts.css) para blueprints CSS de **Glassmorphism acessível** (com fallback), **Bento Grid responsivo**, **Dark Technical**, **Neobrutalismo**, **App Shell** e **Master-Detail**.
  - Leia [references/accessible_form_and_states.tsx](references/accessible_form_and_states.tsx) para formulário acessível com validação inline, foco no primeiro erro, estados `empty`/`loading`/`error` e microcopy consistente.

## Processo
### Modo Construção (Criar / Implementar / Refatorar)
1. **Leia** tokens/tema existentes, componentes base, fluxos de formulário e público-alvo do produto.
2. **Alinhe e Planeje:** se o usuário não especificou estilo visual ou layout estrutural para uma nova interface, **pergunte antes de codificar** explicando brevemente as opções aderentes (ex.: *Minimalismo Editorial*, *Glassmorphism*, *Bento Grid*, *Dark Technical*, *Neobrutalismo* + *App Shell* vs. *Master-Detail*); em seguida defina tokens (`Primitive/Semantic/Component`) e matriz de estados.
3. **Implemente** tokens CSS/variáveis e layout estrutural primeiro, depois componentes e formulários acessíveis (carregue `references/` se útil).
4. **Valide** navegação por Tab, contraste (inclusive sobre superfícies translúcidas), fallbacks (`prefers-reduced-motion` / `prefers-reduced-transparency`), estados `empty`/`error`/`loading` e layout responsivo; registre N/A com justificativa.

### Modo Auditoria (Somente Leitura)
1. **Leia** folhas de estilo, configurações de tema, layouts, componentes interativos e formulários sem alterar arquivos.
2. **Audite** cada item do Checklist de avaliação, reportando `arquivo:linha`, impacto de acessibilidade/UX/performance e correção recomendada.
3. **Escreva** o relatório em `.arc_forge_reports/kb-ui-design-systems.md` com o checklist preenchido e prioridades ordenadas, incluindo ao final (no arquivo e na resposta ao usuário) a tabela de totais (`Crítico | Alto | Médio | Baixo | Total de Pontos`).

## Checklist de avaliação
- [ ] Tokens visuais estão organizados em 3 camadas (*Primitive → Semantic → Component*) com suporte a tema sem duplicação (`design-system`).
- [ ] Estilo visual (ex.: *Minimalismo*, *Glassmorphism*, *Bento*, *Dark Technical*, *Neobrutalismo*) e layout estrutural são coerentes com o domínio e sem clichês genéricos (`frontend-design`).
- [ ] Superfícies translúcidas (*Glassmorphism*) garantem contraste WCAG AA (≥ 4.5:1), fallback `@supports`, suporte a `prefers-reduced-transparency` e não sobrecarregam listas longas (`web-design-guidelines`).
- [ ] Controles usam HTML semântico nativo (`button`, `a`, `label`) e funcionam integralmente via teclado com `:focus-visible` (`web-design-guidelines`).
- [ ] Animações animam apenas `transform`/`opacity` e respeitam `prefers-reduced-motion` (`web-design-guidelines`).
- [ ] Fluxos assíncronos tratam explicitamente estados `loading`, `empty` e `error` recuperável (`web-design-guidelines`).
- [ ] Formulários vinculam erros inline (`aria-invalid` + `aria-describedby`), focam o primeiro erro, previnem duplo envio e usam microcopy ativa (`web-design-guidelines`; `frontend-design`).

## Anti-padrões
- **Adivinhar Estilo sem Alinhar:** *Em vez disso:* explique 3–5 estilos/layouts coerentes em 1 frase cada e pergunte ao usuário quando ele não especificou. *Detectar:* agente escolhendo tema roxo ou dark arbitrário para tela nova sem confirmar contexto (`frontend-design`).
- **Glassmorphism Ilegível ou Pesado:** *Em vez disso:* use camada de tinta de contraste, `@supports` fallback, `prefers-reduced-transparency` e limite `blur` a painéis/overlays chave. *Detectar:* texto cinza claro sobre `rgba(255,255,255,0.1)` sem contraste ou 30 cards com `backdrop-filter: blur(20px)` travando scroll (`web-design-guidelines`).
- **Div-Soup Clicável / Tokens Hardcoded:** *Em vez disso:* use `<button>`/`<a href>` nativos e tokens semânticos `--surface-*`/`--text-*`. *Detectar:* `<div onClick={...}>` ou dezenas de cores hex soltas (`web-design-guidelines`; `design-system`).
- **Silent Failure / Empty Void:** *Em vez disso:* exiba estado vazio útil e erro acionável. *Detectar:* `if (!items.length) return null;` ou `catch {}` sem feedback visual (`web-design-guidelines`).
