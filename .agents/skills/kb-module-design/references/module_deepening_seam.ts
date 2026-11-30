// Referência Canônica: Deepening de Módulos Rasos (Ousterhout, cap. 4, 5 e 9; improve-codebase-architecture)
//
// Antes (fragmentação e vazamento de formato entre 3 módulos rasos):
// ```mermaid
// flowchart LR
//   Caller -->|"1. readRaw()"| FileReader
//   Caller -->|"2. parseIni()"| IniParser
//   Caller -->|"3. validate()"| ConfigValidator
//   FileReader -.->|"vaza encoding/path"| Caller
//   IniParser -.->|"vaza formato INI"| Caller
// ```
//
// Depois (1 Deep Module coeso — formato, cache e validação encapsulados, testável pela interface pública):
// ```mermaid
// flowchart LR
//   Caller -->|"loadConfig(path, defaults)"| ConfigStore["ConfigStore (Deep Module)"]
// ```

export interface AppConfig {
  readonly port: number;
  readonly logLevel: "info" | "warn" | "error";
}

const DEFAULT_CONFIG: AppConfig = { port: 3000, logLevel: "info" };

/**
 * Módulo profundo: oculta leitura, formato chave=valor, defaults e tolerância a campos ausentes.
 * A interface pública é a própria superfície de teste (sem extrair helpers artificiais).
 */
export class ConfigStore {
  parseAndResolve(rawContent: string | null, overrides: Partial<AppConfig> = {}): AppConfig {
    const parsed: Partial<AppConfig> = {};
    if (rawContent) {
      for (const line of rawContent.split(/\r?\n/)) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith("#")) continue;
        const [rawKey, rawVal] = trimmed.split("=", 2).map((s) => s.trim());
        if (rawKey === "port" && rawVal && /^\d+$/.test(rawVal)) {
          parsed.port = Number(rawVal);
        } else if (rawKey === "logLevel" && (rawVal === "info" || rawVal === "warn" || rawVal === "error")) {
          parsed.logLevel = rawVal;
        }
      }
    }
    // Define erros banais fora da existência: arquivo ausente ou linha malformada cai nos defaults seguros.
    return { ...DEFAULT_CONFIG, ...parsed, ...overrides };
  }
}
