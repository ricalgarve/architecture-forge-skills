---
name: kb-angular-architecture
description: Estruture aplicações Angular modernas (v16–19+) com Standalone Components orientados a domínio/features, separação Smart vs. Presentational com OnPush, estado reativo via Signals + RxJS sem vazamentos, injeção de dependência via InjectionToken (Ports & Adapters), interceptors funcionais e lazy loading. Ative ao projetar apps Angular, migrar NgModules ou auditar subscribes vazados, SharedModule inchado e detecção de mudanças (angular, standalone components, signals, rxjs, onpush, injection token, facade, lazy loading, functional guards, interceptors). Guia a geração de código ou grava relatório de auditoria (somente leitura) em .arc_forge_reports/.
license: MIT
metadata:
  author: "Richard"
  source: "Clean Architecture, Robert C. Martin, 2017; Design Patterns, Gamma et al., 1995; consolidado com jeffallan/claude-skills (angular-architect — MIT)"
  category: "frontend-architecture"
  mode: "dual-build-and-audit"
---

# Arquitetura Angular Moderna (Standalone, Signals e DI)

## Quando usar
- **Modo Construção:** Ative ao estruturar ou refatorar aplicações **Angular** com *Standalone Components* por domínio, *Facades* com **Signals + RxJS**, `InjectionToken` como *Ports & Adapters*, *interceptors* funcionais e *lazy loading* de rotas. Combine com `kb-ui-design-systems` ao criar telas para alinhar estilo visual e layout com o usuário.
- **Modo Auditoria (Somente Leitura):** Ative ao revisar `SharedModule` monolítico, `.subscribe()` sem `takeUntilDestroyed`/`async`, lógica HTTP dentro de componentes visuais, ausência de `OnPush` ou acoplamento direto a `HttpClient` no domínio, gravando em `.arc_forge_reports/kb-angular-architecture.md`.
- **NÃO use** para React/Next.js (`kb-frontend-architecture`), HTML puro/jQuery (`kb-web-vanilla-jquery`), tokens visuais/estilos (`kb-ui-design-systems`) ou proteção autoritativa de API no backend (`kb-security-by-design`).

## Princípios e Fundamentos
1. **Arquitetura Standalone Orientada a Domínio/Features:** Organize o código por capacidades de negócio (`features/orders/`, `core/`, `shared/ui/`), usando **Standalone Components** e rotas preguiçosas (`loadComponent` / `loadChildren`), evitando `NgModule` e `SharedModule` gigantes que puxam todo o app no bundle inicial (`angular-architect`).
2. **Smart (Container) vs. Presentational (Dumb) + `OnPush`:** Todo componente declara `ChangeDetectionStrategy.OnPush`; containers de rota injetam *Facades* e coordenam efeitos, enquanto componentes visuais recebem `input()` e emitem `output()` sem conhecer HTTP ou rotas (`angular-architect`).
3. **Signals para Estado de Tela + RxJS para Fluxos Assíncronos:** Use `signal()`, `computed()` e `linkedSignal()` para estado síncrono derivado; use **RxJS** apenas para fluxos de eventos/HTTP (`switchMap` em buscas canceláveis, `exhaustMap` em submits), convertendo na borda com `toSignal()` ou limpando com `takeUntilDestroyed()` (`angular-architect`).
4. **Injeção de Dependência Hierárquica como Ports & Adapters:** Defina portas com `InjectionToken<Port>` e injete via `inject()`, permitindo trocar `HttpOrderAdapter` por `InMemoryOrderAdapter` nos testes sem tocar nos componentes (Martin, cap. 22; `angular-architect`).
5. **Interceptors Funcionais e Rotas Protegidas em Camadas:** Centralize correlação (`x-correlation-id`), autenticação e mapeamento de erros em `HttpInterceptorFn`; lembre que `CanActivateFn` melhora a UX de navegação, mas **jamais substitui** a autorização no servidor (`kb-security-by-design`) (`angular-architect`).
6. **Prevenção de Vazamentos e Subscribes Aninhados:** Proíba `subscribe()` dentro de `subscribe()` (use operadores de achatamento `switchMap`/`mergeMap`/`exhaustMap`) e manipule o DOM só via bindings declarativos ou `Renderer2` em diretivas dedicadas (`angular-architect`).
7. ⚠️ **Pragmatismo contra NgRx cerimonial:** Em apps pequenos ou médios, um **Service Facade baseado em Signals** resolve com uma fração do código; introduza *NgRx Store* apenas quando múltiplos módulos compartilharem estado complexo auditável com *time-travel* ou orquestração intensa de efeitos (`angular-architect`).

## Padrões e Blueprints de Construção
- **Mapeamento Problema → Padrão:**
  - `SharedModule` importando 40 componentes em todo lugar → **Standalone Components + Lazy Routes (`loadComponent`)** (`angular-architect`).
  - Componente visual chamando `HttpClient` diretamente → **Smart Container + Facade + `InjectionToken<GatewayPort>`** (Martin, cap. 22; `angular-architect`).
  - `subscribe()` solto vazando memória ao trocar de rota → **`toSignal()` / `async` pipe / `takeUntilDestroyed()`** (`angular-architect`).
  - Busca digitada gerando respostas fora de ordem → **`switchMap` cancelando requisição anterior** (`angular-architect`).
  - Duplo clique enviando pedido duas vezes → **`exhaustMap` ignorando cliques durante voo** (`angular-architect`).
- **Checklist de Gate (antes de concluir feature Angular):**
  1. Os novos componentes são `standalone` com `ChangeDetectionStrategy.OnPush`?
  2. Toda assinatura RxJS é gerenciada via `toSignal`, `async` pipe ou `takeUntilDestroyed`?
  3. O domínio/Facade depende de `InjectionToken` ou contrato estável sem `HttpClient` espalhado na UI?
- **Referência Canônica (carregar apenas ao implementar código no Modo Construção):** Leia [references/angular_standalone_signals_di.ts](references/angular_standalone_signals_di.ts) para *Port* via `InjectionToken`, *Facade* reativa com `signal`/`computed` + RxJS cancelável e par Container/Presentational `OnPush`.

## Processo
### Modo Construção (Criar / Implementar / Refatorar)
1. **Leia** `angular.json`, estrutura `features/`/`core/`, rotas preguiçosas, serviços/interceptors e versão do Angular.
2. **Planeje** separando *Ports* (`InjectionToken`), *Facade* com *Signals*, rotas `loadComponent` e componentes Smart/Presentational (alinhe UI com `kb-ui-design-systems` se houver tela nova).
3. **Implemente** portas/adaptadores, *Facade* e componentes `OnPush` (carregue `references/` se útil).
4. **Valide** build/typecheck (`ng build` / `ng test`) sem warnings de ciclo ou *memory leaks*; registre N/A com justificativa.

### Modo Auditoria (Somente Leitura)
1. **Leia** módulos, rotas, componentes, serviços, *interceptors* e `.subscribe()` sem alterar arquivos.
2. **Audite** cada item do Checklist de avaliação, reportando arquivo, símbolo e impacto.
3. **Escreva** o relatório em `.arc_forge_reports/kb-angular-architecture.md` com o checklist preenchido e plano incremental, incluindo ao final (no arquivo e na resposta ao usuário) a tabela de totais (`Crítico | Alto | Médio | Baixo | Total de Pontos`).

## Checklist de avaliação
- [ ] Funcionalidades são organizadas por domínio com *Standalone Components* e *lazy loading* nas rotas (`angular-architect`).
- [ ] Componentes adotam separação Smart/Presentational e `ChangeDetectionStrategy.OnPush` (`angular-architect`).
- [ ] Estado síncrono derivado usa `signal()`/`computed()`, e fluxos RxJS evitam *nested subscribes* e usam `toSignal()`/`takeUntilDestroyed()` (`angular-architect`).
- [ ] Contratos de infraestrutura usam `InjectionToken` + `inject()`, isolando `HttpClient` dos componentes visuais (Martin, cap. 22; `angular-architect`).
- [ ] Cabeçalhos transversais e erros HTTP passam por `HttpInterceptorFn`, e *Guards* tratam apenas UX sem dispensar AuthZ no backend (`angular-architect`).
- [ ] Bundles pesados não ficam presos em `SharedModule` nem em *barrels* importados ansiosamente (`angular-architect`).

## Anti-padrões
- **Subscription Leak & Nested Subscribe:** *Em vez disso:* encadeie com `switchMap`/`exhaustMap` e converta com `toSignal()` ou `takeUntilDestroyed()`. *Detectar:* `this.route.params.subscribe(p => this.api.get(p.id).subscribe(...))` (`angular-architect`).
- **God SharedModule:** *Em vez disso:* torne componentes *standalone* importando só o necessário por template. *Detectar:* `SharedModule` reexportando dezenas de componentes, pipes e libs de terceiros (`angular-architect`).
- **Component-Coupled HTTP:** *Em vez disso:* delegue à *Facade* por trás de um *Port* (`InjectionToken`). *Detectar:* `inject(HttpClient)` direto dentro de componente de UI (`angular-architect`).
- **NgRx Cerimonial em CRUD Simples:** *Em vez disso:* use *Signal Facade* local ao domínio até haver necessidade real de *store* global complexo (`angular-architect`).
