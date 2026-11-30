---
name: kb-architecture-styles
description: Selecione e evolua estilos arquiteturais (em camadas, pipeline, modular, microkernel, orientado a eventos, baseado em serviços, microsserviços e space-based) guiados por características arquiteturais, modularidade/connascence e fitness functions. Ative ao escolher topologia de sistema ou auditar aderência estrutural, Entity Trap e falácias distribuídas (architecture styles, monolith, modular monolith, pipeline, pipes and filters, microkernel, event-driven, microservices, space-based, fitness functions, connascence, fallacies of distributed computing). Guia a geração de código ou grava relatório de auditoria (somente leitura) em .arc_forge_reports/.
license: MIT
metadata:
  author: "Richard"
  source: "Fundamentals of Software Architecture, Mark Richards & Neal Ford, 2020"
  category: "architecture-styles"
  mode: "dual-build-and-audit"
---

# Estilos Arquiteturais e Fitness Functions

## Quando usar
- **Modo Construção:** Ative ao escolher a topologia macro de um sistema (camadas, *pipeline*, monólito modular, *microkernel*/plug-in, orientado a eventos, baseado em serviços, microsserviços ou *space-based*), medir modularidade/*connascence*, definir particionamento técnico vs. de domínio ou implementar *fitness functions* automatizadas.
- **Modo Auditoria (Somente Leitura):** Ative ao diagnosticar *Architecture by Implication*, *Big Ball of Mud*, *Entity Trap*, violação de camadas fechadas, *connascence* dinâmica excessiva, perda de eventos ou ausência de *fitness functions*, gravando em `.arc_forge_reports/kb-architecture-styles.md`.
- **NÃO use** para higiene de código (`kb-clean-code-craft`), decomposição profunda de bancos e sagas distribuídas (`kb-distributed-tradeoffs`) ou redação formal de ADRs (`kb-architect-decisions`).

## Princípios e Fundamentos
1. **Análise de trade-offs (*Least Worst Architecture*):** Toda decisão arquitetural envolve compromissos concorrentes; em vez de buscar um design ideal inexistente, escolha a opção com a combinação de trade-offs menos prejudicial às características prioritárias do negócio (Richards & Ford, cap. 1 e cap. 4).
2. **Menos características, melhor arquitetura:** Priorize no máximo ~3 características arquiteturais ("-ilities") críticas; tentar otimizar todas simultaneamente torna a topologia complexa e cara (Richards & Ford, cap. 4 e cap. 5).
3. **Modularidade, *Connascence* e *Entity Trap*:** Avalie componentes por coesão, acoplamento e distância da sequência principal ($D = |A + I - 1|$); reduza *connascence* dinâmica/forte para estática/local e identifique componentes por ações e responsabilidades do negócio em vez de espelhar tabelas CRUD 1:1 (*Entity Trap*) (Richards & Ford, cap. 3, cap. 7 e cap. 8).
4. **Particionamento por Domínio vs. Técnico e Manobra Inversa de Conway:** Camadas tradicionais particionam por função técnica (UI, Service, DB); sistemas que exigem agilidade por funcionalidade beneficiam-se de particionamento por domínio e de times alinhados às fronteiras desejadas (Richards & Ford, cap. 8 e cap. 9).
5. **Respeite as Falácias da Computação Distribuída:** Antes de distribuir processos pela rede, considere latência não nula, falhas parciais, banda finita, segurança de transporte, mudanças de topologia e custo de serialização/versionamento (Richards & Ford, cap. 9).
6. **Escolha o estilo pela topologia e requisitos:** Camadas/monólito modular para simplicidade; *Pipeline (Pipes & Filters)* para transformações unidirecionais em fluxo; *Microkernel* para núcleo estável com plug-ins; *Event-Driven* (com prevenção de perda de mensagens e tratamento assíncrono de erro) para desacoplamento; *Service-Based* como meio-termo pragmático; *Microservices* para deploy independente; *Space-Based* para elasticidade extrema sem gargalo em banco único (Richards & Ford, cap. 10 a cap. 17).
7. **Automatize governança com *Fitness Functions*:** Converta regras estruturais (isolamento de camadas, ausência de ciclos, limites de acoplamento) em verificações objetivas executadas no pipeline de CI (Richards & Ford, cap. 6).
8. ⚠️ **Modismo arquitetural e acoplamento de SOA orquestrada:** Adotar microsserviços por tendência em domínios pequenos gera alto custo operacional (Richards & Ford, cap. 9 e cap. 18), e centralizar reuso em motores de orquestração corporativos estilo SOA cria acoplamento e gargalos (cap. 16); comece por monólito modular, *pipeline* ou *service-based* e evolua sob pressão real.

## Padrões e Blueprints de Construção
- **Mapeamento Necessidade → Estilo Arquitetural:**
  - Time pequeno, prazo curto, baixo custo → **Layered ou Modular Monolith** (Richards & Ford, cap. 10 e cap. 18).
  - Transformações sequenciais unidirecionais (ETL, telemetria, compilação, etapas de IA) → **Pipeline (Pipes & Filters)** (Richards & Ford, cap. 11).
  - Produto extensível por plug-ins ou regras regionais/por cliente → **Microkernel (Core + Plug-ins)** (Richards & Ford, cap. 12).
  - Fluxos assíncronos desacoplados com tolerância a picos → **Event-Driven (Broker ou Mediator)** + *Dead-Letter/Ack* (Richards & Ford, cap. 14).
  - Picos extremos onde o banco é gargalo → **Space-Based (Processing Units + Data Pumps)** (Richards & Ford, cap. 15).
  - Distribuição sem o custo de microsserviços finos → **Service-Based Architecture** (Richards & Ford, cap. 13).
  - Times autônomos exigindo deploy/escala independentes → **Microservices** (Richards & Ford, cap. 17).
- **Fitness Function no CI:** Escreva um teste automatizado que falha o build se uma camada fechada for pulada, houver ciclo entre módulos ou a métrica de distância da sequência principal sair do limite aceitável (Richards & Ford, cap. 3 e cap. 6).
- **Checklist de Gate (antes de fixar o estilo):**
  1. Quais são as top 3 características arquiteturais priorizadas com o negócio?
  2. Os componentes evitam *Entity Trap* e reduzem *connascence* dinâmica/cruzada?
  3. Existe ao menos uma *fitness function* planejada para o CI?
- **Referência Canônica (carregar apenas ao implementar código no Modo Construção):** Leia [references/fitness_function_example.ts](references/fitness_function_example.ts) para *fitness functions* de isolamento, grafo DAG e distância da sequência principal, além de um contrato *Microkernel* de regras fiscais.

## Processo
### Modo Construção (Criar / Implementar / Refatorar)
1. **Leia** requisitos de negócio, restrições operacionais e topologia atual do repositório.
2. **Planeje** derivando as top 3 características, comparando estilos candidatos, avaliando *connascence*/modularidade e definindo partição (técnica ou domínio).
3. **Implemente** o esqueleto da topologia escolhida com *fitness functions* automatizadas (carregue `references/` se útil).
4. **Valide** executando as *fitness functions* no build; registre critérios N/A com justificativa.

### Modo Auditoria (Somente Leitura)
1. **Leia** estrutura de módulos, deploy, integrações e pipeline de CI sem alterar arquivos.
2. **Audite** alinhamento entre estilo praticado e características, detectando *sinkhole*, *Big Ball of Mud*, *Entity Trap* ou falácias distribuídas ignoradas.
3. **Escreva** o relatório em `.arc_forge_reports/kb-architecture-styles.md` com o checklist preenchido e plano de evolução, incluindo ao final (no arquivo e na resposta ao usuário) a tabela de totais (`Crítico | Alto | Médio | Baixo | Total de Pontos`).

## Checklist de avaliação
- [ ] As características arquiteturais prioritárias (top ~3) estão explícitas e alinhadas ao estilo escolhido (Richards & Ford, cap. 4 e cap. 18).
- [ ] O estilo é explícito e consistente, evitando *Architecture by Implication* ou *Big Ball of Mud* (Richards & Ford, cap. 9 e cap. 10).
- [ ] Componentes são definidos por capacidades de negócio (sem *Entity Trap*) com baixa *connascence* externa (Richards & Ford, cap. 3 e cap. 8).
- [ ] Em camadas, camadas fechadas são respeitadas sem sofrer de *Architecture Sinkhole* (>80% pass-through) (Richards & Ford, cap. 10).
- [ ] Sistemas distribuídos/orientados a eventos tratam latência, perda de dados, falhas parciais e contratos (Richards & Ford, cap. 9 e cap. 14).
- [ ] Plug-ins (*Microkernel*) ou filtros (*Pipeline*) comunicam-se apenas por contratos estáveis (Richards & Ford, cap. 11 e cap. 12).
- [ ] Existem *fitness functions* automatizadas no CI protegendo restrições críticas (Richards & Ford, cap. 6).

## Anti-padrões
- **Architecture by Implication & Entity Trap:** *Em vez disso:* escolha o estilo pelas características e modele componentes por fluxos de negócio. *Detectar:* camadas adotadas por hábito e módulos 1:1 com tabelas CRUD sem comportamento (Richards & Ford, cap. 8 e cap. 10).
- **Architecture Sinkhole:** *Em vez disso:* torne camadas abertas ou remova camadas vazias. *Detectar:* requisições atravessando Controller → Service → Manager → DAO apenas repassando objetos (Richards & Ford, cap. 10).
- **Distributed Monolith:** *Em vez disso:* consolide em monólito modular/service-based ou desacople dados/contratos. *Detectar:* microsserviços que exigem deploy sincronizado por compartilharem banco ou contratos rígidos (Richards & Ford, cap. 9 e cap. 17).
- **Ivory Tower Fitness Functions:** *Em vez disso:* crie poucas *fitness functions* de alto impacto. *Detectar:* regras burocráticas no CI travando o fluxo sem proteger características críticas (Richards & Ford, cap. 6).
