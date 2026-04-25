export interface Service {
  id: string;
  icon: string;
  title: string;
  headline: string;
  description: string;
  features: string[];
  cta: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  text: string;
  rating: number;
  initials: string;
  color: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface Stat {
  value: string;
  label: string;
  icon: string;
}

export const services: Service[] = [
  {
    id: "moto-frete",
    icon: "Bike",
    title: "Moto Frete",
    headline: "Entrega Expressa Ponto a Ponto",
    description:
      "Documentos, encomendas leves e pacotes chegam ao destino com agilidade máxima dentro de São Paulo capital e Grande SP.",
    features: [
      "Documentos e contratos urgentes",
      "Serviços bancários e cartoriais",
      "Retiradas em aeroportos",
      "Despachos e diligências",
    ],
    cta: "Solicitar Moto Frete",
  },
  {
    id: "delivery",
    icon: "PackageCheck",
    title: "Delivery Dedicado",
    headline: "Volume Alto, Custo Baixo",
    description:
      "Implantamos um serviço de delivery com roteiro exclusivo para a sua empresa. Ideal para farmácias, restaurantes, pizzarias e e-commerce.",
    features: [
      "Roteiros personalizados",
      "Farmácias e drogarias",
      "Restaurantes e pizzarias",
      "Auto peças e e-commerce",
    ],
    cta: "Implantar Delivery",
  },
  {
    id: "fora-capital",
    icon: "MapPin",
    title: "Fora da Capital",
    headline: "São Paulo e Interior com Agilidade",
    description:
      "Chegamos às principais cidades do estado de S.Paulo e regiões vizinhas. Consulte nossa tabela de preços e descubra a cobertura completa.",
    features: [
      "Grande São Paulo completa",
      "ABC Paulista",
      "Campinas e região",
      "Baixada Santista",
    ],
    cta: "Consultar Tabela",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Rodrigo Mendes",
    role: "Gerente de Operações",
    company: "Farmafácil Drogarias",
    text: "Contratamos a Coopstar para nossas entregas de medicamentos e a diferença foi imediata. Pontualidade de 98% e zero reclamações de clientes. Se tornaram parceiros indispensáveis do nosso negócio.",
    rating: 5,
    initials: "RM",
    color: "bg-primary-600",
  },
  {
    id: "t2",
    name: "Carla Souza",
    role: "Diretora Administrativa",
    company: "Escritório Souza & Associados",
    text: "Para um escritório jurídico, prazo é tudo. A Coopstar entende isso. Já enviamos petições urgentes às 23h e eles atenderam sem hesitar. Recomendo muito para quem precisa de confiança.",
    rating: 5,
    initials: "CS",
    color: "bg-accent-500",
  },
  {
    id: "t3",
    name: "Paulo Takahashi",
    role: "Dono",
    company: "Pizzaria Napoli d'Ouro",
    text: "Nosso volume de delivery cresceu 40% depois que implantamos o serviço dedicado. Os motoboys são profissionais, educados e o sistema de roteiro que eles montaram é perfeito para o horário de pico.",
    rating: 5,
    initials: "PT",
    color: "bg-primary-800",
  },
];

export const faqs: FAQ[] = [
  {
    id: "f1",
    question: "Qual é a área de cobertura da Coopstar Express?",
    answer:
      "Atendemos toda São Paulo (Capital), Grande São Paulo (ABCD, Guarulhos, Osasco, Barueri, Mogi das Cruzes), Baixada Santista e outras cidades do interior. Para regiões específicas, consulte nossa tabela de preços ou entre em contato.",
  },
  {
    id: "f2",
    question: "A Coopstar funciona 24 horas, incluindo feriados?",
    answer:
      "Sim! Funcionamos 24 horas por dia, 7 dias por semana, incluindo feriados. Para coletas agendadas fora do horário comercial, basta entrar em contato com antecedência para garantir disponibilidade.",
  },
  {
    id: "f3",
    question: "Como é feito o agendamento de uma coleta?",
    answer:
      "O agendamento pode ser feito por telefone (11) 5052-3563 / 5051-4442, pelo formulário do site ou diretamente por e-mail. Para coletas recorrentes, montamos um roteiro fixo personalizado para sua empresa sem custo adicional.",
  },
  {
    id: "f4",
    question: "Quais tipos de itens vocês entregam?",
    answer:
      "Entregamos documentos, contratos, medicamentos, alimentos, pequenos volumes e encomendas leves. Não trabalhamos com itens perigosos, cargas pesadas ou valores declarados acima de R$ 5.000 sem seguro específico.",
  },
  {
    id: "f5",
    question: "Como funciona o serviço de Delivery Dedicado?",
    answer:
      "No Delivery Dedicado, alocamos um ou mais motoboys exclusivamente para a sua empresa em horários fixos. Ideal para estabelecimentos com alto volume de entregas (farmácias, restaurantes, e-commerce). O custo é fixo mensal e o roteiro é otimizado para reduzir tempo de entrega.",
  },
  {
    id: "f6",
    question: "Como solicitar um orçamento?",
    answer:
      "Entre em contato pelo formulário nesta página, por telefone ou e-mail. Em até 2 horas retornaremos com uma proposta personalizada baseada no seu volume de entregas, área de cobertura e frequência.",
  },
];

export const stats: Stat[] = [
  { value: "+9", label: "Anos de Mercado", icon: "Award" },
  { value: "24h", label: "Atendimento Ininterrupto", icon: "Clock" },
  { value: "SP", label: "Capital e Grande SP", icon: "MapPin" },
  { value: "98%", label: "Índice de Pontualidade", icon: "TrendingUp" },
];
