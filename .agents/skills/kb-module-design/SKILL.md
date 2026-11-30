---
name: kb-module-design
description: Projete módulos profundos (deep modules), reduza complexidade estrutural, oculte informações de implementação, separe propósito geral de especializado, priorize deepening por hotspots e defina erros fora da existência. Ative ao desenhar APIs internas, bibliotecas, interfaces de módulos ou auditar módulos rasos, pass-through methods, métodos conjugados e vazamento de informação (deep modules, information hiding, complexity, pass-through methods, define errors out of existence, exception aggregation, deletion test, seam, hotspots, obvious code, critical path). Guia a geração de código ou grava relatório de auditoria (somente leitura) em .arc_forge_reports/.
license: MIT
metadata:
  author: "Richard"
  source: "A Philosophy of Software Design, John Ousterhout, 2018; consolidado com heurísticas de mattpocock/skills (improve-codebase-architecture)"
  category: "module-design"
  mode: "dual-build-and-audit"
---

# Design de Módulos Profundos e Gestão de Complexidade

## Quando usar
- **Modo Construção:** Ative ao projetar interfaces de módulos, SDKs internos, camadas de abstração, tratamento/agregação de erros, comentários de contrato ou ao aprofundar módulos existentes com alto atrito.
- **Modo Auditoria (Somente Leitura):** Ative ao diagnosticar complexidade cognitiva, excesso de classes pequenas (*shallow modules*), *pass-through methods*, *conjoined methods*, mistura de propósito geral e específico, vazamento de informação, costuras especulativas ou comentários redundantes, gravando em `.arc_forge_reports/kb-module-design.md`.
- **NÃO use** para fronteiras arquiteturais corporativas (`kb-clean-architecture`), estilos distribuídos (`kb-architecture-styles`), padrões GoF específicos (`kb-design-patterns`) ou padrões de persistência (`kb-enterprise-patterns`).

## Princípios e Fundamentos
1. **Combata a complexidade pela raiz:** Complexidade aparece como amplificação de mudanças, sobrecarga cognitiva e incertezas ocultas (*unknown unknowns*), alimentadas por dependências e obscuridade; enfrente-a com design estratégico contínuo (Ousterhout, cap. 2 e cap. 3).
2. **Módulos profundos e ocultação de informação:** Um bom módulo entrega funcionalidade substantiva atrás de uma interface concisa e encapsula decisões internas (formatos, protocolos, estruturas); se dois módulos compartilham o mesmo detalhe interno, há vazamento de informação (Ousterhout, cap. 4 e cap. 5).
3. **Propósito geral separado de regras especializadas:** Módulos de infraestrutura e domínio ganham profundidade quando oferecem mecanismos um pouco mais gerais em vez de métodos hiperespecíficos para cada tela; mantenha código genérico separado de código especializado da aplicação (Ousterhout, cap. 6 e cap. 9).
4. **Camadas distintas, complexidade puxada para baixo:** Cada camada deve prover uma abstração própria, evitando métodos e variáveis *pass-through* que apenas repassam argumentos; absorva complexidade de configuração e defaults sensatos dentro do módulo em vez de empurrá-la ao chamador (Ousterhout, cap. 7 e cap. 8).
5. **Juntar ou separar + Teste da Deleção:** Só divida um módulo quando isso reduzir a complexidade global; una trechos que compartilham conhecimento ou simplificam a interface, e aplique o *Deletion Test*: se remover uma camada intermediária apenas concentra a complexidade real no lugar certo, a abstração era rasa (Ousterhout, cap. 9; `improve-codebase-architecture`).
6. **Priorize *deepening* por *hotspots* e costuras reais (YAGNI):** Concentre refatorações nos arquivos com maior churn e atrito no histórico (`git log`) em vez de mexer em código estável; considere uma costura (*seam/adapter*) hipotética com 1 implementação e comprovada a partir de 2+ (Ousterhout, cap. 16; `improve-codebase-architecture`).
7. **Defina erros e casos especiais fora da existência + Agregação:** Modele a semântica normal da operação para absorver bordas triviais sem lançar exceções desnecessárias, mascare falhas em baixo nível quando recuperáveis ou agregue múltiplas exceções em um único tratador de borda superior (Ousterhout, cap. 10).
8. **Comentários de contrato antes do código e código óbvio:** Escreva a documentação de contrato (*o quê* e *por quê*, invariantes, unidades) antes de implementar como teste de simplicidade da abstração, atualize os comentários no próprio código ao modificá-lo (jamais só em mensagens de commit), preserve consistência e evite métodos conjugados (*conjoined methods*) ou contêineres genéricos opacos (Ousterhout, cap. 11–18).
9. **Performance no caminho crítico com medição:** Otimize apenas após medir gargalos reais e desenhe o caminho comum de execução (*critical path*) sem alocações, camadas ou verificações supérfluas (Ousterhout, cap. 20).
10. ⚠️ **Design estratégico vs. micro-funções:** Investir 10–20% do ciclo em design estratégico compensa no médio prazo (Ousterhout, cap. 3), mas evite abstrações especulativas em protótipos descartáveis. Módulos profundos tensionam regras rígidas de funções ultracurtas (`kb-clean-code-craft`): priorize baixa carga cognitiva e localidade sobre contagem de linhas.

## Padrões e Blueprints de Construção
- **Design It Twice:** Antes de consolidar a interface de um módulo central, esboce ao menos duas assinaturas bem distintas, compare simplicidade, ocultação de informação e casos de erro, e implemente a mais profunda (Ousterhout, cap. 11).
- **Mapeamento Problema → Solução:**
  - Muitas classes pequenas onde assinatura e imports rivalizam com o corpo → **Consolidar em um Deep Module** (Ousterhout, cap. 4 e cap. 9).
  - Classe genérica misturada com regras específicas de um fluxo → **Separar mecanismo genérico abaixo e especialização acima** (Ousterhout, cap. 9).
  - Método que repassa argumentos idênticos (*pass-through*) → **Expor a camada útil ou elevar o nível de abstração** (Ousterhout, cap. 7).
  - Dois métodos só fazem sentido lidos juntos (*conjoined methods*) → **Fundir em uma operação coesa** (Ousterhout, cap. 9 e cap. 18).
  - Chamadores cercados por `try/catch` e `if` para casos de borda → **Define Errors Out of Existence / Exception Aggregation** (Ousterhout, cap. 10).
  - Regra de parsing duplicada entre produtor e consumidor → **Encapsular em um único módulo com contrato comentado** (Ousterhout, cap. 5 e cap. 15).
- **Checklist de Gate (antes de publicar a interface de um módulo):**
  1. O caso comum funciona com defaults sensatos e no máximo 2–3 parâmetros?
  2. Casos especiais e exceções triviais foram absorvidos pela semântica ou agregados em borda única?
  3. A fronteira passa no *Deletion Test* e separa propósito geral de regra específica?
  4. Os comentários de interface foram escritos para explicar invariantes e decisões não óbvias?
- **Referências Canônicas (carregar apenas ao implementar código no Modo Construção):**
  - Leia [references/deep_module_example.ts](references/deep_module_example.ts) para um módulo profundo que define erros fora da existência.
  - Leia [references/module_deepening_seam.ts](references/module_deepening_seam.ts) para comparação Antes/Depois de *deepening* consolidando módulos rasos com vazamento de formato em um módulo profundo testável pela própria interface.

## Processo
### Modo Construção (Criar / Implementar / Refatorar)
1. **Leia** módulos consumidores, produtores e *hotspots* recentes (`git log --oneline`) para localizar duplicação de conhecimento, módulos rasos ou `try/catch` repetitivos.
2. **Planeje** aplicando *Design It Twice* na interface pública, escrevendo os comentários de contrato primeiro, aplicando o *Deletion Test*, puxando complexidade para dentro e definindo erros fora da existência.
3. **Implemente** o módulo profundo mantendo o caminho crítico enxuto e código óbvio sem parâmetros ou variáveis *pass-through* (carregue `references/` se útil).
4. **Valide** testando pela interface pública do módulo, medindo eventuais trechos críticos alterados e confirmando redução de complexidade nos clientes; registre critérios N/A com justificativa.

### Modo Auditoria (Somente Leitura)
1. **Leia** *hotspots* do histórico, interfaces públicas, classes utilitárias, camadas e blocos de tratamento de erro sem alterar arquivos.
2. **Audite** os sinais de alerta: *shallow modules*, falha no *Deletion Test*, *information leakage*, *temporal decomposition*, *pass-through methods*, *conjoined methods*, mistura geral/específico e excesso de exceções.
3. **Escreva** o relatório em `.arc_forge_reports/kb-module-design.md` com o checklist preenchido e propostas de consolidação priorizadas por impacto, incluindo ao final (no arquivo e na resposta ao usuário) a tabela de totais (`Crítico | Alto | Médio | Baixo | Total de Pontos`).

## Checklist de avaliação
- [ ] Módulos centrais são profundos: interfaces concisas encapsulam lógica substantiva e passam no *Deletion Test* (Ousterhout, cap. 4 e cap. 9; `improve-codebase-architecture`).
- [ ] Não há vazamento de informação nem mistura de mecanismos de propósito geral com regras específicas no mesmo módulo (Ousterhout, cap. 5, cap. 6 e cap. 9).
- [ ] Camadas adjacentes oferecem abstrações distintas, sem *pass-through methods/variables* nem *conjoined methods* (Ousterhout, cap. 7 e cap. 18).
- [ ] Configurações possuem defaults inteligentes e código segue convenções consistentes e óbvias (Ousterhout, cap. 8, cap. 17 e cap. 18).
- [ ] Decomposição segue conceitos e dados ocultos, não ordem cronológica (*temporal decomposition*) (Ousterhout, cap. 5).
- [ ] Exceções triviais e casos especiais foram definidos fora da existência, mascarados ou agregados na borda (Ousterhout, cap. 10).
- [ ] Refatorações priorizam áreas de alto churn/atrito real e evitam abstrações especulativas para 1 único consumidor (`improve-codebase-architecture`).
- [ ] Comentários de interface explicam contratos, invariantes e decisões não óbvias e permanecem atualizados junto ao código (Ousterhout, cap. 13, cap. 15 e cap. 16).

## Anti-padrões
- **Shallow Module & Conjoined Methods:** *Em vez disso:* agrupe responsabilidades coesas em um módulo profundo legível isoladamente. *Detectar:* classes/funções cuja assinatura supera a lógica útil, métodos que não se entendem separados ou que falham no *Deletion Test* (Ousterhout, cap. 4, cap. 9 e cap. 18).
- **Decomposição Temporal & Mistura Geral/Específico:** *Em vez disso:* organize módulos pelo conhecimento oculto e separe infraestrutura genérica de regras de caso de uso. *Detectar:* `ReadConfig`/`WriteConfig` separados conhecendo o mesmo formato ou classe genérica cheia de `if (featureX)` (Ousterhout, cap. 5 e cap. 9).
- **Pass-Through Method / Variable:** *Em vez disso:* acesse o serviço inferior diretamente ou consolide as camadas. *Detectar:* métodos que apenas repassam argumentos idênticos sem transformação (Ousterhout, cap. 7).
- **Programação Tática Contínua:** *Em vez disso:* invista continuamente em design estratégico a cada entrega nos módulos ativos. *Detectar:* remendos acumulados e comentários desatualizados por pressa local (Ousterhout, cap. 3 e cap. 16).
