---
name: kb-security-by-design
description: Projete segurança por construção (Pit of Success), valide fronteiras de confiança (Trust Boundaries), blinde rotas privadas por padrão (default-deny), previna injeções e IDOR (AuthN/AuthZ em camadas), proteja segredos/criptografia e evite vazamento em erros e logs. Ative ao implementar autenticação, autorização, rotas privadas/admin, webhooks assinados, validação de entrada, integração com banco/tokens ou auditar exposição de endpoints, vulnerabilidades OWASP e APIs propensas a erro de uso (security by design, pit of success, trust boundary, default-deny, private routes, OWASP, IDOR, authn, authz, SQL injection, secrets, JWT, Argon2, bcrypt). Guia a geração de código ou grava relatório de auditoria (somente leitura) em .arc_forge_reports/.
license: MIT
metadata:
  author: "Richard"
  source: "Release It! (2nd ed.), Michael T. Nygard, 2018; consolidado com jeffallan/claude-skills (secure-code-guardian — MIT)"
  category: "security-architecture"
  mode: "dual-build-and-audit"
---

# Segurança por Construção e Fronteiras de Confiança

## Quando usar
- **Modo Construção:** Ative ao modelar fronteiras de entrada externa (HTTP, *Server Actions*, webhooks, filas, variáveis de ambiente), proteger rotas privadas (*default-deny routing*), fluxos de autenticação/autorização (*anti-IDOR*), hashing de senhas, validação estrita de payloads, consultas ao banco e configuração de cabeçalhos de segurança.
- **Modo Auditoria (Somente Leitura):** Ative ao revisar inventário de rotas procurando endpoints privados/admin/debug expostos, *Server Actions* ou BFFs sem guarda no servidor, risco OWASP Top 10, APIs internas com *defaults* perigosos, queries interpoladas, ausência de checagem de posse (*IDOR*), segredos em código ou vazamento de PII em logs, gravando em `.arc_forge_reports/kb-security-by-design.md`.
- **NÃO use** para modelagem de endpoints/OpenAPI (`kb-api-contracts`), fronteiras Clean/Hexagonal (`kb-clean-architecture`) ou escolha de estilos arquiteturais (`kb-architecture-styles`).

## Princípios e Fundamentos
1. **Pit of Success (Seguro por Padrão):** Desenhe APIs e configurações internas de modo que o uso seguro seja o caminho padrão ou único; elimine flags que desabilitam verificação (ex.: `ttl=0` significando infinito, `verify=false` por padrão) (`secure-code-guardian`).
2. **Roteamento *Default-Deny* (Negar por Padrão):** Toda rota HTTP, RPC ou *Server Action* nasce exigindo autenticação em um guarda centralizado, liberando apenas uma *allowlist* explícita e auditável de rotas públicas (`/health`, `/auth/login`, webhooks assinados); nunca dependa de *opt-in* manual por rota onde esquecer um middleware ou decorator expõe um endpoint privado (`secure-code-guardian`).
3. **Guarda no Servidor/Dados vs. Falsa Proteção no Cliente:** Bloquear acesso apenas no roteador client-side (React/Angular Router, `layout.tsx`, ocultar menus/botões) ou depender exclusivamente de regex frágil de middleware **não protege o backend**; toda rota de API, *Server Action* e *Use Case* deve validar AuthN + AuthZ contra chamadas HTTP diretas (`curl`) (`secure-code-guardian`).
4. **Inventário de Superfície Exposta (Admin, Debug e Webhooks):** Rotas operacionais (`/admin`, `/internal`, `/debug`, `/metrics`, docs internas) não devem ficar abertas na superfície pública sem autenticação forte + isolamento de papel; webhooks externos devem validar assinatura criptográfica (HMAC em tempo constante + janela de *timestamp* anti-replay) (`secure-code-guardian`).
5. **Valide na Fronteira de Confiança (Trust Boundary):** Toda entrada não confiável (body HTTP, query, headers, webhooks, arquivos, `process.env`) deve ser validada e tipificada por *schema estrito (allowlist)* na borda antes de atingir o domínio (`secure-code-guardian`).
6. **Elimine Injeção por Construção:** Use exclusivamente *prepared statements* / queries parametrizadas para SQL, argumentos em array (nunca shell string) para subprocessos e escape contextual na renderização (`secure-code-guardian`).
7. **AuthN não é AuthZ (Defesa Anti-IDOR):** Verificar token válido (*AuthN*) não basta; cada caso de uso que lê ou altera um recurso deve validar posse ou papel do ator autenticado (*AuthZ* horizontal e vertical) no servidor, nunca confiando em `userId` vindo do payload (`secure-code-guardian`).
8. **Criptografia Opiniada e Sem Segredos no Código:** Senhas exigem *Argon2id*, *scrypt* ou *bcrypt* (custo adequado); verificação de JWT deve fixar algoritmos permitidos no servidor (proibir `"none"` ou troca RS256→HS256); chaves e segredos vivem em variáveis de ambiente/cofres, jamais no repositório (`secure-code-guardian`).
9. **Cabeçalhos, Sessões, Controle de Taxa e Logs Redigidos:** Endpoints sensíveis exigem *rate limiting*, cookies `HttpOnly`/`Secure`/`SameSite`, CORS com *allowlist* explícita, cabeçalhos defensivos (`CSP`, `HSTS`, `X-Content-Type-Options`), mensagens externas opacas e redação de tokens/PII em logs (Nygard, cap. 5; `secure-code-guardian`).
10. ⚠️ **Pragmatismo contra teatro de segurança:** Evite introduzir camadas burocráticas (múltiplos wrappers redundantes sobre tipos já validados na borda) que dificultam a leitura sem reduzir superfície real de ataque.

## Padrões e Blueprints de Construção
- **Mapeamento Risco → Defesa Estrutural:**
  - Nova rota `/api/billing/export` criada sem lembrar de adicionar `requireAuth` → **Guarda global *Default-Deny* com `PUBLIC_ROUTES_ALLOWLIST` explícita** (`secure-code-guardian`).
  - Tela `/admin` oculta no menu React/Angular, mas endpoint `/api/admin/users` aberto → **Validar papel `admin` no servidor em toda rota/Server Action** (`secure-code-guardian`).
  - Webhook `/webhooks/stripe` aceitando JSON sem verificar origem → **Assinatura HMAC com `timingSafeEqual` + janela anti-replay** (`secure-code-guardian`).
  - String SQL montada com template literal → **Query parametrizada (`$1`, `$2`)** (`secure-code-guardian`).
  - Usuário A acessa `/orders/999` do usuário B → **Checagem explícita `order.ownerId === actor.id` no Use Case** (`secure-code-guardian`).
  - Função aceita `{ algorithm?: string }` para assinar/validar token → **Fixar algoritmo seguro no servidor (Pit of Success)** (`secure-code-guardian`).
  - Mensagem "Senha incorreta para este e-mail" → **Mensagem uniforme "Credenciais inválidas"** (`secure-code-guardian`).
- **Checklist de Gate (antes de expor endpoint, rota ou fluxo sensível):**
  1. Toda rota nova passa automaticamente por guarda *default-deny* no servidor (ou consta explicitamente na allowlist pública)?
  2. Toda entrada externa passa por validação estrita (*allowlist*) antes do domínio?
  3. Toda leitura/mutação valida identidade e posse/permissão do recurso no servidor (não só na UI)?
  4. Consultas SQL, comandos e algoritmos criptográficos impedem escolha insegura por padrão?
- **Referência Canônica (carregar apenas ao implementar código no Modo Construção):** Leia [references/trust_boundary_guard.ts](references/trust_boundary_guard.ts) para guarda de rotas *default-deny*, verificação HMAC de webhook, validação na borda, autorização anti-IDOR no Use Case, query parametrizada e verificador de token *secure-by-default*.

## Processo
### Modo Construção (Criar / Implementar / Refatorar)
1. **Leia** inventário completo de rotas/Server Actions, middlewares de autenticação/autorização, webhooks, repositórios SQL e tratamento de segredos.
2. **Planeje** mapeando *Trust Boundaries*, `PUBLIC_ROUTES_ALLOWLIST` do guarda *default-deny*, regras de AuthZ por recurso, schemas estritos e políticas criptográficas/CORS/headers.
3. **Implemente** guarda global *default-deny*, validação na borda, checagem de posse no caso de uso e queries parametrizadas (carregue `references/` se útil).
4. **Valide** com testes negativos (chamada direta `401` em rota privada sem token, `403` em IDOR/admin, payload inválido, assinatura webhook adulterada, algoritmo JWT inválido); registre N/A com justificativa.

### Modo Auditoria (Somente Leitura)
1. **Leia** todo o mapa de rotas HTTP, *Server Actions*, endpoints `/admin`/`/internal`/`/debug`, webhooks, políticas de AuthN/AuthZ, queries e logs sem alterar arquivos.
2. **Audite** cada item do Checklist de avaliação, destacando rotas privadas potencialmente expostas por *opt-in* esquecido ou proteção apenas client-side, classificando por severidade e vetor de exploração.
3. **Escreva** o relatório em `.arc_forge_reports/kb-security-by-design.md` com o checklist preenchido e correções priorizadas, incluindo ao final (no arquivo e na resposta ao usuário) a tabela de totais (`Crítico | Alto | Médio | Baixo | Total de Pontos`).

## Checklist de avaliação
- [ ] Roteamento adota *default-deny* no servidor com `PUBLIC_ROUTES_ALLOWLIST` explícita e auditável (`secure-code-guardian`).
- [ ] Nenhuma rota privada, `/admin`, `/internal`, `/debug` ou *Server Action* depende apenas de guarda no frontend ou middleware frágil (`secure-code-guardian`).
- [ ] Webhooks externos verificam assinatura criptográfica em tempo constante e janela anti-replay (`secure-code-guardian`).
- [ ] Entradas externas (HTTP, webhooks, env, fila) são validadas por schema estrito na borda de confiança (`secure-code-guardian`).
- [ ] Consultas SQL e comandos externos usam parametrização estrita, sem concatenação/interpolação (`secure-code-guardian`).
- [ ] Autorização valida posse/papel do recurso no servidor em toda ação (prevenção de IDOR horizontal e vertical) (`secure-code-guardian`).
- [ ] Senhas usam Argon2id/bcrypt/scrypt e verificação de tokens fixa algoritmo permitido no servidor (`secure-code-guardian`).
- [ ] Não existem segredos hardcoded, chaves fallback em código ou `verify=false` como default (`secure-code-guardian`).
- [ ] CORS restrito, cookies seguros, *rate limiting* em auth e cabeçalhos (`CSP`, `HSTS`) configurados, sem vazar PII/tokens/stack traces (`secure-code-guardian`).

## Anti-padrões
- **Rota Privada Exposta por Opt-In Esquecido / Client-Only Guard:** *Em vez disso:* exija autenticação por padrão (*default-deny*) no backend/Server Actions e libere só uma allowlist pública explícita. *Detectar:* endpoints `/api/*`, `/admin/*`, `/debug/*` ou *Server Actions* acessíveis via `curl` sem sessão porque o controle existia só no roteador React/Angular ou faltou decorator `@require_auth` (`secure-code-guardian`).
- **AuthN Confundida com AuthZ (IDOR):** *Em vez disso:* valide `resource.ownerId === actor.userId` (ou RBAC explícito) no backend. *Detectar:* endpoint protegido por JWT que busca `findById(req.params.id)` sem filtrar pelo ator (`secure-code-guardian`).
- **Configuração Footgun / Insecure Default:** *Em vez disso:* torne seguro por padrão e rejeite opções fracas. *Detectar:* `jwtVerify(token, { algorithms: req.headerAlg })` ou `NODE_TLS_REJECT_UNAUTHORIZED=0` (`secure-code-guardian`).
- **Segredo com Fallback em Código:** *Em vez disso:* falhe rápido no boot se a variável de ambiente obrigatória faltar. *Detectar:* `process.env.JWT_SECRET ?? "dev-secret"` em código de produção (`secure-code-guardian`).
- **SQL / Shell Interpolado:** *Em vez disso:* use placeholders parametrizados ou arrays de argumentos sem shell. *Detectar:* `` `SELECT * FROM users WHERE email = '${email}'` `` (`secure-code-guardian`).
