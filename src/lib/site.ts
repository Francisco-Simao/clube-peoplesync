export const site = {
  name: "Clube PeopleSync",
  brand: "PeopleSync",
  product: "PeopleMind",
  productUrl: "https://peoplemind-one.vercel.app",
  description:
    "Clube PeopleSync: conteúdo, ferramentas e relacionamento para quem vive a gestão de pessoas. Um portal da PeopleSync para profissionais de RH, líderes e empresas.",
  email: "contato@peoplesync.com.br",
  url: "https://clube.peoplesync.com.br",
  slogan: "Inteligência que conecta pessoas.",
} as const;

export type Category =
  | "Gestão de RH"
  | "Liderança"
  | "Recrutamento"
  | "Desenvolvimento"
  | "Cultura";

export const categories: Category[] = [
  "Gestão de RH",
  "Liderança",
  "Recrutamento",
  "Desenvolvimento",
  "Cultura",
];

export const nav = [
  { label: "Início", href: "/" },
  { label: "Gestão de RH", href: "/artigos?categoria=Gestão+de+RH" },
  { label: "Liderança", href: "/artigos?categoria=Liderança" },
  { label: "Recrutamento", href: "/artigos?categoria=Recrutamento" },
  { label: "Desenvolvimento", href: "/artigos?categoria=Desenvolvimento" },
  { label: "Vídeos", href: "/#videos" },
  { label: "Materiais", href: "/materiais" },
] as const;
