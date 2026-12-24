import { SectionTitle } from "./SectionTitle.jsx";
import { projetos } from "./ProjetosPage.jsx";

// Lista automaticamente as obras com status "Em execução" da página /projetos.
const emAndamento = projetos.filter((projeto) => projeto.status === "Em execução");

export function ObrasAndamento() {
  if (emAndamento.length === 0) return null;

  return (
    <section id="obras-em-andamento" className="section obras-andamento">
      <div className="container">
        <SectionTitle eyebrow="Acontecendo agora" title="Obras em andamento" align="center">
          Veja onde a equipe da Oppermann está trabalhando neste momento.
        </SectionTitle>
        <div className="obras-andamento-grid">
          {emAndamento.map((obra) => (
            <a className="obra-card" key={obra.id} href={`/projetos#${obra.id}`}>
              <img src={obra.capa.src} alt={obra.capa.alt} loading="lazy" />
              <span className="obra-card-status">{obra.status}</span>
              <div className="obra-card-info">
                <span>
                  {obra.localizacao}
                  {obra.area ? ` · ${obra.area}` : ""}
                </span>
                <h3>
                  {obra.cliente ? `${obra.cliente} — ` : ""}
                  {obra.titulo}
                </h3>
                <p>{obra.servicos}</p>
                <strong>Ver fotos da obra →</strong>
              </div>
            </a>
          ))}
        </div>
        <div className="obras-andamento-cta">
          <a className="btn btn-secondary" href="/projetos">
            Ver todas as obras
          </a>
        </div>
      </div>
    </section>
  );
}
