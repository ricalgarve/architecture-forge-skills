// Referência Canônica: Flag Argument, Pipeline Puro, Tell Don't Ask e Zero Null Ambíguo
// Baseado em Martin (Clean Code, cap. 3, 6 e 7) e Thomas & Hunt (The Pragmatic Programmer, cap. 4 e 5).

export interface LineItem {
  readonly sku: string;
  readonly priceCents: number;
  readonly active: boolean;
}

export interface InvoiceSnapshot {
  readonly id: string;
  readonly customerName: string;
  readonly items: readonly LineItem[];
}

// === 1. Eliminação de Flag Argument (funções explícitas em vez de boolean flag) ===
export function exportSummaryInvoice(invoice: InvoiceSnapshot): string {
  const totalCents = sumActiveItems(invoice.items);
  return `Fatura #${invoice.id} | Total ativo: ${totalCents} centavos`;
}

export function exportDetailedInvoice(invoice: InvoiceSnapshot): string {
  const activeLines = listActiveItems(invoice.items)
    .map((item) => `- ${item.sku}: ${item.priceCents}`)
    .join("\n");
  return `${exportSummaryInvoice(invoice)}\n${activeLines}`;
}

// === 2. Pipeline Puro + Coleção Vazia em vez de null ambíguo ===
export function listActiveItems(items: readonly LineItem[]): readonly LineItem[] {
  return items.filter((item) => item.active);
}

export function sumActiveItems(items: readonly LineItem[]): number {
  return listActiveItems(items)
    .map((item) => item.priceCents)
    .reduce((acc, cents) => acc + cents, 0);
}

// === 3. Tell, Don't Ask (evita train wrecks como wallet.getBalance().subtract()) ===
export class CustomerWallet {
  constructor(private balanceCents: number) {
    if (!Number.isInteger(balanceCents) || balanceCents < 0) {
      throw new Error("Saldo inicial inválido");
    }
  }

  debit(amountCents: number): void {
    if (!Number.isInteger(amountCents) || amountCents <= 0) {
      throw new Error("Valor de débito inválido");
    }
    if (amountCents > this.balanceCents) {
      throw new Error("Saldo insuficiente para débito");
    }
    this.balanceCents -= amountCents;
  }

  availableCents(): number {
    return this.balanceCents;
  }
}
