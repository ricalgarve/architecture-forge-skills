---
name: kb-enterprise-patterns
description: Estruture lógica de domínio, acesso a dados, apresentação web (MVC, Page/Front/Application Controller), Value Objects/Money, Repository/Query Object, fronteiras remotas (Remote Facade + DTO) e concorrência em aplicações corporativas. Ative ao escolher Transaction Script vs. Domain Model, desenhar MVC/Data Mapper/Repository ou auditar acoplamento entre domínio, SQL e UI (enterprise patterns, PoEAA, DDD, bounded context, MVC, model view controller, front controller, page controller, remote facade, domain model, transaction script, service layer, data mapper, repository, unit of work, value object, money, special case, DTO). Guia a geração de código ou grava relatório de auditoria (somente leitura) em .arc_forge_reports/.
license: MIT
metadata:
  author: "Richard"
  source: "Patterns of Enterprise Application Architecture, Martin Fowler, 2002; Domain-Driven Design, Eric Evans, 2003"
  category: "enterprise-architecture"
  mode: "dual-build-and-audit"
---

# Padrões de Arquitetura de Aplicações Corporativas (PoEAA & DDD)

## Quando usar
- **Modo Construção:** Ative ao organizar as três camadas corporativas (Apresentação, Domínio e Fonte de Dados), modelar lógica de domínio (*Transaction Script*, *Domain Model* rico em *Bounded Context*, *Value Objects*/*Money*, *Special Case*), estruturar apresentação Web com **MVC**, criar *Service Layer*, *Data Mapper*/*Repository*, *Remote Facade + DTO*, gestão de estado de sessão ou controle de concorrência offline.
- **Modo Auditoria (Somente Leitura):** Ative ao revisar SQL em controllers/views, modelos anêmicos ou sobre-engenheirados, aritmética monetária com ponto flutuante, N+1 / *Lazy Load* descontrolado, estado de sessão preso em memória de servidor sem necessidade ou chamadas remotas granulares demais, gravando em `.arc_forge_reports/kb-enterprise-patterns.md`.
- **NÃO use** para definir a Regra da Dependência e anéis concêntricos (`kb-clean-architecture`), contratos HTTP/OpenAPI/paginação (`kb-api-contracts`), estilos distribuídos (`kb-architecture-styles`) ou decompor bancos em microsserviços (`kb-distributed-tradeoffs`).

## Princípios e Fundamentos
1. **Separação nas três camadas corporativas:** Mantenha fronteiras claras entre Apresentação (UI/HTTP), Domínio (regras do negócio) e Fonte de Dados (persistência e integrações), permitindo que o domínio permaneça independente da forma de entrega (Fowler, cap. 1).
2. **Combine o padrão de domínio à complexidade real:** Use *Transaction Script* para fluxos procedurais simples e *Domain Model* com linguagem ubíqua dentro de um *Bounded Context* quando regras forem ricas e interdependentes; nunca pague o custo de *Domain Model* para CRUD trivial (Fowler, cap. 2 e cap. 9; Evans, cap. 1 e cap. 14).
3. **Service Layer delimita a fronteira da aplicação:** Estabeleça uma camada fina de serviços para definir operações disponíveis, coordenar transações e manter regras dentro do *Domain Model* (Fowler, cap. 9).
4. **Separe persistência do domínio e expresse consultas na língua do negócio:** *Active Record* atende bem mapeamentos 1:1 simples; quando objetos e tabelas divergem, use *Data Mapper* (cap. 10), e adicione *Repository* com *Query Object* (cap. 13) + *Separated Interface* (cap. 18) para consultar coleções sem vazar SQL ao domínio (Fowler, cap. 10, cap. 13 e cap. 18).
5. **Preserve identidade e coordene gravações:** Use *Identity Map* (1 instância por registro na transação) e *Unit of Work* para gravar alterações em lote de forma atômica, vigiando o risco de N+1 em *Lazy Load* (Fowler, cap. 11).
6. **Fronteiras remotas grossas e estado sem afinidade de servidor:** Evite chamadas remotas granulares sobre objetos de domínio; agrupe operações e dados em *Remote Facade* + *DTO* para reduzir idas pela rede (cap. 7 e cap. 15) e prefira requisições *stateless* — ou escolha explicitamente entre *Client*, *Server* ou *Database Session State* conforme escala e consistência (Fowler, cap. 6 e cap. 17).
7. **Controle concorrência offline explicitamente:** Em fluxos que cruzam múltiplas requisições, use *Optimistic Offline Lock* (`version`) por padrão e *Pessimistic Offline Lock* apenas quando conflitos forem frequentes e custosos (Fowler, cap. 5 e cap. 16).
8. **Modelagem base rigorosa (Value Object, Money, Special Case e MVC):** Modele valores monetários com *Money* (inteiro em unidades mínimas + moeda + alocação determinística, jamais ponto flutuante), use *Special Case* no lugar de checagens repetidas de nulo, isole externos com *Gateway* + *Service Stub* em testes, e mantenha **MVC** limpo com *Model* alheio à Web (Fowler, cap. 4, cap. 14 e cap. 18).
9. ⚠️ **Apresentação server-side clássica e SOAP/XML:** *Transform View* em XSLT, *Two Step View* em XML e SOAP (Fowler, cap. 14 e cap. 15) deram lugar a APIs JSON/REST, GraphQL e SPAs/SSR modernos; aplique o princípio subjacente (separação MVC, contrato explícito e fronteira grossa), não a tecnologia de 2002.

## Padrões e Blueprints de Construção
- **Blueprint de Apresentação Web — MVC (Model-View-Controller):**
  1. **Model:** Objetos de domínio (*Domain Model* ou *Transaction Script*) sem nenhuma dependência de HTTP, request/response ou HTML.
  2. **Controller:** Interpreta parâmetros HTTP, delega processamento ao *Model* (via *Service Layer*) e seleciona a *View* de resposta. Escolha *Page Controller* (1 handler por rota/página) para apps simples, *Front Controller* (ponto único para auth/logging/roteamento) para políticas transversais e *Application Controller* para fluxos de navegação complexos (Fowler, cap. 14).
  3. **View:** Renderiza os dados fornecidos (*Template View* ou *Transform View*) usando helpers finos, mantendo lógica condicional de negócio fora do template (Fowler, cap. 4 e cap. 14).
- **Mapeamento Problema → Padrão:**
  - Lógica simples e linear por caso de uso → **Transaction Script + Table Data Gateway** (Fowler, cap. 9 e cap. 10).
  - Lógica rica com invariantes complexas → **Domain Model + Service Layer + Data Mapper / Repository** (Fowler, cap. 9, cap. 10 e cap. 13).
  - Valores monetários sujeitos a erro de arredondamento → **Value Object `Money` (centavos inteiros + moeda)** (Fowler, cap. 18).
  - Domínio cheio de `if (cliente === null)` → **Special Case** (ex.: `GuestCustomer`) (Fowler, cap. 18).
  - Múltiplas atualizações na mesma transação → **Unit of Work + Identity Map** (Fowler, cap. 11).
  - API remota com dezenas de chamadas finas → **Remote Facade + DTO** (Fowler, cap. 15).
  - Edição concorrente do mesmo registro → **Optimistic Offline Lock (`version`)** (Fowler, cap. 16).
  - Integração externa atrasando testes unitários → **Gateway + Separated Interface + Service Stub** (Fowler, cap. 18).
- **Checklist de Gate (antes de codificar domínio/web/dados):**
  1. A complexidade das regras justifica *Domain Model + Data Mapper/Repository*?
  2. Controllers e Views estão livres de SQL e regras de negócio (MVC limpo)?
  3. Fronteiras remotas usam DTOs grossos, valores financeiros usam `Money` e escritas concorrentes checam `version`?
- **Referência Canônica (carregar apenas ao implementar código no Modo Construção):** Leia [references/data_mapper_uow.ts](references/data_mapper_uow.ts) para *Value Object `Money`*, *Data Mapper* (*Separated Interface*) + *Optimistic Offline Lock*, e [references/mvc_web_blueprint.ts](references/mvc_web_blueprint.ts) para o blueprint de **MVC** com *Controller* fino e *View* desacoplada.

## Processo
### Modo Construção (Criar / Implementar / Refatorar)
1. **Leia** modelos de domínio, repositórios/ORMs, controllers, views e tratamento de sessão existentes.
2. **Planeje** escolhendo padrão de domínio, estratégia de MVC (*Page/Front Controller*), persistência, *Value Objects* (`Money`) e concorrência.
3. **Implemente** confinando SQL a Gateways/Mappers/Repositories, regras ao Model e coordenação HTTP aos Controllers (carregue `references/` se útil).
4. **Valide** testando Model sem camada Web (usando *Service Stub* em integrações), checando concorrência otimista, aritmética exata e ausência de N+1; registre N/A com justificativa.

### Modo Auditoria (Somente Leitura)
1. **Leia** domínio, acesso a dados, controllers, views, gestão de sessão e endpoints remotos sem alterar arquivos.
2. **Audite** cada item do Checklist de avaliação, detectando vazamento de SQL/negócio em controllers, uso de float em dinheiro e desalinhamento de padrão.
3. **Escreva** o relatório em `.arc_forge_reports/kb-enterprise-patterns.md` com o checklist preenchido e recomendações, incluindo ao final (no arquivo e na resposta ao usuário) a tabela de totais (`Crítico | Alto | Médio | Baixo | Total de Pontos`).

## Checklist de avaliação
- [ ] O padrão de domínio (*Transaction Script*, *Active Record* ou *Domain Model*) é proporcional à complexidade real (Fowler, cap. 2 e cap. 9).
- [ ] No MVC, o *Model* não importa nada da camada Web, e *Controllers/Views* não contêm regras de negócio nem SQL (Fowler, cap. 4 e cap. 14).
- [ ] Comandos SQL e mapeamento relacional estão isolados em Gateways, *Data Mappers* ou *Repositories* atrás de *Separated Interface* (Fowler, cap. 10, cap. 13 e cap. 18).
- [ ] Cálculos financeiros usam *Value Object* (`Money` em inteiros + moeda), nunca `float`/`number` binário solto (Fowler, cap. 18).
- [ ] Fronteiras remotas usam *Remote Facade* + *DTO* de grão grosso, e sessões evitam estado preso em memória sem estratégia explícita (Fowler, cap. 6, cap. 7, cap. 15 e cap. 17).
- [ ] Alterações concorrentes críticas usam *Optimistic* ou *Pessimistic Offline Lock* e *Lazy Load* não gera N+1 (Fowler, cap. 11 e cap. 16).

## Anti-padrões
- **Fat Controller / SQL na View (MVC Quebrado):** *Em vez disso:* mova queries para *Data Mapper/Repository* e regras para o *Model*, mantendo Controller fino. *Detectar:* SQL, validações complexas ou cálculos financeiros dentro de handlers HTTP ou templates (Fowler, cap. 10 e cap. 14).
- **Float para Dinheiro:** *Em vez disso:* adote o padrão *Money* (inteiro em unidade mínima + moeda + regra explícita de alocação). *Detectar:* `price: float` ou `total * 0.1` sem arredondamento/unidade inteira (Fowler, cap. 18).
- **Chatty Remote Interface:** *Em vez disso:* agregue payloads em *DTO* via *Remote Facade*. *Detectar:* cliente fazendo 5+ chamadas HTTP/RPC sequenciais para uma operação (Fowler, cap. 7 e cap. 15).
- **Lost Update (Sobrescrita Silenciosa):** *Em vez disso:* valide `WHERE id = ? AND version = ?` (*Optimistic Offline Lock*). *Detectar:* `UPDATE` sobrescrevendo toda a linha sem checar versão (Fowler, cap. 16).
- **Domain Model Cerimonial para CRUD:** *Em vez disso:* adote *Transaction Script* ou *Active Record*. *Detectar:* entidades anêmicas com mappers e DTOs apenas copiando campos 1:1 (Fowler, cap. 2 e cap. 9).
