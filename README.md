# Architecture Forge Skills

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![npm version](https://img.shields.io/npm/v/architecture-forge-skills.svg)](https://www.npmjs.com/package/architecture-forge-skills)
[![Skills](https://img.shields.io/badge/skills-16%20(arc--guide%20%2B%2015%20kb--*)-purple.svg)](#as-16-skills-da-suíte)
[![Node.js](https://img.shields.io/badge/node-%3E%3D18.17.0-339933.svg)](package.json)

Suíte consolidada de **16 Agent Skills** em Português (PT-BR) para **arquitetura de software, design patterns, contratos de API, segurança por construção, arquitetura frontend (React/Next.js, Angular, HTML5/Vanilla JS/jQuery), design systems e disciplina de engenharia** — compatível com Claude Code, Codex, Cursor, Antigravity, Gemini CLI, Windsurf, Mistral Vibe, OpenCode, Cline, Roo Code, GitHub Copilot, Aider, Amazon Q e Kiro.

---

## Como funciona (Modo Dual)

Orquestrada por **`arc-guide`** (que seleciona de 2 a 4 skills `kb-*` aderentes à stack em ordem macro → micro):

| Modo | Quando ativa | O que faz |
| :--- | :--- | :--- |
| **Construção** | Pedidos para *criar, construir, implementar ou refatorar* | Aplica princípios, blueprints canônicos (`references/` sob demanda) e checklists de qualidade, alinhando layout/estilo visual quando aplicável. |
| **Auditoria (Somente Leitura)** | Pedidos para *auditar, revisar ou diagnosticar* | Avalia código e arquitetura sem alterar arquivos-fonte e centraliza relatórios em `.arc_forge_reports/` (`<skill>.md` e `audit-summary.md`) com tabela de totais de pontos detectados. |

---

## Instalação rápida

Na raiz do projeto que você deseja construir ou auditar:

```bash
npx architecture-forge-skills install
```

O instalador detecta as engines presentes, copia os skills para `.agents/skills/` (ou `.claude/skills/`, `.kiro/skills/`), injeta um bloco marcado preservando conteúdo existente em `AGENTS.md`/`CLAUDE.md`/`.cursorrules` e gera `.arc_forge/state.json` e `.arc_forge/manifest.json` com SHA-256 de cada arquivo criado.

Flags úteis:

```bash
npx architecture-forge-skills install --all                     # sem perguntas: todas as engines detectadas
npx architecture-forge-skills install --engine=codex,claude-code
npx architecture-forge-skills install --skills=arc-guide,kb-clean-architecture,kb-design-patterns
npx github:ricalgarve/architecture-forge-skills install         # alternativa direta via GitHub
```

## Update e uninstall

```bash
npx architecture-forge-skills update      # sobrescreve apenas arquivos que você NÃO editou (avisa sobre o resto)
npx architecture-forge-skills status      # o que está instalado e em qual versão
npx architecture-forge-skills uninstall   # remove só o que o instalador criou
```

O `update` compara o SHA-256 atual de cada arquivo com `.arc_forge/manifest.json`: arquivo intacto é atualizado (inclusive novos arquivos em `references/`), e arquivo editado por você é **preservado** com aviso. Os blocos nos arquivos de entrada são delimitados por marcadores `<!-- architecture-forge:start -->` / `<!-- architecture-forge:end -->`, então `update` e `uninstall` nunca tocam no texto que você mesmo escreveu.

---

## Uso

No chat do seu agente de IA, ative o orquestrador:

```text
arc-guide
```

Ele detecta automaticamente o modo do pedido:

- **Construção** — seleciona e sequencia de 2 a 4 skills `kb-*` aderentes à stack em ordem macro → micro (governança → estilo/distribuído → fronteiras/domínio/API/segurança → módulos/GoF/UI → execução/TDD) e guia a implementação com blueprints e checklists.
- **Auditoria** — executa apenas os skills aplicáveis em modo somente leitura (`.arc_forge_reports/<skill>.md`) e consolida prioridades, arquivos gerados, conflitos e a tabela de totais em `.arc_forge_reports/audit-summary.md`.

Para trabalhar um único domínio, invoque o skill diretamente (ex.: `kb-clean-architecture`, `kb-design-patterns`, `kb-frontend-architecture`) — também em Modo Dual: construção ou auditoria.

---

## As 16 Skills da Suíte

### Orquestrador
| Skill | Domínio e Papel | Blueprints (`references/`) |
| :--- | :--- | :--- |
| `arc-guide` | Detecta Construção vs. Auditoria, seleciona 2–4 `kb-*` aderentes à stack (macro → micro) e consolida relatórios. | `orchestration_playbook.md` |

### Arquitetura Macro, Governança & Sistemas Distribuídos
| Skill | Domínio e Papel | Blueprints (`references/`) |
| :--- | :--- | :--- |
| `kb-architect-decisions` | ADRs, top 3 "-ilities" mensuráveis, rastreabilidade NFR → ADR, *Risk Storming*, análise MECE e diagramação C4. | `adr_template.md`, `architecture_characteristics_scorecard.md` |
| `kb-architecture-styles` | Seleção de estilos (camadas, *pipeline*, modular, microkernel, eventos, service-based, microsserviços, space-based), *connascence* e *fitness functions*. | `fitness_function_example.ts` |
| `kb-distributed-tradeoffs` | *Architecture quanta*, decomposição de dados, padrões de reuso, *Stamp Coupling*, sagas, *Strangler Fig*, *Circuit Breaker* e `x-correlation-id`. | `saga_orchestrator.ts`, `strangler_and_resilience.ts` |

### Fronteiras Internas, Domínio Corporativo, APIs & Segurança
| Skill | Domínio e Papel | Blueprints (`references/`) |
| :--- | :--- | :--- |
| `kb-clean-architecture` | Anéis concêntricos (Clean, Onion, Hexagonal / Ports & Adapters), *Dependency Rule*, *Test Boundary*, *Humble Object* e *Partial Boundary*. | `clean_onion_boundary.ts` |
| `kb-enterprise-patterns` | *Transaction Script* vs. *Domain Model* (DDD), **MVC**, *Service Layer*, *Data Mapper*/*Repository*, *Money*/*Value Object*, *Unit of Work* e *Optimistic Lock*. | `data_mapper_uow.ts`, `mvc_web_blueprint.ts` |
| `kb-api-contracts` | REST orientado a recursos, OpenAPI 3.1 (*Contract-First*), RFC 9457 (*Problem Details*), paginação por cursor, `Idempotency-Key` e GraphQL/DataLoader. | `openapi_problem_details.yaml`, `api_pagination_idempotency.ts` |
| `kb-security-by-design` | *Pit of Success*, rotas privadas *default-deny*, *Trust Boundaries*, webhooks HMAC, SQL parametrizado, AuthN/AuthZ anti-IDOR e logs sem vazamento. | `trust_boundary_guard.ts` |

### Design de Módulos, Padrões GoF & Código Limpo
| Skill | Domínio e Papel | Blueprints (`references/`) |
| :--- | :--- | :--- |
| `kb-module-design` | *Deep modules*, ocultação de informação, *Deletion Test*, *deepening* por *hotspots*, agregação de exceções e definir erros fora da existência. | `deep_module_example.ts`, `module_deepening_seam.ts` |
| `kb-design-patterns` | Padrões GoF (*Facade*, *Strategy*, *Decorator*, *Proxy*, *Composite*, *Bridge*, *Chain of Responsibility*, *Command*, *Builder*, *Adapter*, *State*, *Observer*). | `facade_example.ts`, `gof_composition_patterns.ts`, `gof_creational_and_state.ts` |
| `kb-clean-code-craft` | Legibilidade, funções coesas, CQS, *Tell, Don't Ask* (Lei de Demeter), DRY de conhecimento, ortogonalidade, pipelines puros e testes F.I.R.S.T. | `clean_transformations.ts` |

### Frontend, Design Systems & Disciplina de Engenharia
| Skill | Domínio e Papel | Blueprints (`references/`) |
| :--- | :--- | :--- |
| `kb-ui-design-systems` | Tokens em 3 camadas (*Primitive → Semantic → Component*), estilos (*Glassmorphism*, *Bento*, *Minimalismo*, *Dark Technical*, *Neobrutalismo*), layouts, estados de UI e a11y. | `three_layer_tokens.css`, `ui_styles_and_layouts.css`, `accessible_form_and_states.tsx` |
| `kb-frontend-architecture` | React & Next.js: *Compound Components*, Context DI `{ state, actions, meta }`, *Explicit Variants*, fronteira RSC/SSR, paralelo sem *waterfall* e estado derivado sem `useEffect`. | `compound_component_di.tsx`, `async_boundary_and_derived_state.tsx` |
| `kb-angular-architecture` | Angular moderno: *Standalone Components* por domínio, Smart/Presentational com `OnPush`, *Signals + RxJS* sem vazamentos, `InjectionToken` (Ports & Adapters) e *interceptors*. | `angular_standalone_signals_di.ts` |
| `kb-web-vanilla-jquery` | HTML5 puro, CSS modular, Vanilla JS (ESM) e jQuery organizado: *progressive enhancement*, seletores `data-*`, estado fora do DOM, *event delegation* e anti-XSS. | `vanilla_semantic_module.html`, `jquery_modular_widget.js` |
| `kb-engineering-discipline` | Mudanças cirúrgicas, simplicidade primeiro, TDD *Red-Green-Refactor*, depuração de causa raiz em 4 fases e verificação com evidência fresca. | `tdd_and_boundary_debugging.ts` |

---

## Matriz de Cobertura por Stack

| Tipo de Projeto / Stack | Skills Nucleares | Complementares (Sob Demanda) |
| :--- | :--- | :--- |
| **Backend Python / Node / Java / .NET / Go** | `kb-clean-architecture`, `kb-enterprise-patterns`, `kb-api-contracts`, `kb-security-by-design`, `kb-engineering-discipline` | `kb-architecture-styles`, `kb-distributed-tradeoffs`, `kb-module-design`, `kb-design-patterns`, `kb-clean-code-craft` |
| **Frontend React & Next.js** | `kb-ui-design-systems`, `kb-frontend-architecture`, `kb-engineering-discipline` | `kb-security-by-design` (*Server Actions*/rotas privadas), `kb-module-design`, `kb-clean-code-craft` |
| **Frontend Angular (v16–19+)** | `kb-ui-design-systems`, `kb-angular-architecture`, `kb-clean-architecture`, `kb-engineering-discipline` | `kb-design-patterns`, `kb-api-contracts`, `kb-security-by-design` |
| **Web Clássico (HTML5 / Vanilla JS / jQuery / MVC)** | `kb-ui-design-systems`, `kb-web-vanilla-jquery`, `kb-security-by-design` | `kb-enterprise-patterns` (**MVC**), `kb-clean-code-craft` |
| **Monólito Modular / Microsserviços / Legado** | `arc-guide`, `kb-architect-decisions`, `kb-architecture-styles`, `kb-distributed-tradeoffs` | `kb-clean-architecture`, `kb-api-contracts`, `kb-engineering-discipline` |
| **Sistemas de IA / Agentes / Pipelines** | `kb-module-design`, `kb-design-patterns`, `kb-distributed-tradeoffs`, `kb-security-by-design` | `kb-architect-decisions`, `kb-api-contracts`, `kb-engineering-discipline` |

---

## Estrutura do Repositório

```text
architecture-forge-skills/
├── .agents/skills/            # 16 skills (arc-guide + 15 kb-*)
│   └── <skill>/
│       ├── SKILL.md           # princípios, blueprints, processo dual e checklists
│       └── references/        # exemplos canônicos carregados sob demanda
├── bin/arc_forge.js           # CLI (install, update, status, uninstall)
├── lib/                       # detector de engines, writer e comandos
├── scripts/test-installer.mjs # validação ponta a ponta (npm run verify)
├── LICENSE                    # Licença MIT + nota de atribuição
└── NOTICE.md                  # Atribuição de obras bibliográficas e projetos open-source
```

## Verificação Local

```bash
npm run verify
```

## Licença e Atribuição

Distribuído sob licença **[MIT](LICENSE)**. Todas as obras bibliográficas destiladas conceitualmente e projetos open-source consolidados (sem reprodução de trechos protegidos) estão documentados em **[NOTICE.md](NOTICE.md)** e no campo `metadata.source` de cada `SKILL.md`.
