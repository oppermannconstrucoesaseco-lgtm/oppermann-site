import chaleCover from "../assets/chales-aframe/chale-aframe-cover.webp";
import { getWhatsAppUrl } from "../utils/links.js";

export function ChalesDestaque() {
  return (
    <section id="chales" className="section chales-destaque">
      <div className="container chales-destaque-grid">
        <a className="chales-destaque-img" href="/chales-a-frame">
          <img
            src={chaleCover}
            alt="Chalé A-Frame em Light Steel Frame da Oppermann, imagem ilustrativa"
            width="1080"
            height="1350"
            loading="lazy"
          />
        </a>
        <div className="chales-destaque-texto">
          <span>Chalés A-Frame</span>
          <h2>Seu chalé em steel frame, do projeto às chaves</h2>
          <p>
            Projetamos e construímos chalés A-Frame em Light Steel Frame, para morar, descansar
            ou investir em hospedagem.
          </p>
          <ul>
            <li>Projeto estrutural calculado para o seu terreno</li>
            <li>Estrutura em aço galvanizado, com montagem ágil</li>
            <li>Uma só empresa do projeto ao acabamento</li>
          </ul>
          <div className="chales-destaque-acoes">
            <a
              className="btn btn-primary"
              href={getWhatsAppUrl("Olá! Tenho interesse em um chalé A-Frame em Steel Frame. Gostaria de saber mais sobre o projeto e valores.")}
              target="_blank"
              rel="noreferrer"
            >
              Solicitar proposta
            </a>
            <a className="btn btn-secondary" href="/chales-a-frame">
              Conhecer os chalés
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
