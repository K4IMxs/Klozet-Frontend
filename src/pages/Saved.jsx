// Saved: as peças que a pessoa marcou com o coração.
import { useState } from "react";
import { Link } from "react-router-dom";
import { products } from "../data/mock";
import { useBuyer } from "../contexts/BuyerContext";
import ProductCard from "../components/ProductCard";
import ProductModal from "../components/ProductModal";

export default function Saved() {
  const { saved, toggleSaved } = useBuyer();
  const [selected, setSelected] = useState(null);

  const list = products.filter((p) => saved.includes(p.id));

  return (
    <div className="container">
      <h1>Salvos</h1>
      <p className="sub">Suas peças favoritas, para comprar com calma.</p>

      {list.length === 0 ? (
        <div className="card center">
          <h2>Você ainda não salvou nenhuma peça</h2>
          <p className="sub">Toque no coração de uma peça para guardá-la aqui.</p>
          <Link to="/marketplace" className="btn">Ir para o marketplace</Link>
        </div>
      ) : (
        <div className="grid cols-4">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} onView={setSelected} saved onToggleSave={toggleSaved} />
          ))}
        </div>
      )}

      {selected && <ProductModal product={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
