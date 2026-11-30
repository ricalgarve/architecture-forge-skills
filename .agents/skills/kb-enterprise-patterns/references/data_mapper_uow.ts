// Referência Canônica: Value Object Money + Data Mapper (Separated Interface) + Optimistic Offline Lock + DTO
// Baseado em Fowler (PoEAA, cap. 10, 15, 16 e 18).

export class Money {
  private constructor(
    public readonly cents: number,
    public readonly currency: "BRL" | "USD" | "EUR",
  ) {}

  static ofCents(cents: number, currency: "BRL" | "USD" | "EUR"): Money {
    if (!Number.isInteger(cents)) {
      throw new Error("Money exige valor inteiro em centavos");
    }
    return new Money(cents, currency);
  }

  subtract(other: Money): Money {
    if (other.currency !== this.currency) {
      throw new Error("Moedas incompatíveis na operação");
    }
    return Money.ofCents(this.cents - other.cents, this.currency);
  }
}

export interface AccountDTO {
  readonly id: string;
  readonly balanceCents: number;
  readonly currency: "BRL" | "USD" | "EUR";
  readonly version: number;
}

export class Account {
  constructor(
    public readonly id: string,
    private balance: Money,
    public readonly version: number,
  ) {}

  debit(amount: Money): void {
    if (amount.cents <= 0 || amount.cents > this.balance.cents) {
      throw new Error("Saldo insuficiente ou valor inválido");
    }
    this.balance = this.balance.subtract(amount);
  }

  toDTO(): AccountDTO {
    return {
      id: this.id,
      balanceCents: this.balance.cents,
      currency: this.balance.currency,
      version: this.version,
    };
  }
}

// Separated Interface (Fowler, cap. 18): definida no domínio, implementada na camada de dados.
export interface AccountRepository {
  findById(id: string): Promise<Account | null>;
  /** UPDATE accounts SET balance_cents=?, version=version+1 WHERE id=? AND version=? */
  updateWithOptimisticLock(account: Account): Promise<void>;
}
