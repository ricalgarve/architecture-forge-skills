import { existsSync, mkdirSync, copyFileSync, readFileSync, writeFileSync } from 'fs';
import { join, resolve, dirname } from 'path';
import {
  readState, readManifest, writeManifest, writeState, sha256, upsertEntryBlock, walkFiles, relFrom,
} from '../writer.js';
import { parseArgs } from '../args.js';
import { ui, log, warn } from '../ui.js';

export default async function update(args, { pkgRoot, version }) {
  const opts = parseArgs(args);
  const target = resolve(opts.target || process.cwd());
  const state = readState(target);

  if (!state) {
    warn(`architecture-forge não está instalado em ${target}.`);
    log('  Para instalar, use: npx architecture-forge-skills install');
    return;
  }

  if (state.version === version) {
    log(`  Já está na versão ${version}. Nada a fazer.`);
  }

  const manifest = readManifest(target);
  const newManifest = {};
  let updated = 0;
  let skipped = 0;

  // 1. Skills: substitui arquivo a arquivo apenas se o atual bate com o manifest
  //    (ou seja, o usuário não mexeu nele). Arquivo editado é preservado e avisado.
  for (const [rel, oldSha] of Object.entries(manifest)) {
    if (rel === '.arc_forge/state.json' || rel === '.arc_forge/manifest.json' || state.entryFiles.includes(rel)) continue;

    const abs = join(target, rel);
    const skillsRel = rel.split('/skills/')[1];
    if (!skillsRel) continue;
    const src = join(pkgRoot, '.agents', 'skills', skillsRel);

    if (!existsSync(src)) continue; // skill removido da suíte — tratado no uninstall/reinstall

    if (!existsSync(abs)) {
      mkdirSync(dirname(abs), { recursive: true });
      copyFileSync(src, abs);
      newManifest[rel] = sha256(abs);
      updated++;
      continue;
    }

    if (sha256(abs) === oldSha) {
      copyFileSync(src, abs);
      newManifest[rel] = sha256(abs);
      updated++;
    } else {
      warn(`preservado (você editou): ${rel}`);
      newManifest[rel] = sha256(abs);
      skipped++;
    }
  }

  // 1b. Novos arquivos adicionados em novas versões de skills já instalados (ex.: references/*)
  const createdSet = new Set(state.createdFiles || []);
  for (const dir of state.skillsDirs || []) {
    const normDir = dir.replace(/\\/g, '/');
    for (const skillName of state.skills || []) {
      const srcSkillDir = join(pkgRoot, '.agents', 'skills', skillName);
      if (!existsSync(srcSkillDir)) continue;
      for (const srcFile of walkFiles(srcSkillDir)) {
        const rel = `${normDir}/${skillName}/${relFrom(srcSkillDir, srcFile)}`;
        if (Object.prototype.hasOwnProperty.call(manifest, rel)) continue;
        const abs = join(target, rel);
        if (!existsSync(abs)) {
          mkdirSync(dirname(abs), { recursive: true });
          copyFileSync(srcFile, abs);
          newManifest[rel] = sha256(abs);
          createdSet.add(rel);
          updated++;
        } else {
          warn(`preservado (já existia): ${rel}`);
          newManifest[rel] = sha256(abs);
          skipped++;
        }
      }
    }
  }

  // 2. Blocos de entrada: substitui o bloco marcado pela versão nova
  for (const entryFile of state.entryFiles) {
    const r = upsertEntryBlock(join(target, entryFile), version);
    if (r.changed) log(ui.green('~'), `${entryFile} (bloco atualizado para v${version})`);
    newManifest[entryFile] = sha256(join(target, entryFile));
  }

  // 3. Estado e manifest novos
  const newState = {
    ...state,
    version,
    updatedAt: new Date().toISOString(),
    createdFiles: [...createdSet],
  };
  writeState(target, newState);
  newManifest['.arc_forge/state.json'] = sha256(join(target, '.arc_forge/state.json'));
  writeManifest(target, newManifest);

  log('');
  log(ui.bold(`  Atualização concluída — v${state.version} → v${version}`));
  log(`  Arquivos atualizados: ${updated}`);
  if (skipped > 0) log(`  Arquivos preservados (editados por você): ${skipped}`);
  log('');
}
