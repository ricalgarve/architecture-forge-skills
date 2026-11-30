#!/usr/bin/env node

import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join, resolve } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const pkg = JSON.parse(readFileSync(join(__dirname, '../package.json'), 'utf8'));

const [,, command, ...args] = process.argv;

const commands = {
  install:   '../lib/commands/install.js',
  update:    '../lib/commands/update.js',
  status:    '../lib/commands/status.js',
  uninstall: '../lib/commands/uninstall.js',
};

const help = `
  architecture-forge v${pkg.version} — suite de skills de arquitetura e design patterns em Modo Dual (construção e auditoria)

  Uso: npx architecture-forge-skills <comando>

  Comandos:
    install      Instala os skills kb-* no projeto atual
                 Flags: --all  --engine=<id,id,...>  --skills=<nome,...>  --target=<pasta>
    update       Atualiza os skills instalados para a versão do pacote
                 Preserva (e avisa sobre) qualquer arquivo que você tenha editado
    status       Mostra o que está instalado no projeto atual
    uninstall    Remove apenas o que o instalador criou (nunca toca no resto)

  Fluxo de uso após instalar:
    1. Abra o projeto no seu agente de IA (Claude Code, Codex, Cursor, Vibe, Antigravity...)
    2. Digite o skill orquestrador da suíte para construir ou auditar, ou um skill específico (ex.: "kb-clean-architecture")
    3. Modo Construção: os skills guiam a implementação; Modo Auditoria: somente leitura, relatórios em <skill>-report/audit.md

  Documentação: README.md
`;

if (!command || command === '--help' || command === '-h') {
  console.log(help);
  process.exit(0);
}

if (command === '--version' || command === '-v') {
  console.log(pkg.version);
  process.exit(0);
}

if (!commands[command]) {
  console.error(`\n  Comando desconhecido: "${command}"`);
  console.error('  Execute "npx architecture-forge-skills --help" para ver os comandos.\n');
  process.exit(1);
}

const mod = await import(commands[command]);
await mod.default(args, {
  pkgRoot: resolve(__dirname, '..'),
  version: pkg.version,
});
