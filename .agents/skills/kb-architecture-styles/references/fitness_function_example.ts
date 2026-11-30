// Referência Canônica: Fitness Functions Estruturais (Isolamento, DAG, Main Sequence) + Contrato Microkernel
// Baseado em Richards & Ford (Fundamentals of Software Architecture, cap. 3, 6, 10 e 12).

// === 1. Contrato Microkernel de domínio fiscal (Core + Plug-ins por jurisdição) ===
export interface TaxCalculationResult {
  readonly jurisdictionCode: string;
  readonly taxCents: number;
  readonly exempt: boolean;
}

export interface TaxRulePlugin {
  readonly jurisdictionCode: string;
  calculate(subtotalCents: number, itemCategory: string): TaxCalculationResult;
}

export class TaxPluginRegistry {
  private readonly plugins = new Map<string, TaxRulePlugin>();

  register(plugin: TaxRulePlugin): void {
    this.plugins.set(plugin.jurisdictionCode, plugin);
  }

  evaluate(jurisdictionCode: string, subtotalCents: number, itemCategory: string): TaxCalculationResult {
    const plugin = this.plugins.get(jurisdictionCode);
    if (!plugin) {
      throw new Error(`Plug-in fiscal não registrado para: ${jurisdictionCode}`);
    }
    return plugin.calculate(subtotalCents, itemCategory);
  }
}

// === 2. Fitness Functions Estruturais para Pipeline de CI ===
export interface FileDependency {
  readonly path: string;
  readonly imports: readonly string[];
}

export function assertNoForbiddenImports(
  files: readonly FileDependency[],
  fromPrefix: string,
  forbiddenPrefix: string,
): void {
  const violations = files
    .filter((f) => f.path.startsWith(fromPrefix))
    .flatMap((f) =>
      f.imports
        .filter((imp) => imp.startsWith(forbiddenPrefix))
        .map((imp) => `${f.path} -> ${imp}`),
    );

  if (violations.length > 0) {
    throw new Error(`Fitness function falhou (dependência proibida):\n${violations.join("\n")}`);
  }
}

/** Garante ausência de ciclos entre módulos de um Monólito Modular (grafo DAG). */
export function assertAcyclicModules(moduleGraph: Record<string, readonly string[]>): void {
  const state = new Map<string, "visiting" | "visited">();

  const visit = (node: string, stack: string[]): void => {
    const current = state.get(node);
    if (current === "visited") return;
    if (current === "visiting") {
      throw new Error(`Fitness function falhou (ciclo entre módulos): ${[...stack, node].join(" -> ")}`);
    }
    state.set(node, "visiting");
    for (const dep of moduleGraph[node] ?? []) {
      visit(dep, [...stack, node]);
    }
    state.set(node, "visited");
  };

  for (const mod of Object.keys(moduleGraph)) {
    visit(mod, []);
  }
}

/** Calcula Distância da Sequência Principal (Richards & Ford, cap. 3): D = |A + I - 1|. */
export function distanceFromMainSequence(stats: {
  abstractTypes: number;
  totalTypes: number;
  afferentCoupling: number;
  efferentCoupling: number;
}): number {
  const abstractness = stats.totalTypes === 0 ? 0 : stats.abstractTypes / stats.totalTypes;
  const totalCoupling = stats.afferentCoupling + stats.efferentCoupling;
  const instability = totalCoupling === 0 ? 0 : stats.efferentCoupling / totalCoupling;
  return Math.abs(abstractness + instability - 1);
}
