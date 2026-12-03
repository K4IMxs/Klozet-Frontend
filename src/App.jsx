// App: o "esqueleto" do site. O Header fica sempre no topo,
// e o <AppRoutes /> troca o conteúdo conforme o endereço.
import Header from "./components/Header";
import AppRoutes from "./routes/AppRoutes";
import { Link } from "react-router-dom";

export default function App() {
  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <AppRoutes />
      </main>
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <section className="footer-brand">
              <Link to="/" className="logo">Klozet</Link>
              <p>Moda circular, peças únicas e novas histórias para vestir.</p>
            </section>
            <nav className="footer-column" aria-label="Explorar">
              <h2>Explore</h2>
              <Link to="/marketplace">Marketplace</Link>
              <Link to="/doacao">Campanhas de doação</Link>
            </nav>
            <nav className="footer-column" aria-label="Sua conta">
              <h2>Sua conta</h2>
              <Link to="/cadastro">Criar conta</Link>
              <Link to="/login">Entrar</Link>
              <Link to="/recuperar-senha">Ajuda com acesso</Link>
            </nav>
            <nav className="footer-column" aria-label="Sobre o Klozet">
              <h2>Sobre</h2>
              <Link to="/#titulo-pilares">Conheça a plataforma</Link>
              <Link to="/cadastro">Venda no Klozet</Link>
            </nav>
          </div>
          <p className="footer-bottom">© 2026 Klozet. Desapegue do que passou.</p>
        </div>
      </footer>
    </>
  );
}
