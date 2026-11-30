// Referência Canônica: Anéis Concêntricos — Clean / Onion / Hexagonal (Martin, cap. 20, 22, 26, 28 e 34)
// Regra da Dependência: Outer (Infra/Main) -> Adapters -> Application (Use Cases/Ports) -> Domain (Entities)

// === 1. Núcleo (Domain / Entities) — Zero imports externos ===
export class Order {
  constructor(
    public readonly id: string,
    private totalCents: number,
  ) {}

  applyDiscount(percent: number): void {
    if (percent < 0 || percent > 50) throw new Error("Desconto inválido");
    this.totalCents = Math.round(this.totalCents * (1 - percent / 100));
  }

  getTotalCents(): number {
    return this.totalCents;
  }
}

// === 2. Anel de Aplicação (Use Case + Ports + Request/Response Models planos) ===
export interface ApplyDiscountRequest {
  readonly orderId: string;
  readonly percent: number;
}

export interface ApplyDiscountResponse {
  readonly orderId: string;
  readonly finalTotalCents: number;
}

export interface OrderRepositoryPort {
  findById(id: string): Promise<Order | null>;
  save(order: Order): Promise<void>;
}

export interface DiscountOutputPort {
  present(response: ApplyDiscountResponse): void;
}

export class ApplyOrderDiscountUseCase {
  constructor(
    private readonly repo: OrderRepositoryPort,
    private readonly output: DiscountOutputPort,
  ) {}

  async execute(input: ApplyDiscountRequest): Promise<void> {
    const order = await this.repo.findById(input.orderId);
    if (!order) throw new Error("Pedido não encontrado");
    order.applyDiscount(input.percent);
    await this.repo.save(order);
    this.output.present({ orderId: order.id, finalTotalCents: order.getTotalCents() });
  }
}

// === 3. Anel de Adaptadores (Encapsulado no componente — não exportado ao cliente final) ===
class InMemoryOrderAdapter implements OrderRepositoryPort {
  private readonly store = new Map<string, Order>();

  constructor(seed: readonly Order[] = []) {
    for (const order of seed) this.store.set(order.id, order);
  }

  async findById(id: string): Promise<Order | null> {
    return this.store.get(id) ?? null;
  }

  async save(order: Order): Promise<void> {
    this.store.set(order.id, order);
  }
}

// === 4. Anel Externo (Main / Composition Root & Test Boundary) ===
// Expõe apenas o Use Case montado (Package by Component), mantendo o Adapter oculto (Martin, cap. 26, 28 e 34).
export function createApplyDiscountFeature(
  presenter: DiscountOutputPort,
  seedOrders: readonly Order[] = [],
): ApplyOrderDiscountUseCase {
  const repoAdapter = new InMemoryOrderAdapter(seedOrders);
  return new ApplyOrderDiscountUseCase(repoAdapter, presenter);
}
