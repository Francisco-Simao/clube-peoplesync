import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="hero" aria-label="Introdução">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Clube PeopleSync</p>
          <h1 className="hero-title">
            <span className="line">Gestão de pessoas</span>
            <span className="line">começa com <em>conhecimento.</em></span>
          </h1>
          <p className="hero-lead">
            Conteúdos, ideias e ferramentas para transformar a maneira como sua empresa
            desenvolve pessoas, lidera equipes e constrói resultados.
          </p>
          <div className="hero-actions">
            <Link href="/artigos" className="btn btn-primary">
              Explorar conteúdos
              <ArrowRight size={16} />
            </Link>
            <Link href="/#clube" className="btn btn-outline">
              Conhecer o clube
            </Link>
          </div>
          <div className="hero-proof">
            <div className="proof-item">
              <strong>+50</strong>
              <span>conteúdos sobre gestão e liderança</span>
            </div>
            <div className="proof-item">
              <strong>Prático</strong>
              <span>materiais aplicáveis ao dia a dia do RH</span>
            </div>
            <div className="proof-item">
              <strong>PeopleSync</strong>
              <span>tecnologia e conhecimento lado a lado</span>
            </div>
          </div>
        </div>

        <div className="hero-media">
          <div className="hero-media-frame">
            <Image
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
              alt="Equipe de profissionais colaborando em escritório moderno"
              fill
              priority
              sizes="(max-width: 980px) 100vw, 50vw"
              style={{ objectFit: "cover" }}
            />
            <div className="hero-media-overlay" />
            <div className="hero-media-note">
              <span className="label">Editorial PeopleSync</span>
              <p>Ideias que fortalecem pessoas e impulsionam empresas.</p>
            </div>
          </div>

          <div className="hero-float">
            <span className="float-label">O que você encontra aqui</span>
            <p>
              Artigos, vídeos, ferramentas e uma comunidade para quem leva a{" "}
              <strong>gestão de pessoas</strong> a sério.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
