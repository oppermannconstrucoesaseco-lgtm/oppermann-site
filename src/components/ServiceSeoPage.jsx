import { company } from "../data/siteContent.js";
import { getWhatsAppUrl } from "../utils/links.js";
import { Faq } from "./Faq.jsx";
import "../styles/service-seo.css";
import drywallImage from "../assets/servico-drywall.webp";
import steelFrameImage from "../assets/servico-steel-frame.webp";
import forroModularImage from "../assets/obra-forro-modular-01.webp";
import pisoViniloImage from "../assets/obra-piso-vinilico-01.webp";

// Galeria Revestimentos
import revGaleria01 from "../assets/rev-galeria-01.webp";
import revGaleria02 from "../assets/rev-galeria-02.webp";
import revGaleria03 from "../assets/rev-galeria-03.webp";
import revGaleria04 from "../assets/rev-galeria-04.webp";
import revGaleria05 from "../assets/rev-galeria-05.webp";
import revGaleria06 from "../assets/rev-galeria-06.webp";
import revGaleria07 from "../assets/rev-galeria-07.webp";
import revGaleria08 from "../assets/rev-galeria-08.webp";

// Galeria Pintura
import pinGaleria01 from "../assets/pin-galeria-01.webp";
import pinGaleria02 from "../assets/pin-galeria-02.webp";
import pinGaleria03 from "../assets/pin-galeria-03.webp";
import pinGaleria04 from "../assets/pin-galeria-04.webp";
import pinGaleria05 from "../assets/pin-galeria-05.webp";
import pinGaleria06 from "../assets/pin-galeria-06.webp";
import pinGaleria07 from "../assets/pin-galeria-07.webp";
import pinGaleria08 from "../assets/pin-galeria-08.webp";
import pinGaleria09 from "../assets/pin-galeria-09.webp";
import pinGaleria10 from "../assets/pin-galeria-10.webp";
import pinGaleria11 from "../assets/pin-galeria-11.webp";
import pinGaleria12 from "../assets/pin-galeria-12.webp";
import pinGaleria13 from "../assets/pin-galeria-13.webp";
import pinGaleria14 from "../assets/pin-galeria-14.webp";
import pinGaleria15 from "../assets/pin-galeria-15.webp";

// Galeria Piso Vinílico
import pvGaleria01 from "../assets/pv-galeria-01.webp";
import pvGaleria02 from "../assets/pv-galeria-02.webp";
import pvGaleria03 from "../assets/pv-galeria-03.webp";
import pvGaleria04 from "../assets/pv-galeria-04.webp";
import pvGaleria05 from "../assets/pv-galeria-05.webp";
import pvGaleria06 from "../assets/pv-galeria-06.webp";

// Galeria Forro Modular
import fmGaleria01 from "../assets/fm-galeria-01.webp";
import fmGaleria02 from "../assets/fm-galeria-02.webp";
import fmGaleria03 from "../assets/fm-galeria-03.webp";
import fmGaleria04 from "../assets/fm-galeria-04.webp";
import fmGaleria05 from "../assets/fm-galeria-05.webp";
import fmGaleria06 from "../assets/fm-galeria-06.webp";
import fmGaleria07 from "../assets/fm-galeria-07.webp";
import fmGaleria08 from "../assets/fm-galeria-08.webp";
import fmGaleria09 from "../assets/fm-galeria-09.webp";
import fmGaleria10 from "../assets/fm-galeria-10.webp";

// Galeria Forro Drywall
import forroDw01 from "../assets/forro-dw-01.webp";
import forroDw02 from "../assets/forro-dw-02.webp";
import forroDw03 from "../assets/forro-dw-03.webp";

// Galeria Drywall
import dwEstrutura01 from "../assets/dw-estrutura-01.webp";
import dwEstrutura02 from "../assets/dw-estrutura-02.webp";
import dwEstrutura03 from "../assets/dw-estrutura-03.webp";
import dwEstrutura04 from "../assets/dw-estrutura-04.webp";
import dwEstrutura05 from "../assets/dw-estrutura-05.webp";
import dwCorredor01 from "../assets/dw-corredor-01.webp";
import dwCorredor02 from "../assets/dw-corredor-02.webp";
import dwCorredor03 from "../assets/dw-corredor-03.webp";
import dwPainel01 from "../assets/dw-painel-01.webp";
import dwPainel02 from "../assets/dw-painel-02.webp";
import dwPainel03 from "../assets/dw-painel-03.webp";
import dwPainel04 from "../assets/dw-painel-04.webp";
import dwIsolamento01 from "../assets/dw-isolamento-01.webp";

// Projeto Estrutural — pranchas técnicas
import projEstCapa from "../assets/proj-est-capa.webp";
import projEstA02 from "../assets/proj-est-a02-vigas.webp";
import projEstA03 from "../assets/proj-est-a03-laje.webp";
import projEstA04 from "../assets/proj-est-a04-escada.webp";

// Galeria Steel Frame
import sfGaleria01 from "../assets/sf-galeria-01.webp";
import sfGaleria02 from "../assets/sf-galeria-02.webp";
import sfGaleria03 from "../assets/sf-galeria-03.webp";
import sfGaleria04 from "../assets/sf-galeria-04.webp";
import sfGaleria05 from "../assets/sf-galeria-05.webp";
import sfGaleria06 from "../assets/sf-galeria-06.webp";
import sfGaleria07 from "../assets/sf-galeria-07.webp";
import sfGaleria08 from "../assets/sf-galeria-08.webp";
import sfGaleria09 from "../assets/sf-galeria-09.webp";
import sfGaleria10 from "../assets/sf-galeria-10.webp";
import sfGaleria11 from "../assets/sf-galeria-11.webp";
import sfGaleria12 from "../assets/sf-galeria-12.webp";
import sfGaleria13 from "../assets/sf-galeria-13.webp";
import sfGaleria14 from "../assets/sf-galeria-14.webp";
import sfGaleria15 from "../assets/sf-galeria-15.webp";
import sfGaleria16 from "../assets/sf-galeria-16.webp";
import sfGaleria17 from "../assets/sf-galeria-17.webp";

// Obras por cidade
import gtFachada from "../assets/projetos/gt-home/gt-home-fachada.webp";
import gtForro01 from "../assets/projetos/gt-home/gt-home-forro-01.webp";
import gtForro02 from "../assets/projetos/gt-home/gt-home-forro-02.webp";
import gtDrywall01 from "../assets/projetos/gt-home/gt-home-drywall-01.webp";
import gtDrywall02 from "../assets/projetos/gt-home/gt-home-drywall-02.webp";
import wertLaje01 from "../assets/projetos/all-wert/all-wert-laje-01.webp";
import wertPiso from "../assets/projetos/all-wert/all-wert-piso-concluido-web.webp";
import wertDrywall01 from "../assets/projetos/all-wert/all-wert-drywall-01.webp";
import wertEquipe from "../assets/projetos/all-wert/all-wert-equipe.webp";
import bombCobertura from "../assets/projetos/bombinhas-cobertura/bombinhas-cobertura-metal.webp";
import bombEstrutura02 from "../assets/projetos/bombinhas-cobertura/bombinhas-estrutura-02.webp";
import bombEstrutura03 from "../assets/projetos/bombinhas-cobertura/bombinhas-estrutura-03.webp";
import bombForro01 from "../assets/projetos/bombinhas-cobertura/bombinhas-forro-drywall-01.webp";

export const servicePages = {
  "/drywall-itapema": {
    seoTitle: "Drywall em Itapema e Balneário Camboriú | OPPERMANN",
    faq: [
      {
        question: "Qual chapa de drywall usar em banheiro e cozinha?",
        answer: "Em áreas úmidas usamos a chapa RU (resistente à umidade, de cor verde), com impermeabilização e revestimento adequados nas áreas molhadas, como o box. Em ambientes secos a chapa padrão é a ST, e em locais com exigência de proteção contra fogo usa-se a RF."
      },
      {
        question: "Posso pendurar TV, armário ou bancada em parede de drywall?",
        answer: "Sim, desde que o ponto de fixação seja previsto. Para cargas maiores instalamos reforços dentro da parede antes do fechamento, por isso é importante informar no projeto onde ficarão TV, armários e bancadas."
      },
      {
        question: "Drywall isola o som?",
        answer: "O desempenho acústico depende da composição: número de chapas, tipo de perfil e uso de lã mineral no interior da parede. Definimos a composição conforme a necessidade de cada ambiente."
      },
      {
        question: "O que preciso enviar para receber um orçamento?",
        answer: "Envie pelo WhatsApp a planta ou as medidas, fotos do local, a cidade da obra e o prazo desejado. Com isso já conseguimos orientar os próximos passos e agendar a visita técnica."
      }
    ],
    eyebrow: "Drywall em Itapema",
    title: "Drywall em Itapema com execução técnica e acabamento de alto padrão",
    estudo: {
      url: "/estudo-drywall-alvenaria",
      label: "Drywall × Alvenaria: estudo técnico de viabilidade"
    },
    description:
      "A OPPERMANN Construção a Seco executa paredes, forros, fechamentos e soluções em drywall para obras residenciais, comerciais e corporativas em Itapema e região.",
    image: drywallImage,
    intro:
      "O drywall é uma solução moderna para quem busca rapidez, limpeza, precisão e acabamento superior. Atuamos com montagem técnica, estruturação correta, chapeamento alinhado e preparação adequada para pintura e acabamento final.",
    benefits: [
      "Execução mais rápida e limpa que sistemas convencionais",
      "Paredes e forros com excelente acabamento",
      "Soluções para obras residenciais, comerciais e corporativas",
      "Possibilidade de reforços, isolamento e detalhes técnicos",
      "Atendimento em Itapema, Balneário Camboriú, Porto Belo, Bombinhas, Itajaí e Navegantes"
    ],
    services: [
      "Paredes em drywall",
      "Forros em drywall",
      "Fechamentos técnicos",
      "Sancas, cortineiros e detalhes",
      "Revestimentos internos em drywall"
    ],
    gallery: [
      { src: dwEstrutura04, alt: "Estrutura metálica de drywall com instalações" },
      { src: dwEstrutura01, alt: "Perfis metálicos para paredes de drywall" },
      { src: dwCorredor01, alt: "Corredor com estrutura de drywall" },
      { src: dwEstrutura02, alt: "Estrutura de drywall em obra" },
      { src: dwPainel01, alt: "Painéis de drywall instalados" },
      { src: dwPainel02, alt: "Drywall com janela — vista para a cidade" },
      { src: dwEstrutura03, alt: "Montagem de estrutura metálica drywall" },
      { src: dwPainel03, alt: "Corredor com paredes de drywall" },
      { src: dwIsolamento01, alt: "Isolamento acústico em parede de drywall" },
      { src: dwEstrutura05, alt: "Perfis metálicos para drywall com instalações" },
      { src: dwPainel04, alt: "Parede de drywall com caixas de instalação" },
      { src: dwCorredor02, alt: "Corredor de drywall em andamento" },
      { src: dwCorredor03, alt: "Paredes de drywall em corredor" },
    ]
  },
  "/steel-frame-itapema": {
    seoTitle: "Steel Frame em Itapema e Balneário Camboriú | OPPERMANN",
    faq: [
      {
        question: "Steel frame serve para obra perto do mar?",
        answer: "Sim. Os perfis são de aço galvanizado, e em região litorânea a especificação do revestimento de zinco, das fixações e das barreiras contra umidade precisa considerar a maresia. Esses pontos são definidos ainda no projeto."
      },
      {
        question: "Dá para ampliar uma casa de alvenaria com steel frame?",
        answer: "Sim. Por ser uma estrutura leve, o steel frame é muito usado em ampliações, coberturas e segundos pavimentos. Antes é necessário avaliar a estrutura e a fundação existentes."
      },
      {
        question: "O que é laje seca?",
        answer: "É um piso estrutural montado com vigas de aço galvanizado e placas, sem concretagem convencional. Reduz peso e tempo de cura e permite passar instalações por dentro da estrutura."
      },
      {
        question: "A Oppermann faz o projeto ou só a execução?",
        answer: "Fazemos as duas etapas: projeto com cálculo estrutural, compatibilização e pranchas técnicas, e a execução em obra. Também executamos a partir de projeto fornecido pelo cliente."
      }
    ],
    eyebrow: "Steel Frame em Itapema",
    title: "Steel Frame em Itapema para obras rápidas, precisas e modernas",
    description:
      "Construção em steel frame com planejamento, montagem técnica e execução profissional para obras residenciais e comerciais em Itapema e região.",
    image: steelFrameImage,
    intro:
      "O steel frame é um sistema construtivo industrializado, leve e de alta precisão. Ele permite obras mais rápidas, organizadas e com excelente desempenho quando executado com planejamento técnico e mão de obra especializada.",
    benefits: [
      "Estrutura leve, precisa e resistente",
      "Obra mais rápida e com menor desperdício",
      "Sistema ideal para construções modernas e ampliações",
      "Compatibilidade com fechamentos, revestimentos e instalações",
      "Execução técnica em Itapema e litoral norte de Santa Catarina"
    ],
    services: [
      "Estruturas em steel frame",
      "Fechamentos e revestimentos a seco",
      "Fachadas e soluções externas",
      "Ampliações e obras residenciais",
      "Integração com drywall, forros e pintura"
    ],
    gallery: [
      { src: sfGaleria01, alt: "Fachada em steel frame durante obras" },
      { src: sfGaleria02, alt: "Detalhe da fachada em steel frame — ângulo vertical" },
      { src: sfGaleria03, alt: "Fachada em steel frame com vista para o mar" },
      { src: sfGaleria04, alt: "Perfis metálicos da estrutura steel frame na fachada" },
      { src: sfGaleria05, alt: "Caixilharia em steel frame com ampla abertura" },
      { src: sfGaleria06, alt: "Esquadria em steel frame com vista para o mar" },
      { src: sfGaleria07, alt: "Edifício em construção com estrutura steel frame" },
      { src: sfGaleria08, alt: "Fachada em acabamento com proteção durante obra" },
      { src: sfGaleria09, alt: "Escada metálica em steel frame em construção" },
      { src: sfGaleria10, alt: "Vista superior da escada em steel frame" },
      { src: sfGaleria11, alt: "Estrutura de piso em steel frame em galpão" },
      { src: sfGaleria12, alt: "Estrutura de piso em steel frame — vista em perspectiva" },
      { src: sfGaleria13, alt: "Detalhe estrutural do piso em steel frame" },
      { src: sfGaleria14, alt: "Piso em steel frame com fechamento parcial" },
      { src: sfGaleria15, alt: "Interior do galpão em steel frame — estrutura concluída" },
      { src: sfGaleria16, alt: "Piso concluído em galpão com estrutura steel frame" },
      { src: sfGaleria17, alt: "Interior com divisórias em steel frame e vista para a cidade" },
    ]
  },
  "/construcao-a-seco-itapema": {
    seoTitle: "Construção a Seco em Itapema e Região | OPPERMANN",
    eyebrow: "Construção a seco em Itapema",
    title: "Construção a seco em Itapema com drywall, steel frame e acabamento premium",
    description:
      "Soluções completas em construção a seco para obras modernas, limpas e eficientes em Itapema, Balneário Camboriú e região.",
    image: revGaleria04,
    intro:
      "A construção a seco une produtividade, precisão e organização de obra. Na Oppermann, aplicamos sistemas como drywall, steel frame, forros, revestimentos e pintura para entregar ambientes modernos e bem executados.",
    benefits: [
      "Redução de sujeira e desperdício na obra",
      "Execução mais rápida e previsível",
      "Acabamento alinhado ao alto padrão",
      "Soluções flexíveis para diferentes tipos de projeto",
      "Atendimento técnico para construtoras, engenheiros e clientes finais"
    ],
    services: [
      "Drywall",
      "Steel Frame",
      "Forros e paredes",
      "Revestimentos a seco",
      "Pintura interna e externa"
    ],
    gallery: [
      { src: revGaleria01, alt: "Estrutura de drywall em obra com instalações elétricas e hidráulicas" },
      { src: revGaleria02, alt: "Paredes de drywall com aplicação de massa e vista para o mar" },
      { src: revGaleria03, alt: "Drywall verde (RU) em banheiro com nicho e janela" },
      { src: revGaleria04, alt: "Quarto com drywall chapeado, forro coffered e janela ampla" },
      { src: revGaleria05, alt: "Revestimento a seco com drywall e janela com vista para a cidade" },
      { src: revGaleria06, alt: "Quarto com paredes e forro em drywall — acabamento de alto padrão" },
      { src: revGaleria07, alt: "Paredes de drywall chapeadas com instalações aparentes" },
      { src: revGaleria08, alt: "Revestimento com Aquapanel em banheiro com nichos" },
    ]
  },
  "/pintura-premium-itapema": {
    seoTitle: "Pintura Residencial e Comercial em Itapema | OPPERMANN",
    eyebrow: "Pintura premium em Itapema",
    title: "Pintura premium em Itapema com preparo correto e acabamento superior",
    description:
      "Serviços de pintura interna e externa com preparação de superfície, massa, selador e acabamento de alto padrão em Itapema e região.",
    image: pinGaleria06,
    intro:
      "A pintura é a etapa que revela a qualidade final da obra. Por isso, trabalhamos com preparação correta da superfície, proteção dos ambientes, aplicação técnica e acabamento uniforme.",
    benefits: [
      "Preparo técnico das superfícies",
      "Aplicação de selador, massa e tinta conforme o padrão da obra",
      "Acabamento uniforme e limpo",
      "Proteção de pisos, esquadrias, tomadas e áreas sensíveis",
      "Ideal para obras novas, reformas e ambientes de alto padrão"
    ],
    services: [
      "Pintura interna",
      "Pintura externa",
      "Massa corrida e correções",
      "Selador e preparação",
      "Acabamento premium para drywall e alvenaria"
    ],
    gallery: [
      { src: pinGaleria01, alt: "Apartamento em pintura — sala com proteção no piso e vista para a cidade" },
      { src: pinGaleria02, alt: "Pintura interna de apartamento — corredor com proteção no piso" },
      { src: pinGaleria03, alt: "Quarto com pintura branca e proteção de piso durante obra" },
      { src: pinGaleria04, alt: "Sala ampla em pintura com proteção e vista para varanda" },
      { src: pinGaleria05, alt: "Corredor com paredes pintadas e fita de proteção" },
      { src: pinGaleria06, alt: "Ambiente finalizado com pintura branca e nicho em drywall" },
      { src: pinGaleria07, alt: "Escritório com pintura cinza suave e forro modular" },
      { src: pinGaleria08, alt: "Sala comercial com pintura cinza e janela de vidro" },
      { src: pinGaleria09, alt: "Pintura cinza em ambiente comercial — vista lateral" },
      { src: pinGaleria10, alt: "Detalhe de parede com pintura cinza e rodapé branco" },
      { src: pinGaleria11, alt: "Ambiente comercial com pintura cinza e esquadria preta" },
      { src: pinGaleria12, alt: "Parede pintada com janela de vidro e moldura preta" },
      { src: pinGaleria13, alt: "Fachada de escritório em obra com pintura cinza" },
      { src: pinGaleria14, alt: "Quarto com pintura branca e acabamento em sanca" },
      { src: pinGaleria15, alt: "Detalhe de canto com pintura branca e sanca em drywall" },
    ]
  },
  "/forro-drywall-itapema": {
    seoTitle: "Forro de Drywall em Itapema e Balneário Camboriú | OPPERMANN",
    eyebrow: "Forro de drywall em Itapema",
    title: "Forro de drywall em Itapema com nivelamento, precisão e acabamento premium",
    description:
      "Execução de forros em drywall para residências, apartamentos, salas comerciais e obras corporativas em Itapema e região.",
    image: forroDw03,
    intro:
      "O forro em drywall permite acabamento moderno, integração com iluminação, cortineiros, sancas e soluções técnicas para ambientes residenciais e comerciais.",
    benefits: [
      "Nivelamento e alinhamento técnico",
      "Integração com iluminação e detalhes arquitetônicos",
      "Execução limpa e rápida",
      "Acabamento pronto para pintura premium",
      "Soluções para apartamentos, casas, lojas e salas comerciais"
    ],
    services: [
      "Forro liso em drywall",
      "Cortineiros e sancas",
      "Rebaixamento de teto",
      "Detalhes para iluminação",
      "Manutenção e adequações em forros existentes"
    ],
    gallery: [
      { src: forroDw01, alt: "Forro coffered em drywall durante execução" },
      { src: forroDw02, alt: "Forro de drywall com recortes e detalhes em andamento" },
      { src: forroDw03, alt: "Forro em drywall com sancas — vista geral do ambiente" },
    ]
  },
  "/forro-modular-itapema": {
    seoTitle: "Forro Modular em Itapema e Região | OPPERMANN",
    eyebrow: "Forro Modular em Itapema",
    title: "Forro Modular em Itapema com acabamento de alto padrão para ambientes modernos",
    description:
      "Instalação de forro modular para ambientes comerciais e residenciais em Itapema e região. Execução técnica, nivelamento preciso e acabamento superior.",
    image: fmGaleria03,
    intro:
      "O forro modular é a solução ideal para ambientes comerciais, corporativos e residenciais que exigem acabamento refinado, facilidade de manutenção e visual moderno. A Oppermann executa com alinhamento técnico e resultado de alto padrão.",
    benefits: [
      "Acabamento limpo e moderno",
      "Fácil acesso para manutenção de instalações",
      "Opções variadas de placa e perfil",
      "Execução rápida com mínimo de sujeira",
      "Ideal para salas comerciais, lojas, consultórios e ambientes corporativos"
    ],
    services: [
      "Forro modular em diversas dimensões",
      "Perfis e acabamentos variados",
      "Integração com iluminação e ar-condicionado",
      "Forro modular para ambientes comerciais",
      "Forro modular para residências de alto padrão"
    ],
    gallery: [
      { src: fmGaleria01, alt: "Forro modular com iluminação embutida em ambiente comercial" },
      { src: fmGaleria02, alt: "Forro modular branco com luminária integrada" },
      { src: fmGaleria03, alt: "Sala comercial com forro modular e piso vinílico" },
      { src: fmGaleria04, alt: "Forro modular instalado em sala em construção" },
      { src: fmGaleria05, alt: "Detalhe do forro modular com painel de iluminação" },
      { src: fmGaleria06, alt: "Forro modular com iluminação integrada e janela lateral" },
      { src: fmGaleria07, alt: "Forro modular em ambiente comercial com ar-condicionado" },
      { src: fmGaleria08, alt: "Vista do canto — forro modular com iluminação" },
      { src: fmGaleria09, alt: "Loja com forro modular instalado e portão frontal" },
      { src: fmGaleria10, alt: "Ambiente em acabamento com forro modular concluído" },
    ]
  },
  "/piso-vinilico-itapema": {
    seoTitle: "Piso Vinílico em Itapema: Instalação | OPPERMANN",
    eyebrow: "Piso Vinílico em Itapema",
    title: "Piso Vinílico em Itapema com instalação técnica e acabamento de alto padrão",
    description:
      "Instalação de piso vinílico para ambientes residenciais e comerciais em Itapema e região. Execução limpa, rápida e com resultado elegante.",
    image: pvGaleria01,
    intro:
      "O piso vinílico combina estética, praticidade e durabilidade. Com acabamento que imita madeira e outros materiais nobres, é ideal para quem busca resultado elegante com instalação limpa e rápida. A Oppermann instala com alinhamento preciso e acabamento superior.",
    benefits: [
      "Instalação rápida e sem sujeira excessiva",
      "Acabamento elegante que imita madeira e outros materiais",
      "Alta durabilidade e fácil manutenção",
      "Ideal para ambientes residenciais, comerciais e corporativos",
      "Compatível com piso aquecido e ambientes úmidos (vinílico 100% impermeável)"
    ],
    services: [
      "Piso vinílico em régua",
      "Piso vinílico em manta",
      "Instalação sobre contrapiso e porcelanato",
      "Rodapé e acabamentos",
      "Piso vinílico para ambientes comerciais e residenciais"
    ],
    gallery: [
      { src: pvGaleria01, alt: "Piso vinílico madeira instalado com rodapé — vista de canto" },
      { src: pvGaleria02, alt: "Piso vinílico com acabamento brilhante em ambiente residencial" },
      { src: pvGaleria03, alt: "Detalhe do piso vinílico com rodapé branco" },
      { src: pvGaleria04, alt: "Piso vinílico instalado — vista ampla com rodapé" },
      { src: pvGaleria05, alt: "Piso vinílico em escada — vista superior" },
      { src: pvGaleria06, alt: "Detalhe das escadas com piso vinílico em madeira" },
    ]
  },
  "/projeto-estrutural-itapema": {
    seoTitle: "Projeto Estrutural em Steel Frame em Itapema | OPPERMANN",
    eyebrow: "Projeto Estrutural Steel Frame em Itapema",
    title: "Projeto, cálculo estrutural e compatibilização de Steel Frame em Itapema",
    description:
      "A Oppermann realiza o projeto completo de Steel Frame: cálculo estrutural, compatibilização entre sistemas, pranchas técnicas detalhadas e memorial de cálculo para obras em Itapema, Bombinhas, Balneário Camboriú e região.",
    image: projEstCapa,
    intro:
      "Além da execução, a Oppermann oferece o projeto completo de Steel Frame — do cálculo estrutural à compatibilização entre sistemas. Desenvolvemos projetos com precisão técnica, pranchas detalhadas e memorial de cálculo, entregando ao cliente um projeto pronto para aprovação e execução.",
    benefits: [
      "Projeto técnico completo com cálculo estrutural",
      "Compatibilização entre estrutura, elétrica, hidráulica e ar-condicionado",
      "Pranchas técnicas detalhadas para execução em campo",
      "Vista isométrica explodida para visualização 3D da estrutura",
      "Atendimento em Itapema, Balneário Camboriú, Porto Belo, Bombinhas, Itajaí e Navegantes"
    ],
    services: [
      "Projeto de Steel Frame",
      "Cálculo estrutural",
      "Compatibilização de projetos",
      "Pranchas técnicas e detalhamento",
      "Vista isométrica explodida",
      "Memorial de cálculo"
    ],
    gallery: [
      { src: projEstA02,   alt: "Prancha A02 — Planta de Locação de Vigas, ESC 1/40" },
      { src: projEstA03,   alt: "Prancha A03 — Planta de Locação de Laje, ESC 1/40" },
      { src: projEstA04,   alt: "Prancha A04 — Planta de Locação de Escada com isométricas" },
    ]
  },
  "/drywall-balneario-camboriu": {
    seoTitle: "Drywall em Balneário Camboriú: Forros e Paredes | OPPERMANN",
    eyebrow: "Drywall em Balneário Camboriú",
    city: "Balneário Camboriú",
    title: "Drywall em Balneário Camboriú para torres e apartamentos de alto padrão",
    description:
      "Forros e paredes em drywall em Balneário Camboriú para construtoras e apartamentos de alto padrão. A OPPERMANN atua na Torre La Citta, da GT Home.",
    image: gtFachada,
    intro:
      "Em Balneário Camboriú, a Oppermann executa os forros em drywall da Torre La Citta, da GT Home. Obra vertical exige equipe organizada, logística por pavimento e compatibilização com elétrica, hidráulica e ar-condicionado antes do fechamento.",
    benefits: [
      "Experiência em torre residencial de alto padrão",
      "Compatibilização do forro com as instalações antes do fechamento",
      "Execução organizada por pavimento e por apartamento",
      "Atendimento a construtoras, arquitetos e proprietários",
      "Base em Itapema, com deslocamento rápido até a obra"
    ],
    services: [
      "Forros em drywall, sancas e cortineiros",
      "Paredes e divisórias em drywall",
      "Forros modulares para lojas e escritórios",
      "Pintura e acabamento final",
      "Reforma de apartamentos com construção a seco"
    ],
    gallery: [
      { src: gtForro01, alt: "Estrutura de forro em drywall com instalações na Torre La Citta, Balneário Camboriú" },
      { src: gtForro02, alt: "Forro em drywall com tubulações integradas na Torre La Citta" },
      { src: gtDrywall01, alt: "Forro em drywall em apartamento com vista de Balneário Camboriú" },
      { src: gtDrywall02, alt: "Forro em drywall em apartamento de alto padrão em Balneário Camboriú" }
    ]
  },
  "/steel-frame-porto-belo": {
    seoTitle: "Steel Frame em Porto Belo: Laje Seca e Drywall | OPPERMANN",
    eyebrow: "Steel Frame em Porto Belo",
    city: "Porto Belo",
    title: "Steel Frame em Porto Belo para obras comerciais e industriais",
    description:
      "Steel frame, laje seca e drywall em Porto Belo. A OPPERMANN executa a sede comercial da ALL WERT, com 495 m² em Light Steel Frame.",
    image: wertPiso,
    intro:
      "Em Porto Belo, a Oppermann executa a sede comercial da ALL WERT: 495 m² com estrutura em Light Steel Frame, laje seca e paredes em drywall, do projeto estrutural à montagem em obra.",
    benefits: [
      "Obra de referência de 495 m² em Porto Belo",
      "Projeto estrutural e execução com a mesma empresa",
      "Laje seca com instalações integradas à estrutura",
      "Solução indicada para galpões, mezaninos e escritórios",
      "Canteiro mais limpo e menor volume de entulho"
    ],
    services: [
      "Estrutura em Light Steel Frame",
      "Laje seca e mezaninos",
      "Paredes e divisórias em drywall",
      "Projeto e cálculo estrutural",
      "Forros, pintura e acabamentos"
    ],
    gallery: [
      { src: wertLaje01, alt: "Estrutura da laje seca em steel frame na sede ALL WERT, Porto Belo" },
      { src: wertDrywall01, alt: "Estrutura metálica das paredes em drywall na sede ALL WERT" },
      { src: wertEquipe, alt: "Equipe Oppermann montando paredes de drywall em Porto Belo" }
    ]
  },
  "/steel-frame-bombinhas": {
    seoTitle: "Steel Frame em Bombinhas: Coberturas e Ampliações | OPPERMANN",
    eyebrow: "Steel Frame em Bombinhas",
    city: "Bombinhas",
    title: "Steel Frame em Bombinhas para coberturas e ampliações residenciais",
    description:
      "Coberturas, ampliações e fechamentos em steel frame em Bombinhas. Veja a laje coberta residencial concluída pela OPPERMANN com vista para o mar.",
    image: bombCobertura,
    intro:
      "Em Bombinhas, a Oppermann concluiu uma laje coberta residencial em steel frame, com isolamento termoacústico e forro externo em chapa Glasroc. Uma forma leve de ganhar área útil sobre uma construção existente.",
    benefits: [
      "Obra residencial concluída em Bombinhas",
      "Estrutura leve, indicada para ampliar construções existentes",
      "Chapas próprias para área externa",
      "Isolamento termoacústico integrado à cobertura",
      "Montagem com pouca sujeira, ideal para casa já habitada"
    ],
    services: [
      "Lajes cobertas e áreas gourmet",
      "Ampliações e segundos pavimentos",
      "Fechamentos externos em chapa cimentícia ou Glasroc",
      "Forros internos e externos",
      "Projeto e cálculo estrutural"
    ],
    gallery: [
      { src: bombEstrutura02, alt: "Estrutura em steel frame de laje coberta com vista para o mar em Bombinhas" },
      { src: bombEstrutura03, alt: "Treliças em steel frame da cobertura em Bombinhas" },
      { src: bombForro01, alt: "Forro externo em chapa Glasroc em Bombinhas" }
    ]
  }
};

export function getServicePage(pathname) {
  const normalized = pathname.replace(/\/$/, "");
  return servicePages[normalized] || null;
}

export function ServiceSeoPage({ page }) {
  return (
    <main className="service-seo-page">
      <section className="service-seo-hero">
        <div className="container service-seo-grid">
          <div className="service-seo-copy">
            <span>{page.eyebrow}</span>
            <h1>{page.title}</h1>
            <p>{page.intro}</p>
            <div className="service-seo-actions">
              <a className="btn btn-primary" href={getWhatsAppUrl(`Olá, quero solicitar um orçamento de ${page.eyebrow}.`)} target="_blank" rel="noreferrer">
                Solicitar orçamento
              </a>
              <a className="btn btn-secondary" href={page.city ? "/projetos" : "/portfolio#portfolio-completo"}>
                {page.city ? "Ver esta obra" : "Ver portfólio"}
              </a>
            </div>
          </div>
          <figure className="service-seo-image">
            <img src={page.image} alt={page.title} loading="eager" />
          </figure>
        </div>
      </section>

      {page.gallery && page.gallery.length > 0 && (
        <section className="section service-seo-gallery">
          <div className="container">
            <div className="service-seo-gallery-grid">
              {page.gallery.map((item, i) => (
                <figure key={i} className="service-seo-gallery-item">
                  <img src={item.src} alt={item.alt} loading="lazy" />
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {page.estudo && (
        <section className="service-seo-estudo">
          <div className="container service-seo-estudo-panel">
            <div className="service-seo-estudo-icon" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
                <polyline points="10 9 9 9 8 9"/>
              </svg>
            </div>
            <div className="service-seo-estudo-text">
              <strong>Material técnico disponível</strong>
              <span>{page.estudo.label}</span>
            </div>
            <a className="btn btn-secondary service-seo-estudo-btn" href={page.estudo.url}>
              Ver estudo completo
            </a>
          </div>
        </section>
      )}

      <section className="section service-seo-content">
        <div className="container service-seo-panels">
          <article>
            <span>Benefícios</span>
            <h2>Por que escolher a Oppermann?</h2>
            <ul>
              {page.benefits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article>
            <span>Serviços relacionados</span>
            <h2>O que executamos</h2>
            <ul>
              {page.services.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      {page.faq && <Faq items={page.faq} />}

      <section className="section service-seo-region">
        <div className="container service-seo-region-panel">
          <span>Atendimento regional</span>
          <h2>Atendemos {page.city || "Itapema"} e região com construção a seco de alto padrão.</h2>
          <p>
            A {company.brandName} atende {company.regions}, com foco em qualidade de execução,
            organização de obra, acabamento profissional e comunicação clara com clientes,
            engenheiros e construtoras.
          </p>
          <a className="btn btn-primary" href={getWhatsAppUrl()} target="_blank" rel="noreferrer">
            Falar com a Oppermann
          </a>
        </div>
      </section>
    </main>
  );
}
