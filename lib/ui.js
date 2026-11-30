const c = (code, s) => (process.stdout.isTTY ? `\x1b[${code}m${s}\x1b[0m` : String(s));

export const ui = {
  bold: (s) => c('1', s),
  dim: (s) => c('2', s),
  green: (s) => c('32', s),
  yellow: (s) => c('33', s),
  red: (s) => c('31', s),
  cyan: (s) => c('36', s),
};

export function log(...parts) {
  console.log(...parts);
}

export function warn(...parts) {
  console.log(ui.yellow('!'), ...parts);
}

export function fail(...parts) {
  console.error(ui.red('x'), ...parts);
}
