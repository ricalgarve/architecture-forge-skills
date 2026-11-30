import { existsSync, mkdirSync, readFileSync, writeFileSync, cpSync, rmSync, readdirSync } from 'fs';
import { join, basename, relative, dirname } from 'path';
import { createHash } from 'crypto';

export const AF_DIR = '.arc_forge';
export const START_TAG = (v) => `<!-- architecture-forge:start v${v} -->`;
export const END_TAG = '<!-- architecture-forge:end -->';

export function sha256(filePath) {
  return createHash('sha256').update(readFileSync(filePath)).digest('hex');
}

export function readState(root) {
  const p = join(root, AF_DIR, 'state.json');
  if (!existsSync(p)) return null;
  try {
    return JSON.parse(readFileSync(p, 'utf8'));
  } catch {
    return null;
  }
}

export function writeState(root, state) {
  mkdirSync(join(root, AF_DIR), { recursive: true });
  writeFileSync(join(root, AF_DIR, 'state.json'), JSON.stringify(state, null, 2) + '\n');
}

export function readManifest(root) {
  const p = join(root, AF_DIR, 'manifest.json');
  if (!existsSync(p)) return {};
  try {
    return JSON.parse(readFileSync(p, 'utf8'));
  } catch {
    return {};
  }
}

export function writeManifest(root, manifest) {
  mkdirSync(join(root, AF_DIR), { recursive: true });
  writeFileSync(join(root, AF_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
}

export function listSkillDirs(pkgRoot) {
  const dir = join(pkgRoot, '.agents', 'skills');
  return readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => join(dir, d.name))
    .sort();
}

// Copia um skill para o destino apenas se ele ainda não existe lá.
// Nunca sobrescreve: se o destino existe (skill de outra suíte ou edição
// do usuário), reporta como ignorado.
export function copySkill(skillDir, targetRoot, skillsDir) {
  const name = basename(skillDir);
  const dest = join(targetRoot, skillsDir, name);
  if (existsSync(dest)) {
    return { name, dest, created: false, reason: 'já existe' };
  }
  mkdirSync(dirname(dest), { recursive: true });
  cpSync(skillDir, dest, { recursive: true });
  return { name, dest, created: true };
}

export function entryBlock(version) {
  return [
    START_TAG(version),
    '## Architecture Forge Skills (kb-*)',
    '',
    'Suite de skills de arquitetura e design patterns em Modo Dual (Construção ou Auditoria):',
    '- Modo Construção: guiam a criação/refatoração de sistemas com princípios, blueprints e checklists de arquitetura.',
    '- Modo Auditoria: somente leitura — gravam apenas relatórios centralizados em `.arc_forge_reports/` (com tabela de totais), sem alterar código.',
    '',
    '- Orquestrador: ative `arc-guide` — detecta o modo do pedido (construir ou auditar), seleciona os skills aplicáveis e define a ordem.',
    '- Domínio específico: ative o skill diretamente (ex.: `kb-clean-architecture`, `kb-design-patterns`, `kb-frontend-architecture`).',
    `- Skills instalados: veja \`.arc_forge/state.json\` (instalado pelo architecture-forge v${version}).`,
    END_TAG,
  ].join('\n');
}

// Insere ou substitui o bloco marcado da suíte no arquivo de entrada.
// Conteúdo fora do bloco é preservado sempre.
export function upsertEntryBlock(entryPath, version) {
  if (!entryPath) return { file: null, changed: false };
  let content = '';
  if (existsSync(entryPath)) content = readFileSync(entryPath, 'utf8');

  const startIdx = content.indexOf('<!-- architecture-forge:start');
  if (startIdx >= 0) {
    const endIdx = content.indexOf(END_TAG, startIdx);
    if (endIdx >= 0) {
      const next = content.slice(0, startIdx) + entryBlock(version) + content.slice(endIdx + END_TAG.length);
      if (next === content) return { file: entryPath, changed: false };
      mkdirSync(dirname(entryPath), { recursive: true });
      writeFileSync(entryPath, next);
      return { file: entryPath, changed: true, replaced: true };
    }
  }

  const sep = content && !content.endsWith('\n') ? '\n\n' : content ? '\n' : '';
  mkdirSync(dirname(entryPath), { recursive: true });
  writeFileSync(entryPath, content + sep + entryBlock(version) + '\n');
  return { file: entryPath, changed: true, appended: !content };
}

// Remove apenas o bloco da suíte; todo o restante do arquivo permanece.
export function removeEntryBlock(entryPath) {
  if (!entryPath || !existsSync(entryPath)) return false;
  const content = readFileSync(entryPath, 'utf8');
  const lines = content.split('\n');
  const start = lines.findIndex((l) => l.includes('architecture-forge:start'));
  if (start < 0) return false;
  const end = lines.findIndex((l, i) => i > start && l.includes('architecture-forge:end'));
  if (end < 0) return false;
  const kept = [...lines.slice(0, start), ...lines.slice(end + 1)];
  // limpa linhas vazias duplicadas deixadas pela remoção
  let out = kept.join('\n').replace(/\n{3,}/g, '\n\n').replace(/^\s*\n+/, '').replace(/\s+$/, '');
  if (out) out += '\n';
  writeFileSync(entryPath, out);
  return true;
}

export function walkFiles(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full));
    else out.push(full);
  }
  return out;
}

export function relFrom(root, p) {
  return relative(root, p).split('\\').join('/');
}

// Escreve um arquivo vindo do pacote e registra o sha no manifest.
export function writeFileTracked(targetRoot, relPath, sourcePath, manifest) {
  const dest = join(targetRoot, relPath);
  mkdirSync(dirname(dest), { recursive: true });
  cpSync(sourcePath, dest);
  manifest[relFrom(targetRoot, dest)] = sha256(dest);
}
