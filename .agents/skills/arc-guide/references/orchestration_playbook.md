# Playbook de Sequenciamento e Cobertura — architecture-forge-skills

## Cenário 1: Novo serviço ou monólito modular do zero
1. `kb-architect-decisions` (definir top 3 "-ilities", rastreabilidade NFR e ADR inicial)
2. `kb-architecture-styles` (escolher topologia e fitness function base)
3. `kb-clean-architecture` (anéis Clean/Onion/Hexagonal e Dependency Rule)
4. `kb-enterprise-patterns` (MVC/Service Layer, Domain Model vs. Transaction Script e persistência)

## Cenário 2: Backend Python (FastAPI/Django/Flask) ou Node/Java/.NET/Go
1. `kb-clean-architecture` (isolar domínio/casos de uso de ORM e framework web)
2. `kb-enterprise-patterns` (*Service Layer*, *Active Record* vs. *Data Mapper*, *Unit of Work*)
3. `kb-api-contracts` (OpenAPI 3.1 *Contract-First*, paginação por cursor, `Idempotency-Key` e RFC 9457)
4. `kb-security-by-design` (roteamento *default-deny*, validação estrita na borda, AuthZ anti-IDOR, SQL parametrizado)

## Cenário 3: Frontend React / Next.js
1. `kb-ui-design-systems` (alinhar estilo visual e layout com o usuário + tokens em 3 camadas + estados/a11y)
2. `kb-frontend-architecture` (*Compound Components*, Context DI `{ state, actions, meta }`, RSC, sem *waterfalls*)
3. `kb-security-by-design` (quando houver *Server Actions*, BFF ou rotas privadas)

## Cenário 4: Frontend Angular (v16–19+)
1. `kb-ui-design-systems` (alinhar estilo visual e layout + tokens em 3 camadas + a11y)
2. `kb-angular-architecture` (*Standalone Components*, *Signals + RxJS*, `OnPush`, `InjectionToken`, *interceptors*)
3. `kb-clean-architecture` (isolar portas/adaptadores de acesso a dados)

## Cenário 5: Web Clássico — HTML5 Puro, Vanilla JS ou jQuery (inclusive templates Django/Flask/PHP)
1. `kb-ui-design-systems` (alinhar estilo visual e layout + tokens CSS + estados `loading/empty/error` + a11y)
2. `kb-web-vanilla-jquery` (HTML5 semântico, seletores `data-*`, estado fora do DOM, delegação e anti-XSS)
3. `kb-enterprise-patterns` (MVC *Page/Front Controller* e *Template View* no backend, se aplicável)

## Cenário 6: Quebra de monólito / migração de legado / serviços distribuídos
1. `kb-distributed-tradeoffs` (*architecture quanta*, decomposição de dados, *Strangler Fig*, *Circuit Breaker* e `x-correlation-id`)
2. `kb-architect-decisions` (ADRs de fronteira e contratos)
3. `kb-architecture-styles` (fitness functions de isolamento e ausência de ciclos)

## Cenário 7: Refatoração de módulo complexo, sistemas de IA ou bug difícil
1. `kb-module-design` (*deepening* por hotspots, *Deletion Test* e definir erros fora da existência)
2. `kb-design-patterns` (*Facade* sobre subsistemas + composição GoF)
3. `kb-engineering-discipline` (testes de caracterização/TDD *Red-Green-Refactor*, depuração de causa raiz e verificação com evidência)
