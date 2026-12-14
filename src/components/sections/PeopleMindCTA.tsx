import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const features = [
  "Gestão de funcionários",
  "Controle de frequência",
  "Recrutamento e seleção",
  "Gestão de feedbacks",
  "Indicadores e relatórios",
  "Assistente de inteligência artificial integrado",
];

export function PeopleMindCTA() {
  return (
    <section className="peoplemind-section" aria-labelledby="peoplemind-title">
      <div className="container">
        <div className="peoplemind-layout">
          <Reveal>
            <div className="peoplemind-copy">
              <p className="eyebrow">PeopleMind by PeopleSync</p>
              <h2 className="section-title" id="peoplemind-title">
                Seu RH pode ir <span className="serif-accent">além.</span>
              </h2>
              <p className="section-lead" style={{ fontSize: 20, color: "var(--ink)", fontWeight: 500, marginBottom: 12, maxWidth: 560 }}>
                Conhecimento transforma a gestão. Tecnologia transforma os processos.
              </p>
              <p className="section-lead">
                Conheça o PeopleMind, a solução inteligente da PeopleSync desenvolvida para conectar pessoas,
                organizar processos e tornar a gestão de Recursos Humanos mais estratégica.
              </p>

              <div className="peoplemind-features">
                {features.map((f) => (
                  <div className="pm-feature" key={f}>
                    <CheckCircle2 size={18} strokeWidth={1.8} />
                    <span>{f}</span>
                  </div>
                ))}
              </div>

              <div className="peoplemind-actions">
                <a href="https://peoplemind-one.vercel.app" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  Conhecer o PeopleMind <ArrowRight size={16} />
                </a>
                <a href="https://peoplemind-one.vercel.app" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                  Acessar o sistema
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={2}>
            <div className="peoplemind-visual" aria-label="Visual ilustrativo do PeopleMind">
              <div className="pm-mockup">
                <div className="pm-mockup-top">
                  <div className="pm-dots"><span /><span /><span /></div>
                  <span className="pm-mockup-title">PeopleMind — Plataforma de gestão de pessoas</span>
                </div>
                <div className="pm-mockup-body">
                  <div className="pm-side">
                    <div className="pm-side-brand">
                      <Image src="/logo-mark.png" alt="" width={28} height={28} />
                      <span>PeopleMind</span>
                    </div>
                    <div className="pm-nav-item active"><span className="pm-nav-dot" />Visão geral</div>
                    <div className="pm-nav-item"><span className="pm-nav-dot" />Colaboradores</div>
                    <div className="pm-nav-item"><span className="pm-nav-dot" />Frequência</div>
                    <div className="pm-nav-item"><span className="pm-nav-dot" />Recrutamento</div>
                    <div className="pm-nav-item"><span className="pm-nav-dot" />Feedbacks</div>
                    <div className="pm-nav-item"><span className="pm-nav-dot" />Relatórios</div>
                  </div>
                  <div className="pm-main">
                    <div className="pm-main-head">
                      <h4>Visão geral</h4>
                      <p>Acompanhe sua equipe com clareza e estratégia.</p>
                    </div>
                    <div className="pm-stats">
                      <div className="pm-stat">
                        <span className="label">Colaboradores</span>
                        <strong>128</strong>
                        <span className="delta">+4 este mês</span>
                      </div>
                      <div className="pm-stat">
                        <span className="label">Presença</span>
                        <strong>96%</strong>
                        <span className="delta">Acima da meta</span>
                      </div>
                      <div className="pm-stat">
                        <span className="label">Vagas abertas</span>
                        <strong>7</strong>
                        <span className="delta">3 em andamento</span>
                      </div>
                    </div>
                    <div className="pm-table">
                      <div className="pm-table-head">Movimentações recentes</div>
                      <div className="pm-row">
                        <span className="name">Ana Ribeiro</span>
                        <span>Admissão concluída</span>
                        <span className="pm-badge green">Concluído</span>
                      </div>
                      <div className="pm-row">
                        <span className="name">Lucas Mendes</span>
                        <span>Feedback registrado</span>
                        <span className="pm-badge blue">Novo</span>
                      </div>
                      <div className="pm-row">
                        <span className="name">Mariana Costa</span>
                        <span>Entrevista agendada</span>
                        <span className="pm-badge amber">Pendente</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <p style={{ fontSize: 12, color: "var(--ink-muted)", marginTop: 12, textAlign: "right" }}>Visual ilustrativo da plataforma.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
