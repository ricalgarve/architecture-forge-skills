---
name: kb-distributed-tradeoffs
description: Analise trade-offs de arquiteturas distribuídas, acoplamento de quanta, decomposição de componentes e bancos de dados, padrões de reuso, propriedade de dados, granularidade de serviços, migração incremental Strangler Fig, resiliência (timeouts, circuit breaker, correlation ID), Stamp Coupling e sagas. Ative ao quebrar monólitos, modernizar legados, definir fronteiras de serviços/dados ou auditar acoplamento estático/dinâmico entre serviços (distributed architecture, hard parts, architecture quantum, data sovereignty, granularity, reuse patterns, stamp coupling, sagas, orchestration, choreography, strangler fig, circuit breaker, correlation id, trade-offs). Guia a geração de código ou grava relatório de auditoria (somente leitura) em .arc_forge_reports/.
license: MIT
metadata:
  author: "Richard"
  source: "Software Architecture: The Hard Parts, Neal Ford, Mark Richards, Pramod Sadalage & Zhamak Dehghani, 2021; Release It! (2nd ed.), Michael T. Nygard, 2018; Building Microservices (2nd ed.), Sam Newman, 2021; consolidado com jeffallan/claude-skills (legacy-modernizer, microservices-architect — MIT)"
  category: "distributed-systems"
  mode: "dual-build-and-audit"
---

# Trade-Offs de Arquiteturas Distribuídas, Resiliência e Migração Incremental

## Quando usar
- **Modo Construção:** Ative ao decompor um monólito em serviços, modernizar legado via *Strangler Fig*, separar bancos compartilhados, decidir granularidade, escolher padrões de reuso e acesso a dados entre domínios, enxugar contratos (*Stamp Coupling*), implementar *Circuit Breaker*/timeouts/`x-correlation-id` ou desenhar sagas.
- **Modo Auditoria (Somente Leitura):** Ative ao diagnosticar acoplamento oculto entre serviços, bancos compartilhados ou escrita conjunta sem dono, *over-splitting*, payloads inchados (*Stamp Coupling*), chamadas externas sem timeout/fallback ou sagas assíncronas atômicas sem compensação, gravando em `.arc_forge_reports/kb-distributed-tradeoffs.md`.
- **NÃO use** para escolher o estilo macro inicial (`kb-architecture-styles`), fronteiras internas de um serviço (`kb-clean-architecture`), contratos HTTP/OpenAPI (`kb-api-contracts`) ou padrões GoF locais (`kb-design-patterns`).

## Princípios e Fundamentos
1. **Arquitetura Quântica e Acoplamento Dinâmico (3D):** Avalie o *Architecture Quantum* (unidade mínima implantável de forma independente com coesão funcional, estática e acoplamento dinâmico) e examine todo fluxo remoto pelas três forças do acoplamento dinâmico: comunicação (síncrona/assíncrona), consistência (atômica/eventual) e coordenação (orquestrada/coreografada) (Ford et al., cap. 2).
2. **Desacople componentes antes de distribuir:** Antes de separar processos, prefira decomposição incremental baseada em componentes (dimensionar, agrupar domínio comum, achatar hierarquias, mapear dependências, formar domínios e só então extrair serviços) com *fitness functions* — usando *Tactical Forking* apenas quando a base não suporta separação limpa (Ford et al., cap. 4 e cap. 5).
3. **Soberania e Propriedade de Dados por Serviço:** Cada serviço distribuído deve ter propriedade única de escrita (*Single Ownership*); quando múltiplos serviços escrevem nas mesmas tabelas (*Common* ou *Joint Ownership*), consolide serviços ou delegue a escrita a um único dono antes de separar bancos em etapas (Ford et al., cap. 6 e cap. 9; Newman, cap. 4).
4. **Granularidade por integradores e desintegradores:** Quebre serviços por forças desintegradoras (escopo, volatilidade, escala, tolerância a falhas, segurança); mantenha juntos por forças integradoras (transações ACID, consistência imediata, workflow rígido, dados compartilhados) (Ford et al., cap. 7).
5. **Reuso distribuído e acesso a dados entre domínios:** Escolha o mecanismo de reuso pelo ritmo de mudança — *Code Replication*, *Shared Library* versionada, *Shared Service* ou *Sidecar/Service Mesh* para capacidades operacionais (cap. 8) — e selecione explicitamente acesso cross-domain via chamada interserviços, replicação de colunas, cache replicado ou *Data Domain* (cap. 10) (Ford et al., cap. 8 e cap. 10).
6. **Migração Incremental via *Strangler Fig* + Rede de Segurança:** Nunca faça *Big Bang Rewrite*; crie testes de caracterização (*golden master*) sobre o legado, introduza fachada de roteamento (*Strangler Fig* ou *Branch by Abstraction*) e desloque tráfego gradualmente com *rollback* imediato por feature flag (Newman, cap. 13; `legacy-modernizer`).
7. **Estabilidade e Rastreabilidade em Fronteiras Remotas:** Toda chamada de rede deve definir **timeout explícito**, orçamento de *retries* com *backoff* (apenas em operações idempotentes), **Circuit Breaker** com degradação graciosa e propagação de `x-correlation-id` ponta a ponta (Nygard, cap. 5; `microservices-architect`).
8. **Sagas, Contratos e Prevenção de *Stamp Coupling*:** Sem 2PC, use *Orchestration* para fluxos complexos e *Choreography* para fluxos simples com compensação idempotente — evitando a combinação de comunicação assíncrona, consistência atômica e coreografia; equilibre contratos estritos vs. flexíveis sem trafegar campos supérfluos (*Stamp Coupling*) e valide trade-offs com análise MECE (Ford et al., cap. 11, cap. 12, cap. 13 e cap. 15).
9. ⚠️ **Soberania física total e *Data Mesh* têm alto custo operacional:** Um banco físico por serviço (Ford et al., cap. 6) ou *Data Mesh* (cap. 14) exige maturidade de DevOps, observabilidade e governança; em times menores, esquemas lógicos isolados ou bancos por domínio macro evitam explosão operacional.

## Padrões e Blueprints de Construção
- **Roteiro de Decomposição de Banco (5 passos):** (1) mapear propriedade de tabelas e resolver *Common/Joint Ownership*; (2) separar esquemas lógicos e remover *joins* cross-domain; (3) replicar esquemas; (4) alternar conexões; (5) remover tabelas antigas (Ford et al., cap. 6 e cap. 9).
- **Roteiro de *Strangler Fig* (4 passos):** (1) testes de caracterização sobre o fluxo legado; (2) fachada roteadora com feature flag; (3) migração gradual de tráfego (5% → 25% → 100%) monitorando latência e erros; (4) desativação segura do caminho legado (Newman, cap. 13; `legacy-modernizer`).
- **Mapeamento Problema → Padrão:**
  - Sistema legado crítico sem parada aceitável → **Testes de Caracterização + Strangler Fig Facade** (Newman, cap. 13).
  - Chamada externa lenta derrubando threads → **Timeout explícito + Circuit Breaker + Fallback** (Nygard, cap. 5).
  - Dois serviços escrevendo na mesma tabela → **Delegate Pattern ou Service Consolidation** (Ford et al., cap. 9).
  - Leitura cross-domain com latência mínima e tolerância a falhas → **Replicated Caching Pattern / Column Schema Replication** (Ford et al., cap. 10).
  - Código transversal operacional (observabilidade, mTLS, discovery) → **Sidecar / Service Mesh** vs. código de negócio estável em **Shared Library** (Ford et al., cap. 8).
  - Eventos trafegando 40 campos onde o consumidor usa 3 → **Contratos enxutos orientados ao consumidor (anti-Stamp Coupling)** (Ford et al., cap. 13).
  - Workflow distribuído multi-etapa com rollback → **Saga (Orchestrated para fluxos complexos) + Compensating Transactions** (Ford et al., cap. 11 e cap. 12).
- **Checklist de Gate (antes de dividir serviço ou integrar remotamente):**
  1. Forças desintegradoras superam claramente as integradoras (transações/consistência)?
  2. Quem é o único dono de escrita de cada tabela após a divisão?
  3. Toda chamada remota tem timeout, fallback/circuit breaker, compensação, payload enxuto e `x-correlation-id`?
- **Referências Canônicas (carregar apenas ao implementar código no Modo Construção):**
  - Leia [references/saga_orchestrator.ts](references/saga_orchestrator.ts) para um *Saga Orchestrator* com compensação em ordem reversa.
  - Leia [references/strangler_and_resilience.ts](references/strangler_and_resilience.ts) para *Strangler Fig Facade*, *Circuit Breaker* com timeout e propagação de `CorrelationContext`.

## Processo
### Modo Construção (Criar / Implementar / Refatorar)
1. **Leia** limites de componentes, esquemas de banco, chamadas entre serviços, contratos de payload, timeouts e libs compartilhadas.
2. **Planeje** mapeando *architecture quanta* (comunicação/consistência/coordenação), forças integradoras/desintegradoras, propriedade de dados, matriz MECE de trade-offs e estratégia de resiliência ou *Strangler Fig*.
3. **Implemente** a decomposição/integração escolhida (contrato enxuto, *Strangler Fig*, *Circuit Breaker* ou saga; carregue `references/` se útil).
4. **Valide** testando falhas parciais, abertura de circuito, rollback de flag e ausência de acesso direto a tabelas alheias; registre N/A com justificativa.

### Modo Auditoria (Somente Leitura)
1. **Leia** topologia de serviços, esquemas, libs compartilhadas, contratos de eventos e chamadas de rede sem alterar arquivos.
2. **Audite** acoplamento estático (bancos/escrita conjunta/libs) e dinâmico (cadeias síncronas sem timeout/circuit breaker/correlation ID, sagas mal combinadas, *Stamp Coupling*) frente ao Checklist.
3. **Escreva** o relatório em `.arc_forge_reports/kb-distributed-tradeoffs.md` com o checklist preenchido e recomendações priorizadas, incluindo ao final (no arquivo e na resposta ao usuário) a tabela de totais (`Crítico | Alto | Médio | Baixo | Total de Pontos`).

## Checklist de avaliação
- [ ] Cada serviço/domínio possui propriedade única de escrita sobre seus dados (*Single Ownership*) (Ford et al., cap. 6 e cap. 9).
- [ ] Granularidade e decomposição dos serviços são justificadas por forças desintegradoras reais após desacoplamento de componentes (Ford et al., cap. 4, cap. 5 e cap. 7).
- [ ] Reuso distribuído distingue capacidades operacionais (*Sidecar/Mesh*) de lógica compartilhada (*Shared Library* vs. *Shared Service*) (Ford et al., cap. 8).
- [ ] Migrações de legado usam abordagem incremental (*Strangler Fig*) protegida por testes de caracterização e *rollback* rápido (Newman, cap. 13).
- [ ] Chamadas entre serviços definem timeout explícito, *Circuit Breaker*/fallback e propagam `x-correlation-id` (Nygard, cap. 5; `microservices-architect`).
- [ ] Leituras entre domínios usam padrão explícito (API, replicação, cache replicado ou *Data Domain*), e contratos evitam *Stamp Coupling* (Ford et al., cap. 10 e cap. 13).
- [ ] Transações distribuídas escolhem estilo coerente de Saga com compensações idempotentes (Ford et al., cap. 11 e cap. 12) e alternativas MECE documentadas (cap. 15).

## Anti-padrões
- **Banco Compartilhado & Escrita Conjunta:** *Em vez disso:* defina *Single Ownership* e integre via API/eventos/cache replicado. *Detectar:* dois serviços independentes fazendo `INSERT/UPDATE` ou `JOIN` nas mesmas tabelas (Ford et al., cap. 6 e cap. 9).
- **Big Bang Rewrite:** *Em vez disso:* aplique *Strangler Fig* com testes de caracterização e deslocamento gradual de tráfego. *Detectar:* reescrita paralela por meses sem entrega incremental ou paridade validada (Newman, cap. 13).
- **Chamada Remota Sem Rede de Proteção:** *Em vez disso:* configure timeout explícito, *Circuit Breaker* e degradação graciosa. *Detectar:* `fetch`/`axios` com timeout infinito propagando travamento entre serviços (Nygard, cap. 5).
- **Nano-serviços (Over-Splitting) & Stamp Coupling:** *Em vez disso:* reagrupe serviços que transacionam juntos e trafegue só campos necessários no contrato. *Detectar:* operação única disparando 6+ chamadas síncronas em cascata com payloads completos de entidade (Ford et al., cap. 7 e cap. 13).
- **Saga Assíncrona Coreografada Exigindo Atomicidade:** *Em vez disso:* use *Orchestration* com compensação idempotente quando consistência e tratamento de falha forem complexos. *Detectar:* cadeia de eventos assíncronos sem estado central nem compensação se uma etapa falhar (Ford et al., cap. 12).
