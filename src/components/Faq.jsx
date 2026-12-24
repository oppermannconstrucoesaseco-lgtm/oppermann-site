import { useState } from "react";
import { faqs } from "../data/faqs.js";
import { SectionTitle } from "./SectionTitle.jsx";
import { getWhatsAppUrl } from "../utils/links.js";

export function Faq({ items = faqs }) {
  const [open, setOpen] = useState(null);

  function toggle(index) {
    setOpen(open === index ? null : index);
  }

  return (
    <section className="section faq-section">
      <div className="container">
        <SectionTitle eyebrow="FAQ" title="Perguntas frequentes" align="center">
          Respostas rápidas para as dúvidas mais comuns sobre nossos serviços.
        </SectionTitle>
        <div className="faq-list">
          {items.map((item, index) => {
            const panelId = `faq-panel-${index}`;
            return (
              <div key={item.question} className={`faq-item${open === index ? " faq-item--open" : ""}`}>
                <button
                  className="faq-question"
                  onClick={() => toggle(index)}
                  aria-expanded={open === index}
                  aria-controls={panelId}
                >
                  <span>{item.question}</span>
                  <svg
                    className="faq-icon"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
                <div id={panelId} className="faq-answer" role="region" aria-label={item.question} hidden={open !== index}>
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
        <div className="faq-cta">
          <p>Ainda tem dúvidas? Fale diretamente com nossa equipe.</p>
          <a
            className="btn btn-primary"
            href={getWhatsAppUrl("Olá, tenho uma dúvida sobre os serviços da Oppermann.")}
            target="_blank"
            rel="noreferrer"
          >
            Tirar dúvida no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
