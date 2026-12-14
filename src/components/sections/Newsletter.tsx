"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");
  const [msg, setMsg] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!ok) {
      setStatus("error");
      setMsg("Digite um e-mail válido para continuar.");
      return;
    }
    // No backend configured: keep it honest. Integration pending.
    setStatus("ok");
    setMsg("Inscrição registrada localmente nesta demonstração. A integração de envio (e-mail/automação) ainda precisa ser configurada pela PeopleSync.");
    setEmail("");
  }

  return (
    <section className="newsletter-section" aria-labelledby="newsletter-title">
      <div className="container">
        <Reveal>
          <div className="newsletter-layout">
            <div>
              <p className="eyebrow eyebrow-light">Newsletter</p>
              <h2 className="section-title" id="newsletter-title">Receba conhecimento que faz a diferença.</h2>
              <p className="section-lead">
                Receba conteúdos, novidades e dicas práticas sobre gestão de pessoas diretamente no seu e-mail.
              </p>
            </div>
            <div className="newsletter-form-wrap">
              <form className="newsletter-form" onSubmit={onSubmit} noValidate>
                <label htmlFor="newsletter-email" className="sr-only" style={{position:'absolute',width:1,height:1,overflow:'hidden',clip:'rect(0,0,0,0)'}}>Seu e-mail</label>
                <input
                  id="newsletter-email"
                  type="email"
                  name="email"
                  placeholder="Seu melhor e-mail"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setStatus("idle"); setMsg(""); }}
                />
                <button type="submit" className="btn btn-primary">Quero receber</button>
              </form>
              <p className="newsletter-note">Sem spam. Conteúdo útil sobre RH, liderança e gestão de pessoas. Integração de envio pendente de configuração.</p>
              <p className={`newsletter-feedback ${status === "error" ? "error" : ""}`} role="status" aria-live="polite">{msg}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
