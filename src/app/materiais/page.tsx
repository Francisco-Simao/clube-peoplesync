import type { Metadata } from "next";
import { Materials } from "@/components/sections/Materials";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Materiais e ferramentas de RH",
  description: "Baixe checklists, planilhas e guias gratuitos para gestão de pessoas, recrutamento, onboarding e indicadores de RH.",
  alternates: { canonical: "/materiais" },
};

export default function MateriaisPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-inner">
            <p className="breadcrumb"><Link href="/">Início</Link> <span>/</span> <span>Materiais</span></p>
            <p className="eyebrow">Materiais e ferramentas</p>
            <h1>Ferramentas práticas para o seu <span style={{ color: "var(--brand)", fontStyle: "italic", fontWeight: 500 }}>dia a dia em RH.</span></h1>
            <p className="lead">Modelos gratuitos para organizar processos, acompanhar indicadores e fortalecer a gestão de pessoas na sua empresa.</p>
          </div>
        </div>
      </section>
      <Materials showHeader={false} />
    </>
  );
}
