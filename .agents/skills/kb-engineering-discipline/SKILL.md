---
name: kb-engineering-discipline
description: Aplique disciplina rigorosa de engenharia para mudanças cirúrgicas, simplicidade antes da abstração, ciclo TDD Red-Green-Refactor, depuração sistemática de causa raiz e verificação final com evidência fresca de execução. Ative ao corrigir bugs difíceis, implementar regras com TDD, fazer alterações pontuais em código existente ou auditar rigor de testes e evidências de conclusão (TDD, red green refactor, systematic debugging, root cause, surgical changes, simplicity first, verification before completion, characterization tests). Guia a geração de código/testes ou grava relatório de auditoria (somente leitura) em .arc_forge_reports/.
license: MIT
metadata:
  author: "Richard"
  source: "Refactoring (2nd ed.), Martin Fowler, 2018; consolidado com multica-ai/andrej-karpathy-skills (karpathy-guidelines — MIT) e obra/superpowers (test-driven-development, systematic-debugging, verification-before-completion — MIT)"
  category: "engineering-discipline"
  mode: "dual-build-and-audit"
---

# Disciplina de Engenharia, TDD e Depuração Sistemática

## Quando usar
- **Modo Construção:** Ative ao implementar novas regras de negócio ou correções via **TDD (*Red-Green-Refactor*)**, investigar falhas com **depuração sistemática de causa raiz**, executar **mudanças cirúrgicas** em repositórios existentes ou validar entregas antes de declará-las concluídas.
- **Modo Auditoria (Somente Leitura):** Ative ao avaliar qualidade e cobertura da suíte de testes, fragilidade de mocks, ausência de testes de regressão para bugs corrigidos ou alterações fora de escopo em PRs, gravando em `.arc_forge_reports/kb-engineering-discipline.md`.
- **NÃO use** para decisões de fronteira arquitetural (`kb-clean-architecture`), estilos distribuídos (`kb-architecture-styles`) ou padrões GoF (`kb-design-patterns`).

## Princípios e Fundamentos
1. **Pense antes de codificar e exponha premissas:** Explicite suposições, ambiguidades e trade-offs antes de escrever código; quando houver abordagem mais simples, proponha-a claramente em vez de assumir em silêncio (`karpathy-guidelines`).
2. **Simplicidade primeiro (nada especulativo):** Escreva o mínimo código claro que resolve o requisito real; evite configurabilidade não pedida, abstrações para uso único e tratamento de cenários impossíveis (`karpathy-guidelines`).
3. **Mudanças cirúrgicas:** Ao alterar código existente, modifique apenas linhas ligadas ao pedido; não reformate nem refatore código adjacente não relacionado e remova somente órfãos criados pela própria edição (`karpathy-guidelines`).
4. **TDD (*Red-Green-Refactor*) e Rede de Segurança:** Não implemente comportamento de produção sem antes ver o teste automatizado falhar pelo motivo certo (*Red*); escreva o código mínimo para passar (*Green*) e só então refatore mantendo verde. Em legado sem cobertura, crie testes de caracterização antes de refatorar (Fowler, cap. 2 e cap. 4; `test-driven-development`).
5. **Depuração Sistemática em 4 Fases (Zero Chute):** Nunca aplique remendos especulativos antes de achar a causa raiz — (1) leia mensagens de erro/stack traces completos e diffs recentes; (2) reproduza consistentemente; (3) instrumente fronteiras em sistemas multi-camada para isolar o componente exato que falha; (4) corrija a causa raiz com teste de regressão (`systematic-debugging`).
6. **Portão de Verificação com Evidência Fresca:** Nunca afirme que testes passam, build compila ou bug foi corrigido por memória ou "deve funcionar"; execute o comando completo após a última edição, leia a saída e o código de retorno e relate apenas o observado (`verification-before-completion`).
7. ⚠️ **Pragmatismo para protótipos e ajustes triviais:** Protótipos descartáveis e alterações puramente de documentação/configuração estática dispensam cerimônia completa de TDD, mas mudanças em lógica de produção exigem teste reproduzindo o requisito/bug e verificação final executada.

## Padrões e Blueprints de Construção
- **Mapeamento Situação → Protocolo:**
  - Bug intermitente ou falha em fluxo multi-camada → **4 Fases: Erro → Reprodução → Instrumentação de Fronteira → Teste de Regressão** (`systematic-debugging`).
  - Feature nova com regra de negócio → **Teste falhando (*Red*) → Implementação mínima (*Green*) → Limpeza (*Refactor*)** (`test-driven-development`).
  - Código legado frágil que precisa mudar → **Testes de Caracterização antes da refatoração** (Fowler, cap. 2).
  - PR/diff tocando arquivos não solicitados → **Escopo cirúrgico linha-a-linha** (`karpathy-guidelines`).
  - Declaração de conclusão de tarefa → **Rodar comando completo de build + testes + lint após última edição** (`verification-before-completion`).
- **Checklist de Gate (antes de declarar uma entrega pronta):**
  1. Cada linha alterada rastreia diretamente ao requisito pedido?
  2. Existe teste automatizado que falharia sem a alteração e passa com ela?
  3. O comando completo de verificação foi executado *depois* da última edição e teve saída 0?
- **Referência Canônica (carregar apenas ao implementar código no Modo Construção):** Leia [references/tdd_and_boundary_debugging.ts](references/tdd_and_boundary_debugging.ts) para exemplo de teste de regressão *Red-Green* e utilitário de instrumentação diagnóstica de fronteiras para depuração multi-camada.

## Processo
### Modo Construção (Criar / Implementar / Refatorar)
1. **Leia** código-alvo, testes existentes e *diff* / histórico recente para validar premissas.
2. **Planeje** metas verificáveis (`passo → verificação`), escrevendo primeiro o teste de falha (*Red*) ou instrumentação de fronteira no caso de bug.
3. **Implemente** a correção ou funcionalidade com mudanças cirúrgicas e código mínimo (carregue `references/` se útil).
4. **Valide** executando a suíte completa de build/testes/linter após a edição final; registre critérios N/A com justificativa.

### Modo Auditoria (Somente Leitura)
1. **Leia** suíte de testes, cobertura de casos de borda, histórico de correções e scripts de verificação sem alterar arquivos.
2. **Audite** presença de testes para fluxos críticos, isolamento de causa raiz vs. remendos de sintoma e aderência do diff ao escopo.
3. **Escreva** o relatório em `.arc_forge_reports/kb-engineering-discipline.md` com o checklist preenchido e lacunas priorizadas, incluindo ao final (no arquivo e na resposta ao usuário) a tabela de totais (`Crítico | Alto | Médio | Baixo | Total de Pontos`).

## Checklist de avaliação
- [ ] Premissas e trade-offs ambíguos foram explicitados antes de implementar (`karpathy-guidelines`).
- [ ] A implementação evita complexidade especulativa e mantém mudanças estritamente cirúrgicas ao pedido (`karpathy-guidelines`).
- [ ] Novas regras ou correções de bugs possuem teste automatizado que reproduz o caso (ciclo *Red-Green-Refactor*) (Fowler, cap. 4; `test-driven-development`).
- [ ] Correções de falhas atacam a causa raiz verificada em fronteiras/logs, não o sintoma (`systematic-debugging`).
- [ ] Build, linter e suíte de testes completos foram executados após a edição final e aprovados com evidência observada (`verification-before-completion`).

## Anti-padrões
- **Fix por Tentativa e Erro (Shotgun Debugging):** *Em vez disso:* reproduza o erro, instrumente a fronteira e isole a causa raiz antes de editar. *Detectar:* sequência de 3+ edições especulativas sem evidência de onde o dado quebrou (`systematic-debugging`).
- **Mudança Drive-By Fora de Escopo:** *Em vez disso:* restrinja o diff ao problema solicitado e reporte débitos separados. *Detectar:* PR de bugfix reformatando dezenas de arquivos não relacionados (`karpathy-guidelines`).
- **Sucesso Sem Evidência:** *Em vez disso:* rode o comando real após o último edit e cite a saída. *Detectar:* conclusões como "deve passar agora" ou baseadas em execução anterior à última mudança (`verification-before-completion`).
- **Teste Escrito Só para Confirmar Código Pronto (Tautológico):** *Em vez disso:* observe o teste falhar antes da implementação (*Red*). *Detectar:* testes que espelham mocks do próprio código e nunca falham se a lógica quebrar (`test-driven-development`).
