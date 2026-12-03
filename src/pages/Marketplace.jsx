// Marketplace: a vitrine de peças, com busca, filtro por categoria e
// ordenação. O detalhe da peça abre num Modal.

import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { products } from "../data/mock";
import { useAuth } from "../contexts/AuthContext";
import { useBuyer } from "../contexts/BuyerContext";
import ProductCard from "../components/ProductCard";
import ProductModal from "../components/ProductModal";
import CampaignIllustration from "../components/CampaignIllustration";

// "Calça" -> "calca": a busca ignora acentos e maiúsculas
const clean = (text) => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export default function Marketplace() {
  const { user } = useAuth();
  const { saved, toggleSaved } = useBuyer();

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Tudo");
  const [sort, setSort] = useState("relevant");
  const [selected, setSelected] = useState(null); // peça aberta no modal

  const available = products.filter((p) => p.status === "ativo");
  const categories = ["Tudo", ...new Set(available.map((p) => p.category))];

  // useMemo: só recalcula a lista quando busca, categoria ou ordem mudam
  const list = useMemo(() => {
    const q = clean(query.trim());
    let result = available.filter(
      (p) =>
        (category === "Tudo" || p.category === category) &&
        (!q || clean(`${p.name} ${p.shop} ${p.category} ${p.color}`).includes(q))
    );
    if (sort === "low") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "high") result = [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [query, category, sort]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="container">
      <h1>Marketplace</h1>
      <p className="sub">
        Bem-vindo de volta, {user.name.split(" ")[0]}. Novas peças chegaram hoje. Vamos garimpar?
      </p>

      {/* Faixa de campanha */}
      <section className="banner" aria-labelledby="banner-titulo">
        <div>
          <h2 id="banner-titulo">Doe e transforme um inverno</h2>
          <p>Participe da campanha Inverno Solidário e dê um novo destino às peças que você não usa mais.</p>
        </div>
        <Link to="/doacao" className="btn outline">Ver campanhas</Link>
        <CampaignIllustration />
      </section>

      {/* Busca e ordenação */}
      <div className="toolbar">
        <div className="toolbar-search">
          <label htmlFor="busca" className="sr-only">Buscar peças, marcas ou brechós</label>
          <input
            id="busca"
            type="search"
            placeholder="Buscar peças, marcas ou brechós..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="ordem" className="sr-only">Ordenar por</label>
          <select id="ordem" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="relevant">Mais relevantes</option>
            <option value="low">Menor preço</option>
            <option value="high">Maior preço</option>
          </select>
        </div>
      </div>

      {/* Filtros de categoria: botões que ficam "apertados" (aria-pressed) */}
      <div className="chips" role="group" aria-label="Filtrar por categoria">
        {categories.map((c) => (
          <button
            key={c}
            className={`chip ${category === c ? "on" : ""}`}
            aria-pressed={category === c}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {/* role="status": leitor de tela anuncia quando a quantidade muda */}
      <p className="sub" role="status">
        {list.length} {list.length === 1 ? "peça encontrada" : "peças encontradas"}
      </p>

      {list.length === 0 ? (
        <div className="card center">
          <h2>Nenhuma peça encontrada</h2>
          <p className="sub">Tente outra palavra ou limpe os filtros.</p>
          <button className="btn outline" onClick={() => { setQuery(""); setCategory("Tudo"); }}>
            Limpar filtros
          </button>
        </div>
      ) : (
        <div className="grid cols-4">
          {list.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onView={setSelected}
              saved={saved.includes(p.id)}
              onToggleSave={toggleSaved}
            />
          ))}
        </div>
      )}

      {selected && <ProductModal product={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
