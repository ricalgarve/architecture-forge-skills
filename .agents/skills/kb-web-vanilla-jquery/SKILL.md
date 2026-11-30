---
name: kb-web-vanilla-jquery
description: Estruture frontends em HTML5 puro, CSS modular, JavaScript Vanilla (ES Modules) e jQuery organizado sem código espaguete: progressive enhancement, desacoplamento CSS vs. seletores data-*, estado fora do DOM, delegação de eventos com namespace, prevenção de DOM XSS e Gateway HTTP único com cancelamento. Ative ao construir sites/portais sem framework SPA, templates server-side (Django/Flask/PHP/MVC) ou modernizar bases jQuery legadas (HTML5, vanilla javascript, jQuery, ES modules, event delegation, data attributes, progressive enhancement, DOM XSS, fetch, ajax). Guia a geração de código ou grava relatório de auditoria (somente leitura) em .arc_forge_reports/.
license: MIT
metadata:
  author: "Richard"
  source: "Patterns of Enterprise Application Architecture, Martin Fowler, 2002; Design Patterns, Gamma et al., 1995"
  category: "frontend-architecture"
  mode: "dual-build-and-audit"
---

# Frontend Clássico: HTML5 Puro, Vanilla JS (ESM) e jQuery Modular

## Quando usar
- **Modo Construção:** Ative em projetos com **HTML5/CSS/JavaScript puro**, **jQuery** ou templates renderizados no servidor (Jinja2/Django, Flask, EJS, Blade, Razor, Thymeleaf) para criar módulos limpos, interações sem framework SPA e widgets acessíveis. Combine com `kb-ui-design-systems` para definir tokens CSS, estilo visual (ex.: *Minimalismo*, *Glassmorphism*, *Bento*) e padrão de layout com o usuário.
- **Modo Auditoria (Somente Leitura):** Ative ao revisar `$(document).ready` gigantes, seletores acoplados a classes visuais, regras de negócio parseando texto do DOM, concatenação insegura em `innerHTML`/`$.html()` (DOM XSS), vazamento global em `window` ou chamadas `$.ajax`/`fetch` espalhadas sem timeout/abort, gravando em `.arc_forge_reports/kb-web-vanilla-jquery.md`.
- **NÃO use** para React/Next.js (`kb-frontend-architecture`), Angular (`kb-angular-architecture`) ou arquitetura de tokens/acessibilidade pura (`kb-ui-design-systems`).

## Princípios e Fundamentos
1. **Progressive Enhancement e HTML5 Semântico Primeiro:** Estruture a página com marcação HTML5 válida (`<main>`, `<nav>`, `<form>`, `<button>`, `<dialog>`, `<details>`, `<template>`) para que navegação, formulários e leitura funcionem mesmo antes do JS carregar, mantendo a camada de apresentação separada da lógica de domínio como em *Template View* (Fowler, cap. 14).
2. **Separação Estrita entre CSS (Aparência) e `data-*` (Comportamento):** Classes CSS servem exclusivamente para estilo (`.card`, `.is-open`); JavaScript e jQuery só consultam e escutam atributos explícitos (`data-module="orders"`, `data-action="remove"`, `data-id="42"`), impedindo que ajustes de layout quebrem scripts.
3. **Estado Fora do DOM (Fonte Única de Verdade):** Mantenha dados e estado da interface em um objeto/store em memória no módulo JS e projete-os na tela; nunca extraia números ou status fazendo *parsing* de strings formatadas no HTML (`td.textContent.replace("R$", "")`).
4. **Módulos Escopados e *Event Delegation* com Namespace:** Isole cada widget em ES Module (`type="module"`) ou função construtora jQuery vinculada ao nó raiz (`$root`); registre eventos por delegação no contêiner (`$root.on("click.orders", "[data-action]", handler)`) com método `destroy()` (`$root.off(".orders")`), eliminando globais em `window` e handlers duplicados após atualização AJAX (Gamma et al., cap. 1).
5. **Segurança Contra DOM XSS por Construção:** Popule nós dinâmicos exclusivamente via `element.textContent`, `$el.text()` ou clonagem de `<template>` HTML; **nunca** concatene dados externos ou de API dentro de `innerHTML`, `insertAdjacentHTML`, `$.html()` ou `$.append("<li>" + valor)`.
6. **Gateway HTTP Único com Cancelamento e Estados de UI:** Centralize `fetch` / `$.ajax` em um módulo *Gateway* com timeout explícito, envio de token CSRF em mutações, cancelamento de requisições em corrida (`AbortController` ou `jqXHR.abort()`) e atualização clara dos estados `loading`, `empty` e `error`.
7. ⚠️ **Vanilla moderno antes de jQuery em código novo:** Em projetos novos sem legado, APIs nativas modernas (`fetch`, `querySelector`, `classList`, `<dialog>`, `<template>`, ES Modules) dispensam jQuery; em sistemas legados que já carregam jQuery, mantenha consistência modular dentro dele em vez de misturar estilos incompatíveis no mesmo widget.

## Padrões e Blueprints de Construção
- **Mapeamento Problema → Padrão:**
  - `$(document).ready` de 1.500 linhas manipulando tudo globalmente → **Módulos por `data-module` escopados ao `$root` + `destroy()`**.
  - `.on("click", ...)` quebrando após recarregar tabela via AJAX → **Event Delegation no contêiner pai com namespace (`.orders`)**.
  - Script quebrando porque designer renomeou `.btn-blue` → **Seletores desacoplados via `data-action` / `data-role`**.
  - Concatenação de HTML em string gerando risco XSS → **Clonagem de `<template>` + preenchimento via `.textContent` / `.text()`**.
  - Busca digitada sobrepondo resultado mais antigo → **Gateway HTTP com `AbortController` / `jqXHR.abort()`**.
- **Checklist de Gate (antes de entregar módulo HTML/Vanilla/jQuery):**
  1. Nenhuma classe visual de CSS é usada como seletor JS/jQuery?
  2. Todos os dados dinâmicos passam por `.textContent`/`.text()` (zero `innerHTML`/`$.html()` com strings interpoladas)?
  3. Eventos estão delegados com namespace/cleanup e requisições concorrentes têm timeout + abort?
- **Referências Canônicas (carregar apenas ao implementar código no Modo Construção):**
  - Leia [references/vanilla_semantic_module.html](references/vanilla_semantic_module.html) para blueprint completo em HTML5 puro + CSS + ES Module (`type="module"`) com `<template>`, `<dialog>`, estado em memória, `data-action`, `AbortController` e `textContent` seguro.
  - Leia [references/jquery_modular_widget.js](references/jquery_modular_widget.js) para blueprint de widget jQuery modular escopado a `$root`, delegação com namespace `.orders`, Gateway `$.ajax` com abort/timeout e renderização segura via `.text()`.

## Processo
### Modo Construção (Criar / Implementar / Refatorar)
1. **Leia** templates HTML, arquivos CSS, scripts JS/jQuery existentes e endpoints consumidos.
2. **Planeje** definindo estrutura HTML5 semântica, atributos `data-module`/`data-action`, objeto de estado em memória e *Gateway* HTTP (alinhe layout/estilo visual com `kb-ui-design-systems` se houver nova interface).
3. **Implemente** marcação semântica e `<template>`, módulos ESM/jQuery escopados com delegação e inserção segura via `.textContent`/`.text()` (carregue `references/` se útil).
4. **Valide** navegação por teclado, cancelamento de requisições rápidas, limpeza de listeners e ausência de erros no console; registre N/A com justificativa.

### Modo Auditoria (Somente Leitura)
1. **Leia** arquivos `.html`, templates server-side e scripts `.js` sem alterar arquivos.
2. **Audite** cada item do Checklist de avaliação, destacando pontos de DOM XSS (`innerHTML`/`$.html()`), acoplamento a classes CSS, vazamento global e corrida em AJAX.
3. **Escreva** o relatório em `.arc_forge_reports/kb-web-vanilla-jquery.md` com o checklist preenchido e refatorações priorizadas, incluindo ao final (no arquivo e na resposta ao usuário) a tabela de totais (`Crítico | Alto | Médio | Baixo | Total de Pontos`).

## Checklist de avaliação
- [ ] HTML5 semântico (`main`, `form`, `button`, `dialog`, `template`) sustenta acessibilidade e *progressive enhancement*, sem lógica de domínio acoplada ao template (Fowler, cap. 14).
- [ ] Comportamento JS/jQuery usa atributos `data-*`, totalmente desacoplado de classes visuais CSS.
- [ ] Estado da interface vive em memória no módulo JS, jamais extraído por parsing de texto do DOM.
- [ ] Módulos usam ES Modules ou escopo em `$root` com *event delegation* nomeada e limpeza (`destroy`/`off`), sem poluir `window`.
- [ ] Dados dinâmicos usam `.textContent` / `.text()` / `<template>`, sem interpolação insegura em `innerHTML` ou `$.html()`.
- [ ] Requisições `fetch`/`$.ajax` passam por *Gateway* com timeout, proteção CSRF, cancelamento de corrida e tratamento dos estados `loading`/`empty`/`error`.

## Anti-padrões
- **DOM-as-Database & CSS Coupling:** *Em vez disso:* armazene o estado em objeto JS e use `data-action`/`data-id`. *Detectar:* `$(".btn-azul").click(() => Number($("#preco").text().slice(3)))`.
- **DOM XSS por Concatenação de HTML:** *Em vez disso:* clone `<template>` e preencha campos com `.textContent` ou `$el.text()`. *Detectar:* `$("#lista").append("<li>" + item.nome + "</li>")` ou `el.innerHTML = data.bio`.
- **Ready-Soup Global:** *Em vez disso:* encapsule em módulos pequenos ligados a `data-module`. *Detectar:* arquivo único de 1.000+ linhas dentro de `$(function() { ... })` com variáveis globais em `window`.
- **AJAX Sem Abort nem Namespace:** *Em vez disso:* aborte a requisição anterior em voo e use `.on("click.meuModulo", ...)`. *Detectar:* múltiplas buscas em paralelo retornando fora de ordem ou eventos duplicados após recarregar trecho da página.
