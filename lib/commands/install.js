import { existsSync, readFileSync } from 'fs';
import { join, resolve } from 'path';
import { detectEngines } from '../detector.js';
import {
  listSkillDirs, copySkill, upsertEntryBlock, writeState, writeManifest, readState, sha256, walkFiles, relFrom,
} from '../writer.js';
import { parseArgs, splitList } from '../args.js';
import { ui, log, warn } from '../ui.js';
import { ask } from '../prompt.js';

export default async function install(args, { pkgRoot, version }) {
  const opts = parseArgs(args);
  const target = resolve(opts.target || process.cwd());

  if (readState(target)) {
    log(ui.yellow('!'), `architecture-forge já está instalado em ${target} (v${readState(target).version}).`);
    log('  Para atualizar, use: npx architecture-forge-skills update');
    return;
  }

  const detected = detectEngines(target);

  // 1. Escolha de engines
  let chosen;
  if (opts.engine) {
    const ids = splitList(opts.engine);
    chosen = detected.filter((e) => ids.includes(e.id));
    if (chosen.length !== ids.length) {
      warn(`Engine(s) desconhecida(s): ${ids.filter((id) => !detected.some((e) => e.id === id)).join(', ')}`);
      return;
    }
  } else if (opts.all) {
    chosen = detected.filter((e) => e.detected);
    if (chosen.length === 0) chosen = [detected.find((e) => e.id === 'codex')]; // fallback universal
  } else {
    const d = detected.filter((e) => e.detected);
    log(`\n  Engines detectadas em ${target}:`);
    d.forEach((e) => log(`    ${ui.green('*')} ${e.name} (${e.id})`));
    if (d.length === 0) log('    (nenhuma detectada — escolha manualmente abaixo)');
    log('\n  Todas as engines suportadas:');
    detected.forEach((e, i) => log(`    ${i + 1}. ${e.name} (${e.id})${e.detected ? '' : ui.dim('  (não detectada)')}`));
    const answer = await ask('\n  Números das engines a instalar (ex.: 1,3 — vazio = detectadas, a = todas): ');
    const picked = answer.trim().toLowerCase();
    if (!picked) {
      chosen = d.length > 0 ? d : [detected.find((e) => e.id === 'codex')]; // fallback universal
    } else if (picked === 'a' || picked === 'todas') {
      chosen = detected;
    } else {
      const nums = [...new Set(picked.split(/[,\s]+/).filter(Boolean).map(Number))];
      const picks = nums.map((n) => detected[n - 1]);
      if (picks.some((p) => !p)) {
        warn('Seleção inválida.');
        return;
      }
      chosen = picks;
    }
  }

  // 2. Escolha de skills
  const allSkills = listSkillDirs(pkgRoot);
  let skills = allSkills;
  if (opts.skills) {
    const wanted = splitList(opts.skills);
    skills = allSkills.filter((s) => wanted.includes(s.split(/[\\/]/).pop()));
    if (skills.length === 0) {
      warn(`Nenhum skill encontrado entre: ${wanted.join(', ')}`);
      return;
    }
  }

  // 3. Copia skills (agrupando por pasta de destino para não duplicar)
  const byDir = new Map();
  for (const e of chosen) {
    if (!byDir.has(e.skillsDir)) byDir.set(e.skillsDir, []);
    byDir.get(e.skillsDir).push(e);
  }

  const manifest = {};
  const createdFiles = [];
  const entryFiles = [];
  let copied = 0;

  for (const [dir] of byDir) {
    for (const skillDir of skills) {
      const r = copySkill(skillDir, target, dir);
      if (r.created) {
        copied++;
        for (const f of walkFiles(r.dest)) {
          const rel = relFrom(target, f);
          createdFiles.push(rel);
          manifest[rel] = sha256(f);
        }
      }
    }
  }

  // 4. Arquivos de entrada com bloco marcado
  const seenEntries = new Set();
  for (const e of chosen) {
    if (!e.entryFile || seenEntries.has(e.entryFile)) continue;
    seenEntries.add(e.entryFile);
    const entryPath = join(target, e.entryFile);
    const existed = existsSync(entryPath);
    const r = upsertEntryBlock(entryPath, version);
    if (r.changed) {
      const rel = e.entryFile;
      entryFiles.push(rel);
      createdFiles.push(rel);
      manifest[rel] = sha256(entryPath);
      log(ui.green('+'), `${rel} ${existed ? '(bloco adicionado ao arquivo existente)' : '(criado)'}`);
    } else {
      entryFiles.push(e.entryFile);
      log(ui.dim('='), `${e.entryFile} (bloco já atualizado)`);
    }
  }

  // 5. Estado
  const state = {
    version,
    installedAt: new Date().toISOString(),
    engines: chosen.map((e) => e.id),
    entryFiles,
    skills: skills.map((s) => s.split(/[\\/]/).pop()),
    skillsDirs: [...byDir.keys()],
    createdFiles,
  };
  writeState(target, state);
  writeManifest(target, manifest);

  log('');
  log(ui.bold(`  Instalação concluída — architecture-forge v${version}`));
  log(`  Skills copiados: ${copied} de ${skills.length} (${state.skills.length} skills, ${byDir.size} pasta(s) de destino)`);
  log(`  Engines: ${chosen.map((e) => e.name).join(', ')}`);
  log(`  Estado: ${join(target, '.arc_forge')}/`);
  log('');
  log('  Próximo passo: abra o projeto no seu agente de IA e digite `arc-guide` (construir ou auditar) ou o skill `kb-*` desejado.');
  log('');
}
