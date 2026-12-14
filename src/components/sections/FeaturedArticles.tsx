import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { articles } from "@/lib/articles";
import { Reveal } from "@/components/ui/Reveal";

export function FeaturedArticles() {
  const [main, ...rest] = articles;
  const side = rest.slice(0, 3);

  return (
    <section className="featured-section section-pad" id="artigos">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <div className="section-head-left">
              <p className="eyebrow">Conteúdos em destaque</p>
              <h2 className="section-title">
                Ideias que fortalecem a <span className="serif-accent">gestão de pessoas.</span>
              </h2>
              <p className="section-lead">
                Leitura prática para quem lidera, contrata, desenvolve e cuida de pessoas todos os dias.
              </p>
            </div>
            <Link href="/artigos" className="btn btn-ghost">
              Ver todos os artigos <ArrowRight size={16} className="arrow" />
            </Link>
          </div>
        </Reveal>

        <div className="editorial-grid">
          <Reveal>
            <article className="editorial-main">
              <Link href={`/artigos/${main.slug}`} className="editorial-main-media" aria-label={main.title}>
                <Image src={main.image} alt={main.imageAlt} fill sizes="(max-width: 980px) 100vw, 35vw" style={{ objectFit: "cover" }} />
              </Link>
              <div className="editorial-main-body">
                <div className="card-meta">
                  <span className="cat">{main.category}</span>
                  <span className="dot" />
                  <span>{main.readTime}</span>
                </div>
                <h3>
                  <Link href={`/artigos/${main.slug}`}>{main.title}</Link>
                </h3>
                <p>{main.excerpt}</p>
                <Link href={`/artigos/${main.slug}`} className="btn btn-ghost">
                  Ler artigo <ArrowRight size={16} className="arrow" />
                </Link>
              </div>
            </article>
          </Reveal>

          <div className="editorial-side">
            {side.map((a, i) => (
              <Reveal key={a.slug} delay={(i + 1) as 1 | 2 | 3}>
                <Link href={`/artigos/${a.slug}`} className="side-article">
                  <div className="side-article-media">
                    <Image src={a.image} alt={a.imageAlt} fill sizes="120px" style={{ objectFit: "cover" }} />
                  </div>
                  <div className="side-article-body">
                    <div className="card-meta">
                      <span className="cat">{a.category}</span>
                      <span className="dot" />
                      <span>{a.readTime}</span>
                    </div>
                    <h3>{a.title}</h3>
                    <p>{a.excerpt}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
