export type Video = {
  id: string;
  title: string;
  channel: string;
  category: "Gestão de Recursos Humanos" | "Liderança" | "Recrutamento e seleção" | "Inteligência emocional" | "Cultura organizacional" | "Desenvolvimento profissional";
  duration: string;
};

export const videos: Video[] = [
  {
    id: "u4ZoJKF_VuA",
    title: "Start With Why: How Great Leaders Inspire Action",
    channel: "TEDx Talks (Simon Sinek)",
    category: "Liderança",
    duration: "18 min",
  },
  {
    id: "lmyZMtPVodo",
    title: "Why Good Leaders Make You Feel Safe",
    channel: "TED (Simon Sinek)",
    category: "Liderança",
    duration: "12 min",
  },
  {
    id: "rrkrvAUbU9Y",
    title: "The Puzzle of Motivation",
    channel: "TED (Dan Pink)",
    category: "Gestão de Recursos Humanos",
    duration: "19 min",
  },
  {
    id: "jiDQDLnEXdA",
    title: "Why the Best Hire Might Not Have the Perfect Resume",
    channel: "TED (Regina Hartley)",
    category: "Recrutamento e seleção",
    duration: "10 min",
  },
  {
    id: "iCvmsMzlF7o",
    title: "The Power of Vulnerability",
    channel: "TED (Brené Brown)",
    category: "Inteligência emocional",
    duration: "20 min",
  },
  {
    id: "Vyn_xLrtZaY",
    title: "Why It's Time to Forget the Pecking Order at Work",
    channel: "TED (Margaret Heffernan)",
    category: "Cultura organizacional",
    duration: "16 min",
  },
  {
    id: "fLJsdqxnZb0",
    title: "The Happy Secret to Better Work",
    channel: "TED (Shawn Achor)",
    category: "Cultura organizacional",
    duration: "12 min",
  },
  {
    id: "H14bBuluwB8",
    title: "Grit: The Power of Passion and Perseverance",
    channel: "TED (Angela Lee Duckworth)",
    category: "Desenvolvimento profissional",
    duration: "6 min",
  },
  {
    id: "O96fE1E-rf8",
    title: "Learning How to Learn",
    channel: "TEDx Talks (Barbara Oakley)",
    category: "Desenvolvimento profissional",
    duration: "17 min",
  },
  {
    id: "RcGyVTAoXEU",
    title: "How to Make Stress Your Friend",
    channel: "TED (Kelly McGonigal)",
    category: "Inteligência emocional",
    duration: "14 min",
  },
  {
    id: "8jPQjjsBbIc",
    title: "How to Stay Calm When You Know You'll Be Stressed",
    channel: "TED (Daniel Levitin)",
    category: "Inteligência emocional",
    duration: "12 min",
  },
  {
    id: "7sxpKhIbr0E",
    title: "The Psychology of Self-Motivation",
    channel: "TEDx Talks (Scott Geller)",
    category: "Desenvolvimento profissional",
    duration: "16 min",
  },
];

export const videoCategories = [
  "Todos",
  "Gestão de Recursos Humanos",
  "Liderança",
  "Recrutamento e seleção",
  "Inteligência emocional",
  "Cultura organizacional",
  "Desenvolvimento profissional",
] as const;
