import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section-pad" style={{ paddingTop: 160, minHeight: "60vh" }}>
      <div className="container" style={{ maxWidth: 720 }}>
        <p className="eyebrow">Página não encontrada</p>
        <h1 className="section-title" style={{ marginBottom: 20 }}>Este conteúdo não está <span className="serif-accent">disponível.</span></h1>
        <p className="section-lead" style={{ marginBottom: 32 }}>A página que você procurou pode ter sido movida ou não existe.</p>
        <Link href="/" className="btn btn-primary">Voltar ao início</Link>
      </div>
    </section>
  );
}
