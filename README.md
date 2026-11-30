# Architecture Forge Skills

Suíte de skills de **arquitetura e design patterns**, destilada de livros técnicos (Addison-Wesley, O'Reilly, Manning e referências clássicas) no formato **Agent Skills** — compatível com Claude Code, Codex, Cursor, Antigravity, Vibe, Gemini CLI e demais agentes que leiam `AGENTS.md` / `.agents/skills/`.

Pensada tanto para **projetos de IA quanto convencionais**.

## O que é

Um time de skills em **Modo Dual**:

- **Modo Construção** — ao pedir para *criar, construir, implementar ou refatorar*, os skills guiam a implementação com princípios, blueprints e checklists citados da literatura, da decisão arquitetural aos padrões de implementação.
- **Modo Auditoria (Somente Leitura)** — ao pedir para *auditar, revisar ou diagnosticar*, cada skill avalia o código e a arquitetura contra princípios, checklists e anti-padrões citados da literatura e grava um relatório em sua própria pasta `<skill>-report/audit.md`. Nenhum skill altera código-fonte nesse modo — correções só acontecem após aprovação humana do relatório consolidado.

## Instalação

Na raiz do projeto que você quer construir ou auditar:

```bash
npx architecture-forge-skills install
```

O instalador:

1. Detecta as engines de IA presentes no ambiente (Claude Code, Codex, Cursor, Gemini CLI, Windsurf, Antigravity, **Mistral Vibe**, OpenCode, Cline, Roo Code, GitHub Copilot, Aider, Amazon Q, Kiro)
2. Pergunta para quais engines instalar — mostra a lista completa (detectadas marcadas com `*`), aceita vários números (ex.: `1,3`), vazio = só as detectadas, `a` = todas. Engines não detectadas também podem ser escolhidas
3. Copia os skills `kb-*` para `.agents/skills/` (ou `.claude/skills/` para Claude Code, `.kiro/skills/` para Kiro)
4. Cria ou anexa um **bloco marcado** no arquivo de entrada de cada engine (`AGENTS.md`, `CLAUDE.md`, `.cursorrules`...) — conteúdo pré-existente é sempre preservado
5. Gera `.arc_forge/state.json` e `.arc_forge/manifest.json` com SHA-256 de cada arquivo criado

Flags úteis:

```bash
npx architecture-forge-skills install --all                     # sem perguntas: todas as engines detectadas
npx architecture-forge-skills install --engine=codex,claude-code
npx architecture-forge-skills install --skills=kb-clean-architecture,kb-design-patterns
```

## Update e uninstall

```bash
npx architecture-forge-skills update      # sobrescreve apenas arquivos que você NÃO editou (avisa sobre o resto)
npx architecture-forge-skills status      # o que está instalado e em qual versão
npx architecture-forge-skills uninstall   # remove só o que o instalador criou
```

O `update` compara o SHA-256 atual de cada arquivo com o manifest: arquivo intacto é atualizado, arquivo editado por você é **preservado** com aviso. Os blocos nos arquivos de entrada são delimitados por marcadores `<!-- architecture-forge:start -->` / `<!-- architecture-forge:end -->`, então update e uninstall nunca tocam no texto que você mesmo escreveu.

## Uso

No chat do seu agente de IA, invoque um skill diretamente (ex.: `kb-clean-architecture`) — em Modo Dual: construção ou auditoria. Quando a suíte ganhar seu skill orquestrador, ele detectará o modo do pedido e sequenciará os demais automaticamente.

## Os skills

> Em construção — os skills `kb-*` desta suíte serão adicionados nas próximas versões. Veja [NOTICE.md](NOTICE.md) para a base bibliográfica planejada.

## Estrutura

```
architecture-forge-skills/
├── .agents/skills/            # fonte dos skills kb-*
│   └── kb-<domínio>/
│       ├── SKILL.md           # princípios, blueprints e checklists
│       └── references/        # snippets canônicos sob demanda (progressive disclosure)
├── bin/arc_forge.js           # CLI (install, update, status, uninstall)
├── lib/                       # detector de engines, writer, comandos
└── scripts/test-installer.mjs # teste de ponta a ponta (npm run verify)
```

## Fontes e atribuição

Todo critério de domínio derivado da literatura cita a obra de origem (autor + capítulo), com citações curtas (máx. 25 palavras). Veja [NOTICE.md](NOTICE.md) para a lista de obras. Este repositório distribui conhecimento destilado e atribuído — não reproduz o conteúdo das obras.
