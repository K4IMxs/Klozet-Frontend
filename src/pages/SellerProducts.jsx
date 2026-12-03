// SellerProducts: "Meus produtos": busca, filtro por status e criar,
// editar e remover (com confirmação em Modal, nada de alert()).

import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useStore } from "../contexts/StoreContext";
import Modal from "../components/Modal";
import Field from "../components/Field";
import SelectField from "../components/SelectField";
import Icon from "../components/Icon";
import { formatPrice, STATUS_LABEL } from "../utils/format";

const CATEGORIES = ["Jaquetas", "Vestidos", "Camisas", "Calças", "Moletons", "Acessórios", "Calçados"];
const EMOJI = { Jaquetas: "🧥", Vestidos: "👗", Camisas: "👔", Calças: "👖", Moletons: "🧶", Acessórios: "👜", Calçados: "👟" };
const FILTERS = [["todos", "Todos"], ["ativo", "Ativos"], ["reservado", "Reservados"], ["esgotado", "Esgotados"]];
const clean = (t) => t.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

// Formulário de criar/editar (estado próprio)
function ProductForm({ initial, onSubmit, onCancel }) {
  const [f, setF] = useState({
    name: initial?.name || "",
    price: initial ? String(initial.price) : "",
    category: initial?.category || "Jaquetas",
    gender: initial?.gender || "Feminino",
    size: initial?.size || "M",
    color: initial?.color || "",
    status: initial?.status || "ativo",
  });
  const [errors, setErrors] = useState({});
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  function handleSubmit(e) {
    e.preventDefault();
    const err = {};
    if (f.name.trim().length < 2) err.name = "Digite o nome da peça.";
    if (!(Number(f.price) > 0)) err.price = "Digite um preço maior que zero.";
    setErrors(err);
    if (Object.keys(err).length) return;
    onSubmit({
      name: f.name.trim(), price: Number(f.price), category: f.category, gender: f.gender,
      size: f.size, color: f.color.trim() || "—", status: f.status, emoji: EMOJI[f.category] || "👚",
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Field id="p-nome" label="Nome da peça" placeholder="Ex: Jaqueta jeans" value={f.name}
        onChange={set("name")} error={errors.name} />
      <Field id="p-preco" label="Preço (R$)" type="number" min="0" step="0.01" inputMode="decimal"
        placeholder="0,00" value={f.price} onChange={set("price")} error={errors.price} />
      <div className="grid cols-2">
        <SelectField id="p-cat" label="Categoria" value={f.category} onChange={set("category")} options={CATEGORIES} />
        <SelectField id="p-gen" label="Público" value={f.gender} onChange={set("gender")}
          options={["Feminino", "Masculino", "Unissex", "Infantil"]} />
        <SelectField id="p-tam" label="Tamanho" value={f.size} onChange={set("size")}
          options={["PP", "P", "M", "G", "GG", "Único"]} />
        <Field id="p-cor" label="Cor" placeholder="Ex: Azul" value={f.color} onChange={set("color")} />
      </div>
      <SelectField id="p-status" label="Situação" value={f.status} onChange={set("status")}
        options={[{ value: "ativo", label: "Ativo" }, { value: "reservado", label: "Reservado" }, { value: "esgotado", label: "Esgotado" }]} />
      <div className="row" style={{ marginTop: "1.2rem" }}>
        <button type="submit" className="btn">{initial ? "Salvar alterações" : "Cadastrar produto"}</button>
        <button type="button" className="btn outline" onClick={onCancel}>Cancelar</button>
      </div>
    </form>
  );
}

export default function SellerProducts() {
  const { user } = useAuth();
  const { products, addProduct, updateProduct, removeProduct } = useStore();

  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("todos");
  const [editing, setEditing] = useState(null);   // null | "new" | produto
  const [removing, setRemoving] = useState(null); // produto a remover
  const [message, setMessage] = useState("");

  const count = (key) => (key === "todos" ? products.length : products.filter((p) => p.status === key).length);
  const q = clean(query.trim());
  const list = products.filter(
    (p) => (filter === "todos" || p.status === filter) && (!q || clean(`${p.name} ${p.category} ${p.color}`).includes(q))
  );

  function handleSave(data) {
    if (editing === "new") {
      addProduct({ ...data, shop: user.name });
      setMessage(`"${data.name}" foi cadastrado.`);
    } else {
      updateProduct(editing.id, data);
      setMessage(`"${data.name}" foi atualizado.`);
    }
    setEditing(null);
  }

  function confirmRemove() {
    removeProduct(removing.id);
    setMessage(`"${removing.name}" foi removido.`);
    setRemoving(null);
  }

  return (
    <div className="container">
      <div className="row between">
        <div>
          <h1>Meus produtos</h1>
          <p className="sub">{products.length} produtos cadastrados na sua vitrine</p>
        </div>
        <button className="btn" onClick={() => setEditing("new")}>
          <span aria-hidden="true">+</span> Novo produto
        </button>
      </div>

      <p role="status" className={message ? "form-ok" : "sr-only"}>{message}</p>

      <div className="toolbar">
        <div className="toolbar-search">
          <label htmlFor="busca-prod" className="sr-only">Buscar produto</label>
          <input id="busca-prod" type="search" placeholder="Buscar produto..." value={query}
            onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>

      <div className="chips" role="group" aria-label="Filtrar por situação">
        {FILTERS.map(([key, label]) => (
          <button key={key} className={`chip ${filter === key ? "on" : ""}`} aria-pressed={filter === key}
            onClick={() => setFilter(key)}>
            {label} ({count(key)})
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <div className="card center">
          <h2>Nenhum produto encontrado</h2>
          <p className="sub">Cadastre uma peça nova ou mude os filtros.</p>
        </div>
      ) : (
        <div className="grid cols-4">
          {list.map((p) => (
            <article key={p.id} className="card product-card">
              <div className="ph" style={{ "--h": (p.id * 47) % 360 }} aria-hidden="true">
                <Icon name="shirt" size={72} className="product-placeholder-icon" />
              </div>
              <h2 className="card-title">{p.name} {p.size}</h2>
              <p className="sub">{p.gender} • {p.category}</p>
              <strong className="price">{formatPrice(p.price)}</strong>
              <p style={{ margin: "0.2rem 0 0.6rem" }}><span className={`tag ${p.status}`}>{STATUS_LABEL[p.status]}</span></p>
              <div className="row">
                <button className="btn outline small" onClick={() => setEditing(p)} aria-label={`Editar ${p.name}`}>Editar</button>
                <button className="btn danger small" onClick={() => setRemoving(p)} aria-label={`Remover ${p.name}`}>Remover</button>
              </div>
            </article>
          ))}
        </div>
      )}

      {editing && (
        <Modal title={editing === "new" ? "Novo produto" : "Editar produto"} onClose={() => setEditing(null)}>
          <ProductForm initial={editing === "new" ? null : editing} onSubmit={handleSave} onCancel={() => setEditing(null)} />
        </Modal>
      )}

      {removing && (
        <Modal title="Remover produto?" onClose={() => setRemoving(null)}>
          <p>Você vai remover <strong>{removing.name}</strong> da sua vitrine. Essa ação não pode ser desfeita.</p>
          <div className="row">
            <button className="btn danger" onClick={confirmRemove}>Sim, remover</button>
            <button className="btn outline" onClick={() => setRemoving(null)}>Cancelar</button>
          </div>
        </Modal>
      )}
    </div>
  );
}
