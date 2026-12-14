import { MessageSquare, Users, ClipboardCheck, HeartHandshake, BarChart3, UserPlus } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const tips = [
  {
    icon: MessageSquare,
    title: "Como conduzir uma entrevista de emprego",
    text: "Prepare perguntas por competência, alinhe critérios com a liderança e crie um ambiente que permita ao candidato mostrar seu potencial real.",
  },
  {
    icon: HeartHandshake,
    title: "Como dar feedback construtivo",
    text: "Fale sobre fatos, explique o impacto e combine próximos passos. Feedback bom é claro, respeitoso e oportuno.",
  },
  {
    icon: UserPlus,
    title: "Como melhorar o processo de integração",
    text: "Planeje o antes, o primeiro dia e os primeiros 90 dias. Um bom onboarding reduz insegurança e acelera resultados.",
  },
  {
    icon: Users,
    title: "Como identificar problemas de comunicação",
    text: "Observe ruídos frequentes, retrabalho e desalinhamento. Muitas falhas de desempenho começam na falta de clareza.",
  },
  {
    icon: ClipboardCheck,
    title: "Como criar um ambiente de trabalho mais saudável",
    text: "Combinações claros, respeito no cotidiano e lideranças preparadas têm mais efeito do que qualquer discurso.",
  },
  {
    icon: BarChart3,
    title: "Como acompanhar o desempenho de equipes",
    text: "Defina metas compreensíveis, acompanhe indicadores e mantenha conversas regulares de alinhamento e desenvolvimento.",
  },
];

export function Practice() {
  return (
    <section className="practice-section section-pad">
      <div className="container">
        <div className="practice-layout">
          <Reveal>
            <div className="practice-intro">
              <p className="eyebrow">RH na prática</p>
              <h2 className="section-title">
                Pequenas ações. <span className="serif-accent">Grandes mudanças.</span>
              </h2>
              <p className="section-lead">
                Dicas diretas para aplicar no dia a dia da gestão de pessoas — do recrutamento à liderança.
              </p>
              <div style={{ marginTop: 8, padding: "24px 0 0", borderTop: "1px solid #d5dfe8", maxWidth: 420 }}>
                <p style={{ fontSize: 15, lineHeight: 1.8, color: "var(--ink-soft)" }}>
                  <strong style={{ color: "var(--ink)" }}>Feito para a rotina real.</strong>{" "}
                  Conteúdo pensado para profissionais de RH, líderes e empresários que precisam de clareza para agir.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="practice-list">
            {tips.map((tip, i) => {
              const Icon = tip.icon;
              return (
                <Reveal key={tip.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
                  <div className="practice-item">
                    <div className="practice-icon">
                      <Icon size={22} strokeWidth={1.8} />
                    </div>
                    <div>
                      <h3>{tip.title}</h3>
                      <p>{tip.text}</p>
                    </div>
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
