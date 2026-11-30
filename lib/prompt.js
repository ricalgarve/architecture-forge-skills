import readline from 'node:readline/promises';
import { stdin, stdout } from 'node:process';

export async function ask(question) {
  const rl = readline.createInterface({ input: stdin, output: stdout });
  try {
    return (await rl.question(question)).trim();
  } finally {
    rl.close();
  }
}

export async function confirm(question, def = true) {
  const hint = def ? '[S/n]' : '[s/N]';
  const answer = await ask(`${question} ${hint} `);
  if (!answer) return def;
  return /^(s|sim|y|yes)$/i.test(answer);
}
