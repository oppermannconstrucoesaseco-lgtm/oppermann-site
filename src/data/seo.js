import { company } from "./siteContent.js";
import { faqs } from "./faqs.js";
import { servicePages } from "../components/ServiceSeoPage.jsx";
import { legalPages } from "../components/LegalPage.jsx";
import heroImage from "../assets/hero-oppermann.webp";

export const SITE_URL = "https://oppermannsteel.com.br";

const staticPages = {
  "/": {
    title: "Steel Frame e Drywall em Itapema e Balneário Camboriú | OPPERMANN",
    description:
      "Construção a seco de alto padrão no litoral de SC: steel frame, drywall, forros e pintura. +20 anos de experiência e +200 obras. Peça seu orçamento.",
    preload: heroImage,
    faq: faqs
  },
  "/portfolio": {
    name: "Portfólio",
    title: "Portfólio de Obras em Drywall e Steel Frame | OPPERMANN",
    description:
      "Conheça obras executadas pela OPPERMANN em drywall, steel frame, forros e pintura premium em Itapema, Balneário Camboriú e região."
  },
  "/contato": {
    name: "Contato",
    title: "Contato e Orçamento | OPPERMANN Construção a Seco em Itapema",
    description:
      "Solicite um orçamento para drywall, steel frame, forros, revestimentos e pintura em Itapema, Balneário Camboriú e região. Atendimento pelo WhatsApp."
  },
  "/projetos": {
    name: "Projetos",
    title: "Obras e Projetos em Andamento | OPPERMANN Construção a Seco",
    description:
      "Acompanhe as obras da OPPERMANN: sede ALL WERT em Porto Belo, Torre La Citta em Balneário Camboriú e cobertura em steel frame em Bombinhas."
  },
  "/estudo-drywall-alvenaria": {
    name: "Estudo Drywall × Alvenaria",
    title: "Drywall ou Alvenaria? Estudo Técnico Comparativo | OPPERMANN",
    description:
      "Estudo técnico de viabilidade: substituição de alvenaria por drywall em empreendimentos residenciais. Comparativo técnico, acústico e econômico."
  },
  "/chales-a-frame": {
    name: "Chalés A-Frame",
    title: "Chalés A-Frame em Steel Frame em SC | OPPERMANN",
    description:
      "A OPPERMANN projeta e constrói chalés A-Frame em Light Steel Frame em Santa Catarina. Do projeto à entrega das chaves, com acabamento de alto padrão."
  },
  "/trabalhe-conosco": {
    name: "Trabalhe Conosco",
    title: "Trabalhe Conosco | OPPERMANN Construção a Seco",
    description:
      "Faça parte do time OPPERMANN. Cadastre seu interesse em trabalhar em obras de steel frame, drywall, pintura e revestimentos."
  },
  "/obrigado": {
    title: "Solicitação recebida | OPPERMANN Construção a Seco",
    description: "",
    noindex: true
  }
};

const notFound = {
  title: "Página não encontrada | OPPERMANN Construção a Seco",
  description: "",
  noindex: true
};

export const routes = [
  ...Object.keys(staticPages),
  ...Object.keys(servicePages),
  ...Object.keys(legalPages)
];

function getPage(pathname) {
  if (staticPages[pathname]) return staticPages[pathname];

  const service = servicePages[pathname];
  if (service) {
    return {
      name: service.eyebrow,
      title: service.seoTitle,
      description: service.description,
      preload: service.image,
      faq: service.faq,
      service
    };
  }

  const legal = legalPages[pathname];
  if (legal) return { name: legal.heading, title: legal.title, description: legal.meta };

  return notFound;
}

export function getSeo(pathname) {
  const page = getPage(pathname);
  const url = `${SITE_URL}${pathname}`;
  const structuredData = [];

  if (page.name) {
    structuredData.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: page.name, item: url }
      ]
    });
  }

  if (page.service) {
    structuredData.push({
      "@type": "Service",
      name: page.name,
      description: page.description,
      url,
      image: `${SITE_URL}${page.service.image}`,
      provider: { "@id": `${SITE_URL}/#empresa` },
      areaServed: (page.service.city ? [page.service.city] : company.cities).map((name) => ({
        "@type": "City",
        name
      }))
    });
  }

  if (page.faq) {
    structuredData.push({
      "@type": "FAQPage",
      mainEntity: page.faq.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer }
      }))
    });
  }

  return { ...page, url, structuredData };
}
