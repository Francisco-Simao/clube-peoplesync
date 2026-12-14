import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Sobre o Clube PeopleSync",
  description: "Conheça o Clube PeopleSync: um portal de conhecimento, relacionamento e fidelização em gestão de pessoas, criado pela PeopleSync.",
  alternates: { canonical: "/sobre" },
};

export default function SobrePage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-inner">
            <p className="breadcrumb"><Link href="/">Início</Link> <span>/</span> <span>Sobre</span></p>
            <p className="eyebrow">Sobre o clube</p>
            <h1>Um espaço para quem acredita que pessoas <span style={{ color: "var(--brand)", fontStyle: "italic", fontWeight: 500 }}>fazem a diferença.</span></h1>
            <p className="lead">O Clube PeopleSync nasceu para aproximar conhecimento, prática e tecnologia na gestão de pessoas.</p>
          </div>
        </div>
      </section>

      <section className="section-pad" style={{ background: "#fff" }}>
        <div className="container" style={{ maxWidth: 860 }}>
          <Reveal>
            <div className="article-content" style={{ maxWidth: "none" }}>
              <p>
                O <strong>Clube PeopleSync</strong> é um portal de conteúdo e relacionamento criado pela PeopleSync para profissionais de Recursos Humanos, líderes, empresários e pessoas interessadas em desenvolver equipes com mais clareza e estratégia.
              </p>
              <p>
                Acreditamos que gestão de pessoas começa com conhecimento. Por isso, reunimos artigos, vídeos, materiais práticos e ferramentas que ajudam a transformar desafios do dia a dia em decisões mais conscientes.
              </p>
              <h2>O que você encontra aqui</h2>
              <ul>
                <li>Artigos sobre gestão de RH, liderança, recrutamento, cultura e desenvolvimento.</li>
                <li>Uma curadoria de vídeos para aprender com especialistas.</li>
                <li>Materiais gratuitos para aplicar na rotina do RH.</li>
                <li>Um clube de fidelidade pensado para valorizar quem busca evolução contínua.</li>
              </ul>
              <h2>PeopleSync e PeopleMind</h2>
              <p>
                A PeopleSync é a marca por trás do <strong>PeopleMind</strong>, uma solução inteligente desenvolvida para conectar pessoas, organizar processos e tornar a gestão de Recursos Humanos mais estratégica. O clube existe para compartilhar conhecimento e aproximar pessoas — e o PeopleMind existe para apoiar essa jornada com tecnologia.
              </p>
              <p>
                Nosso compromisso é simples: oferecer conteúdo útil, linguagem clara e ferramentas que façam sentido na vida real das empresas.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
