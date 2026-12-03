import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { products, shops } from "../data/mock";
import { useAuth } from "../contexts/AuthContext";
import { useBuyer } from "../contexts/BuyerContext";
import NotFound from "./NotFound";
import ProductCard from "../components/ProductCard";
import ProductModal from "../components/ProductModal";

export default function PublicShopProfile() {
  const { sellerId } = useParams();
  const { user } = useAuth();
  const { saved, toggleSaved } = useBuyer();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const shop = shops.find((item) => String(item.id) === sellerId);

  if (!shop) return <NotFound />;

  const availableProducts = products.filter(
    (product) => product.sellerId === shop.id && product.status === "ativo"
  );
  const initials = shop.name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <div className="container public-shop-page">
      <Link to={user?.role === "buyer" ? "/marketplace" : "/"} className="back-link">
        ← {user?.role === "buyer" ? "Voltar ao marketplace" : "Voltar ao início"}
      </Link>

      <section className="public-shop-hero">
        <div className="public-shop-avatar" aria-hidden="true">{initials}</div>
        <div className="public-shop-info">
          <span className="shop-eyebrow">Brechó no Klozet</span>
          <h1>{shop.name}</h1>
          <p className="shop-meta">{shop.category} · {shop.city}, {shop.state}</p>
          <p className="shop-about">{shop.about}</p>
        </div>
        <div className="shop-product-count">
          <strong>{availableProducts.length}</strong>
          <span>{availableProducts.length === 1 ? "peça disponível" : "peças disponíveis"}</span>
        </div>
      </section>

      <div className="row between shop-products-heading">
        <div>
          <h2>Peças desta loja</h2>
          <p className="sub">Conheça os itens publicados por {shop.name}.</p>
        </div>
      </div>

      {availableProducts.length === 0 ? (
        <div className="card center">
          <h2>Esta loja não tem peças disponíveis no momento</h2>
          <p className="sub">Volte mais tarde para conferir as novidades.</p>
        </div>
      ) : (
        <div className="grid cols-4">
          {availableProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onView={setSelectedProduct}
              saved={saved.includes(product.id)}
              onToggleSave={user?.role === "buyer" ? toggleSaved : undefined}
            />
          ))}
        </div>
      )}

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}
