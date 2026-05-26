export type Product = {
  id: string;
  name: string;
  description: string;
  price: number; // in BRL cents
  hotmartUrl: string;
  isCombo?: boolean;
};

export const PRODUCTS: Product[] = [
  {
    id: "clinica-que-encanta",
    name: "Clínica que Encanta",
    description: "Transforme sua clínica em um ambiente que encanta e fideliza pacientes.",
    price: 6700, // R$67,00
    hotmartUrl: "https://go.hotmart.com/P105029311H?dp=1",
  },
  {
    id: "paciente-para-sempre",
    name: "Paciente para Sempre",
    description: "Estratégias comprovadas para reter pacientes e criar vínculos duradouros.",
    price: 7700, // R$77,00
    hotmartUrl: "https://go.hotmart.com/P105030306S?dp=1",
  },
  {
    id: "gestao-de-crise",
    name: "Gestão de Crise",
    description: "Como transformar situações difíceis em oportunidades de fidelização.",
    price: 7700, // R$77,00
    hotmartUrl: "https://go.hotmart.com/F105031002V?dp=1",
  },
  {
    id: "lideranca-que-transforma",
    name: "Liderança que Transforma",
    description: "Desenvolva uma liderança que inspira equipes e cria cultura de excelência.",
    price: 7700, // R$77,00
    hotmartUrl: "https://go.hotmart.com/D105043033R?dp=1",
  },
  {
    id: "manual-do-colaborador",
    name: "Manual do Colaborador",
    description: "O guia completo para alinhar sua equipe à cultura de experiência do paciente.",
    price: 6700, // R$67,00
    hotmartUrl: "https://go.hotmart.com/E105043571U?dp=1",
  },
  {
    id: "script-de-valor",
    name: "Script de Valor",
    description: "Scripts poderosos que comunicam valor e aumentam conversão de consultas.",
    price: 6700, // R$67,00
    hotmartUrl: "https://go.hotmart.com/F105043156K?dp=1",
  },
  {
    id: "script-atendimento-whatsapp",
    name: "Script de Atendimento no WhatsApp",
    description: "Mensagens prontas que encantam, convertem e fidelizam pelo WhatsApp.",
    price: 4700, // R$47,00
    hotmartUrl: "https://go.hotmart.com/D105043240R?dp=1",
  },
  {
    id: "script-pos-consulta",
    name: "Script de Pós Consulta",
    description: "Acompanhamento pós-consulta que transforma pacientes em promotores da clínica.",
    price: 4700, // R$47,00
    hotmartUrl: "https://go.hotmart.com/A105043296A?dp=1",
  },
  {
    id: "combo-elevare",
    name: "Combo Elevare Completo",
    description: "Todos os 8 ebooks do Método Elevare por um preço especial. A biblioteca completa para transformar sua clínica.",
    price: 39700, // R$397,00
    hotmartUrl: "https://go.hotmart.com/K105043365L?dp=1",
    isCombo: true,
  },
];

export const getProductById = (id: string): Product | undefined => {
  return PRODUCTS.find((p) => p.id === id);
};
