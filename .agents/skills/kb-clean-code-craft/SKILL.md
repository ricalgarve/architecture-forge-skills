---
name: kb-clean-code-craft
description: Aplique práticas de código limpo e engenharia pragmática para legibilidade, funções coesas, DRY de conhecimento, ortogonalidade, Lei de Demeter, CQS, contratos na borda e testes F.I.R.S.T. Ative ao escrever ou refatorar funções/classes ou auditar code smells e dívida técnica local (clean code, pragmatic programmer, DRY, orthogonality, ETC, Law of Demeter, Tell Don't Ask, CQS, naming, functions, broken windows, refactoring, tracer bullets). Guia a geração de código ou grava relatório de auditoria (somente leitura) em .arc_forge_reports/.
license: MIT
metadata:
  author: "Richard"
  source: "Clean Code, Robert C. Martin, 2008; Refactoring (2nd ed.), Martin Fowler, 2018; The Pragmatic Programmer (20th Anniversary Ed.), David Thomas & Andrew Hunt, 2019"
  category: "code-craft"
  mode: "dual-build-and-audit"
---

# Código Limpo e Artesanato Pragmático

## Quando usar
- **Modo Construção:** Ative ao implementar funções, classes, pipelines de transformação de dados, fronteiras com bibliotecas externas, nomeação de símbolos, tratamento de erros/nulos ou refatoração local.
- **Modo Auditoria (Somente Leitura):** Ative ao revisar PRs e detectar *code smells* (funções longas, *flag arguments*, *train wrecks*, retorno ambíguo de `null`, código comentado, duplicação de conhecimento, *broken windows*), gravando em `.arc_forge_reports/kb-clean-code-craft.md`.
- **NÃO use** para fronteiras arquiteturais entre camadas (`kb-clean-architecture`), design de módulos profundos (`kb-module-design`), padrões GoF (`kb-design-patterns`), estilos distribuídos (`kb-architecture-styles`) ou ciclo rigoroso de TDD, depuração de causa raiz e verificação de execução (`kb-engineering-discipline`).

## Princípios e Fundamentos
1. **Nomes que revelam intenção e domínio:** Escolha identificadores pronunciáveis e buscáveis que expressem propósito, contexto e vocabulário do negócio, evitando siglas crípticas, prefixos redundantes e trocadilhos (Martin, cap. 2).
2. **Funções coesas, CQS e nível único de abstração:** Cada função deve executar uma única responsabilidade em um mesmo nível de abstração, mantendo separação entre comandos (que mudam estado e retornam vazio) e consultas (que devolvem dados sem efeito colateral), evitando *flag arguments* booleanos e mutação silenciosa de argumentos (Martin, cap. 3 e cap. 5).
3. **DRY de conhecimento, ortogonalidade e design fácil de mudar (ETC):** Toda regra de negócio, esquema ou constante de domínio deve possuir uma fonte única e autoritativa; avalie decisões locais pela facilidade de substituição e reversibilidade futura para que mudanças em um componente não causem efeitos colaterais em cadeia (Thomas & Hunt, cap. 2).
4. **Assimetria Dados/Objetos, *Tell, Don't Ask* e Lei de Demeter:** Estruturas de dados expõem atributos sem comportamento; objetos encapsulam dados e oferecem ações. Evite híbridos e cadeias de navegação encadeada (*train wrecks* como `a.getB().getC().run()`); instrua o colaborador direto a executar o trabalho (Martin, cap. 6; Thomas & Hunt, cap. 5).
5. **Contratos claros, zero `null` ambíguo e simetria de recursos:** Valide pré-condições cedo (*Design by Contract*) para falhar rápido diante de estados inválidos, prefira exceções contextualizadas ou coleções vazias/tipos opcionais explícitos a retornar ou aceitar `null`, e garanta que o mesmo escopo que aloca recursos (arquivos, conexões, locks) os libere com segurança (Martin, cap. 7; Thomas & Hunt, cap. 4).
6. **Fronteiras limpas com terceiros e proibição de código por coincidência:** Isole SDKs externos atrás de adaptadores finos e testes de aprendizagem em vez de vazar tipos alheios ao domínio; nunca confie em comportamento acidental ou ordem implícita não garantida por contrato (Martin, cap. 8; Thomas & Hunt, cap. 7).
7. **Testes limpos (F.I.R.S.T.) e higiene contínua:** Mantenha testes unitários rápidos, isolados, repetíveis, autoverificáveis e escritos no momento oportuno (além de checagens baseadas em propriedades quando aplicável), eliminando código morto, trechos comentados e degradação gradual (*software entropy*) assim que forem vistos (Martin, cap. 9 e cap. 17; Thomas & Hunt, cap. 1 e cap. 7).
8. **Automação de build/testes e *Tracer Bullets*:** Mantenha código, configuração e migrações versionados com build e suíte executáveis em um único passo determinístico; diante de incerteza arquitetural, valide primeiro um fluxo fino ponta a ponta funcional antes de expandir detalhes (Martin, cap. 17; Thomas & Hunt, cap. 2, cap. 3 e cap. 9).
9. ⚠️ **Limites radicais de tamanho de função e DRY prematuro:** Fragmentar arbitrariamente funções em blocos minúsculos prejudica a localidade de leitura (equilibrar com `kb-module-design`); unificar trechos que apenas coincidem sintaticamente hoje, mas pertencem a regras de negócio independentes, cria acoplamento acidental.

## Padrões e Blueprints de Construção
- **Transformações em Pipeline:** Modele processamentos sequenciais como cadeia de funções puras (`entrada → filtro → mapeamento → redução`), evitando estado compartilhado mutável e efeitos colaterais ocultos (Thomas & Hunt, cap. 5).
- **Eliminação de Flag Arguments:** Troque `exportInvoice(invoice, isDetailed)` por funções explícitas como `exportSummaryInvoice(invoice)` e `exportDetailedInvoice(invoice)` (Martin, cap. 3).
- **Mapeamento Problema → Prática:**
  - Função recebe `boolean` para alternar ramo principal → **Dividir em duas funções com nomes descritivos** (Martin, cap. 3).
  - Chamadas encadeadas `order.getCustomer().getWallet().debit(v)` → **Delegar via *Tell, Don't Ask* (`order.chargeCustomer(v)`)** (Martin, cap. 6; Thomas & Hunt, cap. 5).
  - Chamadores fazendo `if (items != null)` em toda parte → **Retornar coleção vazia (`[]`) ou tipo explícito** (Martin, cap. 7).
  - Função consulta dados e altera estado na mesma chamada → **Separar comando e consulta (CQS)** (Martin, cap. 3).
  - Código comentado mantido por precaução → **Remover e contar com o controle de versão** (Martin, cap. 17; Thomas & Hunt, cap. 3).
  - Build ou testes exigindo sequência manual → **Unificar em comando único automatizado** (Martin, cap. 17; Thomas & Hunt, cap. 9).
  - Regra de domínio repetida entre módulos/docs → **Consolidar fonte única de verdade (DRY)** (Thomas & Hunt, cap. 2).
- **Checklist de Gate (antes de abrir PR / concluir tarefa):**
  1. Os nomes revelam intenção do domínio sem siglas obscuras nem mistura de conceitos?
  2. Não há *flag arguments*, *train wrecks*, retorno ambíguo de `null` ou código comentado?
  3. Build, linter e testes (rápidos e independentes) rodam em comando único determinístico?
- **Referência Canônica (carregar apenas ao implementar código no Modo Construção):** Leia [references/clean_transformations.ts](references/clean_transformations.ts) para refatoração de *flag argument*, pipeline de transformações puras, *Tell, Don't Ask* e retorno seguro sem `null`.

## Processo
### Modo Construção (Criar / Implementar / Refatorar)
1. **Leia** o arquivo alvo, testes existentes, contratos externos e convenções de nomenclatura do repositório.
2. **Planeje** organizando leitura top-down, separando comandos de consultas, eliminando duplicação de conhecimento e garantindo ortogonalidade e facilidade de mudança (ETC).
3. **Implemente** em incrementos pequenos (*tracer bullet* ao cruzar camadas), isolando SDKs externos e removendo código morto/comentado (carregue `references/` se útil).
4. **Valide** rodando o comando único de build + testes + linter; registre critérios N/A com justificativa.

### Modo Auditoria (Somente Leitura)
1. **Leia** arquivos-alvo, suíte de testes e scripts de automação sem alterar o repositório.
2. **Audite** cada item do Checklist de avaliação, listando arquivo, símbolo e *smell* concreto.
3. **Escreva** o relatório em `.arc_forge_reports/kb-clean-code-craft.md` com o checklist preenchido e refatorações priorizadas, incluindo ao final (no arquivo e na resposta ao usuário) a tabela de totais (`Crítico | Alto | Médio | Baixo | Total de Pontos`).

## Checklist de avaliação
- [ ] Nomes de funções, classes e variáveis revelam intenção clara sem abreviações crípticas ou ambiguidades (Martin, cap. 2).
- [ ] Funções mantêm nível único de abstração, respeitam CQS e evitam *flag arguments* ou argumentos de saída mutados (Martin, cap. 3).
- [ ] Objetos encapsulam dados e comportamento sem *train wrecks* (Lei de Demeter / *Tell, Don't Ask*) e sem misturar híbridos (Martin, cap. 6; Thomas & Hunt, cap. 5).
- [ ] Erros e pré-condições falham rápido com contexto, recursos são fechados simetricamente e fluxos não dependem de `null` ambíguo (Martin, cap. 7; Thomas & Hunt, cap. 4).
- [ ] Bibliotecas de terceiros ficam encapsuladas em fronteiras limpas e não há código dependendo de efeitos colaterais acidentais (Martin, cap. 8; Thomas & Hunt, cap. 7).
- [ ] Não existe código comentado, código morto ou sinais de entropia acumulada nos arquivos revisados (Martin, cap. 17; Thomas & Hunt, cap. 1).
- [ ] Conhecimento crítico de negócio possui fonte única de verdade (DRY) e alterações preservam ortogonalidade e facilidade de mudança (Thomas & Hunt, cap. 2).
- [ ] Build e testes (F.I.R.S.T.) executam em um único comando automatizado sob controle de versão (Martin, cap. 9 e cap. 17; Thomas & Hunt, cap. 9).

## Anti-padrões
- **Flag Argument & CQS Quebrado:** *Em vez disso:* crie funções separadas com nomes claros e separe leitura de mutação. *Detectar:* assinaturas como `processOrder(order, true)` ou `getUserAndActivate(id)` (Martin, cap. 3).
- **Train Wreck (Violação de Demeter):** *Em vez disso:* delegue a responsabilidade ao colaborador imediato (*Tell, Don't Ask*). *Detectar:* cadeias como `ctx.getSession().getAccount().getPlan().isTrial()` (Martin, cap. 6 e cap. 17; Thomas & Hunt, cap. 5).
- **Programação por Coincidência & Retorno `null`:** *Em vez disso:* apoie-se em contratos explícitos, retorne coleções vazias/tipos opcionais e falhe rápido em pré-condições inválidas. *Detectar:* código que assume ordem não documentada de execução ou espalha `if (res != null)` pelos chamadores (Martin, cap. 7; Thomas & Hunt, cap. 4 e cap. 7).
- **Código Comentado e Build Artesanal:** *Em vez disso:* remova código morto (use o Git) e automatize build/testes em um único comando. *Detectar:* blocos comentados em produção ou README exigindo múltiplos passos manuais (Martin, cap. 17; Thomas & Hunt, cap. 3 e cap. 9).
