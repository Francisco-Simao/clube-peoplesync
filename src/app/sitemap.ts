import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://clube.peoplesync.com.br";
  const staticRoutes = ["", "/artigos", "/materiais", "/sobre", "/privacidade", "/termos"].map((r) => ({
    url: `${base}${r}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: r === "" ? 1 : 0.7,
  }));
  // Article slugs (static list to avoid fs issues in edge contexts)
  const slugs = [
    "desafios-gestao-de-pessoas-empresas-modernas",
    "como-reduzir-rotatividade-de-funcionarios",
    "importancia-do-feedback-para-desenvolvimento-profissional",
    "como-estruturar-processo-recrutamento-e-selecao",
    "indicadores-de-rh-metricas-essenciais",
    "como-melhorar-comunicacao-interna",
    "onboarding-como-integrar-novos-colaboradores",
    "papel-da-lideranca-na-construcao-de-equipes-de-alto-desempenho",
  ];
  const articleRoutes = slugs.map((s) => ({
    url: `${base}/artigos/${s}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));
  return [...staticRoutes, ...articleRoutes];
}
