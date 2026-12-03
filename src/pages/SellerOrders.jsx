// SellerOrders: pedidos recebidos: números, busca, abas por status e
// detalhes num Modal, onde o brechó muda o andamento do pedido.

import { useState } from "react";
import { useStore } from "../contexts/StoreContext";
import Modal from "../components/Modal";
import { formatDate, formatPrice, STATUS_LABEL } from "../utils/format";

const TABS = [["todos", "Todos"], ["pendente", "Pendentes"], ["enviado", "Enviados"], ["entregue", "Entregues"], ["cancelado", "Cancelados"]];

export default function SellerOrders() {
  const { orders, stats, setOrderStatus } = useStore();
  const [tab, setTab] = useState("todos");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState(null); // guarda o ID: o modal sempre mostra o status atualizado

  const count = (key) => (key === "todos" ? orders.length : orders.filter((o) => o.status === key).length);
  const q = query.trim().replace("#", "").toLowerCase();
  const list = orders.filter(
    (o) => (tab === "todos" || o.status === tab) && (!q || o.customer.toLowerCase().includes(q) || o.id.includes(q))
  );
  const open = orders.find((o) => o.id === openId);

  return (
    <div className="container">
      <h1>Pedidos</h1>
      <p className="sub">Acompanhe e gerencie as compras feitas na sua vitrine.</p>

      <div className="grid cols-4" role="list">
        <div className="card stat" role="listitem"><strong>{stats.pending}</strong><span>Pendentes</span></div>
        <div className="card stat" role="listitem"><strong>{stats.shipped}</strong><span>A caminho</span></div>
        <div className="card stat" role="listitem"><strong>{stats.delivered}</strong><span>Entregues</span></div>
        <div className="card stat" role="listitem"><strong>{formatPrice(stats.monthSales)}</strong><span>Vendas do mês</span></div>
      </div>

      <div className="toolbar" style={{ marginTop: "1.2rem" }}>
        <div className="toolbar-search">
          <label htmlFor="busca-ped" className="sr-only">Buscar por cliente ou número do pedido</label>
          <input id="busca-ped" type="search" placeholder="Buscar por cliente ou n° do pedido..."
            value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>

      <div className="chips" role="group" aria-label="Filtrar por status">
        {TABS.map(([key, label]) => (
          <button key={key} className={`chip ${tab === key ? "on" : ""}`} aria-pressed={tab === key}
            onClick={() => setTab(key)}>
            {label} ({count(key)})
          </button>
        ))}
      </div>

      <p className="sub" role="status">{list.length} {list.length === 1 ? "pedido" : "pedidos"}</p>

      {list.length === 0 ? (
        <div className="card center"><p className="sub">Nenhum pedido encontrado.</p></div>
      ) : (
        <div className="card table-wrap">
          <table>
            <caption className="sr-only">Lista de pedidos</caption>
            <thead>
              <tr><th>Pedido</th><th>Cliente</th><th>Item</th><th>Data</th><th>Valor</th><th>Status</th><th><span className="sr-only">Ações</span></th></tr>
            </thead>
            <tbody>
              {list.map((o) => (
                <tr key={o.id}>
                  <td>#{o.id}</td>
                  <td>{o.customer}</td>
                  <td>{o.item}</td>
                  <td>{formatDate(o.date)}</td>
                  <td>{formatPrice(o.total)}</td>
                  <td><span className={`tag ${o.status}`}>{STATUS_LABEL[o.status]}</span></td>
                  <td>
                    <button className="btn outline small" onClick={() => setOpenId(o.id)}
                      aria-label={`Ver detalhes do pedido ${o.id}`}>Detalhes</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {open && (
        <Modal title={`Pedido #${open.id}`} onClose={() => setOpenId(null)}>
          <dl className="detail-list">
            <dt>Cliente</dt><dd>{open.customer}</dd>
            <dt>Item</dt><dd>{open.item}</dd>
            <dt>Data</dt><dd>{formatDate(open.date)}</dd>
            <dt>Valor</dt><dd>{formatPrice(open.total)}</dd>
            <dt>Entrega</dt><dd>{open.address || "Não informado"}</dd>
            <dt>Status</dt><dd><span className={`tag ${open.status}`}>{STATUS_LABEL[open.status]}</span></dd>
          </dl>
          <div className="row">
            {open.status === "pendente" && (
              <button className="btn" onClick={() => setOrderStatus(open.id, "enviado")}>Marcar como enviado</button>
            )}
            {open.status === "enviado" && (
              <button className="btn" onClick={() => setOrderStatus(open.id, "entregue")}>Marcar como entregue</button>
            )}
            {(open.status === "pendente" || open.status === "enviado") && (
              <button className="btn danger" onClick={() => setOrderStatus(open.id, "cancelado")}>Cancelar pedido</button>
            )}
            <button className="btn outline" onClick={() => setOpenId(null)}>Fechar</button>
          </div>
        </Modal>
      )}
    </div>
  );
}
