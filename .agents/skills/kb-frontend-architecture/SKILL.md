---
name: kb-frontend-architecture
description: Estruture arquitetura de componentes React e Next.js escalável com composição (Compound Components), injeção de dependência via Contexto ({ state, actions, meta }), separação Server/Client (RSC), eliminação de waterfalls e controle de bundle e re-renders. Ative ao projetar aplicações React/Next.js, refatorar proliferação de boolean props ou auditar waterfalls de dados, barrel imports e useEffect desnecessário (react architecture, nextjs, composition patterns, compound components, context interface, RSC, server actions, waterfall, barrel files, derived state, rerenders). Guia a geração de código ou grava relatório de auditoria (somente leitura) em .arc_forge_reports/.
license: MIT
metadata:
  author: "Richard"
  source: "Consolidado de vercel-labs/agent-skills (composition-patterns, react-best-practices — MIT)"
  category: "frontend-architecture"
  mode: "dual-build-and-audit"
---

# Arquitetura de Componentes React / Next.js e Performance SSR

## Quando usar
- **Modo Construção:** Ative em projetos **React e Next.js** ao projetar componentes compostos reutilizáveis, eliminar proliferação de *boolean props*, definir contratos de Contexto para múltiplos provedores, estruturar fronteiras Server/Client (RSC/Next.js), otimizar carregamento paralelo sem *waterfalls* ou reduzir tamanho de *bundle*. Combine sempre com `kb-ui-design-systems` ao criar novas interfaces para alinhar layout/estilo visual (ex.: *Glassmorphism*, *Bento Grid*, *App Shell*) com o usuário.
- **Modo Auditoria (Somente Leitura):** Ative ao revisar componentes React/Next.js monolíticos cheios de flags, `await` sequenciais causando *waterfalls*, *barrel imports* puxando pacotes inteiros, estado derivado sincronizado em `useEffect` ou vazamento de dados/segredos para Client Components, gravando em `.arc_forge_reports/kb-frontend-architecture.md`.
- **NÃO use** para projetos Angular (`kb-angular-architecture`), HTML puro/Vanilla JS/jQuery (`kb-web-vanilla-jquery`), tokens visuais/estilos/acessibilidade (`kb-ui-design-systems`) ou contratos HTTP de backend (`kb-api-contracts`).

## Princípios e Fundamentos
1. **Composição sobre Proliferação de *Boolean Props*:** Não adicione flags (`isThread`, `hideHeader`, `showFooter`) para alterar comportamento de um componente; exponha **Compound Components**, use `children` em vez de `renderX` e crie **Explicit Variants** (`ThreadComposer`, `EditComposer`) (`composition-patterns`).
2. **Injeção de Dependência via Interface de Contexto:** Modele o contexto em três partes — **`{ state, actions, meta }`** — permitindo que múltiplos *Providers* (estado local, URL, store remoto, mock de teste) alimentem exatamente os mesmos subcomponentes de UI (`composition-patterns`).
3. **Eleve o estado ao Provider:** Mantenha o estado no *Provider* composto acima dos subcomponentes irmãos para que qualquer peça da árvore acesse ações/estado sem *prop drilling* (`composition-patterns`).
4. **Elimine *Waterfalls* na Origem:** Dispare operações assíncronas independentes em paralelo (`Promise.all`), adie `await` para o ramo em que é realmente necessário e use `<Suspense>` para fazer streaming de blocos lentos (`react-best-practices`).
5. **Fronteira Server / Client enxuta e segura:** Em RSC/SSR, passe apenas os campos serializáveis mínimos aos Client Components, autentique *Server Actions* como endpoints públicos, deduplice leituras por requisição (`React.cache`) e nunca mantenha estado mutável de requisição em escopo de módulo (`react-best-practices`).
6. **Controle de Bundle e *Barrel Files*:** Evite importar de *barrel files* (`index.ts`) de bibliotecas grandes de ícones/componentes; importe direto do caminho do módulo ou carregue componentes pesados via `dynamic()` / *lazy loading* (`react-best-practices`).
7. **Estado derivado no Render e Re-renders limpos:** Derive valores diretamente durante a renderização (nunca copie prop/estado via `useEffect`), mova lógica de interação para *event handlers*, use atualização funcional `setState(prev => ...)` e evite definir componentes dentro de outros componentes (`react-best-practices`).
8. **Adoção consciente de React 19+:** Quando o projeto já estiver em React 19+, passe `ref` diretamente como prop (sem `forwardRef`) e prefira `use(Context)` (`composition-patterns`).
9. ⚠️ **Pragmatismo contra abstração prematura:** Não crie *Compound Component + Context* para um botão/badge simples com 1–2 variações visuais, nem espalhe `useMemo`/`React.memo` sobre expressões primitivas baratas (`react-best-practices`).

## Padrões e Blueprints de Construção
- **Mapeamento Problema → Padrão:**
  - Componente com 5+ boolean props e `renderHeader`/`renderFooter` → **Compound Component + Explicit Variants** (`composition-patterns`).
  - UI acoplada a um hook específico de API/store → **Provider com contrato `{ state, actions, meta }`** (`composition-patterns`).
  - `await a(); await b();` independentes bloqueando rota/página → **`Promise.all([a(), b()])` + `<Suspense>`** (`react-best-practices`).
  - `useEffect` recalculando `fullName` ou filtrando lista ao mudar prop → **Cálculo direto no corpo do render** (`react-best-practices`).
  - Bundle inicial inflado por imports de biblioteca inteira → **Import direto do submódulo + `dynamic()`** (`react-best-practices`).
- **Checklist de Gate (antes de concluir componente ou página):**
  1. Variantes distintas usam composição explícita em vez de flags booleanas?
  2. Chamadas assíncronas independentes rodam em paralelo sem waterfall?
  3. Valores derivados são computados no render (sem `useEffect` espelho) e Server Actions autenticam o ator?
- **Referências Canônicas (carregar apenas ao implementar código no Modo Construção):**
  - Leia [references/compound_component_di.tsx](references/compound_component_di.tsx) para *Compound Component* com contrato `{ state, actions, meta }`, dois *Providers* intercambiáveis e variantes explícitas.
  - Leia [references/async_boundary_and_derived_state.tsx](references/async_boundary_and_derived_state.tsx) para carregamento paralelo sem *waterfall*, DTO mínimo Server → Client e estado derivado sem `useEffect`.

## Processo
### Modo Construção (Criar / Implementar / Refatorar)
1. **Leia** árvore de componentes, fluxos de busca de dados, hooks de estado e imports de bundle.
2. **Planeje** identificando pontos de composição, fronteira Server/Client, paralelismo de dados e contratos `{ state, actions, meta }`.
3. **Implemente** componentes compostos enxutos, busca paralela e estado derivado puro no render (carregue `references/` se útil).
4. **Valide** build/typecheck, verificação de bundle/re-renders e ausência de *waterfalls*; registre N/A com justificativa.

### Modo Auditoria (Somente Leitura)
1. **Leia** componentes, páginas/rotas, Server Actions e hooks sem alterar arquivos.
2. **Audite** cada item do Checklist de avaliação, listando arquivo, linha/símbolo e impacto (`CRITICAL` / `HIGH` / `MEDIUM`).
3. **Escreva** o relatório em `.arc_forge_reports/kb-frontend-architecture.md` com o checklist preenchido e refatorações priorizadas, incluindo ao final (no arquivo e na resposta ao usuário) a tabela de totais (`Crítico | Alto | Médio | Baixo | Total de Pontos`).

## Checklist de avaliação
- [ ] Componentes complexos usam composição (`children`, *Compound Components*, *Explicit Variants*) em vez de proliferação de *boolean props* (`composition-patterns`).
- [ ] Contextos reutilizáveis separam contrato `{ state, actions, meta }` da implementação concreta do *Provider* (`composition-patterns`).
- [ ] Operações assíncronas independentes executam em paralelo (`Promise.all` / `<Suspense>`), sem *waterfalls* (`react-best-practices`).
- [ ] Fronteira Server/Client serializa apenas DTOs mínimos e *Server Actions* autenticam/autorizam todas as chamadas (`react-best-practices`).
- [ ] Não há *barrel imports* puxando bibliotecas pesadas nem componentes definidos dentro de outro componente (`react-best-practices`).
- [ ] Estado derivado é calculado no render sem `useEffect` de sincronização, e ações de usuário vivem em *event handlers* (`react-best-practices`).

## Anti-padrões
- **Boolean Prop Soup:** *Em vez disso:* crie variantes explícitas compostas com subcomponentes. *Detectar:* `<Modal isLarge isFooterHidden showClose noPadding isEditing />` (`composition-patterns`).
- **Waterfall Sequencial:** *Em vez disso:* inicie promessas independentes antes do primeiro `await` e agrupe com `Promise.all`. *Detectar:* `const user = await getUser(); const prefs = await getPrefs();` sem dependência entre si (`react-best-practices`).
- **Effect Mirror State:** *Em vez disso:* calcule diretamente no render (`const total = items.reduce(...)`). *Detectar:* `useEffect(() => setFiltered(items.filter(...)), [items, query])` (`react-best-practices`).
- **Serialização Excessiva Server → Client:** *Em vez disso:* projete apenas os campos exibidos pela UI. *Detectar:* passar objeto completo de banco/usuário com 30 campos para um Client Component que usa apenas `name` (`react-best-practices`).
