// Cart: o carrinho. Mostra as peças, o resumo e abre o "Finalizar compra"
// num Modal. Ao confirmar, o pedido vai para o histórico do perfil.

import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useCart } from "../contexts/CartContext";
import { useBuyer } from "../contexts/BuyerContext";
import Modal from "../components/Modal";
import Field from "../components/Field";
import Icon from "../components/Icon";
import { formatPrice } from "../utils/format";

// Formulário de finalização. Tem estado próprio para o Modal não
// recarregar a cada letra digitada.
function CheckoutForm({ user, onConfirm, onCancel }) {
  const [address, setAddress] = useState(user.address || "");
  const [city, setCity] = useState(user.city || "");
  const [payment, setPayment] = useState("Pix");
  const [errors, setErrors] = useState({});

  function handleSubmit(e) {
    e.preventDefault();
    const err = {};
    if (address.trim().length < 5) err.address = "Digite o endereço completo, com rua e número.";
    if (city.trim().length < 2) err.city = "Digite a cidade.";
    setErrors(err);
    if (Object.keys(err).length) return;
    onConfirm({ address: address.trim(), city: city.trim(), payment });
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Field id="endereco" label="Endereço de entrega" autoComplete="street-address"
        placeholder="Rua, número e bairro" value={address}
        onChange={(e) => setAddress(e.target.value)} error={errors.address} />
      <Field id="cidade" label="Cidade" autoComplete="address-level2"
        placeholder="Ex: Pouso Alegre" value={city}
        onChange={(e) => setCity(e.target.value)} error={errors.city} />

      <fieldset className="role-options" style={{ marginTop: "1rem" }}>
        <legend>Forma de pagamento</legend>
        {["Pix", "Cartão", "Boleto"].map((p) => (
          <label key={p} className={payment === p ? "selected" : ""}>
            <input type="radio" name="pagamento" value={p} checked={payment === p}
              onChange={() => setPayment(p)} />
            {p}
          </label>
        ))}
      </fieldset>

      <div className="row" style={{ marginTop: "1.2rem" }}>
        <button type="submit" className="btn">Confirmar pedido</button>
        <button type="button" className="btn outline" onClick={onCancel}>Voltar</button>
      </div>
    </form>
  );
}

export default function Cart() {
  const { user } = useAuth();
  const { items, subtotal, shipping, total, removeItem, clearCart } = useCart();
  const { addOrder } = useBuyer();

  const [checkout, setCheckout] = useState(false);
  const [placed, setPlaced] = useState(null); // pedido recém-criado

  function confirmOrder(data) {
    const order = {
      id: String(Math.floor(10000 + Math.random() * 90000)),
      date: new Date().toISOString().slice(0, 10),
      items: items.map((i) => ({ name: i.product.name, shop: i.product.shop, size: i.size, price: i.product.price })),
      total,
      status: "pendente",
      ...data,
    };
    addOrder(order);
    clearCart();
    setPlaced(order);
  }

  function closeModal() {
    setCheckout(false);
    setPlaced(null);
  }

  return (
    <div className="container">
      <h1>Carrinho</h1>
      <p className="sub">Peças prontas pra ganhar uma nova história.</p>

      {items.length === 0 ? (
        <div className="card center">
          <h2>Seu carrinho está vazio</h2>
          <p className="sub">Que tal garimpar algumas peças?</p>
          <Link to="/marketplace" className="btn">Ir para o marketplace</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <ul className="cart-list" aria-label="Peças no carrinho">
            {items.map((i) => (
              <li key={`${i.product.id}-${i.size}`} className="card cart-item">
                <div className="ph cart-ph" style={{ "--h": (i.product.id * 47) % 360 }} aria-hidden="true">
                  <Icon name="shirt" size={40} className="product-placeholder-icon" />
                </div>
                <div className="cart-info">
                  <h2>{i.product.name}</h2>
                  <p className="sub">
                    {i.product.sellerId ? (
                      <Link to={`/lojas/${i.product.sellerId}`}>{i.product.shop}</Link>
                    ) : i.product.shop}
                  </p>
                  <p className="sub">Tamanho: {i.size} • Cor: {i.product.color} • Peça única</p>
                </div>
                <div className="cart-side">
                  <strong>{formatPrice(i.product.price)}</strong>
                  <button className="btn danger small" onClick={() => removeItem(i.product.id, i.size)}
                    aria-label={`Remover ${i.product.name} do carrinho`}>
                    Remover
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <aside className="card summary" aria-labelledby="resumo-titulo">
            <h2 id="resumo-titulo">Resumo do pedido</h2>
            <dl className="summary-list">
              <dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd>
              <dt>Frete</dt><dd>{formatPrice(shipping)}</dd>
              <dt className="total">Total da compra</dt><dd className="total">{formatPrice(total)}</dd>
            </dl>
            <button className="btn block" onClick={() => setCheckout(true)}>Finalizar compra</button>
          </aside>
        </div>
      )}

      {(checkout || placed) && (
        <Modal title={placed ? "Pedido realizado!" : "Finalizar compra"} onClose={closeModal}>
          {placed ? (
            <>
              <p>
                Seu pedido <strong>#{placed.id}</strong> foi registrado. Total:{" "}
                <strong>{formatPrice(placed.total)}</strong>, pago via {placed.payment}.
              </p>
              <p className="sub">O brechó vai preparar suas peças e você acompanha tudo no seu perfil.</p>
              <div className="row">
                <Link to="/perfil" className="btn" onClick={closeModal}>Ver meus pedidos</Link>
                <button className="btn outline" onClick={closeModal}>Fechar</button>
              </div>
            </>
          ) : (
            <>
              <p className="sub">Total a pagar: <strong>{formatPrice(total)}</strong></p>
              <CheckoutForm user={user} onConfirm={confirmOrder} onCancel={closeModal} />
            </>
          )}
        </Modal>
      )}
    </div>
  );
}
