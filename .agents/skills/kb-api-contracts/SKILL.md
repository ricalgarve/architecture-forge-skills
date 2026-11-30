---
name: kb-api-contracts
description: Projete contratos de API HTTP/REST e GraphQL orientados a recursos, Contract-First (OpenAPI 3.1), erros padronizados RFC 9457 (Problem Details), paginação por cursor, idempotência, versionamento compatível e prevenção de N+1. Ative ao especificar endpoints, schemas de erro ou auditar APIs chatty, vazamento de stack traces e quebra de contrato (API design, REST, OpenAPI, Problem Details, RFC 9457, RFC 7807, cursor pagination, idempotency key, GraphQL, DataLoader, tolerant reader). Guia a geração de código/especificação ou grava relatório de auditoria (somente leitura) em .arc_forge_reports/.
license: MIT
metadata:
  author: "Richard"
  source: "Patterns of Enterprise Application Architecture, Martin Fowler, 2002; Building Microservices (2nd ed.), Sam Newman, 2021; consolidado com jeffallan/claude-skills (api-designer, graphql-architect — MIT)"
  category: "api-architecture"
  mode: "dual-build-and-audit"
---

# Contratos de API, Versionamento e Evolução Compatível

## Quando usar
- **Modo Construção:** Ative ao modelar APIs REST ou BFFs GraphQL, redigir especificações OpenAPI 3.1 (*Contract-First*), padronizar respostas de erro (RFC 9457 / RFC 7807), implementar paginação por cursor, mutações idempotentes ou políticas de versionamento e depreciação.
- **Modo Auditoria (Somente Leitura):** Ative ao revisar endpoints buscando verbos em URIs, formatos de erro inconsistentes, vazamento de detalhes internos, *offset* profundo sem limite, falta de `Idempotency-Key` em mutações críticas ou N+1 em resolvers, gravando em `.arc_forge_reports/kb-api-contracts.md`.
- **NÃO use** para fronteiras internas de domínio (`kb-clean-architecture`), *Remote Facade* no nível de aplicação (`kb-enterprise-patterns`) ou autenticação/autorização detalhada (`kb-security-by-design`).

## Princípios e Fundamentos
1. **Modelagem orientada a recursos e semântica HTTP fiel:** Nomeie URIs por substantivos no plural (`/orders/{id}/items`), nunca verbos (`/getOrder`), usando métodos (`GET` seguro, `PUT`/`DELETE` idempotentes, `POST` não-idempotente por padrão) e status codes precisos (`201`, `202`, `204`, `400`, `404`, `409`, `422`, `429`) (`api-designer`).
2. **Contract-First e DTOs desacoplados do banco:** Especifique o contrato público (OpenAPI 3.1 ou schema GraphQL) antes de acoplar clientes; exponha DTOs de contrato, jamais entidades cruas de ORM (Fowler, cap. 15; Newman, cap. 4).
3. **Erros padronizados com Problem Details (RFC 9457 / RFC 7807):** Retorne estrutura única (`type`, `title`, `status`, `detail`, `instance`, `errors[]`) com códigos acionáveis e zero *stack traces* ou nomes de tabelas SQL (`api-designer`).
4. **Paginação por Cursor/Keyset em coleções:** Toda listagem deve ser paginada com limite máximo explícito; prefira paginação por cursor opaco sobre `OFFSET` alto para estabilidade sob escritas concorrentes e desempenho `O(1)` (`api-designer`).
5. **Idempotência e concorrência condicional na borda:** Operações de criação/pagamento sob rede instável exigem cabeçalho `Idempotency-Key` com persistência de resultado; atualizações concorrentes devem suportar `ETag` / `If-Match` retornando `409` ou `412` (Fowler, cap. 16; Newman, cap. 4).
6. **Evolução sem quebra (Tolerant Reader & Expand-Contract):** Prefira mudanças aditivas opcionais e leitores tolerantes a campos desconhecidos; ao quebrar contrato, publique nova versão explícita com cabeçalhos `Deprecation` e `Sunset` e janela de migração (Newman, cap. 4 e cap. 5).
7. **BFF/GraphQL protegido contra N+1 e abuso:** Resolvers devem usar *DataLoader* por requisição para agrupar leituras em lote e impor limites de profundidade/complexidade de query (`graphql-architect`).
8. ⚠️ **Pragmatismo contra cerimônia:** HATEOAS completo em cada resposta ou GraphQL *federated* para um CRUD interno pequeno criam sobrecarga desnecessária; comece com REST JSON limpo, OpenAPI enxuto e evolua só sob demanda real.

## Padrões e Blueprints de Construção
- **Mapeamento Problema → Padrão:**
  - Clientes quebrando ao receber novo campo JSON → **Tolerant Reader + Mudanças Aditivas** (Newman, cap. 4).
  - Dupla cobrança por *retry* de rede no cliente → **`Idempotency-Key` + Registro Atômico** (`api-designer`).
  - Listagem degradando em páginas profundas (`OFFSET 50000`) → **Cursor / Keyset Pagination** (`api-designer`).
  - Cada endpoint devolvendo `{ error }`, `{ message }` ou `{ code }` diferente → **RFC 9457 `application/problem+json`** (`api-designer`).
  - GraphQL disparando centenas de queries por lista → **DataLoader com escopo por requisição + Query Depth Limit** (`graphql-architect`).
- **Checklist de Gate (antes de publicar ou alterar contrato):**
  1. As URIs usam substantivos e os status codes respeitam a semântica HTTP?
  2. Todos os erros retornam `application/problem+json` sem vazar internos?
  3. Coleções exigem paginação com teto máximo e mutações críticas tratam idempotência?
- **Referências Canônicas (carregar apenas ao implementar código no Modo Construção):**
  - Leia [references/openapi_problem_details.yaml](references/openapi_problem_details.yaml) para contrato OpenAPI 3.1 com paginação por cursor, `Idempotency-Key` e schema `ProblemDetails`.
  - Leia [references/api_pagination_idempotency.ts](references/api_pagination_idempotency.ts) para implementação de handler idempotente, cursor opaco validado e serializador RFC 9457.

## Processo
### Modo Construção (Criar / Implementar / Refatorar)
1. **Leia** rotas existentes, schemas OpenAPI/GraphQL, tratadores de erro e consumidores conhecidos.
2. **Planeje** recursos, envelope de paginação, códigos de erro `ProblemDetails`, idempotência e política de compatibilidade.
3. **Implemente** a especificação OpenAPI 3.1 / schema primeiro e depois os adaptadores HTTP/resolvers (carregue `references/` se útil).
4. **Valide** validando o spec, testando paginação, idempotência e respostas de erro; registre N/A com justificativa.

### Modo Auditoria (Somente Leitura)
1. **Leia** definições de rotas, schemas, middlewares de erro e resolvers sem alterar arquivos.
2. **Audite** cada item do Checklist de avaliação, apontando rotas infratoras, respostas fora do padrão e riscos de quebra.
3. **Escreva** o relatório em `.arc_forge_reports/kb-api-contracts.md` com o checklist preenchido e plano de remediação, incluindo ao final (no arquivo e na resposta ao usuário) a tabela de totais (`Crítico | Alto | Médio | Baixo | Total de Pontos`).

## Checklist de avaliação
- [ ] URIs representam recursos (substantivos) com métodos e códigos HTTP semanticamente corretos (`api-designer`).
- [ ] Contrato público (OpenAPI 3.1 ou GraphQL SDL) é explícito e desacoplado de modelos de banco (Fowler, cap. 15; Newman, cap. 4).
- [ ] Erros seguem estrutura única RFC 9457 (`application/problem+json`) sem vazar stack traces ou SQL (`api-designer`).
- [ ] Endpoints de coleção aplicam paginação (preferencialmente cursor/keyset) com limite máximo garantido (`api-designer`).
- [ ] Mutações críticas suportam `Idempotency-Key` e/ou concorrência condicional (`ETag`/`If-Match`) (Fowler, cap. 16).
- [ ] Evolução preserva retrocompatibilidade (*Tolerant Reader*) e depreciações anunciam `Deprecation`/`Sunset` (Newman, cap. 4).
- [ ] Resolvers GraphQL/BFF evitam N+1 (*DataLoader*) e limitam profundidade de consulta (`graphql-architect`).

## Anti-padrões
- **RPC Disfarçado de REST:** *Em vez disso:* modele recursos e sub-recursos com verbos HTTP apropriados. *Detectar:* rotas como `POST /api/createNewUserOrder` ou `GET /deleteItem?id=1` (`api-designer`).
- **Erro Genérico 200 OK ou Stack Trace Cru:** *Em vez disso:* use status `4xx/5xx` corretos com `application/problem+json`. *Detectar:* `{ ok: false, error: err.stack }` com HTTP 200 ou 500 vazando query SQL (`api-designer`).
- **Coleção Sem Teto (Unbounded List):** *Em vez disso:* exija `limit` limitado e cursor opaco. *Detectar:* `GET /orders` retornando `SELECT * FROM orders` sem paginação (`api-designer`).
- **Quebra Silenciosa de Contrato:** *Em vez disso:* adicione campos opcionais ou crie nova versão com janela de depreciação. *Detectar:* renomear/remover propriedade obrigatória em payload publicado sem aviso (Newman, cap. 4).
