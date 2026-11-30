---
name: kb-architect-decisions
description: Formalize decisões arquiteturais com ADRs, derive características explícitas e implícitas objetivas, garanta rastreabilidade de NFRs, conduza análises de risco (Risk Storming) e trade-offs e aplique liderança elástica de equipe. Ative ao registrar ADRs, avaliar riscos/características ou auditar decisões implícitas e anti-padrões de governança (ADR, architecture decision records, NFR, trade-offs, architecture characteristics, risk storming, fitness functions, 4 Cs, diagramming, governance). Guia a geração de código ou grava relatório de auditoria (somente leitura) em .arc_forge_reports/.
license: MIT
metadata:
  author: "Richard"
  source: "Fundamentals of Software Architecture, Mark Richards & Neal Ford, 2020; Software Architecture: The Hard Parts, Neal Ford, Mark Richards, Pramod Sadalage & Zhamak Dehghani, 2021; consolidado com jeffallan/claude-skills (architecture-designer — MIT)"
  category: "governance"
  mode: "dual-build-and-audit"
---

# Decisões Arquiteturais (ADRs), Risco e Governança Evolutiva

## Quando usar
- **Modo Construção:** Ative ao redigir *Architecture Decision Records (ADRs)*, traduzir metas de negócio e restrições implícitas em características arquiteturais mensuráveis, rastrear requisitos não-funcionais (NFRs/SLAs) a componentes e ADRs, conduzir *Risk Storming* ou criar diagramas consistentes.
- **Modo Auditoria (Somente Leitura):** Ative ao revisar ADRs existentes, detectar decisões implícitas sem justificativa, riscos não mapeados ou anti-padrões (*Groundhog Day*, *Covering Your Assets*, *Email-Driven Architecture*, *Frozen Caveman*), gravando em `.arc_forge_reports/kb-architect-decisions.md`.
- **NÃO use** para implementar camadas de código (`kb-clean-architecture`), padrões GoF (`kb-design-patterns`), contratos HTTP/OpenAPI (`kb-api-contracts`) ou revisão de estilo local (`kb-clean-code-craft`).

## Princípios e Fundamentos
1. **Justificativa acima da mecânica:** Registre sempre as razões de negócio, restrições e alternativas rejeitadas no ADR — explicar *por que* uma escolha foi feita previne que futuras equipes reabram debates já superados (Richards & Ford, cap. 1 e cap. 19).
2. **Um ADR conciso por decisão arquiteturalmente significativa:** Documente escolhas que afetam estrutura, "-ilities", dependências críticas ou interfaces em texto curto (1–2 páginas) versionado ou em wiki central acessível (Richards & Ford, cap. 19).
3. **Extraia características explícitas e implícitas com métricas objetivas:** Além de decompor termos vagos do PRD em métricas verificáveis (deployabilidade, testabilidade, latência p95, MTTR), identifique qualidades implícitas exigidas pelo domínio (segurança, auditabilidade, disponibilidade) (Richards & Ford, cap. 4 e cap. 5; Ford et al., cap. 1).
4. **Rastreabilidade explícita NFR → ADR → Componente:** Todo requisito não-funcional crítico (disponibilidade, latência p95, RPO/RTO, conformidade) deve apontar para o ADR que o endereça e para o componente/mecanismo que o garante em produção (Richards & Ford, cap. 4; `architecture-designer`).
5. **Análise contínua de risco (*Risk Matrix* + *Risk Storming*) e cenários MECE:** Classifique riscos por impacto × probabilidade, conduza rodadas de identificação individual seguidas de consenso (*Risk Storming*) para evitar pontos cegos, e compare alternativas equivalentes (MECE) em cenários *"what-if"* (Richards & Ford, cap. 20; Ford et al., cap. 15).
6. **Consistência representacional em diagramas:** Ao dar zoom em parte da arquitetura, indique o contexto geral e inclua legenda (*key*) para símbolos e setas não óbvias (Richards & Ford, cap. 21).
7. **Os 4 C's e Liderança Elástica de Equipe:** Conduza revisões com *Communication, Collaboration, Clarity* e *Conciseness*, calibrando o nível de controle arquitetural conforme maturidade do time e criticidade — evitando tanto microgerenciamento (*Control Freak*) quanto distanciamento do código (*Armchair Architect*) (Richards & Ford, cap. 22 e cap. 23).
8. **Checklists curtos e automação primeiro:** Reserve checklists para pontos propensos a omissão sem ordem rígida e automatize validações estruturais sempre que possível (Richards & Ford, cap. 22).
9. ⚠️ **ADRs no Git vs. Wiki corporativa:** ADRs no Git facilitam revisão em PR, mas podem ocultar decisões transversais de stakeholders sem acesso ao repositório (Richards & Ford, cap. 19); separe claramente ADRs locais (Git) de ADRs corporativos (wiki/portal).

## Padrões e Blueprints de Construção
- **Estrutura Canônica de um ADR:** Título (`NNNN-verbo-decisao`), Status (`Proposed | Accepted | Superseded by NNNN`), Contexto, Alternativas MECE, Decisão ("Nós vamos...") e Consequências (trade-offs positivos/negativos e conformidade) (Richards & Ford, cap. 19).
- **Mapeamento Anti-padrão → Correção:**
  - Mesma decisão debatida toda semana → **Criar ADR com justificativa técnica e de negócio** (Richards & Ford, cap. 19).
  - Decisões perdidas em e-mail/chat → **Centralizar ADRs em repositório/wiki único** (Richards & Ford, cap. 19).
  - Exigência irrealista ("99,999% de uptime") → **Negociar com dividir-para-conquistar e custo explícito** (Richards & Ford, cap. 23).
  - Pontos únicos de falha ignorados em arquitetura nova → **Sessão curta de *Risk Storming* (Identificação → Consenso)** (Richards & Ford, cap. 20).
  - NFR listado no PRD sem dono técnico → **Mapear NFR → ADR → componente/fitness function** (Richards & Ford, cap. 4).
  - Apego a diagrama bonito feito cedo demais → **Usar rascunhos de baixa fidelidade primeiro** (Richards & Ford, cap. 21).
- **Checklist de Gate (antes de aprovar um ADR):**
  1. O ADR explica o *porquê*, as características implícitas/explícitas e as alternativas descartadas?
  2. Os trade-offs negativos, riscos residuais e consequências operacionais estão explícitos?
  3. Cada NFR crítico tem métrica objetiva e critério/fitness function de conformidade?
- **Referências Canônicas (carregar apenas ao implementar no Modo Construção):**
  - Leia [references/adr_template.md](references/adr_template.md) para o modelo pronto de ADR em Markdown.
  - Leia [references/architecture_characteristics_scorecard.md](references/architecture_characteristics_scorecard.md) para scorecard de top 3 "-ilities", matriz MECE de trade-offs, rastreabilidade NFR → ADR e exemplo de diagrama C4 em Mermaid com legenda.

## Processo
### Modo Construção (Criar / Implementar / Refatorar)
1. **Leia** ADRs existentes, requisitos de negócio, NFRs e restrições técnicas do projeto.
2. **Planeje** desempacotando "-ilities" (explícitas e implícitas) em métricas objetivas, avaliando riscos (*Risk Storming*), montando lista MECE de alternativas e mapeando NFR → ADR → componente.
3. **Implemente** o ADR e o scorecard usando os templates canônicos (carregue `references/`) e marque eventuais ADRs substituídos como `Superseded`.
4. **Valide** revisando 4 C's, consequências, riscos e critério de verificação; registre N/A com justificativa.

### Modo Auditoria (Somente Leitura)
1. **Leia** pasta de ADRs, diagramas e docs de arquitetura sem alterar arquivos.
2. **Audite** cada item do Checklist, sinalizando decisões órfãs, NFRs sem cobertura, riscos não avaliados, falta de trade-offs ou anti-padrões de governança.
3. **Escreva** o relatório em `.arc_forge_reports/kb-architect-decisions.md` com o checklist preenchido e lacunas priorizadas, incluindo ao final (no arquivo e na resposta ao usuário) a tabela de totais (`Crítico | Alto | Médio | Baixo | Total de Pontos`).

## Checklist de avaliação
- [ ] Decisões arquiteturalmente significativas têm ADR próprio com Status, Contexto, Decisão e Consequências (Richards & Ford, cap. 19).
- [ ] Cada ADR explicita trade-offs negativos e alternativas MECE descartadas (Richards & Ford, cap. 1 e cap. 19; Ford et al., cap. 15).
- [ ] Características arquiteturais (explícitas e implícitas) são mensuráveis, com rastreabilidade NFR → ADR → componente (Richards & Ford, cap. 4 e cap. 5; Ford et al., cap. 1).
- [ ] Riscos estruturais críticos foram avaliados (*Risk Matrix* / *Risk Storming*) com mitigação definida (Richards & Ford, cap. 20).
- [ ] ADRs substituídos são marcados como `Superseded` em vez de apagados (Richards & Ford, cap. 19).
- [ ] Diagramas mantêm consistência representacional e possuem legenda (*key*) (Richards & Ford, cap. 21).
- [ ] Checklists de governança são curtos, calibrados à maturidade da equipe e focados no que não foi automatizado (Richards & Ford, cap. 22).

## Anti-padrões
- **Groundhog Day Anti-Pattern:** *Em vez disso:* registre justificativas técnicas e de negócio no ADR. *Detectar:* time rediscutindo a mesma escolha repetidamente sem registro do porquê anterior (Richards & Ford, cap. 19).
- **Email-Driven Architecture:** *Em vez disso:* publique em repositório/wiki central e envie apenas o link. *Detectar:* decisões críticas presas em threads de e-mail ou chat (Richards & Ford, cap. 19).
- **Covering Your Assets:** *Em vez disso:* tome decisões iterativas e reversíveis com dados disponíveis. *Detectar:* ADRs genéricos que evitam se comprometer com uma escolha concreta (Richards & Ford, cap. 19).
- **Frozen Caveman:** *Em vez disso:* baseie requisitos em riscos e direcionadores atuais validados com *Risk Matrix*. *Detectar:* mitigação compulsiva de um incidente raro do passado em toda arquitetura nova (Richards & Ford, cap. 2 e cap. 20).
