import type { Metadata } from "next";
import { Suspense } from "react";
import { articles } from "@/lib/articles";
import { ArticlesIndex } from "./ArticlesIndex";

export const metadata: Metadata = {
  title: "Artigos sobre gestão de pessoas",
  description:
    "Artigos práticos sobre RH, liderança, recrutamento, cultura e desenvolvimento profissional. Conteúdo do Clube PeopleSync.",
  alternates: { canonical: "/artigos" },
};

export default function ArtigosPage() {
  return (
    <Suspense fallback={<div className="section-pad"><div className="container">Carregando artigos...</div></div>}>
      <ArticlesIndex articles={articles} />
    </Suspense>
  );
}
