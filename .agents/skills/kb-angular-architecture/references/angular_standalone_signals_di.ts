// Referência Canônica: Angular Standalone + OnPush + Signals + RxJS Cancelável + DI via InjectionToken
// Baseado em Clean Architecture (Martin, cap. 22) e jeffallan/claude-skills (angular-architect — MIT).

import {
  ChangeDetectionStrategy,
  Component,
  InjectionToken,
  Injectable,
  computed,
  inject,
  input,
  output,
  signal,
} from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { Observable, Subject, debounceTime, distinctUntilChanged, switchMap, tap } from "rxjs";

// === 1. Port (Contrato de Domínio) & InjectionToken ===
export interface OrderSummary {
  readonly id: string;
  readonly customerName: string;
  readonly totalCents: number;
}

export interface OrdersGatewayPort {
  search(query: string): Observable<readonly OrderSummary[]>;
}

export const ORDERS_GATEWAY = new InjectionToken<OrdersGatewayPort>("ORDERS_GATEWAY");

// === 2. Facade Reativa com Signals + Fluxo RxJS Cancelável (Zero Vazamento) ===
@Injectable()
export class OrdersFacade {
  private readonly gateway = inject(ORDERS_GATEWAY);
  private readonly searchTerms$ = new Subject<string>();

  readonly query = signal("");
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);
  readonly orders = signal<readonly OrderSummary[]>([]);
  readonly totalCount = computed(() => this.orders().length);

  constructor() {
    this.searchTerms$
      .pipe(
        debounceTime(250),
        distinctUntilChanged(),
        tap(() => {
          this.loading.set(true);
          this.error.set(null);
        }),
        switchMap((term) => this.gateway.search(term)),
        takeUntilDestroyed(),
      )
      .subscribe({
        next: (items) => {
          this.orders.set(items);
          this.loading.set(false);
        },
        error: () => {
          this.error.set("Não foi possível carregar os pedidos.");
          this.loading.set(false);
        },
      });
  }

  onSearch(term: string): void {
    this.query.set(term);
    this.searchTerms$.next(term.trim());
  }
}

// === 3. Presentational Component (Puro, Standalone, OnPush) ===
@Component({
  selector: "app-order-list",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <input
      type="search"
      [value]="query()"
      (input)="queryChanged.emit($any($event.target).value)"
      aria-label="Filtrar pedidos"
    />
    @if (loading()) {
      <p role="status">Carregando pedidos...</p>
    } @else if (error()) {
      <p role="alert">{{ error() }}</p>
    } @else if (orders().length === 0) {
      <p>Nenhum pedido encontrado.</p>
    } @else {
      <ul>
        @for (order of orders(); track order.id) {
          <li>{{ order.customerName }} — R$ {{ (order.totalCents / 100).toFixed(2) }}</li>
        }
      </ul>
    }
  `,
})
export class OrderListComponent {
  readonly query = input.required<string>();
  readonly loading = input.required<boolean>();
  readonly error = input<string | null>(null);
  readonly orders = input.required<readonly OrderSummary[]>();
  readonly queryChanged = output<string>();
}

// === 4. Smart Container (Standalone, OnPush, injeta apenas a Facade da feature) ===
@Component({
  selector: "app-orders-page",
  standalone: true,
  imports: [OrderListComponent],
  providers: [OrdersFacade],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section>
      <h1>Pedidos ({{ facade.totalCount() }})</h1>
      <app-order-list
        [query]="facade.query()"
        [loading]="facade.loading()"
        [error]="facade.error()"
        [orders]="facade.orders()"
        (queryChanged)="facade.onSearch($event)"
      />
    </section>
  `,
})
export class OrdersPageComponent {
  readonly facade = inject(OrdersFacade);
}
