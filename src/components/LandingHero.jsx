import { Link } from "react-router-dom"
import styles from "../styles/components/LandingHero.module.css"
import ButtonStyles from "../styles/components/Button.module.css"

// Import dos ícones (ajuste os caminhos conforme sua pasta de assets)

function LandingHero() {
  return (
    <section className={styles.hero}>
      <span className={styles.badge}>Gratis, sem custo algum!</span>

      <h1 className={styles.tittle}>
        Klozet: Desapegue do que passou.<br />
        Descubra um novo look.
      </h1>

      <p className={styles.subtitle}>
        O fim do guarda-roupa de alguém é o começo do seu próximo look favorito
      </p>

      <div className={styles.CTA}>
        <Link 
          to="/register" 
          className={`${ButtonStyles.button} ${ButtonStyles.primary} ${ButtonStyles.lg}`}
        >
          Cadastrar Brechó
        </Link>
        <a 
          href="#funcionalidades" 
          className={`${ButtonStyles.button} ${ButtonStyles.secondary} ${ButtonStyles.lg}`}
        >
          Garimpar Roupas
        </a>
      </div>

      {/* Cards de funcionalidades na base da página */}
      <div className={styles.cardsGrid}>
        <div className={styles.featureCard}>
          <img src={"VitrineIcon"} alt="Monte sua vitrine" className={styles.cardIcon} />
          <h3 className={styles.cardTitle}>Monte sua vitrine</h3>
        </div>

        <div className={styles.featureCard}>
          <img src={"SacolaIcon"} alt="Garimpe roupas" className={styles.cardIcon} />
          <h3 className={styles.cardTitle}>Garimpe roupas</h3>
        </div>

        <div className={styles.featureCard}>
          <img src={"DoacaoIcon"} alt="Campanhas de doação" className={styles.cardIcon} />
          <h3 className={styles.cardTitle}>Campanhas de doação</h3>
        </div>

        <div className={styles.featureCard}>
          <img src={"PerfilIcon"} alt="Tenha seu próprio perfil" className={styles.cardIcon} />
          <h3 className={styles.cardTitle}>Tenha seu próprio perfil</h3>
        </div>
      </div>
    </section>
  )
}

export { LandingHero }