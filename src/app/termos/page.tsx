import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Termos de uso",
  description: "Termos de uso do Clube PeopleSync.",
  alternates: { canonical: "/termos" },
};

export default function TermosPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-inner">
            <p className="breadcrumb"><Link href="/">Início</Link> <span>/</span> <span>Termos de uso</span></p>
            <p className="eyebrow">Legal</p>
            <h1>Termos de <span style={{ color: "var(--brand)", fontStyle: "italic", fontWeight: 500 }}>uso.</span></h1>
            <p className="lead">Condições para uso do site e dos conteúdos do Clube PeopleSync.</p>
          </div>
        </div>
      </section>
      <section className="section-pad" style={{ background: "#fff" }}>
        <div className="container" style={{ maxWidth: 860 }}>
          <div className="article-content" style={{ maxWidth: "none" }}>
            <p>Ao acessar o Clube PeopleSync, você concorda com os termos abaixo. Recomendamos a leitura atenta.</p>
            <h2>Finalidade do site</h2>
            <p>O Clube PeopleSync oferece conteúdos informativos e educativos sobre gestão de pessoas, liderança, recrutamento e temas relacionados a Recursos Humanos. Os materiais não substituem orientação jurídica, contábil ou profissional especializada.</p>
            <h2>Propriedade intelectual</h2>
            <p>Os textos, marcas, identidade visual, materiais e elementos deste site pertencem à PeopleSync ou são utilizados com autorização/licença adequada. É proibida a reprodução comercial sem autorização prévia.</p>
            <h2>Materiais para download</h2>
            <p>Os materiais disponibilizados podem ser usados para fins internos e educacionais. Ao compartilhar, preserve os créditos da PeopleSync.</p>
            <h2>Links e serviços de terceiros</h2>
            <p>O site pode direcionar para serviços externos, como YouTube e PeopleMind. Não nos responsabilizamos por políticas ou conteúdos de plataformas de terceiros.</p>
            <h2>Alterações</h2>
            <p>Estes termos podem ser atualizados periodicamente. A versão vigente será sempre publicada nesta página.</p>
            <h2>Contato</h2>
            <p>Em caso de dúvidas, fale com a PeopleSync pelo e-mail <a href="mailto:contato@peoplesync.com.br" style={{ color: "var(--brand)" }}>contato@peoplesync.com.br</a>.</p>
            <p style={{ fontSize: 14, color: "var(--ink-muted)" }}>Última atualização: dezembro de 2026.</p>
          </div>
        </div>
      </section>
    </>
  );
}
