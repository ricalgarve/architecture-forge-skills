// Referência Canônica: Composição Caixa-Preta com Strategy, Decorator, Virtual Proxy e Composite (Gamma et al., cap. 1, 4 e 5)

// === 1. Strategy (Política de frete intercambiável) ===
export interface ShippingRatePolicy {
  calculateCents(weightGrams: number): number;
}
export const standardShipping: ShippingRatePolicy = {
  calculateCents: (grams) => Math.max(1_000, grams * 2),
};
export const expressShipping: ShippingRatePolicy = {
  calculateCents: (grams) => Math.max(2_500, grams * 4),
};

// === 2. Decorator (Adiciona auditoria sobre qualquer gateway de notificação) ===
export interface NotificationSender {
  send(recipient: string, message: string): void;
}
export class AuditedNotificationDecorator implements NotificationSender {
  constructor(
    private readonly inner: NotificationSender,
    private readonly recordAudit: (entry: string) => void,
  ) {}

  send(recipient: string, message: string): void {
    this.recordAudit(`notify:${recipient}:${message.length}chars`);
    this.inner.send(recipient, message);
  }
}

// === 3. Virtual Proxy (Adia inicialização custosa de consulta até o primeiro uso) ===
export interface ReportQueryPort {
  runSummary(): string;
}
export class LazyReportQueryProxy implements ReportQueryPort {
  private instance: ReportQueryPort | null = null;
  constructor(private readonly factory: () => ReportQueryPort) {}

  runSummary(): string {
    if (!this.instance) {
      this.instance = this.factory();
    }
    return this.instance.runSummary();
  }
}

// === 4. Composite (Folha e grupo tratados pela mesma interface) ===
export interface PermissionRule {
  allows(action: string): boolean;
}
export class SinglePermission implements PermissionRule {
  constructor(private readonly allowedAction: string) {}
  allows(action: string): boolean {
    return this.allowedAction === action;
  }
}
export class RolePermissionGroup implements PermissionRule {
  constructor(private readonly children: readonly PermissionRule[]) {}
  allows(action: string): boolean {
    return this.children.some((child) => child.allows(action));
  }
}
