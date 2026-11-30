// Referência Canônica: Teste de Regressão Red-Green + Instrumentação Diagnóstica de Fronteira
// Baseado em Fowler (Refactoring, cap. 4) e obra/superpowers (test-driven-development, systematic-debugging — MIT).

// === 1. Instrumentação Diagnóstica de Fronteiras (Fase 1 da Depuração Sistemática) ===
// Use temporariamente em falhas multi-camada para localizar exatamente em qual camada o invariante quebra.
export async function traceBoundary<TIn, TOut>(
  boundaryName: string,
  input: TIn,
  fn: (data: TIn) => Promise<TOut>,
  sink: (entry: { boundary: string; ok: boolean; durationMs: number; detail?: string }) => void,
): Promise<TOut> {
  const startedAt = Date.now();
  try {
    const output = await fn(input);
    sink({ boundary: boundaryName, ok: true, durationMs: Date.now() - startedAt });
    return output;
  } catch (err) {
    sink({
      boundary: boundaryName,
      ok: false,
      durationMs: Date.now() - startedAt,
      detail: err instanceof Error ? err.message : String(err),
    });
    throw err;
  }
}

// === 2. Exemplo de Regressão Orientada a Teste (Red -> Green -> Refactor) ===
export function applyCouponPercent(totalCents: number, percent: number): number {
  if (!Number.isInteger(totalCents) || totalCents < 0) {
    throw new Error("totalCents deve ser inteiro não-negativo");
  }
  if (percent < 0 || percent > 100) {
    throw new Error("Percentual fora do intervalo permitido");
  }
  return Math.round(totalCents * (1 - percent / 100));
}

// Verificação determinística executável sem framework acoplado:
export function verifyCouponRegression(): void {
  const result = applyCouponPercent(10_000, 15);
  if (result !== 8_500) {
    throw new Error(`Regressão detectada: esperado 8500, recebido ${result}`);
  }
  let rejectedInvalid = false;
  try {
    applyCouponPercent(10_000, 150);
  } catch {
    rejectedInvalid = true;
  }
  if (!rejectedInvalid) {
    throw new Error("Falha ao rejeitar percentual > 100");
  }
}
