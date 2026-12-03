// Home: a página de entrada (landing), com a logo e os 4 pilares do protótipo.
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import Icon from "../components/Icon";
import logo from "../assets/logo.png";

const FEATURES = [
  { icon: "store", title: "Monte sua vitrine", text: "Cadastre suas peças e venda do seu jeito." },
  { icon: "hanger", title: "Garimpe roupas", text: "Peças únicas de brechós perto de você." },
  { icon: "heart", title: "Campanhas de doação", text: "Dê um destino especial às peças paradas." },
  { icon: "user", title: "Tenha seu próprio perfil", text: "Guarde seus favoritos e acompanhe pedidos." },
];

export default function Home() {
  const { user } = useAuth();
  const homeLink = user?.role === "seller" ? "/painel" : "/marketplace";

  return (
    <div className="container">
      <section className="hero">
        <img src={logo} alt="Klozet" className="hero-logo" />
        <h1>Desapegue do que passou. Descubra um novo look.</h1>
        <p className="sub">O fim do guarda-roupa de alguém é o começo do seu próximo look favorito.</p>
        <div className="row hero-actions">
          {user ? (
            <Link to={homeLink} className="btn">Ir para o meu espaço</Link>
          ) : (
            <>
              <Link to="/cadastro" className="btn">Criar conta</Link>
              <Link to="/login" className="btn outline">Entrar</Link>
            </>
          )}
        </div>
      </section>

      <section aria-labelledby="titulo-pilares">
        <h2 id="titulo-pilares" className="sr-only">O que você encontra no Klozet</h2>
        <div className="grid cols-4">
          {FEATURES.map((f) => (
            <article key={f.title} className="card feature">
              <span className="feature-icon">
                <Icon name={f.icon} size={23} />
              </span>
              <h3>{f.title}</h3>
              <p className="sub">{f.text}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}