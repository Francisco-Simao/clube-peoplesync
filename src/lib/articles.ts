import type { Category } from "./site";

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: Category;
  readTime: string;
  date: string;
  dateLabel: string;
  author: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  body: { type: "p" | "h2" | "ul" | "quote"; content: string | string[] }[];
};

export const articles: Article[] = [
  {
    slug: "desafios-gestao-de-pessoas-empresas-modernas",
    title: "Os desafios da gestão de pessoas nas empresas modernas",
    excerpt:
      "Do trabalho híbrido à retenção de talentos: entenda as pressões que moldam o RH hoje e como respondê-las com estratégia.",
    category: "Gestão de RH",
    readTime: "8 min de leitura",
    date: "2026-12-01",
    dateLabel: "1 dez 2026",
    author: "Equipe PeopleSync",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Equipe colaborando em um escritório moderno",
    featured: true,
    body: [
      { type: "p", content: "A gestão de pessoas deixou de ser uma função de suporte para ocupar o centro das decisões estratégicas. Empresas que crescem de forma sustentável descobriram que cultura, liderança e experiência do colaborador não são temas acessórios: são fatores que determinam produtividade, inovação e retenção. Ao mesmo tempo, o contexto atual tornou esse trabalho mais complexo." },
      { type: "p", content: "Trabalho híbrido, expectativas diferentes entre gerações, pressão por resultados e a necessidade de cuidar da saúde emocional das equipes criaram um cenário em que o RH precisa atuar com método, dados e sensibilidade. A seguir, os principais desafios que marcam a gestão de pessoas nas empresas modernas — e caminhos práticos para enfrentá-los." },
      { type: "h2", content: "1. Atrair e reter talentos em um mercado competitivo" },
      { type: "p", content: "Profissionais qualificados avaliam muito mais do que salário. Propósito, autonomia, qualidade da liderança e oportunidades de crescimento pesam na decisão de permanecer ou sair. Para o RH, isso significa construir uma proposta de valor clara: o que a empresa oferece, o que espera e como apoia o desenvolvimento de quem faz parte dela." },
      { type: "ul", content: [
        "Mapeie os motivos reais de saída por meio de entrevistas de desligamento.",
        "Estruture trilhas de crescimento visíveis para diferentes áreas.",
        "Revise benefícios e políticas de flexibilidade com base em dados, não em suposições.",
      ]},
      { type: "h2", content: "2. Liderar equipes híbridas e distribuídas" },
      { type: "p", content: "A flexibilidade trouxe ganhos, mas também exigiu novas habilidades de liderança. Quando parte da equipe está remota, a comunicação precisa ser intencional, os combinados precisam estar claros e a confiança precisa ser construída com mais cuidado. Líderes que dependiam apenas da presença física tiveram que aprender a gerir por objetivos e acordos." },
      { type: "p", content: "O papel do RH é apoiar essa transição com rituais, ferramentas e treinamento. Reuniões de alinhamento, registros claros de decisões e critérios objetivos de avaliação ajudam a reduzir ruídos e a sensação de injustiça entre quem está presencial e quem está remoto." },
      { type: "h2", content: "3. Cuidar da saúde mental sem cair no discurso vazio" },
      { type: "p", content: "Falar sobre bem-estar se tornou comum; praticá-lo é outra história. Colaboradores percebem rapidamente quando a empresa promove campanhas, mas mantém metas irreais, jornadas excessivas e lideranças despreparadas. O cuidado genuíno aparece nas decisões do dia a dia: carga de trabalho possível, escuta ativa e canais seguros para pedir ajuda." },
      { type: "quote", content: "Cultura não é o que a empresa comunica. É o que ela tolera, recompensa e pratica quando ninguém está olhando." },
      { type: "h2", content: "4. Tomar decisões com base em dados" },
      { type: "p", content: "Muitos times de RH ainda operam no modo reativo, apagando incêndios. Indicadores simples — como turnover, tempo de contratação, absenteísmo e resultados de clima — permitem antecipar problemas e priorizar ações. Não se trata de transformar pessoas em números, mas de usar evidências para cuidar melhor delas." },
      { type: "h2", content: "5. Desenvolver líderes preparados para o presente" },
      { type: "p", content: "A liderança é o ponto onde a estratégia de pessoas se torna realidade. Um líder despreparado compromete engajamento, comunicação e desempenho. Por isso, programas de desenvolvimento precisam ir além de conteúdos pontuais: devem incluir prática, feedback e acompanhamento." },
      { type: "p", content: "Os desafios da gestão de pessoas não têm solução única. Mas têm um ponto em comum: exigem consistência. Empresas que tratam o RH como área estratégica, investem em líderes e escutam seus times constroem ambientes mais saudáveis — e resultados mais duradouros." },
    ],
  },
  {
    slug: "como-reduzir-rotatividade-de-funcionarios",
    title: "Como reduzir a rotatividade de funcionários",
    excerpt:
      "A rotatividade custa caro e afeta o clima. Veja causas comuns do turnover e ações concretas para reter pessoas.",
    category: "Gestão de RH",
    readTime: "7 min de leitura",
    date: "2026-11-24",
    dateLabel: "24 nov 2026",
    author: "Equipe PeopleSync",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Profissionais conversando em ambiente de trabalho",
    body: [
      { type: "p", content: "A rotatividade de funcionários, ou turnover, é um dos indicadores que mais revelam a saúde da gestão de pessoas. Quando as saídas se tornam frequentes, a empresa perde conhecimento, sobrecarrega quem fica, aumenta custos de recrutamento e enfraquece a cultura. Reduzir a rotatividade não é segurar pessoas a qualquer custo — é criar condições para que elas queiram permanecer." },
      { type: "h2", content: "Entenda por que as pessoas saem" },
      { type: "p", content: "Antes de agir, é preciso ouvir. Entrevistas de desligamento bem conduzidas mostram padrões: liderança despreparada, falta de reconhecimento, ausência de perspectiva, salário incompatível ou sobrecarga. Sem esse diagnóstico, as ações viram tentativa e erro." },
      { type: "ul", content: [
        "Faça perguntas abertas e garanta confidencialidade.",
        "Registre os motivos em categorias para identificar tendências.",
        "Compare áreas e períodos para localizar pontos críticos.",
      ]},
      { type: "h2", content: "Fortaleça a liderança direta" },
      { type: "p", content: "A frase “as pessoas não deixam empresas, deixam gestores” nem sempre explica tudo, mas aponta um fator decisivo. O líder direto influencia o clima, o reconhecimento e a clareza do trabalho. Treinar lideranças para dar feedback, ouvir e acompanhar resultados é uma das ações com maior retorno na retenção." },
      { type: "h2", content: "Ofereça caminhos de crescimento" },
      { type: "p", content: "Profissionais tendem a sair quando não enxergam futuro. Isso não significa promover todo mundo o tempo todo, mas tornar o desenvolvimento visível: critérios claros, conversas de carreira, cursos, projetos desafiadores e movimentações internas." },
      { type: "quote", content: "Retenção começa antes da contratação: quando a empresa promete com clareza e entrega com consistência." },
      { type: "h2", content: "Revise o processo de admissão" },
      { type: "p", content: "Parte da rotatividade nasce de contratações desalinhadas. Descrições de vaga vagas, entrevistas superficiais e promessas irreais geram frustração rápida. Um bom recrutamento alinha expectativas dos dois lados e avalia comportamento, competências e aderência à cultura." },
      { type: "h2", content: "Acompanhe indicadores e aja cedo" },
      { type: "p", content: "Monitore turnover mensal, por área, por tempo de casa e por motivo. Quando o indicador sobe em um time específico, investigue rápido. Pequenos problemas ignorados se transformam em ciclos de saída." },
      { type: "p", content: "Reduzir a rotatividade é um trabalho contínuo. Com escuta, liderança preparada e decisões baseadas em dados, a empresa cria um ambiente onde as pessoas conseguem crescer — e escolhem ficar." },
    ],
  },
  {
    slug: "importancia-do-feedback-para-desenvolvimento-profissional",
    title: "A importância do feedback para o desenvolvimento profissional",
    excerpt:
      "Feedback não é crítica nem elogio vazio. É uma ferramenta de crescimento quando feito com clareza, respeito e frequência.",
    category: "Liderança",
    readTime: "6 min de leitura",
    date: "2026-11-18",
    dateLabel: "18 nov 2026",
    author: "Equipe PeopleSync",
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Líder conduzindo conversa com colaborador",
    body: [
      { type: "p", content: "Poucas práticas têm tanto impacto no desenvolvimento quanto o feedback. Ainda assim, muitos líderes evitam a conversa por medo de conflito, falta de preparo ou pela crença de que “a pessoa já deveria saber”. O resultado é um ambiente onde erros se repetem, acertos passam despercebidos e expectativas ficam implícitas." },
      { type: "h2", content: "O que é feedback de verdade" },
      { type: "p", content: "Feedback é um retorno objetivo sobre um comportamento ou entrega, com o propósito de orientar. Ele não é julgamento de personalidade, nem desabafo. Um bom feedback descreve a situação, aponta o impacto e abre espaço para acordo sobre próximos passos." },
      { type: "ul", content: [
        "Seja específico: fale sobre fatos observáveis, não sobre rótulos.",
        "Escolha o momento certo: nem público, nem tarde demais.",
        "Equilibre: reconheça avanços e corrija rotas com respeito.",
      ]},
      { type: "h2", content: "Por que a frequência importa" },
      { type: "p", content: "Guardar observações para a avaliação anual é um erro comum. Feedback tardio perde contexto e aumenta a ansiedade. Conversas curtas e frequentes criam confiança e permitem ajustes rápidos. O colaborador não precisa adivinhar como está indo — ele sabe." },
      { type: "h2", content: "Como estruturar a conversa" },
      { type: "p", content: "Uma estrutura simples ajuda a manter o foco. Descreva o contexto, relate o comportamento observado, explique o impacto e combine o que fazer a partir dali. Em seguida, ouça. Feedback é uma via de mão dupla: o líder também precisa entender o ponto de vista da outra pessoa." },
      { type: "quote", content: "Quem não recebe feedback trabalha no escuro. Quem recebe com clareza tem a chance de evoluir." },
      { type: "h2", content: "Crie uma cultura de feedback" },
      { type: "p", content: "A cultura muda quando o exemplo vem de cima. Líderes que pedem feedback mostram segurança e abrem espaço para o time fazer o mesmo. O RH pode apoiar com treinamentos, rituais de 1:1 e critérios claros de desempenho." },
      { type: "p", content: "Quando o feedback vira prática cotidiana, a empresa ganha maturidade. Problemas aparecem cedo, talentos são reconhecidos e o desenvolvimento deixa de ser promessa para se tornar caminho." },
    ],
  },
  {
    slug: "como-estruturar-processo-recrutamento-e-selecao",
    title: "Como estruturar um processo eficiente de recrutamento e seleção",
    excerpt:
      "Contratar bem começa antes da entrevista. Aprenda a montar um processo seletivo claro, justo e eficiente.",
    category: "Recrutamento",
    readTime: "9 min de leitura",
    date: "2026-11-10",
    dateLabel: "10 nov 2026",
    author: "Equipe PeopleSync",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Pessoa analisando currículos e fazendo anotações",
    body: [
      { type: "p", content: "Um processo de recrutamento e seleção bem estruturado reduz erros de contratação, economiza tempo e melhora a experiência do candidato. Quando a empresa contrata com pressa e sem critério, o custo aparece depois: baixo desempenho, desalinhamento cultural e nova vaga aberta em pouco tempo." },
      { type: "h2", content: "Comece pelo desenho da vaga" },
      { type: "p", content: "Antes de divulgar, alinhe com a liderança o que a vaga realmente precisa. Quais resultados essa pessoa deve entregar? Quais competências são essenciais e quais podem ser desenvolvidas? Qual faixa salarial e modelo de trabalho? Uma vaga bem definida evita frustração para os dois lados." },
      { type: "ul", content: [
        "Descreva responsabilidades com clareza.",
        "Separe requisitos obrigatórios de desejáveis.",
        "Informe faixa salarial e formato de trabalho quando possível.",
      ]},
      { type: "h2", content: "Defina etapas e critérios" },
      { type: "p", content: "O processo deve ser proporcional à complexidade da vaga. Para posições operacionais, poucas etapas resolvem. Para posições estratégicas, avaliações técnicas e entrevistas por competência fazem sentido. O importante é que cada etapa tenha um objetivo claro e critérios de avaliação definidos." },
      { type: "h2", content: "Conduza entrevistas por competência" },
      { type: "p", content: "Perguntas genéricas geram respostas genéricas. Peça exemplos reais: “Conte uma situação em que você precisou lidar com um prazo curto. O que fez e qual foi o resultado?”. Isso revela comportamento, tomada de decisão e capacidade de aprendizado." },
      { type: "quote", content: "Um bom processo seletivo não busca o candidato perfeito. Busca o alinhamento certo entre pessoa, função e contexto." },
      { type: "h2", content: "Cuide da experiência do candidato" },
      { type: "p", content: "Responder, dar retorno e respeitar o tempo de quem participa do processo fortalece a marca empregadora. Mesmo quem não é aprovado deve sair com uma percepção positiva. O mercado conversa, e a reputação da empresa é construída também nesses detalhes." },
      { type: "h2", content: "Registre e aprenda com cada processo" },
      { type: "p", content: "Acompanhe métricas como tempo de contratação, origem dos candidatos, taxa de aprovação por etapa e qualidade da contratação após 90 dias. Esses dados ajudam a melhorar o processo continuamente." },
      { type: "p", content: "Recrutar bem é uma competência estratégica. Com método, critérios e respeito às pessoas, o RH aumenta a chance de contratações que geram resultado e permanência." },
    ],
  },
  {
    slug: "indicadores-de-rh-metricas-essenciais",
    title: "Indicadores de RH: quais métricas toda empresa deveria acompanhar?",
    excerpt:
      "Medir o que importa ajuda o RH a sair do improviso. Conheça os indicadores essenciais e como usá-los na prática.",
    category: "Gestão de RH",
    readTime: "8 min de leitura",
    date: "2026-11-02",
    dateLabel: "2 nov 2026",
    author: "Equipe PeopleSync",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Painel com gráficos e indicadores de desempenho",
    body: [
      { type: "p", content: "Indicadores de RH transformam percepções em evidências. Eles não substituem a sensibilidade humana, mas ajudam a identificar padrões, priorizar ações e demonstrar o impacto do trabalho de pessoas no negócio. O segredo não é medir tudo — é medir o que apoia boas decisões." },
      { type: "h2", content: "Turnover" },
      { type: "p", content: "Mede a taxa de entradas e saídas em um período. Um turnover alto pode indicar problemas de liderança, remuneração, clima ou recrutamento. O mais importante é analisar o indicador por área, cargo e tempo de casa, não apenas no número geral." },
      { type: "h2", content: "Tempo de contratação" },
      { type: "p", content: "Mostra quantos dias a empresa leva para preencher uma vaga. Processos longos demais podem fazer bons candidatos desistirem. Quando o tempo está alto, vale revisar etapas, alinhamento com gestores e canais de divulgação." },
      { type: "h2", content: "Absenteísmo" },
      { type: "p", content: "Acompanha faltas e atrasos. Pode sinalizar desengajamento, problemas de saúde, sobrecarga ou falhas de gestão. O indicador precisa ser analisado com cuidado e contexto, nunca como ferramenta punitiva automática." },
      { type: "ul", content: [
        "Defina fórmulas claras para cada indicador.",
        "Acompanhe com periodicidade mensal ou trimestral.",
        "Cruze números com conversas e contexto qualitativo.",
      ]},
      { type: "h2", content: "Engajamento e clima" },
      { type: "p", content: "Pesquisas de clima e pulso ajudam a entender como as pessoas percebem o ambiente. Mais importante que aplicar a pesquisa é agir sobre os resultados. Quando o colaborador responde e nada muda, a confiança cai." },
      { type: "quote", content: "Indicador sem ação é apenas relatório. Indicador com contexto vira decisão." },
      { type: "h2", content: "Treinamento e desenvolvimento" },
      { type: "p", content: "Acompanhe horas de treinamento, participação, aplicação prática e evolução de competências. O objetivo não é contar cursos, mas entender se o aprendizado está gerando mudança real no trabalho." },
      { type: "p", content: "Comece com poucos indicadores, bem definidos. À medida que o RH amadurece, os dados passam a sustentar conversas mais estratégicas com a liderança." },
    ],
  },
  {
    slug: "como-melhorar-comunicacao-interna",
    title: "Como melhorar a comunicação interna na empresa",
    excerpt:
      "Comunicação interna falha gera ruído, retrabalho e insegurança. Veja como criar canais claros e mensagens que chegam de verdade.",
    category: "Cultura",
    readTime: "6 min de leitura",
    date: "2026-10-26",
    dateLabel: "26 out 2026",
    author: "Equipe PeopleSync",
    image:
      "https://images.unsplash.com/photo-1531497865144-0464ef8fbf6a?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Equipe reunida em conversa colaborativa",
    body: [
      { type: "p", content: "Quando a comunicação interna falha, a empresa sente rápido: decisões desencontradas, boatos, retrabalho e queda de confiança. Comunicar bem não é enviar mais mensagens — é garantir que a informação certa chegue à pessoa certa, no momento certo, com clareza." },
      { type: "h2", content: "Defina canais por objetivo" },
      { type: "p", content: "Nem tudo deve ir para o mesmo lugar. Mensagens urgentes, comunicados oficiais, conversas de time e reconhecimentos pedem canais diferentes. Quando tudo vira mensagem instantânea, o importante se perde no meio do volume." },
      { type: "ul", content: [
        "Use canais oficiais para comunicados e decisões.",
        "Defina onde ficam documentos e políticas.",
        "Evite duplicar a mesma mensagem em muitos lugares sem necessidade.",
      ]},
      { type: "h2", content: "Treine líderes para comunicar" },
      { type: "p", content: "Grande parte da comunicação interna passa pela liderança direta. Se o líder não entende a decisão, não consegue traduzi-la para o time. Por isso, RH e diretoria precisam alinhar mensagens-chave antes de comunicá-las amplamente." },
      { type: "h2", content: "Crie rotinas de escuta" },
      { type: "p", content: "Comunicação não é só falar. Pesquisas rápidas, reuniões de 1:1 e canais de dúvidas ajudam a perceber onde a mensagem não chegou ou foi mal interpretada. Escutar evita que pequenos ruídos virem grandes problemas." },
      { type: "quote", content: "Clareza é respeito. Quando a empresa comunica bem, as pessoas trabalham com mais segurança." },
      { type: "h2", content: "Simplifique a linguagem" },
      { type: "p", content: "Evite jargões desnecessários. Seja direto sobre o que mudou, por que mudou e o que se espera das pessoas. Mensagens simples economizam tempo e reduzem ansiedade." },
      { type: "p", content: "Uma boa comunicação interna fortalece a cultura e melhora a execução. É um trabalho contínuo, feito de consistência, transparência e escuta." },
    ],
  },
  {
    slug: "onboarding-como-integrar-novos-colaboradores",
    title: "Onboarding: como receber novos colaboradores da maneira correta",
    excerpt:
      "Os primeiros dias definem a experiência de quem chega. Um bom onboarding acelera integração, clareza e engajamento.",
    category: "Desenvolvimento",
    readTime: "7 min de leitura",
    date: "2026-10-18",
    dateLabel: "18 out 2026",
    author: "Equipe PeopleSync",
    image:
      "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Pessoa sendo recebida em novo ambiente de trabalho",
    body: [
      { type: "p", content: "O onboarding é a porta de entrada da experiência do colaborador. Quando bem feito, reduz insegurança, acelera a adaptação e mostra que a empresa está preparada para receber pessoas. Quando improvisado, gera confusão, retrabalho e aquela sensação de “ninguém esperava por mim”." },
      { type: "h2", content: "Prepare tudo antes do primeiro dia" },
      { type: "p", content: "Acesso, equipamentos, agenda, documentos e apresentação do time devem estar prontos antes da chegada. O básico bem cuidado transmite organização e respeito. O novo colaborador não deveria passar a primeira semana tentando descobrir como começar." },
      { type: "ul", content: [
        "Envie um comunicado de boas-vindas com informações práticas.",
        "Garanta acessos e ferramentas no primeiro dia.",
        "Prepare um roteiro da primeira semana.",
      ]},
      { type: "h2", content: "Apresente cultura e expectativas" },
      { type: "p", content: "Além de regras e processos, o onboarding precisa explicar como a empresa trabalha: valores, combinados, rituais e expectativas. Clareza no início evita ruídos no futuro. É o momento de mostrar o que a empresa valoriza na prática." },
      { type: "h2", content: "Defina metas de 30, 60 e 90 dias" },
      { type: "p", content: "Objetivos claros ajudam a pessoa a entender o que é prioridade. As metas devem ser realistas e acompanhadas por conversas de feedback. Assim, o novo colaborador sabe se está no caminho certo e onde pode pedir apoio." },
      { type: "quote", content: "Onboarding não é um evento do primeiro dia. É um processo de integração que define o começo da jornada." },
      { type: "h2", content: "Acompanhe a experiência" },
      { type: "p", content: "Pergunte como foi a primeira semana, o que ficou confuso e o que ajudou. Esses relatos mostram falhas simples de corrigir e melhoram o processo para as próximas pessoas." },
      { type: "p", content: "Receber bem é uma decisão estratégica. Um onboarding cuidadoso aumenta confiança, reduz erros e cria vínculo desde o início." },
    ],
  },
  {
    slug: "papel-da-lideranca-na-construcao-de-equipes-de-alto-desempenho",
    title: "O papel da liderança na construção de equipes de alto desempenho",
    excerpt:
      "Times de alto desempenho não surgem por acaso. Eles são resultado de liderança clara, confiança e desenvolvimento contínuo.",
    category: "Liderança",
    readTime: "8 min de leitura",
    date: "2026-10-10",
    dateLabel: "10 out 2026",
    author: "Equipe PeopleSync",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Liderança e equipe em planejamento estratégico",
    body: [
      { type: "p", content: "Equipes de alto desempenho são reconhecidas pela consistência: entregam bem, aprendem rápido e conseguem colaborar mesmo sob pressão. Esse resultado não depende apenas de talentos individuais. Depende, principalmente, da qualidade da liderança." },
      { type: "h2", content: "Clareza de direção" },
      { type: "p", content: "Pessoas performam melhor quando sabem o que se espera delas. O líder precisa traduzir prioridades, definir metas compreensíveis e conectar o trabalho do time ao objetivo maior da empresa. Sem direção, cada um faz esforço em um sentido diferente." },
      { type: "h2", content: "Confiança e responsabilidade" },
      { type: "p", content: "Alto desempenho exige autonomia com responsabilidade. Líderes que controlam cada detalhe sufocam o time; líderes que não acompanham criam desorganização. O equilíbrio está em combinar confiança, critérios claros e acompanhamento frequente." },
      { type: "ul", content: [
        "Dê contexto antes de cobrar execução.",
        "Delegue com clareza sobre resultado esperado.",
        "Acompanhe sem microgerenciar.",
      ]},
      { type: "h2", content: "Desenvolvimento constante" },
      { type: "p", content: "Times fortes aprendem. O líder cria esse ambiente ao oferecer desafios, feedback e espaço para melhoria. Errar faz parte, desde que gere aprendizado. Esconder erros por medo, não." },
      { type: "quote", content: "Liderar é criar as condições para que pessoas comuns consigam fazer um trabalho extraordinário juntas." },
      { type: "h2", content: "Exemplo diário" },
      { type: "p", content: "A equipe observa o comportamento do líder. Pontualidade, respeito, forma de reagir à pressão e disposição para ouvir comunicam mais do que discursos. Liderança se prova na rotina." },
      { type: "p", content: "Construir uma equipe de alto desempenho é um processo contínuo. Com clareza, confiança e desenvolvimento, o líder transforma potencial em resultado coletivo." },
    ],
  },
];

export function getArticleBySlug(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function getArticlesByCategory(category?: string) {
  if (!category) return articles;
  return articles.filter((a) => a.category === category);
}

export function getFeaturedArticles() {
  return articles.filter((a) => a.featured).slice(0, 3);
}

export function getRelatedArticles(slug: string, category: Category, limit = 3) {
  return articles.filter((a) => a.slug !== slug && a.category === category).slice(0, limit);
}
