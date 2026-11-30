import { existsSync, rmSync, readdirSync } from 'fs';
import { join, resolve, dirname } from 'path';
import { readState, readManifest, removeEntryBlock } from '../writer.js';
import { parseArgs } from '../args.js';
import { ui, log, warn } from '../ui.js';
import { confirm } from '../prompt.js';

export default async function uninstall(args, { pkgRoot, version }) {
  const opts = parseArgs(args);
  const target = resolve(opts.target || process.cwd());
  const state = readState(target);

  if (!state) {
    warn(`architecture-forge não está instalado em ${target}. Nada a remover.`);
    return;
  }

  if (!opts.yes) {
    const ok = await confirm(`  Remover architecture-forge v${state.version} de ${target}? (apenas arquivos criados pelo instalador)`);
    if (!ok) {
      log('  Cancelado.');
      return;
    }
  }

  // 1. Pastas de skills criadas pelo instalador
  const skillDirs = new Set();
  for (const rel of state.createdFiles) {
    const m = rel.match(/^(.+)\/skills\/([^/]+)\/SKILL\.md$/);
    if (m) skillDirs.add(`${m[1]}/skills/${m[2]}`);
  }
  for (const dir of skillDirs) {
    const abs = join(target, dir);
    if (existsSync(abs)) {
      rmSync(abs, { recursive: true, force: true });
      log(ui.green('-'), dir);
    }
  }

  // 2. Blocos nos arquivos de entrada (preserva todo o resto do arquivo)
  for (const entryFile of state.entryFiles) {
    if (removeEntryBlock(join(target, entryFile))) log(ui.green('-'), `${entryFile} (bloco removido)`);
  }

  // 3. Pastas .arc_forge
  const aieDir = join(target, '.arc_forge');
  if (existsSync(aieDir)) {
    rmSync(aieDir, { recursive: true, force: true });
    log(ui.green('-'), '.arc_forge/');
  }

  // 4. Pasta de skills vazia (ex.: .claude/skills sem outros skills)
  for (const dir of state.skillsDirs) {
    const abs = join(target, dir);
    try {
      if (existsSync(abs)) {
        if (readdirSync(abs).length === 0) {
          rmSync(abs, { recursive: true, force: true });
          rmSync(dirname(abs), { recursive: true, force: true });
          log(ui.dim('-'), `${dir} (vazia, removida)`);
        }
      }
    } catch {
      // diretório já removido — ok
    }
  }

  log('');
  log(ui.bold('  Desinstalação concluída.'));
  log('  Nenhum outro arquivo do seu projeto foi tocado.');
  log('');
}
