import { existsSync } from 'fs';
import { join } from 'path';
import { execFileSync } from 'child_process';

function commandExists(cmd) {
  if (!/^[a-zA-Z0-9_-]+$/.test(cmd)) return false;
  try {
    const finder = process.platform === 'win32' ? 'where' : 'which';
    execFileSync(finder, [cmd], { stdio: 'pipe' });
    return true;
  } catch {
    return false;
  }
}

// Cada engine declara onde lê skills e qual arquivo de entrada reconhece.
// universalSkillsDir é a pasta compartilhada quando múltiplas engines coexistem.
export const ENGINES = [
  {
    id: 'mistral-vibe',
    name: 'Mistral Vibe',
    entryFile: 'AGENTS.md',
    skillsDir: '.agents/skills',
    universalSkillsDir: '.agents/skills',
  },
  {
    id: 'claude-code',
    name: 'Claude Code',
    entryFile: 'CLAUDE.md',
    skillsDir: '.claude/skills',
    universalSkillsDir: '.agents/skills',
  },
  {
    id: 'codex',
    name: 'Codex',
    entryFile: 'AGENTS.md',
    skillsDir: '.agents/skills',
    universalSkillsDir: '.agents/skills',
  },
  {
    id: 'cursor',
    name: 'Cursor',
    entryFile: '.cursorrules',
    skillsDir: '.agents/skills',
    universalSkillsDir: '.agents/skills',
  },
  {
    id: 'gemini-cli',
    name: 'Gemini CLI',
    entryFile: 'GEMINI.md',
    skillsDir: '.agents/skills',
    universalSkillsDir: '.agents/skills',
  },
  {
    id: 'antigravity',
    name: 'Antigravity',
    entryFile: 'AGENTS.md',
    skillsDir: '.agents/skills',
    universalSkillsDir: '.agents/skills',
  },
  {
    id: 'opencode',
    name: 'OpenCode',
    entryFile: 'AGENTS.md',
    skillsDir: '.agents/skills',
    universalSkillsDir: '.agents/skills',
  },
  {
    id: 'windsurf',
    name: 'Windsurf',
    entryFile: '.windsurfrules',
    skillsDir: '.agents/skills',
    universalSkillsDir: '.agents/skills',
  },
  {
    id: 'kiro',
    name: 'Kiro',
    entryFile: null,
    skillsDir: '.kiro/skills',
    universalSkillsDir: '.agents/skills',
  },
  {
    id: 'cline',
    name: 'Cline',
    entryFile: '.clinerules',
    skillsDir: '.agents/skills',
    universalSkillsDir: '.agents/skills',
  },
  {
    id: 'roo-code',
    name: 'Roo Code',
    entryFile: '.roorules',
    skillsDir: '.agents/skills',
    universalSkillsDir: '.agents/skills',
  },
  {
    id: 'github-copilot',
    name: 'GitHub Copilot',
    entryFile: '.github/copilot-instructions.md',
    skillsDir: '.agents/skills',
    universalSkillsDir: '.agents/skills',
  },
  {
    id: 'aider',
    name: 'Aider',
    entryFile: 'CONVENTIONS.md',
    skillsDir: '.agents/skills',
    universalSkillsDir: '.agents/skills',
  },
  {
    id: 'amazon-q',
    name: 'Amazon Q Developer',
    entryFile: '.amazonq/rules/aie.md',
    skillsDir: '.agents/skills',
    universalSkillsDir: '.agents/skills',
  },
];

export function detectEngines(projectRoot) {
  const detectors = {
    'mistral-vibe':   (r) => existsSync(join(r, '.vibe')) || commandExists('vibe'),
    'claude-code':    (r) => existsSync(join(r, '.claude')) || commandExists('claude'),
    'codex':          (r) => existsSync(join(r, 'AGENTS.md')) || commandExists('codex'),
    'cursor':         (r) => existsSync(join(r, '.cursor')) || existsSync(join(r, '.cursorrules')),
    'gemini-cli':     (r) => existsSync(join(r, 'GEMINI.md')) || commandExists('gemini'),
    'antigravity':    (r) => existsSync(join(r, '.antigravity')) || commandExists('agy'),
    'opencode':       (r) => existsSync(join(r, '.opencode')) || commandExists('opencode'),
    'windsurf':       (r) => existsSync(join(r, '.windsurf')) || existsSync(join(r, '.windsurfrules')),
    'kiro':           (r) => existsSync(join(r, '.kiro')) || commandExists('kiro'),
    'cline':          (r) => existsSync(join(r, '.clinerules')) || existsSync(join(r, '.cline')),
    'roo-code':       (r) => existsSync(join(r, '.roorules')) || existsSync(join(r, '.roo')),
    'github-copilot': (r) => existsSync(join(r, '.github', 'copilot-instructions.md')),
    'aider':          (r) => existsSync(join(r, '.aider.conf.yml')) || commandExists('aider'),
    'amazon-q':       (r) => existsSync(join(r, '.amazonq')) || commandExists('q'),
  };

  return ENGINES.map((engine) => ({
    ...engine,
    detected: detectors[engine.id]?.(projectRoot) ?? false,
  }));
}
