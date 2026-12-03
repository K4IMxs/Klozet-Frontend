// ProductModal: o detalhe de uma peça (abre por cima do Marketplace/Salvos).
// Peça de brechó é ÚNICA, então só dá para ter 1 de cada no carrinho.

import { useState } from "react";
import { Link } from "react-router-dom";
import Modal from "./Modal";
import Icon from "./Icon";
import { useCart } from "../contexts/CartContext";
import { formatPrice } from "../utils/format";

export default function ProductModal({ product, onClose }) {
  const { items, addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const inCart = items.some((i) => i.product.id === product.id);
  const available = product.status === "ativo";

  function handleAdd() {
    addItem(product, product.size);
    setJustAdded(true);
  }

  return (
    <Modal title={product.name} onClose={onClose}>
      <div className="ph detail-ph" style={{ "--h": (product.id * 47) % 360 }} aria-hidden="true">
        <Icon name="shirt" size={80} className="product-placeholder-icon" />
      </div>

      <p className="detail-price">{formatPrice(product.price)}</p>

      <dl className="detail-list">
        <dt>Brechó</dt>
        <dd>
          {product.sellerId ? (
            <Link to={`/lojas/${product.sellerId}`}>{product.shop} · Ver perfil</Link>
          ) : product.shop}
        </dd>
        <dt>Tamanho</dt><dd>{product.size}</dd>
        <dt>Cor</dt><dd>{product.color}</dd>
        <dt>Categoria</dt><dd>{product.category} ({product.gender})</dd>
        <dt>Situação</dt><dd><span className={`tag ${product.status}`}>{product.status}</span></dd>
      </dl>

      {/* role="status": o leitor de tela anuncia a confirmação */}
      <p role="status" className="field-hint">
        {justAdded && "Peça adicionada ao carrinho."}
      </p>

      <div className="row">
        {inCart ? (
          <Link to="/carrinho" className="btn" onClick={onClose}>Ver carrinho</Link>
        ) : (
          <button className="btn" onClick={handleAdd} disabled={!available}>
            {available ? "Adicionar ao carrinho" : "Indisponível"}
          </button>
        )}
        <button className="btn outline" onClick={onClose}>Continuar vendo peças</button>
      </div>
    </Modal>
  );
}
