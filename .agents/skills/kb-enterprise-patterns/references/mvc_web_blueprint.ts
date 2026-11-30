// Referência Canônica: Web MVC com Front Controller + Model isolado + View (Fowler, cap. 4 e 14)

// === Model: 100% independente de HTTP ou HTML ===
export class InvoiceModel {
  constructor(public readonly id: string, public readonly amountCents: number, public readonly paid: boolean) {}
  formattedAmount(): string {
    return `R$ ${(this.amountCents / 100).toFixed(2)}`;
  }
}

export interface InvoiceService {
  getInvoice(id: string): Promise<InvoiceModel | null>;
}

// === View: apenas formata o modelo para apresentação, sem regra de negócio ===
export function renderInvoiceView(invoice: InvoiceModel): string {
  const status = invoice.paid ? "Paga" : "Em aberto";
  return `<section><h1>Fatura #${invoice.id}</h1><p>${invoice.formattedAmount()} (${status})</p></section>`;
}

// === Controller (Page / Action Controller acionado por um Front Controller) ===
export interface HttpRequest {
  params: Record<string, string>;
}
export interface HttpResponse {
  status: number;
  body: string;
}

export class InvoiceController {
  constructor(private readonly service: InvoiceService) {}

  async show(req: HttpRequest): Promise<HttpResponse> {
    const invoice = await this.service.getInvoice(req.params.id ?? "");
    if (!invoice) return { status: 404, body: "Fatura não encontrada" };
    return { status: 200, body: renderInvoiceView(invoice) };
  }
}
