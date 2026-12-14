import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="brand" aria-label="PeopleSync">
              <Image src="/logo-mark.png" alt="PeopleSync" width={42} height={42} />
              <span className="brand-name">
                <strong>PeopleSync</strong>
                <span>Clube</span>
              </span>
            </Link>
            <p>Inteligência que conecta pessoas. Conteúdo e ferramentas para transformar a gestão de pessoas nas empresas.</p>
          </div>

          <div className="footer-col">
            <h4>Navegação</h4>
            <ul>
              <li><Link href="/">Início</Link></li>
              <li><Link href="/artigos">Artigos</Link></li>
              <li><Link href="/#videos">Vídeos</Link></li>
              <li><Link href="/materiais">Materiais</Link></li>
              <li><Link href="/#clube">Clube de Fidelidade</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>PeopleSync</h4>
            <ul>
              <li><a href="https://peoplemind-one.vercel.app" target="_blank" rel="noopener noreferrer">PeopleMind</a></li>
              <li><Link href="/sobre">Sobre o clube</Link></li>
              <li><Link href="/privacidade">Política de privacidade</Link></li>
              <li><Link href="/termos">Termos de uso</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Institucional</h4>
            <ul>
              <li><span style={{ color: "#a9bfce", fontSize: 14, lineHeight: 1.7 }}>Uma iniciativa da PeopleSync.</span></li>
              <li><span style={{ color: "#a9bfce", fontSize: 14, lineHeight: 1.7 }}>Conteúdo para profissionais de RH e liderança.</span></li>
              <li><span style={{ color: "#8198aa", fontSize: 13, lineHeight: 1.7, display: "block", marginTop: 8 }}>Redes sociais e contato comercial: a configurar pela PeopleSync.</span></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} PeopleSync. Todos os direitos reservados.</p>
          <p>Desenvolvido com propósito para quem desenvolve pessoas.</p>
        </div>
      </div>
    </footer>
  );
}
