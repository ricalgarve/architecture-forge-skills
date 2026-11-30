---
name: arc-guide
description: Orquestre a suíte architecture-forge-skills detectando automaticamente Modo Construção vs. Modo Auditoria, selecionando e sequenciando os 15 skills kb-* aplicáveis (arquitetura macro, domínio, APIs, segurança, padrões GoF, frontend React/Next/Angular/Vanilla-jQuery, design systems e disciplina de engenharia) e consolidando relatórios em um plano único. Ative ao iniciar projetos, refatorações amplas ou auditorias completas de arquitetura (orchestrator, architecture-forge, dual mode, audit consolidation, roadmap, kb-skills). Guia a geração de código ou grava relatório de auditoria (somente leitura) em .arc_forge_reports/.
license: MIT
metadata:
  author: "Richard"
  source: "Suíte architecture-forge-skills (Martin, 2008/2017; Gamma et al., 1995; Fowler, 2002/2018; Evans, 2003; Ousterhout, 2018; Nygard, 2018; Thomas & Hunt, 2019; Richards & Ford, 2020; Newman, 2021; Ford et al., 2021; repositórios MIT/Apache-2.0 consolidados em NOTICE.md)"
  category: "orchestrator"
  mode: "dual-build-and-audit"
---

# Guia Orquestrador da Suíte architecture-forge-skills

## Quando usar
- **Modo Construção:** Ative ao iniciar um projeto novo, planejar refatoração multi-camada ou quando a tarefa cruzar mais de um domínio (ex.: estilo + fronteiras Clean/Onion + API + Segurança + Frontend).
- **Modo Auditoria (Somente Leitura):** Ative ao solicitar diagnóstico amplo de um repositório, sequenciando os skills `kb-*` relevantes à stack detectada e consolidando os achados em `.arc_forge_reports/audit-summary.md` (sem criar pastas individuais na raiz).
- **NÃO use** quando a tarefa for estritamente pontual e coberta por um único skill (ex.: apenas revisar nomes/funções em `kb-clean-code-craft` ou criar uma *Facade* em `kb-design-patterns`).

## Princípios e Fundamentos
1. **Detecção explícita de modo:** Antes de acionar qualquer skill `kb-*`, classifique a intenção como **Modo Construção** (criar/implementar/refatorar) ou **Modo Auditoria** (somente leitura, zero alteração de código) (Suíte architecture-forge-skills).
2. **Seleção mínima necessária aderente à stack:** Detecte a stack real do repositório (Python, Node, React/Next, Angular, HTML/jQuery, etc.) e ative apenas os 2–4 skills `kb-*` que correspondem ao escopo e tecnologia do pedido (Richards & Ford, cap. 22).
3. **Sequenciamento macro → micro:** No Modo Construção, siga: governança (`kb-architect-decisions`) → estilo macro (`kb-architecture-styles` / `kb-distributed-tradeoffs`) → fronteiras, domínio, contratos e confiança (`kb-clean-architecture` / `kb-enterprise-patterns` / `kb-api-contracts` / `kb-security-by-design`) → módulos, padrões e UI (`kb-module-design` / `kb-design-patterns` / `kb-ui-design-systems` / `kb-frontend-architecture` / `kb-angular-architecture` / `kb-web-vanilla-jquery`) → execução e verificação (`kb-clean-code-craft` / `kb-engineering-discipline`) (Richards & Ford, cap. 2).
4. **Integridade do Modo Auditoria:** Nenhum skill modifica código na auditoria; cada skill grava `.arc_forge_reports/<nome-do-skill>.md` e o orquestrador consolida em `.arc_forge_reports/audit-summary.md`, encerrando relatório e resposta com a tabela de totais de pontos detectados (Suíte architecture-forge-skills).
5. **Reconciliação de tensões:** Quando dois skills apresentarem tensões legítimas (ex.: funções curtas em `kb-clean-code-craft` vs. módulos profundos em `kb-module-design`, ou contenção visual em `kb-ui-design-systems` vs. densidade operacional), explicite o trade-off e decida pelo contexto (Richards & Ford, cap. 1).
6. **Progressive disclosure disciplinado:** Carregue arquivos `references/` apenas na etapa de implementação de código do Modo Construção (Suíte architecture-forge-skills).
7. ⚠️ **Orquestração excessiva trava entregas simples:** Em correções rápidas ou protótipos, rodar 5+ skills gera burocracia; aplique *least worst* e acione no máximo 2–4 skills por ciclo (Richards & Ford, cap. 4 e cap. 22).

## Padrões e Blueprints de Construção
- **Matriz de Roteamento (Problema → Skill `kb-*`):**
  - ADR, "-ilities" mensuráveis, rastreabilidade NFR, *Risk Storming* ou governança → **`kb-architect-decisions`**.
  - Topologia macro (camadas, *pipeline*, modular, microkernel, eventos, microsserviços), *connascence* ou *fitness functions* → **`kb-architecture-styles`**.
  - Quebra de monólito, decomposição de bancos, padrões de reuso, sagas, *Stamp Coupling*, *Strangler Fig*, *Circuit Breaker* ou `x-correlation-id` → **`kb-distributed-tradeoffs`**.
  - Clean / Onion / Hexagonal (Ports & Adapters), *Dependency Rule*, *Test Boundary* e *Facade* como fronteira parcial → **`kb-clean-architecture`**.
  - MVC Web, *Transaction Script* vs. *Domain Model* (DDD), *Data Mapper*/*Repository*, *Money*/*Value Object*, *Remote Facade + DTO* → **`kb-enterprise-patterns`**.
  - Contratos HTTP/REST, OpenAPI 3.1, RFC 9457 *Problem Details*, paginação por cursor, idempotência ou GraphQL/BFF → **`kb-api-contracts`**.
  - Fronteiras de confiança, rotas privadas *default-deny*, webhooks HMAC, AuthN/AuthZ (anti-IDOR), injeção e *Pit of Success* → **`kb-security-by-design`**.
  - APIs de módulos profundos, ocultação de informação, *deepening* por hotspots e *Deletion Test* → **`kb-module-design`**.
  - Padrões GoF (*Facade*, *Strategy*, *Decorator*, *Proxy*, *Composite*, *Bridge*, *Chain of Responsibility*, *Command*, *Builder*, *Adapter*, *State*, *Observer*) → **`kb-design-patterns`**.
  - Design Tokens em 3 camadas, estilos (*Glassmorphism*, *Bento*, *Minimalismo*, *Dark Technical*, *Neobrutalismo*), layouts, estados de UI e a11y → **`kb-ui-design-systems`**.
  - Arquitetura React / Next.js (*Compound Components*, Context DI `{ state, actions, meta }`, RSC e *waterfalls*) → **`kb-frontend-architecture`**.
  - Arquitetura Angular (*Standalone Components*, *Signals + RxJS*, `OnPush`, DI via `InjectionToken`, *interceptors*) → **`kb-angular-architecture`**.
  - HTML5 puro, Vanilla JS (ES Modules) e jQuery modular (*data-* vs. CSS, estado fora do DOM, *event delegation*, anti-XSS) → **`kb-web-vanilla-jquery`**.
  - Legibilidade, funções coesas, CQS, *Tell, Don't Ask* (Lei de Demeter), DRY, ortogonalidade, pipelines puros e build em 1 passo → **`kb-clean-code-craft`**.
  - Mudanças cirúrgicas, TDD *Red-Green-Refactor*, depuração sistemática de causa raiz e verificação com evidência → **`kb-engineering-discipline`**.
- **Matriz Rápida por Stack / Tipo de Projeto:**
  - **Backend Python (FastAPI/Django/Flask) ou Node/Java/.NET/Go:** `kb-clean-architecture` + `kb-enterprise-patterns` + `kb-api-contracts` + `kb-security-by-design` (+ `kb-engineering-discipline`).
  - **React / Next.js:** `kb-ui-design-systems` + `kb-frontend-architecture` (+ `kb-security-by-design` para *Server Actions*/rotas privadas).
  - **Angular:** `kb-ui-design-systems` + `kb-angular-architecture` + `kb-clean-architecture`.
  - **HTML5 Puro / Vanilla JS / jQuery / Server Templates:** `kb-ui-design-systems` + `kb-web-vanilla-jquery` (+ `kb-enterprise-patterns` MVC + `kb-security-by-design`).
  - **Monólito / Microsserviços / Legado / IA:** veja playbook completo em `references/orchestration_playbook.md`.
- **Template de Consolidação (`.arc_forge_reports/audit-summary.md`):**
  1. Resumo executivo, skills executados (com justificativa dos omitidos) e lista dos arquivos gerados em `.arc_forge_reports/`.
  2. Tabela resumo de pontos detectados (`Skill | Crítico | Alto | Médio | Baixo | Total de Pontos` + linha `Total Geral`) — **também exibida ao final da resposta no chat**.
  3. Achados críticos consolidados (sem duplicatas), ordenados por impacto/risco, tensões reconciliadas e plano incremental (*quick wins* vs. refatorações estruturais).
- **Checklist de Gate (antes de execução multi-skill):**
  1. O modo (Construção vs. Auditoria) está confirmado?
  2. A lista de skills está enxuta (2 a 4) e aderente à stack real?
  3. A ordem segue macro → micro?
- **Referência Canônica (carregar apenas ao implementar código no Modo Construção):** Leia [references/orchestration_playbook.md](references/orchestration_playbook.md) para cenários de sequenciamento e matriz completa por tipo de projeto.

## Processo
### Modo Construção (Criar / Implementar / Refatorar)
1. **Leia** o objetivo do usuário e a estrutura do repositório para identificar stack e estágio.
2. **Planeje** selecionando os 2–4 skills `kb-*` mais relevantes na ordem macro → micro e apresente o roteiro curto.
3. **Implemente** executando cada skill em sequência, carregando `references/` apenas na codificação.
4. **Valide** consolidando os checklists, reconciliando tensões e executando verificação final com evidência; registre itens N/A com justificativa.

### Modo Auditoria (Somente Leitura)
1. **Leia** a estrutura do repositório sem alterar nenhum arquivo de código.
2. **Audite** acionando os skills `kb-*` relevantes em modo somente leitura para gerar `.arc_forge_reports/<nome-do-skill>.md`.
3. **Escreva** a consolidação final em `.arc_forge_reports/audit-summary.md`, listando os arquivos gerados, desduplicando/priorizando por risco e incluindo a **tabela de totais de pontos detectados** no arquivo e no final da resposta ao usuário.

## Checklist de avaliação
- [ ] O modo (Construção vs. Auditoria) foi identificado explicitamente antes da execução (Suíte architecture-forge-skills).
- [ ] Apenas skills relevantes ao escopo e stack foram acionados (2–4 por ciclo), com justificativa dos omitidos (Richards & Ford, cap. 22).
- [ ] A sequência respeitou macro → micro no Modo Construção (Richards & Ford, cap. 2).
- [ ] Na Auditoria, nenhum código-fonte foi alterado; relatórios foram gravados apenas em `.arc_forge_reports/` e consolidados com tabela de totais (Suíte architecture-forge-skills).
- [ ] Tensões entre recomendações de skills distintos foram reconciliadas explicitamente (Richards & Ford, cap. 1).

## Anti-padrões
- **Over-Orchestration:** *Em vez disso:* selecione os 2–4 skills de maior impacto. *Detectar:* rodar todos os 15 skills `kb-*` para revisar um módulo CRUD simples (Richards & Ford, cap. 22).
- **Auditoria Destrutiva:** *Em vez disso:* grave apenas em `.arc_forge_reports/` e aguarde aprovação para construir. *Detectar:* agente alterando código durante auditoria ou criando pastas soltas na raiz (Suíte architecture-forge-skills).
- **Relatório Colcha de Retalhos:** *Em vez disso:* desduplique achados, inclua a tabela de totais e priorize por risco em `.arc_forge_reports/audit-summary.md`. *Detectar:* concatenação bruta repetindo o mesmo problema três vezes (Richards & Ford, cap. 23).
