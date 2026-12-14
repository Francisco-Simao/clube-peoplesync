import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { materials } from "@/lib/materials";
import { Reveal } from "@/components/ui/Reveal";

export function Materials({ limit, showHeader = true }: { limit?: number; showHeader?: boolean }) {
  const items = limit ? materials.slice(0, limit) : materials;
  return (
    <section className="materials-section section-pad" id="materiais">
      <div className="container">
        {showHeader && (
          <Reveal>
            <div className="section-head">
              <div className="section-head-left">
                <p className="eyebrow">Materiais e ferramentas</p>
                <h2 className="section-title">
                  Recursos práticos para o <span className="serif-accent">seu dia a dia.</span>
                </h2>
                <p className="section-lead">
                  Modelos e ferramentas gratuitos para ajudar profissionais de RH a organizar processos e tomar decisões melhores.
                </p>
              </div>
              {limit && (
                <Link href="/materiais" className="btn btn-ghost">
                  Ver todos os materiais <ArrowRight size={16} className="arrow" />
                </Link>
              )}
            </div>
          </Reveal>
        )}

        <div className="materials-grid">
          {items.map((m, i) => (
            <Reveal key={m.slug} delay={((i % 3) + 1) as 1 | 2 | 3}>
              <article className="material-card">
                <div className="material-card-media">
                  <Image src={m.image} alt={m.imageAlt} fill sizes="(max-width: 680px) 100vw, (max-width: 1180px) 50vw, 33vw" style={{ objectFit: "cover" }} />
                  <span className="material-type">{m.type}</span>
                </div>
                <div className="material-card-body">
                  <h3>{m.title}</h3>
                  <p>{m.description}</p>
                  <ul className="material-includes">
                    {m.includes.map((inc) => <li key={inc}>{inc}</li>)}
                  </ul>
                  <div className="material-card-footer">
                    <span className="material-format">Formato: {m.format}</span>
                    <a className="download-link" href={m.file} download={m.fileName}>
                      <Download size={16} /> Baixar material
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
