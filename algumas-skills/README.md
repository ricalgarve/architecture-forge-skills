# algumas-skills — referências do guia Asimov Academy

Skills de terceiros **baixadas do repositório oficial de cada uma**, selecionadas do guia *"As 50 melhores Claude Skills"* (Asimov Academy, Rodrigo Tadewald, ago/2026, extraído de `skills_asimov.pdf`).

Filtro aplicado: apenas skills que ajudam no **desenvolvimento de sistemas e arquitetura** e/ou **frontend**. Skills de escritório (DOCX/PDF/PPTX/XLSX), marketing, mídia/arte, plataformas específicas (Apple, MCP, Claude API) e meta-skills de descoberta ficaram de fora.

Cada pasta contém o conteúdo original da skill (`SKILL.md` e arquivos auxiliares) + `REFERENCE.md`, cartão com o link oficial, categoria e nível de confiança do guia. **Estas skills não são da suíte `kb-*`** — não são instaladas pelo `arc_forge` nem vivem em `.agents/skills/`; servem de estudo e cópia manual.

Skills baixadas em **22 pastas**, com conteúdo real verificado (`SKILL.md` presente ou, nos casos do PAUL e GSD, workflows de comandos — o formato nativo deles).

Confiança conforme o guia: `alto` (oficiais, bem documentadas ou muito usadas), `médio` (trate como pista de pesquisa antes de produção).

## Engenharia de sistemas, arquitetura e processo (12)

| # | Skill | Pasta | Link oficial | Confiança |
|---|---|---|---|---|
| 03 | Superpowers | `superpowers/` | https://github.com/obra/superpowers | ALTO |
| 08 | GSD / Get Shit Done | `gsd-get-shit-done/` | https://github.com/gsd-build/get-shit-done | MÉDIO |
| 09 | Planning With Files | `planning-with-files/` | https://github.com/OthmanAdi/planning-with-files | MÉDIO |
| 10 | OpenSpec | `openspec/` | https://github.com/Fission-AI/OpenSpec | MÉDIO |
| 11 | Spec-Driven Development | `spec-driven-development/` | https://github.com/FredAntB/Spec-Driven-Development | MÉDIO |
| 12 | Allium | `allium/` | https://github.com/juxt/allium | MÉDIO |
| 13 | PAUL | `paul/` | https://github.com/ChristopherKahler/paul | MÉDIO |
| 14 | BMAD Skills | `bmad-skills/` | https://github.com/aj-geddes/claude-code-bmad-skills | MÉDIO |
| 15 | Claude Code Kit | `claude-code-kit/` | https://github.com/blencorp/claude-code-kit | MÉDIO |
| 16 | Jeff Allan Claude Skills | `jeffallan-claude-skills/` | https://github.com/jeffallan/claude-skills | MÉDIO |
| 17 | Improve Codebase Architecture | `improve-codebase-architecture/` | https://github.com/mattpocock/skills/tree/main/skills/engineering/improve-codebase-architecture | MÉDIO |
| 33 | Karpathy Guidelines | `karpathy-guidelines/` | https://github.com/multica-ai/andrej-karpathy-skills/tree/main/skills/karpathy-guidelines | MÉDIO |

## Frontend, UI e design (7)

| # | Skill | Pasta | Link oficial | Confiança |
|---|---|---|---|---|
| 18 | Frontend Design | `frontend-design/` | https://github.com/anthropics/skills/tree/main/skills/frontend-design | ALTO |
| 19 | Vercel Web Design Guidelines | `vercel-web-design-guidelines/` | https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines | MÉDIO |
| 20 | Vercel React Best Practices | `vercel-react-best-practices/` | https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices | MÉDIO |
| 21 | Vercel Composition Patterns | `vercel-composition-patterns/` | https://github.com/vercel-labs/agent-skills/tree/main/skills/composition-patterns | MÉDIO |
| 22 | UI UX Pro Max | `ui-ux-pro-max/` | https://github.com/nextlevelbuilder/ui-ux-pro-max-skill | MÉDIO |
| 23 | Impeccable | `impeccable/` | https://impeccable.style (repo: pbakaus/impeccable) | BAIXO |
| 26 | Web Artifacts Builder | `web-artifacts-builder/` | https://github.com/anthropics/skills/tree/main/skills/web-artifacts-builder | ALTO |

## Testes, segurança e qualidade (3)

| # | Skill | Pasta | Link oficial | Confiança |
|---|---|---|---|---|
| 27 | Webapp Testing | `webapp-testing/` | https://github.com/anthropics/skills/tree/main/skills/webapp-testing | ALTO |
| 28 | Playwright Skill | `playwright-skill/` | https://github.com/lackeyjb/playwright-skill | MÉDIO |
| 29 | Trail of Bits Security | `trail-of-bits-security/` | https://github.com/trailofbits/skills | MÉDIO |

## Observações do download

- `superpowers/`, `allium/`, `openspec/`, `bmad-skills/`, `caveman/`, `claude-code-kit/`, `jeffallan-claude-skills/` são coleções: dentro de cada pasta vêm vários `SKILL.md` (um por sub-skill), como no repositório de origem.
- `paul/` e `gsd-get-shit-done/` usam o formato nativo de comandos/workflow (sem `SKILL.md` raiz) — o conteúdo baixado é o README + `commands/`/`src/` de cada um.
- `impeccable/` foi baixado do `pbakaus/impeccable` (`.agent/skills/impeccable/`), que é o repositório por trás do link `impeccable.style` do guia.
- `trail-of-bits-security/` preserva a estrutura `plugins/<plugin>/skills/<skill>/` do original; symlinks foram desreferenciados na cópia.
- A entrada 47 do guia (Claude Art Skill) foi removida deste catálogo: o repositório oficial saiu do ar (404) e a skill não se aplicava ao filtro.

---

Fonte: Asimov Academy - Guia: As 50 melhores Claude Skills (Rodrigo Tadewald, ago/2026), extraído de `skills_asimov.pdf`. Conteúdo das skills é de seus respectivos autores.
