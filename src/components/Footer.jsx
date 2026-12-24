import { company, services } from "../data/siteContent.js";

const InstagramIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ verticalAlign: "middle", marginRight: "5px" }}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
  </svg>
);

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <strong>{company.legalName}</strong>
          <p>Construção a seco com precisão, confiança e acabamento de alto padrão.</p>
        </div>
        <div>
          <span>CNPJ</span>
          <p>{company.cnpj}</p>
          <span>CREA</span>
          <p>{company.crea}</p>
          <span>Cidade-base</span>
          <p>{company.baseCity}</p>
        </div>
        <div>
          <span>Serviços principais</span>
          <p className="footer-links">
            {services.map((service) => (
              <a key={service.title} href={service.url}>{service.title}</a>
            ))}
          </p>
          <span style={{ marginTop: "16px", display: "block" }}>Obras por cidade</span>
          <p className="footer-links">
            <a href="/drywall-balneario-camboriu">Drywall em Balneário Camboriú</a>
            <a href="/steel-frame-porto-belo">Steel Frame em Porto Belo</a>
            <a href="/steel-frame-bombinhas">Steel Frame em Bombinhas</a>
          </p>
          <span style={{ marginTop: "16px", display: "block" }}>Conteúdo técnico</span>
          <p style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <a href="/estudo-drywall-alvenaria" style={{ color: "var(--color-gold)", textDecoration: "none" }}>Estudo Drywall × Alvenaria</a>
            <a href="/chales-a-frame" style={{ color: "var(--color-gold)", textDecoration: "none" }}>Chalés A-Frame</a>
          </p>
        </div>
        <div>
          <span>WhatsApp</span>
          <p>{company.phoneDisplay}</p>
          <span style={{ marginTop: "16px", display: "block" }}>Instagram</span>
          <p>
            <a href={company.instagram} target="_blank" rel="noreferrer" style={{ color: "var(--color-gold)", textDecoration: "none" }}>
              <InstagramIcon />@oppermann.construcao
            </a>
          </p>
          <span style={{ marginTop: "16px", display: "block" }}>Legal</span>
          <p style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <a href="/trabalhe-conosco" style={{ color: "var(--color-muted)", textDecoration: "none", fontSize: "0.85rem" }}>Trabalhe Conosco</a>
            <a href="/politica-de-privacidade" style={{ color: "var(--color-muted)", textDecoration: "none", fontSize: "0.85rem" }}>Política de Privacidade</a>
            <a href="/termos-de-servico" style={{ color: "var(--color-muted)", textDecoration: "none", fontSize: "0.85rem" }}>Termos de Serviço</a>
            <a href="/exclusao-de-dados" style={{ color: "var(--color-muted)", textDecoration: "none", fontSize: "0.85rem" }}>Exclusão de Dados</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
