// Referência Canônica: Paginação por Cursor Opaco + Idempotency-Key + Problem Details (RFC 9457)

export interface ProblemDetails {
  readonly type: string;
  readonly title: string;
  readonly status: number;
  readonly detail: string;
  readonly instance?: string;
  readonly errors?: ReadonlyArray<{ field: string; reason: string }>;
}

export function problemResponse(problem: ProblemDetails) {
  return {
    status: problem.status,
    headers: { "content-type": "application/problem+json; charset=utf-8" },
    body: problem,
  };
}

export interface CursorToken {
  readonly createdAtIso: string;
  readonly id: string;
}

export function encodeCursor(token: CursorToken): string {
  return Buffer.from(JSON.stringify(token), "utf8").toString("base64url");
}

export function decodeCursor(raw?: string): CursorToken | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(Buffer.from(raw, "base64url").toString("utf8"));
    if (typeof parsed?.createdAtIso === "string" && typeof parsed?.id === "string") {
      return { createdAtIso: parsed.createdAtIso, id: parsed.id };
    }
    return null;
  } catch {
    return null;
  }
}

export interface IdempotencyRecord<T> {
  readonly payloadHash: string;
  readonly status: number;
  readonly body: T;
}

export interface IdempotencyStore {
  get<T>(key: string): Promise<IdempotencyRecord<T> | null>;
  save<T>(key: string, record: IdempotencyRecord<T>): Promise<void>;
}

export async function handleIdempotentPost<TBody>(
  key: string | undefined,
  payloadHash: string,
  store: IdempotencyStore,
  execute: () => Promise<{ status: number; body: TBody }>,
) {
  if (!key || key.trim().length < 8) {
    return problemResponse({
      type: "https://errors.example.com/missing-idempotency-key",
      title: "Cabeçalho obrigatório ausente",
      status: 400,
      detail: "Informe um Idempotency-Key válido para esta operação.",
    });
  }

  const existing = await store.get<TBody>(key);
  if (existing) {
    if (existing.payloadHash !== payloadHash) {
      return problemResponse({
        type: "https://errors.example.com/idempotency-conflict",
        title: "Conflito de idempotência",
        status: 409,
        detail: "A mesma Idempotency-Key foi reutilizada com payload diferente.",
      });
    }
    return { status: existing.status, headers: { "content-type": "application/json" }, body: existing.body };
  }

  const created = await execute();
  await store.save(key, { payloadHash, status: created.status, body: created.body });
  return { status: created.status, headers: { "content-type": "application/json" }, body: created.body };
}
