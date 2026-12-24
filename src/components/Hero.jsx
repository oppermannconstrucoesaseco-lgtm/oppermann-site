import heroImage from "../assets/hero-oppermann.webp";
import falkMascote from "../assets/falk-mascote-site.webp";
import { company } from "../data/siteContent.js";
import { getWhatsAppUrl } from "../utils/links.js";

export function Hero() {
  return (
    <section id="home" className="hero" style={{ backgroundImage: `url(${heroImage})` }}>
      <div className="hero-overlay" />
      <img className="hero-falk" src={falkMascote} alt="Falk, mascote da Oppermann" />
      <div className="hero-content">
        <p className="hero-kicker">A nova era da construção começa aqui</p>
        <h1>Steel frame e drywall de alto padrão no litoral de SC</h1>
        <p className="hero-subtitle">Mais rápido • mais limpo • mais eficiente</p>
        <p className="hero-text">
          Do projeto estrutural ao acabamento, executamos obras para construtoras, empresas e
          residências em {company.regions}.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#contato">
            Solicitar orçamento
          </a>
          <a className="btn btn-secondary" href="/portfolio#portfolio-completo">
            Ver portfólio completo
          </a>
          <a className="btn btn-secondary" href={getWhatsAppUrl()} target="_blank" rel="noreferrer">
            Falar no WhatsApp
          </a>
        </div>
      </div>
      <div className="hero-panel" aria-label="Indicadores da OPPERMANN">
        <div>
          <strong>+200 obras</strong>
          <span>executadas</span>
        </div>
        <div>
          <strong>+20 anos</strong>
          <span>de experiência no setor</span>
        </div>
        <div>
          <strong>{company.crea}</strong>
          <span>registro profissional</span>
        </div>
      </div>
    </section>
  );
}
