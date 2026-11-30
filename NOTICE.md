# NOTICE — Fontes de Conhecimento e Atribuições

Os skills desta suíte são distribuídos sob licença **MIT** em redação original em Português (PT-BR) e formato **Modo Dual** (Construção + Auditoria Somente Leitura). Todo critério de domínio derivado da literatura técnica ou de repositórios open-source cita a origem no frontmatter (`metadata.source`) de cada `SKILL.md` e nas referências ao longo do texto.

---

## 1. Obras Bibliográficas de Base (Livros Destilados)

Este repositório distribui apenas princípios, checklists, heurísticas e exemplos autorais originais derivados conceitualmente das obras abaixo — **não reproduz nem traduz trechos, diagramas ou estudos de caso proprietários dos livros**. A atribuição permanece com seus respectivos autores e editoras.

| Obra | Autores, Editora e Ano | Skills em que foi aplicada |
| :--- | :--- | :--- |
| *Design Patterns: Elements of Reusable Object-Oriented Software* | Erich Gamma, Richard Helm, Ralph Johnson & John Vlissides — Addison-Wesley, 1995 | `kb-design-patterns`, `kb-angular-architecture`, `kb-web-vanilla-jquery`, `arc-guide` |
| *Clean Architecture: A Craftsman's Guide to Software Structure and Design* | Robert C. Martin — Prentice Hall, 2017 | `kb-clean-architecture`, `kb-angular-architecture`, `arc-guide` |
| *Clean Code: A Handbook of Agile Software Craftsmanship* | Robert C. Martin — Prentice Hall, 2008 | `kb-clean-code-craft`, `arc-guide` |
| *Refactoring: Improving the Design of Existing Code (2nd ed.)* | Martin Fowler — Addison-Wesley, 2018 | `kb-clean-code-craft`, `kb-engineering-discipline`, `arc-guide` |
| *Patterns of Enterprise Application Architecture* | Martin Fowler — Addison-Wesley, 2002 | `kb-enterprise-patterns`, `kb-api-contracts`, `kb-web-vanilla-jquery`, `arc-guide` |
| *Domain-Driven Design: Tackling Complexity in the Heart of Software* | Eric Evans — Addison-Wesley, 2003 | `kb-enterprise-patterns`, `arc-guide` |
| *A Philosophy of Software Design* | John Ousterhout — Yaknyam Press, 2018 | `kb-module-design`, `arc-guide` |
| *The Pragmatic Programmer: Your Journey to Mastery (20th Anniversary Edition)* | David Thomas & Andrew Hunt — Addison-Wesley, 2019 | `kb-clean-code-craft`, `arc-guide` |
| *Fundamentals of Software Architecture: An Engineering Approach* | Mark Richards & Neal Ford — O'Reilly Media, 2020 | `kb-architecture-styles`, `kb-architect-decisions`, `arc-guide` |
| *Software Architecture: The Hard Parts: Modern Trade-Off Analyses for Distributed Architectures* | Neal Ford, Mark Richards, Pramod Sadalage & Zhamak Dehghani — O'Reilly Media, 2021 | `kb-distributed-tradeoffs`, `kb-architect-decisions`, `arc-guide` |
| *Building Microservices: Designing Fine-Grained Systems (2nd ed.)* | Sam Newman — O'Reilly Media, 2021 | `kb-distributed-tradeoffs`, `kb-api-contracts`, `arc-guide` |
| *Release It!: Design and Deploy Production-Ready Software (2nd ed.)* | Michael T. Nygard — Pragmatic Bookshelf, 2018 | `kb-distributed-tradeoffs`, `kb-security-by-design`, `arc-guide` |

---

## 2. Skills e Repositórios Open-Source Consolidados

Os conceitos arquiteturais, padrões de engenharia e diretrizes de frontend abaixo foram estudados, filtrados para evitar conflitos com o orquestrador `arc-guide` e consolidados em redação original com exemplos próprios:

| Repositório / Projeto | Autor / Organização | Licença Original | O que foi usado e onde entrou |
| :--- | :--- | :--- | :--- |
| [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) (`composition-patterns`, `react-best-practices`, `web-design-guidelines`) | Vercel | **MIT** | Padrões de *Compound Components*, *Explicit Variants*, Context DI `{ state, actions, meta }`, separação Server/Client (RSC), eliminação de *waterfalls*, prevenção de *barrel files* e estado derivado sem `useEffect` (`kb-frontend-architecture`); diretrizes de acessibilidade por teclado, semântica HTML, estados assíncronos e ergonomia de formulários (`kb-ui-design-systems`). |
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (`design-system`) | NextLevelBuilder / claudekit | **MIT** | Arquitetura de Design Tokens em 3 camadas (*Primitive → Semantic → Component*) e matriz de estados de componente (`kb-ui-design-systems`). |
| [anthropics/skills](https://github.com/anthropics/skills) (`frontend-design`) | Anthropic | **Apache-2.0** | Princípios de direção visual ancorada no domínio do produto, contenção estética (*anti-slop*), tipografia intencional e microcopy ativa orientada ao usuário, destilados em redação original PT-BR com atribuição preservada (`kb-ui-design-systems`). |
| [mattpocock/skills](https://github.com/mattpocock/skills) (`improve-codebase-architecture`) | Matt Pocock | Repositório público de referência | Heurísticas de priorização de refatoração por *hotspots* de `git log`, *Deletion Test* para detectar módulos rasos, localidade de testes pela interface pública e regra de costura real (*1 adapter = hipotética; 2+ = comprovada*) (`kb-module-design`). |
| [multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) (`karpathy-guidelines`) | Multica AI (inspirado em Andrej Karpathy) | **MIT** | Disciplina de explicitar premissas antes de codificar, simplicidade antes de abstrações especulativas e escopo de mudanças estritamente cirúrgicas (`kb-engineering-discipline`). |
| [obra/superpowers](https://github.com/obra/superpowers) (`test-driven-development`, `systematic-debugging`, `verification-before-completion`) | Jesse Vincent (obra) | **MIT** | Ciclo *Red-Green-Refactor*, protocolo de depuração sistemática de causa raiz em 4 fases com instrumentação de fronteiras e portão de verificação por evidência fresca executada após a última edição (`kb-engineering-discipline`). |
| [jeffallan/claude-skills](https://github.com/jeffallan/claude-skills) (`api-designer`, `graphql-architect`, `secure-code-guardian`, `legacy-modernizer`, `microservices-architect`, `architecture-designer`, `angular-architect`) | Jeff Allan / Synergetic Solutions | **MIT** | Modelagem REST/OpenAPI 3.1, paginação por cursor/keyset, `Idempotency-Key`, RFC 9457 e DataLoader GraphQL (`kb-api-contracts`); fronteiras de confiança, prevenção de injeção/IDOR e *Pit of Success* (`kb-security-by-design`); *Strangler Fig* com testes de caracterização, *Circuit Breaker* com timeout e propagação de `x-correlation-id` (`kb-distributed-tradeoffs`); rastreabilidade NFR → ADR → Componente (`kb-architect-decisions`); arquitetura *Standalone*, *Signals*, `OnPush` e `InjectionToken` (`kb-angular-architecture`). |

---

## 3. Nota de Curadoria e Conformidade de Licenças

- **Catálogo de estudo:** A seleção inicial de repositórios externos partiu do levantamento *"As 50 melhores Claude Skills"* (Asimov Academy / Rodrigo Tadewald, ago/2026).
- **Filtro arquitetural e compatibilidade MIT:**
  - Skills com licença copyleft incompatível com distribuição pura sob MIT (como `trailofbits/skills` sob **CC-BY-SA-4.0**) não tiveram arquivos nem textos copiados para a suíte.
  - Meta-frameworks concorrentes de planejamento/especificação (`allium`, `bmad-skills`, `openspec`, `spec-driven-development`, `planning-with-files`), utilitários ligados a hooks proprietários ou binários externos (`claude-code-kit`, `impeccable`) e skills genéricas de automação/linguagens específicas foram descartados para manter o repositório enxuto, agnóstico de engine e focado em arquitetura, design patterns e engenharia de software.

---

Se você redistribuir esta suíte, mantenha este `NOTICE.md`, o arquivo `LICENSE` (MIT) e a atribuição por skill no frontmatter (`metadata.source`).
