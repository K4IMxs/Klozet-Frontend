// SellerDashboard: o painel do brechó: números do brechó e atalhos.
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useStore } from "../contexts/StoreContext";
import { formatPrice } from "../utils/format";

export default function SellerDashboard() {
  const { user } = useAuth();
  const { stats } = useStore();

  return (
    <div className="container">
      <h1>Olá, {user.name}</h1>
      <p className="sub">Como anda seu brechó.</p>

      <div className="grid cols-3" role="list">
        <div className="card stat" role="listitem"><strong>{stats.active}</strong><span>Produtos ativos</span></div>
        <div className="card stat" role="listitem"><strong>{stats.pending}</strong><span>Pedidos pendentes</span></div>
        <div className="card stat" role="listitem"><strong>{formatPrice(stats.monthSales)}</strong><span>Vendas do mês</span></div>
      </div>

      <div className="row" style={{ marginTop: "1.2rem" }}>
        <Link to="/painel/produtos" className="btn">Meus produtos</Link>
        <Link to="/painel/pedidos" className="btn outline">Ver pedidos</Link>
        <Link to="/painel/loja" className="btn outline">Perfil da loja</Link>
      </div>
    </div>
  );
}