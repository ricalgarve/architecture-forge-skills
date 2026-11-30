// Teste de ponta a ponta do instalador em diretório temporário.
// Como a suíte ainda não tem skills publicados, o teste monta um pacote
// temporário (cópia de bin/lib/package.json) com skills dummy kb-* e roda
// os cenários contra ele — validando o motor do instalador de ponta a ponta.
// Uso: node scripts/test-installer.mjs
import { execFileSync } from 'child_process';
import { mkdtempSync, existsSync, readFileSync, writeFileSync, rmSync, mkdirSync, cpSync } from 'fs';
import { join, dirname } from 'path';
import { tmpdir } from 'os';
import { fileURLToPath } from 'url';

const pkgRoot = join(dirname(fileURLToPath(import.meta.url)), '..');

let failures = 0;
function check(cond, label) {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures++;
    console.error(`  FAIL ${label}`);
  }
}

const tmp = mkdtempSync(join(tmpdir(), 'aff-test-'));
const aieBin = join(pkgRoot, 'bin', 'arc_forge.js');

try {
  // Pacote temporário com skills dummy
  const pkg = join(tmp, 'pkg');
  for (const item of ['bin', 'lib', 'package.json']) {
    cpSync(join(pkgRoot, item), join(pkg, item), { recursive: true });
  }
  const dummySkill = (name, extra) => {
    const dir = join(pkg, '.agents/skills', name);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'SKILL.md'), `---\nname: ${name}\ndescription: dummy ${name}\n---\n\n# ${name}\n`);
    if (extra) {
      mkdirSync(join(dir, 'references'), { recursive: true });
      writeFileSync(join(dir, 'references', extra), '# snippet\n');
    }
  };
  dummySkill('kb-clean-architecture', 'layering.py');
  dummySkill('kb-design-patterns');
  const pkgBin = join(pkg, 'bin', 'arc_forge.js');

  // Cenário 1: projeto com Claude Code e Codex "detectáveis"
  mkdirSync(join(tmp, 'proj1', '.claude'), { recursive: true });
  writeFileSync(join(tmp, 'proj1', 'AGENTS.md'), '# Meu projeto\n\nInstruções do usuário aqui.\n');
  const p1 = join(tmp, 'proj1');

  const out1 = execFileSync(process.execPath, [pkgBin, 'install', '--all', '--target=' + p1], { encoding: 'utf8' });
  check(out1.includes('Instalação concluída'), 'install --all conclui');
  check(existsSync(join(p1, '.claude/skills/kb-clean-architecture/SKILL.md')), 'skill copiado para .claude/skills');
  check(existsSync(join(p1, '.agents/skills/kb-clean-architecture/SKILL.md')), 'skills universais em .agents/skills');
  check(existsSync(join(p1, '.agents/skills/kb-clean-architecture/references/layering.py')), 'references/ copiado no install');
  const m1 = JSON.parse(readFileSync(join(p1, '.arc_forge/manifest.json'), 'utf8'));
  check(Boolean(m1['.agents/skills/kb-clean-architecture/references/layering.py']), 'references/ registrado no manifest');
  check(existsSync(join(p1, '.arc_forge/state.json')), 'state.json criado');
  check(existsSync(join(p1, '.arc_forge/manifest.json')), 'manifest.json criado');

  const agents = readFileSync(join(p1, 'AGENTS.md'), 'utf8');
  check(agents.includes('# Meu projeto'), 'conteúdo pré-existente do AGENTS.md preservado');
  check(agents.includes('architecture-forge:start'), 'bloco marcado inserido no AGENTS.md');
  const claudeMd = readFileSync(join(p1, 'CLAUDE.md'), 'utf8');
  check(claudeMd.includes('architecture-forge:start'), 'CLAUDE.md criado com bloco');

  // Status
  const outS = execFileSync(process.execPath, [pkgBin, 'status', '--target=' + p1], { encoding: 'utf8' });
  check(outS.includes('claude-code') && outS.includes('codex'), 'status lista engines');

  // Cenário 2: update preservando arquivo editado pelo usuário e sincronizando novos arquivos (references/)
  const edited = join(p1, '.agents/skills/kb-clean-architecture/SKILL.md');
  writeFileSync(edited, '---\nname: kb-clean-architecture\ndescription: editado pelo usuario\n---\n');
  const refRel = '.claude/skills/kb-design-patterns/references/gof_catalog.py';
  const pkgRefAbs = join(pkg, '.agents/skills/kb-design-patterns/references/gof_catalog.py');
  mkdirSync(dirname(pkgRefAbs), { recursive: true });
  writeFileSync(pkgRefAbs, '# pattern\n'); // "nova versão do pacote" traz arquivo novo
  rmSync(join(p1, refRel), { force: true });
  const oldManifest = JSON.parse(readFileSync(join(p1, '.arc_forge/manifest.json'), 'utf8'));
  delete oldManifest[refRel];
  writeFileSync(join(p1, '.arc_forge/manifest.json'), JSON.stringify(oldManifest, null, 2) + '\n');
  const oldState = JSON.parse(readFileSync(join(p1, '.arc_forge/state.json'), 'utf8'));
  oldState.createdFiles = oldState.createdFiles.filter((f) => f !== refRel);
  writeFileSync(join(p1, '.arc_forge/state.json'), JSON.stringify(oldState, null, 2) + '\n');

  const pkgVersion = JSON.parse(readFileSync(join(pkg, 'package.json'), 'utf8')).version;
  // simula nova versão do pacote temporariamente
  const pkgJsonPath = join(pkg, 'package.json');
  const pkgJson = JSON.parse(readFileSync(pkgJsonPath, 'utf8'));
  pkgJson.version = '0.9.9';
  writeFileSync(pkgJsonPath, JSON.stringify(pkgJson, null, 2) + '\n');
  try {
    const outU = execFileSync(process.execPath, [pkgBin, 'update', '--target=' + p1], { encoding: 'utf8' });
    check(outU.includes('preservado'), 'update avisa sobre arquivo editado');
    check(readFileSync(edited, 'utf8').includes('editado pelo usuario'), 'edição do usuário preservada no update');
    check(existsSync(join(p1, refRel)), 'update sincroniza novos arquivos (references/) em skills instalados');
    const newManifest = JSON.parse(readFileSync(join(p1, '.arc_forge/manifest.json'), 'utf8'));
    check(Boolean(newManifest[refRel]), 'novo arquivo adicionado ao manifest.json após update');
    const claudeSkill = readFileSync(join(p1, '.claude/skills/kb-clean-architecture/SKILL.md'), 'utf8');
    check(claudeSkill.length > 0, 'skill intacto atualizado');
    const st = JSON.parse(readFileSync(join(p1, '.arc_forge/state.json'), 'utf8'));
    check(st.version === '0.9.9', 'state.json atualizado para nova versão');
    check(st.createdFiles.includes(refRel), 'novo arquivo adicionado a createdFiles após update');
  } finally {
    pkgJson.version = pkgVersion;
    writeFileSync(pkgJsonPath, JSON.stringify(pkgJson, null, 2) + '\n');
  }

  // Cenário 3: uninstall remove só o que criamos
  const outR = execFileSync(process.execPath, [pkgBin, 'uninstall', '--yes', '--target=' + p1], { encoding: 'utf8' });
  check(!existsSync(join(p1, '.claude/skills/kb-clean-architecture')), 'pasta de skill removida');
  check(!existsSync(join(p1, '.arc_forge')), '.arc_forge removido');
  const agentsAfter = readFileSync(join(p1, 'AGENTS.md'), 'utf8');
  check(agentsAfter.includes('# Meu projeto'), 'AGENTS.md do usuário segue intacto após uninstall');
  check(!agentsAfter.includes('architecture-forge:start'), 'bloco removido do AGENTS.md');

  // Cenário 4: engine escolhida explicitamente em projeto vazio
  // (não usa fallback por detecção para não depender de comandos do host)
  const p2 = join(tmp, 'proj2');
  mkdirSync(p2, { recursive: true });
  const out2 = execFileSync(process.execPath, [pkgBin, 'install', '--engine=codex', '--target=' + p2], { encoding: 'utf8' });
  check(out2.includes('Instalação concluída'), 'install com engine explícita conclui');
  check(existsSync(join(p2, '.agents/skills/kb-clean-architecture/SKILL.md')), 'skills copiados para .agents/skills');
  check(existsSync(join(p2, 'AGENTS.md')), 'AGENTS.md criado');

  // Cenário 5: coexistência com skill de terceiros de mesmo nível
  const p3 = join(tmp, 'proj3');
  mkdirSync(join(p3, '.agents/skills/outra-suite'), { recursive: true });
  writeFileSync(join(p3, '.agents/skills/outra-suite/SKILL.md'), '---\nname: outra-suite\n---\n');
  execFileSync(process.execPath, [pkgBin, 'install', '--all', '--target=' + p3], { encoding: 'utf8' });
  check(existsSync(join(p3, '.agents/skills/outra-suite/SKILL.md')), 'skill de terceiros não é tocado');
} finally {
  rmSync(tmp, { recursive: true, force: true });
}

console.log(failures === 0 ? '\n  Todos os testes passaram.\n' : `\n  ${failures} falha(s).\n`);
process.exit(failures === 0 ? 0 : 1);
