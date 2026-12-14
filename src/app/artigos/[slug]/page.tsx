import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { articles, getArticleBySlug, getRelatedArticles } from "@/lib/articles";
import { ArrowLeft, ArrowRight } from "lucide-react";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/artigos/${article.slug}` },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      images: [article.image],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();
  const related = getRelatedArticles(article.slug, article.category, 3);
  const fallback = related.length < 3
    ? [...related, ...articles.filter((a) => a.slug !== article.slug && !related.find(r => r.slug === a.slug)).slice(0, 3 - related.length)]
    : related;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-inner">
            <p className="breadcrumb">
              <Link href="/">Início</Link> <span>/</span> <Link href="/artigos">Artigos</Link> <span>/</span> <span>{article.category}</span>
            </p>
            <div className="card-meta" style={{ marginBottom: 20 }}>
              <span className="cat">{article.category}</span>
              <span className="dot" />
              <span>{article.readTime}</span>
              <span className="dot" />
              <span>{article.dateLabel}</span>
            </div>
            <h1>{article.title}</h1>
            <p className="lead">{article.excerpt}</p>
          </div>
        </div>
      </section>

      <div className="container">
        <div className="article-layout">
          <article>
            <div className="article-cover">
              <Image src={article.image} alt={article.imageAlt} width={1200} height={640} style={{ width: "100%", height: "100%", objectFit: "cover" }} priority />
            </div>
            <div className="article-content">
              {article.body.map((block, i) => {
                if (block.type === "p") return <p key={i}>{block.content as string}</p>;
                if (block.type === "h2") return <h2 key={i}>{block.content as string}</h2>;
                if (block.type === "quote") return <blockquote key={i}>{block.content as string}</blockquote>;
                if (block.type === "ul") return (
                  <ul key={i}>
                    {(block.content as string[]).map((li, j) => <li key={j}>{li}</li>)}
                  </ul>
                );
                return null;
              })}
            </div>

            <div style={{ marginTop: 48, paddingTop: 28, borderTop: "1px solid var(--line)", display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
              <Link href="/artigos" className="btn btn-ghost"><ArrowLeft size={16} className="arrow" /> Voltar para artigos</Link>
              <Link href="/materiais" className="btn btn-ghost">Ver materiais gratuitos <ArrowRight size={16} className="arrow" /></Link>
            </div>
          </article>

          <aside className="article-aside">
            <div className="aside-box">
              <h3>Sobre este conteúdo</h3>
              <div className="aside-author">
                <div className="aside-author-mark">PS</div>
                <div>
                  <strong>{article.author}</strong>
                  <span>Clube PeopleSync</span>
                </div>
              </div>
              <p style={{ marginTop: 16, marginBottom: 0 }}>
                Conteúdo editorial produzido para apoiar profissionais de RH, líderes e empresas na gestão de pessoas.
              </p>
            </div>

            <div className="aside-box">
              <h3>Continue lendo</h3>
              <div className="related-list">
                {fallback.map((r) => (
                  <Link key={r.slug} href={`/artigos/${r.slug}`} className="related-link">
                    {r.title}
                  </Link>
                ))}
              </div>
            </div>

            <div className="aside-box" style={{ background: "var(--brand-deep)", borderColor: "var(--brand-deep)" }}>
              <h3 style={{ color: "#fff" }}>Conheça o PeopleMind</h3>
              <p style={{ color: "#c9d9e7" }}>Tecnologia da PeopleSync para organizar processos e tornar o RH mais estratégico.</p>
              <a href="https://peoplemind-one.vercel.app" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ background: "#fff", color: "var(--brand-deep)", width: "100%", justifyContent: "center" }}>
                Acessar o PeopleMind
              </a>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}