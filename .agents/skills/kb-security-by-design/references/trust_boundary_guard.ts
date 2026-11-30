// Referência Canônica: Default-Deny Route Guard + Webhook HMAC + Trust Boundary + Anti-IDOR + Pit of Success
// Código 100% original em TypeScript sob licença MIT.
import { createHmac, timingSafeEqual } from "crypto";

export interface AuthenticatedActor {
  readonly userId: string;
  readonly role: "member" | "admin";
}

// === 1. Roteamento Default-Deny (Negar por Padrão — Allowlist Explícita de Rotas Públicas) ===
export interface HttpRouteContext {
  readonly method: string;
  readonly path: string;
  readonly authorizationHeader?: string;
}

const PUBLIC_ROUTES_ALLOWLIST = new Set<string>([
  "GET /health",
  "POST /auth/login",
  "POST /webhooks/payments",
]);

export function createDefaultDenyRouteGuard(verifier: TokenVerifier) {
  return function enforceRouteAuth(
    ctx: HttpRouteContext,
    requiredRole?: AuthenticatedActor["role"],
  ): AuthenticatedActor | null {
    const routeKey = `${ctx.method.toUpperCase()} ${ctx.path}`;
    if (PUBLIC_ROUTES_ALLOWLIST.has(routeKey)) {
      return null; // Rota explicitamente pública (webhooks ainda validam HMAC próprio)
    }

    // Qualquer rota nova ou privada (/api/*, /admin/*, /internal/*) cai aqui automaticamente
    const actor = authenticateBearer(ctx.authorizationHeader, verifier);
    if (requiredRole && actor.role !== requiredRole) {
      throw new Error("Permissão insuficiente");
    }
    return actor;
  };
}

// === 2. Verificação de Webhook por HMAC em Tempo Constante + Janela Anti-Replay ===
export function verifyWebhookSignature(
  rawBody: string,
  signatureHex: string | undefined,
  timestampHeader: string | undefined,
  secret: string,
  maxSkewSeconds = 300,
): boolean {
  if (!signatureHex || !timestampHeader) return false;
  const ts = Number(timestampHeader);
  if (!Number.isFinite(ts)) return false;
  if (Math.abs(Math.floor(Date.now() / 1000) - ts) > maxSkewSeconds) return false;

  const expected = createHmac("sha256", secret).update(`${ts}.${rawBody}`).digest("hex");
  const actualBuf = Buffer.from(signatureHex, "utf8");
  const expectedBuf = Buffer.from(expected, "utf8");
  if (actualBuf.length !== expectedBuf.length) return false;
  return timingSafeEqual(actualBuf, expectedBuf);
}

// === 3. Validação Estrita na Fronteira de Confiança (Allowlist) ===
export interface TransferInput {
  readonly invoiceId: string;
  readonly note: string;
}

export function parseTransferInput(raw: unknown): TransferInput {
  if (typeof raw !== "object" || raw === null) {
    throw new Error("Payload inválido");
  }
  const obj = raw as Record<string, unknown>;
  if (typeof obj.invoiceId !== "string" || !/^[a-zA-Z0-9_-]{8,64}$/.test(obj.invoiceId)) {
    throw new Error("invoiceId inválido");
  }
  const note = typeof obj.note === "string" ? obj.note.trim().slice(0, 200) : "";
  return { invoiceId: obj.invoiceId, note };
}

// === 4. Autorização por Posse no Caso de Uso (Anti-IDOR) ===
export interface InvoiceRecord {
  readonly id: string;
  readonly ownerId: string;
  readonly status: "open" | "paid";
}

export interface InvoiceGateway {
  findByIdParam(id: string): Promise<InvoiceRecord | null>;
  markPaidParam(id: string, note: string): Promise<void>;
}

export class PayInvoiceUseCase {
  constructor(private readonly gateway: InvoiceGateway) {}

  async execute(actor: AuthenticatedActor, rawInput: unknown): Promise<void> {
    const input = parseTransferInput(rawInput);
    const invoice = await this.gateway.findByIdParam(input.invoiceId);
    if (!invoice) {
      throw new Error("Recurso não encontrado");
    }
    // Defesa Anti-IDOR: verifica posse ou papel administrativo explícito no servidor
    if (invoice.ownerId !== actor.userId && actor.role !== "admin") {
      throw new Error("Acesso negado ao recurso");
    }
    if (invoice.status === "paid") return;
    await this.gateway.markPaidParam(invoice.id, input.note);
  }
}

// === 5. Pit of Success em Criptografia / Tokens (Algoritmo Fixado no Servidor) ===
const ALLOWED_JWT_ALG = "EdDSA" as const;

export interface TokenVerifier {
  verify(token: string, expectedAlgorithm: typeof ALLOWED_JWT_ALG): AuthenticatedActor;
}

export function authenticateBearer(headerValue: string | undefined, verifier: TokenVerifier): AuthenticatedActor {
  if (!headerValue?.startsWith("Bearer ")) {
    throw new Error("Credenciais ausentes");
  }
  const token = headerValue.slice("Bearer ".length).trim();
  // Nunca lê ou confia no campo "alg" do cabeçalho não verificado do cliente
  return verifier.verify(token, ALLOWED_JWT_ALG);
}

// === 6. Exemplo de Query Parametrizada (Zero Interpolação) ===
export const SQL_FIND_INVOICE_BY_ID = "SELECT id, owner_id, status FROM invoices WHERE id = $1 LIMIT 1";
export const SQL_MARK_INVOICE_PAID = "UPDATE invoices SET status = 'paid', note = $2 WHERE id = $1";
