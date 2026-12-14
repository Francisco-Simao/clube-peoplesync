"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Search } from "lucide-react";
import type { Article } from "@/lib/articles";
import { categories } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";

export function ArticlesIndex({ articles }: { articles: Article[] }) {
  const searchParams = useSearchParams();
  const catFromUrl = searchParams.get("categoria") || "Todos";
  const [active, setActive] = useState(catFromUrl);
  const [q, setQ] = useState("");
  const [prevCat, setPrevCat] = useState(catFromUrl);

  if (prevCat !== catFromUrl) {
    setPrevCat(catFromUrl);
    setActive(catFromUrl);
  }

  const filtered = useMemo(() => {
    const byCat = active === "Todos" ? articles : articles.filter((a) => a.category === active);
    const term = q.trim().toLowerCase();
    if (!term) return byCat;
    return byCat.filter((a) =>
      (a.title + " " + a.excerpt + " " + a.category).toLowerCase().includes(term)
    );
  }, [articles, active, q]);

  const cats = ["Todos", ...categories];

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-inner">
            <p className="breadcrumb"><Link href="/">Início</Link> <span>/</span> <span>Artigos</span></p>
            <p className="eyebrow">Conteúdos</p>
            <h1>Conhecimento para uma gestão de pessoas <span style={{ color: "var(--brand)", fontStyle: "italic", fontWeight: 500 }}>mais humana.</span></h1>
            <p className="lead">Artigos práticos sobre RH, liderança, recrutamento, cultura e desenvolvimento profissional.</p>
          </div>
        </div>
      </section>

      <section className="section-pad" style={{ background: "#fff" }}>
        <div className="container">
          <div className="listing-toolbar">
            <div className="video-filters" style={{ marginBottom: 0 }}>
              {cats.map((cat) => (
                <button
                  key={cat}
                  className={`filter-btn ${active === cat ? "active" : ""}`}
                  onClick={() => setActive(cat)}
                  aria-pressed={active === cat}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="search-input-wrap">
              <Search size={17} />
              <input
                className="search-input"
                type="search"
                placeholder="Buscar artigo..."
                value={q}
                onChange={(e) => setQ(e.target.value)}
                aria-label="Buscar artigos"
              />
            </div>
          </div>

          <p className="results-count">{filtered.length} {filtered.length === 1 ? "artigo encontrado" : "artigos encontrados"}</p>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <h3>Nenhum artigo encontrado</h3>
              <p>Tente outra categoria ou termo de busca.</p>
            </div>
          ) : (
            <div className="articles-grid">
              {filtered.map((a, i) => (
                <Reveal key={a.slug} delay={((i % 3) + 1) as 1 | 2 | 3}>
                  <Link href={`/artigos/${a.slug}`} className="article-card">
                    <div className="article-card-media">
                      <Image src={a.image} alt={a.imageAlt} fill sizes="(max-width: 680px) 100vw, (max-width: 1180px) 50vw, 25vw" style={{ objectFit: "cover" }} />
                    </div>
                    <div className="article-card-body">
                      <div className="card-meta">
                        <span className="cat">{a.category}</span>
                        <span className="dot" />
                        <span>{a.readTime}</span>
                      </div>
                      <h3>{a.title}</h3>
                      <p>{a.excerpt}</p>
                      <span className="card-read">Ler artigo <ArrowRight size={15} /></span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
