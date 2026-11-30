---
name: kb-design-patterns
description: Selecione e implemente padrões de projeto GoF (criacionais, estruturais e comportamentais) privilegiando composição caixa-preta sobre herança e encapsulamento do que varia. Ative ao projetar extensibilidade de objetos, criar Facades sobre subsistemas ou auditar abuso de herança e padrões sem justificativa (design patterns, GoF, facade, factory, builder, strategy, adapter, decorator, proxy, composite, bridge, chain of responsibility, command, mediator, state, observer, template method, composition). Guia a geração de código ou grava relatório de auditoria (somente leitura) em .arc_forge_reports/.
license: MIT
metadata:
  author: "Richard"
  source: "Design Patterns: Elements of Reusable Object-Oriented Software, Gamma, Helm, Johnson & Vlissides, 1995"
  category: "design-patterns"
  mode: "dual-build-and-audit"
---

# Padrões de Projeto Orientados a Objetos (GoF)

## Quando usar
- **Modo Construção:** Ative ao encapsular algoritmos variáveis, desacoplar criação de objetos, simplificar subsistemas complexos com *Facade*, adaptar interfaces incompatíveis, montar pipelines (*Chain of Responsibility* / *Command*) ou compor responsabilidades em runtime.
- **Modo Auditoria (Somente Leitura):** Ative ao revisar hierarquias profundas de herança, `switch/if` crescentes por tipo, malhas N×N entre componentes, Singletons globais ou *over-engineering* de padrões, gravando em `.arc_forge_reports/kb-design-patterns.md`.
- **NÃO use** para fronteiras arquiteturais entre camadas (`kb-clean-architecture`), estilos distribuídos (`kb-architecture-styles`), padrões web/persistência corporativa (`kb-enterprise-patterns`) ou módulos profundos (`kb-module-design`).

## Princípios e Fundamentos
1. **Dependência de abstrações em vez de implementações:** Declare variáveis, retornos e parâmetros usando interfaces ou tipos abstratos para desacoplar clientes das classes concretas (Gamma et al., cap. 1).
2. **Composição caixa-preta sobre herança caixa-branca:** Composição preserva o encapsulamento dos objetos colaboradores e permite troca dinâmica em runtime sem expor detalhes da superclasse nem causar explosão combinatória de subclasses (Gamma et al., cap. 1).
3. **Escolha o padrão pela causa concreta de redesenho:** Identifique o que força alterações frequentes no código — classe concreta na instanciação, operação específica, algoritmo mutável, plataforma/API incompatível ou acoplamento entre colaboradores — e encapsule exatamente esse eixo de variação (Gamma et al., cap. 1).
4. **Desacoplamento na instanciação (Criacionais):** Quando clientes não devem conhecer tipos concretos nem passos complexos de montagem, isole a criação em *Factory Method*, *Abstract Factory*, *Builder* ou *Prototype* (Gamma et al., cap. 3).
5. **Composição e proteção de fronteiras (Estruturais):** Use *Facade* para unificar chamadas a um subsistema complexo, *Adapter* para traduzir interfaces incompatíveis, *Bridge* para variar abstração e implementação de forma independente, *Composite* para tratar folhas e grupos uniformemente, *Decorator* para anexar comportamentos combináveis e *Proxy* para controlar acesso ou carregamento (Gamma et al., cap. 4).
6. **Delegação de fluxo e comportamento (Comportamentais):** Substitua cadeias rígidas de `if/switch` e acoplamentos diretos por *Strategy*, *State*, *Template Method*, *Command*, *Chain of Responsibility*, *Mediator* ou *Observer* (Gamma et al., cap. 5).
7. **Composição em nível de arquitetura:** Estruturas clássicas como Smalltalk MVC combinam múltiplos padrões em conjunto: *Observer* para notificação de estado, *Composite* para hierarquias de visualização e *Strategy* para delegação de entrada ao controlador (Gamma et al., cap. 1).
8. ⚠️ **Pragmatismo em linguagens modernas:** *Singleton* (Gamma et al., cap. 3) introduz estado global oculto e dificulta testes; prefira injeção de dependência. Da mesma forma, funções de primeira classe, *closures*, iteradores nativos, cópia imutável e *unions* discriminadas substituem com vantagem *Strategy*, *Command*, *Iterator*, *Memento* ou *Visitor* cerimoniais quando não há estado/ciclo de vida rico.

## Padrões e Blueprints de Construção
- **Blueprint de Facade (Simplificação de Subsistema):**
  1. Identifique o conjunto de classes internas do subsistema que clientes chamam em sequência repetitiva.
  2. Crie uma classe `Facade` de alto nível expondo poucas operações orientadas à intenção do cliente.
  3. Delegue internamente para as classes do subsistema sem impedir que clientes avançados acessem o subsistema diretamente quando precisarem (Gamma et al., cap. 4).
- **Mapeamento Problema → Padrão:**
  - Subclasse precisa decidir qual produto instanciar → **Factory Method** (Gamma et al., cap. 3).
  - Família de objetos relacionados que variam juntos → **Abstract Factory** (Gamma et al., cap. 3).
  - Construção passo a passo com validação de invariantes → **Builder** (Gamma et al., cap. 3).
  - Subsistema com muitas classes e ordem rígida de chamada → **Facade** (Gamma et al., cap. 4).
  - Interface legada ou de terceiros incompatível → **Adapter** (Gamma et al., cap. 4).
  - Abstração e implementação/plataforma evoluem em eixos distintos → **Bridge** (Gamma et al., cap. 4).
  - Árvore hierárquica tratada de modo uniforme (item e grupo) → **Composite** (Gamma et al., cap. 4).
  - Responsabilidades combináveis em runtime (log, métrica, retry) → **Decorator** (Gamma et al., cap. 4).
  - Adiar carga custosa (*lazy loading*) ou controlar acesso/cache → **Proxy** (Gamma et al., cap. 4).
  - Algoritmos intercambiáveis vs. esqueleto fixo com passos variáveis → **Strategy** (composição) / **Template Method** (herança) (Gamma et al., cap. 5).
  - Comportamento muda conforme estado interno de ciclo de vida → **State** (Gamma et al., cap. 5).
  - Sequência de filtros/validadores com curto-circuito opcional → **Chain of Responsibility** (Gamma et al., cap. 5).
  - Operação encapsulada para fila, histórico, auditoria ou *undo* → **Command** (Gamma et al., cap. 5).
  - Objetos acoplados em malha N×N → **Mediator** centralizando interação (Gamma et al., cap. 5).
  - Notificar múltiplos interessados sem acoplamento direto → **Observer** (Gamma et al., cap. 5).
- **Checklist de Gate (antes de introduzir um padrão GoF):**
  1. Existe variação real hoje (ou subsistema complexo real para *Facade*), e não especulação?
  2. Uma função simples, *union* discriminada ou recurso nativo da linguagem resolve com menos indireção?
  3. O padrão reduz o acoplamento líquido do cliente?
- **Referências Canônicas (carregar apenas ao implementar código no Modo Construção):**
  - Leia [references/gof_composition_patterns.ts](references/gof_composition_patterns.ts) para exemplos de *Strategy*, *Decorator*, *Virtual Proxy* e *Composite* em domínio de aplicação.
  - Leia [references/facade_example.ts](references/facade_example.ts) para o blueprint de *Facade* encapsulando um subsistema de múltiplos passos.
  - Leia [references/gof_creational_and_state.ts](references/gof_creational_and_state.ts) para blueprints de *Builder* com validação de invariantes, *Adapter* de SDK externo, *State* explícito e *Observer* tipado com `unsubscribe`.

## Processo
### Modo Construção (Criar / Implementar / Refatorar)
1. **Leia** as classes envolvidas, pontos de variação frequente e testes existentes no módulo alvo.
2. **Planeje** identificando a causa concreta de redesenho ou subsistema a encapsular, optando por composição caixa-preta antes de herança.
3. **Implemente** a interface mínima e os objetos colaboradores (carregue `references/` se precisar de blueprint), mantendo testes verdes.
4. **Valide** confirmando que novos comportamentos/clientes funcionam sem alterar código existente; registre critérios N/A com justificativa.

### Modo Auditoria (Somente Leitura)
1. **Leia** hierarquias de herança, fábricas, condicionais por tipo e usos de padrões GoF sem alterar arquivos.
2. **Audite** cada item do Checklist de avaliação, sinalizando ausência de encapsulamento e *over-engineering*.
3. **Escreva** o relatório em `.arc_forge_reports/kb-design-patterns.md` com o checklist preenchido e plano de refatoração, incluindo ao final (no arquivo e na resposta ao usuário) a tabela de totais (`Crítico | Alto | Médio | Baixo | Total de Pontos`).

## Checklist de avaliação
- [ ] Clientes dependem de interfaces/contratos estáveis em vez de classes concretas quando há variação real (Gamma et al., cap. 1).
- [ ] Composição caixa-preta de objetos é usada no lugar de hierarquias profundas (> 3 níveis) para combinar comportamentos (Gamma et al., cap. 1).
- [ ] Subsistemas complexos expõem uma *Facade* de alto nível em vez de obrigar cada cliente a orquestrar 4+ classes internas (Gamma et al., cap. 4).
- [ ] *Adapter*, *Bridge*, *Composite*, *Decorator* e *Proxy* preservam a semântica do contrato sem vazar detalhes internos (Gamma et al., cap. 4).
- [ ] Cadeias crescentes de `if/switch` ou acoplamentos N×N usam *Strategy*, *State*, *Chain of Responsibility*, *Command* ou *Mediator* quando justificado (Gamma et al., cap. 5).
- [ ] Não há uso de *Singleton* global mutável bloqueando testes unitários ou injeção de dependência (Gamma et al., cap. 3).

## Anti-padrões
- **Patternitis (Padrão por Dogma):** *Em vez disso:* comece direto e introduza o padrão na segunda variação real. *Detectar:* `AbstractFactory`, `Visitor` ou `Strategy` com implementação única e sem variação prevista (Gamma et al., cap. 1).
- **God Facade (Fachada que vira Regra de Negócio):** *Em vez disso:* mantenha a *Facade* delegando ao subsistema sem concentrar lógica de domínio nela. *Detectar:* `Facade` com centenas de linhas de condicionais de negócio duplicando regras internas (Gamma et al., cap. 4).
- **Explosão de Subclasses por Herança:** *Em vez disso:* extraia eixos ortogonais via *Decorator*, *Bridge* ou *Strategy*. *Detectar:* classes como `AuditedCachedRetryingClient` combinando múltiplos traços por herança múltipla/cadeia (Gamma et al., cap. 1 e cap. 4).
- **Singleton como Variável Global:** *Em vez disso:* injete a dependência pelo construtor a partir do ponto de composição. *Detectar:* chamadas estáticas `Service.getInstance()` espalhadas pelo domínio (Gamma et al., cap. 3).
