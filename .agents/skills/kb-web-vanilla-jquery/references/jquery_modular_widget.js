// Referência Canônica: Widget jQuery Modular Escopado ($root) + Event Delegation com Namespace + Anti-XSS
// Desacoplado de classes CSS via data-* e com Gateway $.ajax com timeout e cancelamento de corrida.

export function createOrdersWidget($, rootEl, options = {}) {
  const $root = $(rootEl);
  if ($root.length === 0) return { destroy() {} };

  const NS = ".ordersWidget";
  const endpoint = $root.data("endpoint") || options.endpoint || "/api/orders";
  const state = { orders: [], loading: false };
  let activeRequest = null;

  const $list = $root.find('[data-role="orders-list"]');
  const $status = $root.find('[data-role="orders-status"]');

  function render() {
    if (state.loading) {
      $status.text("Carregando pedidos...");
    } else if (state.orders.length === 0) {
      $status.text("Nenhum pedido disponível.");
    } else {
      $status.text(`${state.orders.length} pedido(s) carregado(s).`);
    }

    $list.empty();
    state.orders.forEach((order) => {
      // Construção programática + .text() evita DOM XSS (nunca concatenar HTML cru)
      const $li = $("<li>").attr("data-order-id", order.id);
      const $label = $("<span>").text(`${order.customer} — R$ ${(order.totalCents / 100).toFixed(2)} `);
      const $btn = $("<button>")
        .attr({ type: "button", "data-action": "select-order", "data-order-id": order.id })
        .text("Abrir");
      $li.append($label, $btn);
      $list.append($li);
    });
  }

  function loadOrders(query) {
    if (activeRequest) activeRequest.abort();
    state.loading = true;
    render();

    activeRequest = $.ajax({
      url: endpoint,
      method: "GET",
      data: query ? { q: query } : {},
      timeout: options.timeoutMs ?? 5000,
    })
      .done((data) => {
        state.orders = Array.isArray(data) ? data : [];
      })
      .fail((_xhr, textStatus) => {
        if (textStatus !== "abort") {
          $status.text("Erro ao buscar pedidos. Tente novamente.");
        }
      })
      .always(() => {
        activeRequest = null;
        state.loading = false;
        render();
      });
  }

  // Event delegation com namespace evita perda de eventos após re-render e facilita cleanup
  $root.on(`submit${NS}`, '[data-role="filter-form"]', (e) => {
    e.preventDefault();
    const query = String($root.find('[data-role="query-input"]').val() || "").trim();
    loadOrders(query);
  });

  $root.on(`click${NS}`, '[data-action="select-order"]', function onSelect() {
    const id = $(this).attr("data-order-id");
    const found = state.orders.find((o) => String(o.id) === String(id));
    if (found && typeof options.onSelect === "function") {
      options.onSelect(found);
    }
  });

  return {
    reload: () => loadOrders(""),
    destroy() {
      if (activeRequest) activeRequest.abort();
      $root.off(NS);
    },
  };
}
