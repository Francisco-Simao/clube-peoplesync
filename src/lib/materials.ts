export type Material = {
  slug: string;
  title: string;
  description: string;
  type: "Checklist" | "Planilha" | "Guia" | "Modelo";
  format: string;
  file: string;
  fileName: string;
  image: string;
  imageAlt: string;
  includes: string[];
};

export const materials: Material[] = [
  {
    slug: "checklist-admissao-funcionarios",
    title: "Checklist de admissão de funcionários",
    description:
      "Um passo a passo prático para organizar documentos, acessos e ações necessárias na chegada de um novo colaborador.",
    type: "Checklist",
    format: "CSV",
    file: "/materiais/checklist-admissao-funcionarios.csv",
    fileName: "checklist-admissao-funcionarios.csv",
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Documentos e checklist sobre mesa de trabalho",
    includes: ["Documentação", "Acessos e equipamentos", "Integração inicial", "Responsáveis e prazos"],
  },
  {
    slug: "planilha-indicadores-rh",
    title: "Planilha de acompanhamento de indicadores de RH",
    description:
      "Acompanhe turnover, absenteísmo, tempo de contratação e outras métricas essenciais em um modelo simples e editável.",
    type: "Planilha",
    format: "CSV",
    file: "/materiais/planilha-indicadores-rh.csv",
    fileName: "planilha-indicadores-rh.csv",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Gráficos e análise de dados em tela",
    includes: ["Turnover", "Absenteísmo", "Tempo de contratação", "Headcount e treinamentos"],
  },
  {
    slug: "checklist-integracao-novos-colaboradores",
    title: "Checklist de integração de novos colaboradores",
    description:
      "Organize o onboarding com ações para antes, durante e depois do primeiro dia, garantindo uma recepção acolhedora e clara.",
    type: "Checklist",
    format: "CSV",
    file: "/materiais/checklist-onboarding.csv",
    fileName: "checklist-onboarding.csv",
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Pessoas apertando as mãos em ambiente profissional",
    includes: ["Antes do primeiro dia", "Primeiro dia", "Primeira semana", "30/60/90 dias"],
  },
  {
    slug: "guia-avaliacao-desempenho",
    title: "Guia de avaliação de desempenho",
    description:
      "Um roteiro objetivo para conduzir ciclos de avaliação com critérios claros, diálogo construtivo e plano de desenvolvimento.",
    type: "Guia",
    format: "CSV",
    file: "/materiais/guia-avaliacao-desempenho.csv",
    fileName: "guia-avaliacao-desempenho.csv",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Profissional planejando avaliação em caderno",
    includes: ["Critérios de avaliação", "Roteiro de conversa", "Escala de notas", "Plano de ação"],
  },
  {
    slug: "modelo-pesquisa-clima-organizacional",
    title: "Modelo de pesquisa de clima organizacional",
    description:
      "Um modelo pronto com perguntas essenciais para ouvir o time, medir o clima e identificar oportunidades de melhoria.",
    type: "Modelo",
    format: "CSV",
    file: "/materiais/pesquisa-clima-organizacional.csv",
    fileName: "pesquisa-clima-organizacional.csv",
    image:
      "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Grupo de colaboradores em ambiente descontraído",
    includes: ["Liderança", "Comunicação", "Ambiente de trabalho", "Desenvolvimento e reconhecimento"],
  },
];
