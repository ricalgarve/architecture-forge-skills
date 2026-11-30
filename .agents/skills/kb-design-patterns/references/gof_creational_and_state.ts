// Referência Canônica: GoF Criacionais, Estruturais e Comportamentais (Builder, Adapter, State, Observer) (Gamma et al., cap. 3, 4 e 5)

// === 1. Builder Fluente Imutável com Validação de Invariantes ===
export interface HttpClientConfig {
  readonly baseUrl: string;
  readonly timeoutMs: number;
  readonly retries: number;
}

export class HttpClientConfigBuilder {
  private baseUrl = "";
  private timeoutMs = 5_000;
  private retries = 2;

  withBaseUrl(url: string): this {
    this.baseUrl = url.trim();
    return this;
  }

  withTimeout(ms: number): this {
    this.timeoutMs = ms;
    return this;
  }

  withRetries(count: number): this {
    this.retries = count;
    return this;
  }

  build(): HttpClientConfig {
    if (!this.baseUrl.startsWith("https://")) {
      throw new Error("baseUrl deve iniciar com https://");
    }
    if (this.timeoutMs <= 0 || this.retries < 0) {
      throw new Error("timeoutMs deve ser > 0 e retries >= 0");
    }
    return Object.freeze({
      baseUrl: this.baseUrl,
      timeoutMs: this.timeoutMs,
      retries: this.retries,
    });
  }
}

// === 2. Adapter (Compatibiliza SDK externo sem contaminar o domínio) ===
export interface ClockPort {
  nowIso(): string;
}

class LegacyTimestampSdk {
  currentEpochSeconds(): number {
    return Math.floor(Date.now() / 1000);
  }
}

export class LegacyClockAdapter implements ClockPort {
  constructor(private readonly sdk: LegacyTimestampSdk) {}
  nowIso(): string {
    return new Date(this.sdk.currentEpochSeconds() * 1000).toISOString();
  }
}

// === 3. State (Substitui switch por ciclo de vida explícito) ===
export interface DocumentState {
  readonly name: string;
  publish(ctx: DocumentContext): void;
}

export class DocumentContext {
  constructor(private state: DocumentState) {}
  setState(next: DocumentState): void {
    this.state = next;
  }
  getStatus(): string {
    return this.state.name;
  }
  publish(): void {
    this.state.publish(this);
  }
}

export class DraftState implements DocumentState {
  readonly name = "draft";
  publish(ctx: DocumentContext): void {
    ctx.setState(new PublishedState());
  }
}

export class PublishedState implements DocumentState {
  readonly name = "published";
  publish(): void {
    throw new Error("Documento já publicado");
  }
}

// === 4. Observer Tipado com Cancelamento de Assinatura ===
export type Unsubscribe = () => void;

export class DomainEventBus<TEvent> {
  private readonly listeners = new Set<(event: TEvent) => void>();

  subscribe(listener: (event: TEvent) => void): Unsubscribe {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  emit(event: TEvent): void {
    for (const listener of this.listeners) {
      listener(event);
    }
  }
}
