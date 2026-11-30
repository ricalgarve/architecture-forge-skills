// Referência Canônica: Strangler Fig Facade + Circuit Breaker com Timeout + Correlation ID
// Baseado em Nygard (Release It!, cap. 5), Newman (Building Microservices, cap. 13) e jeffallan/claude-skills (MIT).

export interface CorrelationContext {
  readonly correlationId: string;
}

export function extractOrCreateCorrelation(headers: Record<string, string | undefined>): CorrelationContext {
  const existing = headers["x-correlation-id"]?.trim();
  return { correlationId: existing && existing.length > 0 ? existing : crypto.randomUUID() };
}

// === 1. Strangler Fig Facade com Rollback Instantâneo por Feature Flag ===
export interface OrderSummary {
  orderId: string;
  totalCents: number;
  source: "legacy" | "modern";
}

export interface OrderBackend {
  fetchOrder(orderId: string, ctx: CorrelationContext): Promise<OrderSummary>;
}

export class StranglerOrderFacade {
  constructor(
    private readonly legacy: OrderBackend,
    private readonly modern: OrderBackend,
    private readonly isModernEnabled: (orderId: string) => boolean,
  ) {}

  async getOrder(orderId: string, ctx: CorrelationContext): Promise<OrderSummary> {
    if (!this.isModernEnabled(orderId)) {
      return this.legacy.fetchOrder(orderId, ctx);
    }
    try {
      return await this.modern.fetchOrder(orderId, ctx);
    } catch {
      // Degradação segura durante janela de migração gradual
      return this.legacy.fetchOrder(orderId, ctx);
    }
  }
}

// === 2. Circuit Breaker leve + Timeout Explícito ===
type CircuitState = "CLOSED" | "OPEN" | "HALF_OPEN";

export class CircuitBreaker {
  private state: CircuitState = "CLOSED";
  private failures = 0;
  private openedAt = 0;

  constructor(
    private readonly failureThreshold = 5,
    private readonly resetTimeoutMs = 15_000,
    private readonly callTimeoutMs = 1_500,
  ) {}

  async execute<T>(operation: (signal: AbortSignal) => Promise<T>, fallback: () => T): Promise<T> {
    if (this.state === "OPEN") {
      if (Date.now() - this.openedAt < this.resetTimeoutMs) {
        return fallback();
      }
      this.state = "HALF_OPEN";
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.callTimeoutMs);

    try {
      const result = await operation(controller.signal);
      this.failures = 0;
      this.state = "CLOSED";
      return result;
    } catch {
      this.failures += 1;
      if (this.failures >= this.failureThreshold || this.state === "HALF_OPEN") {
        this.state = "OPEN";
        this.openedAt = Date.now();
      }
      return fallback();
    } finally {
      clearTimeout(timer);
    }
  }
}
