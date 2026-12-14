import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description: "Política de privacidade do Clube PeopleSync.",
  alternates: { canonical: "/privacidade" },
};

export default function PrivacidadePage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-inner">
            <p className="breadcrumb"><Link href="/">Início</Link> <span>/</span> <span>Privacidade</span></p>
            <p className="eyebrow">Legal</p>
            <h1>Política de <span style={{ color: "var(--brand)", fontStyle: "italic", fontWeight: 500 }}>privacidade.</span></h1>
            <p className="lead">Transparência sobre como tratamos informações no Clube PeopleSync.</p>
          </div>
        </div>
      </section>
      <section className="section-pad" style={{ background: "#fff" }}>
        <div className="container" style={{ maxWidth: 860 }}>
          <div className="article-content" style={{ maxWidth: "none" }}>
            <p>O Clube PeopleSync respeita a privacidade de seus visitantes. Esta política descreve, de forma simples, como as informações são tratadas neste site.</p>
            <h2>Informações coletadas</h2>
            <p>Atualmente, o site coleta apenas as informações que você envia voluntariamente, como o e-mail informado ao solicitar a inscrição na newsletter. Não utilizamos formulários complexos nem exigimos cadastro para acessar os conteúdos públicos.</p>
            <h2>Uso das informações</h2>
            <p>O e-mail informado será utilizado exclusivamente para envio de conteúdos, novidades e comunicações relacionadas ao Clube PeopleSync e à PeopleSync. Você pode solicitar o cancelamento a qualquer momento.</p>
            <h2>Cookies e dados de navegação</h2>
            <p>Este site pode utilizar recursos técnicos essenciais para seu funcionamento. Caso ferramentas de análise ou cookies sejam adicionados futuramente, esta política será atualizada.</p>
            <h2>Links externos</h2>
            <p>O site contém links para plataformas externas, como YouTube e o PeopleMind. Esses serviços possuem suas próprias políticas de privacidade e termos.</p>
            <h2>Contato</h2>
            <p>Para dúvidas sobre privacidade, entre em contato pelo e-mail <a href="mailto:contato@peoplesync.com.br" style={{ color: "var(--brand)" }}>contato@peoplesync.com.br</a>.</p>
            <p style={{ fontSize: 14, color: "var(--ink-muted)" }}>Última atualização: dezembro de 2026.</p>
          </div>
        </div>
      </section>
    </>
  );
}
