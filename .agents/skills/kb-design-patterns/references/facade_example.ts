// Referência Canônica: Facade Pattern (Gamma et al., cap. 4)
// Fornece interface unificada de alto nível para um subsistema com múltiplas classes colaboradoras.

// === Classes internas do subsistema ===
class InventorySubsystem {
  reserve(sku: string, qty: number): boolean {
    return qty > 0 && sku.length > 0;
  }
}
class PaymentSubsystem {
  charge(customerId: string, cents: number): string {
    return `tx_${customerId}_${cents}`;
  }
}
class ShippingSubsystem {
  schedule(sku: string, address: string): string {
    return `ship_${sku}_to_${address}`;
  }
}

// === Facade: ponto de entrada simples orientado à intenção do cliente ===
export class CheckoutFacade {
  constructor(
    private readonly inventory = new InventorySubsystem(),
    private readonly payment = new PaymentSubsystem(),
    private readonly shipping = new ShippingSubsystem(),
  ) {}

  placeOrder(input: { customerId: string; sku: string; qty: number; cents: number; address: string }) {
    if (!this.inventory.reserve(input.sku, input.qty)) {
      throw new Error("Estoque indisponível");
    }
    const transactionId = this.payment.charge(input.customerId, input.cents);
    const trackingCode = this.shipping.schedule(input.sku, input.address);
    return { transactionId, trackingCode };
  }
}
