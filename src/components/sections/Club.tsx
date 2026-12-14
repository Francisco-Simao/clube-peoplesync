import { BookOpen, Download, GraduationCap, Sparkles, Users, Gem } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const points = [
  { label: "Leitura de artigos", value: "5 pontos" },
  { label: "Download de materiais", value: "10 pontos" },
  { label: "Participação em eventos", value: "30 pontos" },
  { label: "Conclusão de capacitações", value: "50 pontos" },
];

const benefits = [
  { icon: BookOpen, title: "Conteúdos exclusivos", text: "Acesso a artigos e análises aprofundadas sobre gestão de pessoas e liderança." },
  { icon: Download, title: "Materiais avançados", text: "Modelos, planilhas e ferramentas completas para aplicar no dia a dia do RH." },
  { icon: GraduationCap, title: "Cursos e capacitações", text: "Trilhas de aprendizado para desenvolver habilidades estratégicas em RH." },
  { icon: Users, title: "Benefícios de parceiros", text: "Condições e vantagens especiais com parceiros da rede PeopleSync." },
  { icon: Gem, title: "Condições PeopleSync", text: "Vantagens especiais em serviços e soluções da PeopleSync para membros do clube." },
  { icon: Sparkles, title: "Experiências e eventos", text: "Convites para encontros, workshops e momentos de troca com outros profissionais." },
];

export function Club() {
  return (
    <section className="club-section section-pad" id="clube">
      <div className="container">
        <div className="club-layout">
          <Reveal>
            <div>
              <p className="eyebrow">Clube de fidelidade</p>
              <h2 className="section-title">
                Conhecimento que gera valor. <span className="serif-accent">Relacionamentos que duram.</span>
              </h2>
              <p className="section-lead">
                O Clube PeopleSync aproxima profissionais e empresas por meio de conteúdos, capacitações e benefícios.
                Uma comunidade pensada para quem quer evoluir a gestão de pessoas com consistência.
              </p>

              <div className="club-points" aria-label="Proposta de pontuação">
                {points.map((p) => (
                  <div className="club-point-row" key={p.label}>
                    <span>{p.label}</span>
                    <strong>{p.value}</strong>
                  </div>
                ))}
              </div>
              <p className="club-note">
                * Proposta inicial de pontuação do Clube PeopleSync. O sistema de acúmulo e resgate será disponibilizado com as contas de membros.
              </p>
            </div>
          </Reveal>

          <div className="benefits-grid">
            {benefits.map((b, i) => {
              const Icon = b.icon;
              return (
                <Reveal key={b.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
                  <div className="benefit-card">
                    <div className="benefit-icon"><Icon size={20} /></div>
                    <h3>{b.title}</h3>
                    <p>{b.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

