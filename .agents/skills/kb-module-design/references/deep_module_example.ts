// Referência Canônica: Deep Module + Define Errors Out of Existence (Ousterhout, cap. 4 e 10)

export class SafeKeyValueStore<T> {
  private readonly items = new Map<string, T>();

  set(key: string, value: T): void {
    this.items.set(key, value);
  }

  /** Retorna chaves em faixa segura; limites fora do intervalo são ajustados sem exceção. */
  sliceKeys(start: number, end: number): string[] {
    const keys = Array.from(this.items.keys());
    const safeStart = Math.max(0, start);
    const safeEnd = Math.min(keys.length, Math.max(safeStart, end));
    return keys.slice(safeStart, safeEnd);
  }

  /** Idempotente: deletar chave inexistente é no-op seguro. */
  delete(key: string): void {
    this.items.delete(key);
  }
}
