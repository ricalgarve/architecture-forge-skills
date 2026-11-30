---
name: kb-clean-architecture
description: Estruture fronteiras arquiteturais (Clean, Hexagonal/Ports & Adapters e Onion Architecture), isole regras de negócio de frameworks/bancos/UI e controle a direção das dependências no código. Ative ao projetar camadas concêntricas, inverter dependências ou auditar violações da Dependency Rule, acoplamento de componentes e fronteira de testes (clean architecture, onion architecture, hexagonal, ports and adapters, dependency rule, boundaries, facade, entities, use cases, humble object, main component, test boundary, REP, CCP, CRP, ADP, SDP, SAP). Guia a geração de código ou grava relatório de auditoria (somente leitura) em .arc_forge_reports/.
license: MIT
metadata:
  author: "Richard"
  source: "Clean Architecture, Robert C. Martin, 2017"
  category: "architecture"
  mode: "dual-build-and-audit"
---

# Arquitetura Limpa, Onion e Fronteiras de Dependência

## Quando usar
- **Modo Construção:** Ative ao estruturar um projeto em anéis concêntricos (Clean, Hexagonal/Ports & Adapters ou Onion Architecture), isolar banco de dados/UI/frameworks, organizar pacotes por componente com visibilidade restrita, definir a fronteira de testes ou extrair fronteiras parciais (*Facade*).
- **Modo Auditoria (Somente Leitura):** Ative ao revisar imports entre camadas, detectar vazamento de frameworks no domínio, ciclos entre componentes, testes frágeis acoplados à UI ou acoplamento prematuro, gravando em `.arc_forge_reports/kb-clean-architecture.md`.
- **NÃO use** para escolher padrões GoF pontuais (`kb-design-patterns`), estilos distribuídos (`kb-architecture-styles`), contratos HTTP/OpenAPI (`kb-api-contracts`), fronteiras de confiança/AuthZ (`kb-security-by-design`), composição de componentes React (`kb-frontend-architecture`) ou higiene de funções (`kb-clean-code-craft`).

## Princípios e Fundamentos
1. **Regra da Dependência (Dependency Rule):** Dependências de código-fonte (`import`, `using`, `require`) apontam exclusivamente para dentro, das camadas externas (mecanismos) para as internas (políticas de alto nível); círculos internos nunca mencionam nomes dos externos (Martin, cap. 22).
2. **Adiar decisões de detalhes (Banco, Web, UI e Frameworks):** Mecanismos de persistência, entrega HTTP, interface gráfica e frameworks terceiros são detalhes periféricos; mantenha-os atrás de abstrações sem herdar entidades de classes de framework para preservar opções abertas (Martin, cap. 15, cap. 30, cap. 31 e cap. 32).
3. **Arquitetura que revela intenção e SRP por ator:** A organização de diretórios de topo deve expressar o domínio e os casos de uso, não o framework; separe módulos que mudam por demandas de atores organizacionais distintos para evitar colisões e acoplamento acidental (Martin, cap. 7 e cap. 21).
4. **Política, Nível e Modos de Desacoplamento:** Camadas de I/O de baixo nível dependem das políticas de alto nível; comece desacoplando no código-fonte (mantendo a opção de evoluir para componentes implantáveis ou serviços se necessário), lembrando que dividir em serviços de rede sem isolar tipos compartilhados mantém o acoplamento (Martin, cap. 16, cap. 18, cap. 19 e cap. 27).
5. **Tríade de Coesão de Componentes (REP, CCP e CRP):** Agrupe em um componente o que é versionado/reutilizado em conjunto (**REP**) e o que muda pelos mesmos motivos (**CCP**), evitando forçar dependentes a carregar bibliotecas ou classes não utilizadas em pacotes genéricos inflados (**CRP**) (Martin, cap. 13).
6. **Grafo Acíclico, Estabilidade e Abstração (ADP, SDP e SAP):** O grafo de dependências entre componentes deve formar um DAG sem ciclos (quebrados via DIP ou extração de módulo comum), dependendo sempre na direção da estabilidade e tornando componentes estáveis suficientemente abstratos para extensão (Martin, cap. 14).
7. **Fronteira de Testes (*Test Boundary*) e `Main` como detalhe externo:** Trate a suíte de testes como componente externo que entra por uma API estável de casos de uso (evitando testes frágeis acoplados à UI), e concentre instanciação concreta e wiring exclusivamente no componente `Main` (Martin, cap. 26 e cap. 28).
8. **Empacotamento por Componente com encapsulamento real:** Prefira organizar código por componentes coesos que ocultam implementações concretas atrás de interfaces públicas em vez de expor classes internas de repositório/serviço para qualquer camada (Martin, cap. 34).
9. ⚠️ **Fronteiras completas têm custo real (over-engineering):** Criar interfaces polimórficas e DTOs em cada fronteira para CRUDs simples gera complexidade acidental; prefira *Partial Boundaries* (como *Facade* ou fronteira unidimensional) até atingir o ponto em que o custo de ignorar a fronteira supera o de mantê-la (Martin, cap. 24 e cap. 25).

## Padrões e Blueprints de Construção
- **Blueprint Concêntrico (Clean / Onion / Hexagonal — Ports & Adapters):**
  - *Nota de equivalência:* Clean Architecture integra Hexagonal (Ports & Adapters) e Onion sob a mesma *Dependency Rule* (Martin, cap. 22 e cap. 34).
  1. **Núcleo — Entities:** Regras críticas de negócio puras e independentes da aplicação, sem imports de ORM, HTTP ou framework (Martin, cap. 20 e cap. 22).
  2. **Anel de Aplicação — Use Cases:** Orquestra regras específicas da aplicação; define *Ports* (entrada/saída/repositórios) e trafega *Request/Response Models* planos sem vazar referências de `Entities` ou `ORM` (Martin, cap. 20 e cap. 22).
  3. **Anel de Adaptadores — Interface Adapters:** Controllers, Presenters e Gateways/Repositórios concretos que traduzem HTTP/SQL para modelos de entrada/saída do núcleo (Martin, cap. 22 e cap. 23).
  4. **Anel Externo — Frameworks, Drivers & Main:** Web server, banco de dados, filas, UI e o *composition root* (`Main`) (Martin, cap. 22, cap. 26 e cap. 34).
- **Humble Object para Testabilidade:** Separe lógica testável (Presenter, Use Case) de código difícil de testar (View, ORM, driver de rede), deixando o objeto humilde sem condicionais de negócio (Martin, cap. 23).
- **Mapeamento Problema → Padrão:**
  - Domínio importa SDK do banco ou herda de classe do ORM/framework → **Port (Gateway/Repository Interface) + Adapter** (Martin, cap. 22, cap. 32 e cap. 34).
  - Lógica de formatação acoplada à UI/template → **Presenter + View (Humble Object)** (Martin, cap. 23).
  - Testes quebrando a cada ajuste visual de tela → **Test Boundary exercitando Use Cases / API de Teste** (Martin, cap. 28).
  - Fronteira completa cara demais para o estágio atual → **Partial Boundary via Facade** (Martin, cap. 24).
  - Ciclo de imports entre módulos/pacotes → **Quebra de ciclo via DIP ou extração de módulo comum** (Martin, cap. 14).
- **Checklist de Gate (antes de codificar novas camadas):**
  1. Quais atores/eixos de mudança justificam a fronteira?
  2. Os dados que cruzam a fronteira são *Request/Response Models* planos (sem entidades de ORM nem referências de UI)?
  3. O núcleo de negócio e os Use Cases rodam em testes unitários em memória sem banco, UI ou servidor HTTP?
- **Referência Canônica (carregar apenas ao implementar código no Modo Construção):** Leia [references/clean_onion_boundary.ts](references/clean_onion_boundary.ts) para um blueprint em anéis concêntricos (Clean/Onion/Hexagonal) com *Ports & Adapters*, *Request/Response Models* planos, encapsulamento de componente e *Composition Root*.

## Processo
### Modo Construção (Criar / Implementar / Refatorar)
1. **Leia** a árvore de diretórios, manifesto de dependências e o ponto de entrada (`Main`) para identificar camadas, atores e vazamentos.
2. **Planeje** os anéis (Entities, Use Cases/Ports, Adapters, Main), separando *Request/Response Models*, definindo visibilidade de pacotes e escolhendo fronteira completa vs. *Partial Boundary* (*Facade*).
3. **Implemente** o núcleo primeiro com Ports e modelos planos; crie os Adapters externos e faça o wiring no `Main` (carregue `references/` se precisar).
4. **Valide** rodando os testes pela fronteira dos Use Cases sem infraestrutura e conferindo a direção dos imports; registre critérios N/A com justificativa.

### Modo Auditoria (Somente Leitura)
1. **Leia** diretórios, imports entre módulos, camadas de domínio, testes e `Main` sem alterar arquivos.
2. **Audite** cada item do Checklist de avaliação, listando caminho de arquivo, import infrator e severidade.
3. **Escreva** o relatório em `.arc_forge_reports/kb-clean-architecture.md` com o checklist preenchido e recomendações priorizadas, incluindo ao final (no arquivo e na resposta ao usuário) a tabela de totais (`Crítico | Alto | Médio | Baixo | Total de Pontos`).

## Checklist de avaliação
- [ ] Nenhum arquivo em `Entities` ou `Use Cases` importa frameworks web, ORMs, drivers de banco ou UI, nem herda de classes do framework (Martin, cap. 22 e cap. 32).
- [ ] A estrutura de pastas de topo reflete o domínio e casos de uso, separando responsabilidades por atores organizacionais (Martin, cap. 7 e cap. 21).
- [ ] Dados que cruzam fronteiras são *Request/Response Models* planos, sem vazar modelos de ORM ou referências diretas de `Entities` à borda externa (Martin, cap. 20 e cap. 22).
- [ ] Não existem dependências cíclicas entre componentes/pacotes no grafo de imports nem pacotes `common` violando CRP (Martin, cap. 13 e cap. 14).
- [ ] Objetos de borda (Views, Controllers, Gateways) seguem *Humble Object*, sem lógica de negócio, e módulos internos restringem visibilidade concreta (Martin, cap. 23 e cap. 34).
- [ ] Instanciação concreta e wiring estão isolados no componente `Main` / *Composition Root* (Martin, cap. 26).
- [ ] Regras de negócio rodam em testes pela *Test Boundary* (Use Cases/API estável) sem acoplamento à UI ou banco de dados (Martin, cap. 23 e cap. 28).

## Anti-padrões
- **Dependência Invertida pelo Framework:** *Em vez disso:* trate o framework como plugin na camada externa, isolado por Adapters. *Detectar:* decorators/anotações de ORM, HTTP ou herança de `BaseModel`/`ActiveRecord` dentro de Entities e Use Cases (Martin, cap. 22 e cap. 32).
- **Vazamento de Modelo de Banco ou Entity na Borda:** *Em vez disso:* converta registros para Entities dentro do Adapter/Gateway e exponha *Response Models* planos. *Detectar:* Use Cases manipulando `ResultSet`/`QueryBuilder` ou Controllers recebendo objetos de entidade mutáveis (Martin, cap. 20, cap. 22 e cap. 23).
- **Ciclo de Dependências & Pacote-Depósito (Violação de ADP/CRP):** *Em vez disso:* inverta arestas com interface (DIP) e divida módulos `shared/utils` por consumidores reais. *Detectar:* módulo A importa B e B importa A, ou alteração em helper de UI força rebuild do domínio (Martin, cap. 13 e cap. 14).
- **Fronteira Especulativa (Over-Engineering):** *Em vez disso:* use *Partial Boundary (Facade)* até haver evidência real de variação independente. *Detectar:* dezenas de interfaces com implementação única e mappers 1:1 sem regra de negócio (Martin, cap. 24 e cap. 25).
