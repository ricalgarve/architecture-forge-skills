import { join, resolve } from 'path';
import { readState } from '../writer.js';
import { parseArgs } from '../args.js';
import { ui, log, warn } from '../ui.js';

export default async function status(args, { pkgRoot, version }) {
  const opts = parseArgs(args);
  const target = resolve(opts.target || process.cwd());
  const state = readState(target);

  if (!state) {
    warn(`architecture-forge não está instalado em ${target}.`);
    log(`  Versão disponível do pacote: ${version}`);
    log('  Para instalar, use: npx architecture-forge-skills install');
    return;
  }

  log('');
  log(ui.bold(`  architecture-forge v${state.version}`) + ui.dim(`  (pacote: v${version})`));
  log(`  Instalado em: ${target}`);
  log(`  Instalado em: ${state.installedAt}`);
  log(`  Engines: ${state.engines.join(', ')}`);
  log(`  Skills (${state.skills.length}): ${state.skills.join(', ')}`);
  log(`  Pastas de skills: ${state.skillsDirs.join(', ')}`);
  log(`  Arquivos de entrada: ${state.entryFiles.join(', ') || 'nenhum'}`);
  log(`  Arquivos criados: ${state.createdFiles.length}`);
  log('');
}
