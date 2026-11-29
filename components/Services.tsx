"use client";

import {
  LayoutDashboard,
  Smartphone,
  TrendingUp,
  Database,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Zap,
  Code2
} from "lucide-react";
import { services, personalInfo, buildWhatsAppUrl } from "@/data/portfolioData";
import RevealOnScroll from "./RevealOnScroll";
import { MagicCard } from "@/components/ui/MagicCard";

export default function Services() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "LayoutDashboard":
        return <LayoutDashboard size={22} color="var(--purple-primary)" />;
      case "Smartphone":
        return <Smartphone size={22} color="var(--purple-primary)" />;
      case "TrendingUp":
        return <TrendingUp size={22} color="var(--purple-primary)" />;
      case "Database":
        return <Database size={22} color="var(--purple-primary)" />;
      default:
        return <Code2 size={22} color="var(--purple-primary)" />;
    }
  };

  const steps = [
    {
      number: "01",
      title: "Diagnóstico & Escopo",
      desc: "Mapeamento de requisitos técnicos, regras de negócio e cronograma claro de entregas."
    },
    {
      number: "02",
      title: "Arquitetura & UI",
      desc: "Modelagem de banco relacional, definição de fluxos e interface focada em produtividade."
    },
    {
      number: "03",
      title: "Desenvolvimento Ágil",
      desc: "Código limpo, versionado no Git, testes contínuos e demonstrações durante o ciclo."
    },
    {
      number: "04",
      title: "Deploy & Suporte",
      desc: "Publicação em produção, empacotamento Android (PWA/APK) e acompanhamento pós-entrega."
    }
  ];

  return (
    <section id="servicos" className="section-py" style={{ position: "relative" }}>
      <div className="container">
        <RevealOnScroll>
          <div className="section-header">
            <div className="section-eyebrow">
              <span className="section-tag-dot" />
              <span>02 / SOLUÇÕES & SERVIÇOS</span>
            </div>
            <h2 className="section-title">
              Desenvolvimento de software <span className="text-gradient">sob medida</span>
            </h2>
            <p className="section-subtitle">
              Quatro frentes de atuação para tirar operações manuais do papel e colocar produtos digitais rápidos em produção.
            </p>
          </div>
        </RevealOnScroll>

        {/* 2x2 Bento Grid (spacious & scannable) */}
        <RevealOnScroll delay={70}>
          <div className="services-bento" style={{ marginBottom: "2.5rem" }}>
            {services.map((service, idx) => (
              <MagicCard key={service.id} style={{ padding: "1.85rem" }}>
                <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", gap: "1.35rem" }}>
                  <div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: "1.25rem"
                      }}
                    >
                      <div
                        style={{
                          width: "3rem",
                          height: "3rem",
                          borderRadius: "11px",
                          background: "var(--purple-subtle)",
                          border: "1px solid var(--border-subtle)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center"
                        }}
                      >
                        {getIcon(service.icon)}
                      </div>
                      <span
                        className="font-mono"
                        style={{
                          fontSize: "0.78rem",
                          fontWeight: 700,
                          color: "var(--text-muted)"
                        }}
                      >
                        0{idx + 1}
                      </span>
                    </div>

                    <div
                      style={{
                        fontSize: "0.76rem",
                        fontWeight: 700,
                        letterSpacing: "0.06em",
                        color: "var(--purple-primary)",
                        textTransform: "uppercase",
                        marginBottom: "0.3rem"
                      }}
                    >
                      {service.subtitle}
                    </div>

                    <h3
                      style={{
                        fontSize: "1.28rem",
                        fontWeight: 800,
                        letterSpacing: "-0.02em",
                        marginBottom: "0.65rem",
                        color: "var(--text-primary)"
                      }}
                    >
                      {service.title}
                    </h3>

                    <p
                      style={{
                        fontSize: "0.91rem",
                        color: "var(--text-secondary)",
                        lineHeight: 1.65,
                        marginBottom: "1.25rem"
                      }}
                    >
                      {service.description}
                    </p>

                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                      {service.deliverables.map((item, dIdx) => (
                        <div
                          key={dIdx}
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "0.55rem",
                            fontSize: "0.85rem",
                            color: "var(--text-secondary)",
                            lineHeight: 1.45
                          }}
                        >
                          <CheckCircle2
                            size={15}
                            color="var(--purple-primary)"
                            style={{ flexShrink: 0, marginTop: "2px" }}
                          />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "0.4rem",
                        paddingTop: "1rem",
                        borderTop: "1px solid var(--border-color)",
                        marginBottom: "1rem"
                      }}
                    >
                      {service.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono"
                          style={{
                            fontSize: "0.71rem",
                            fontWeight: 600,
                            padding: "0.2rem 0.55rem",
                            borderRadius: "6px",
                            background: "var(--purple-subtle)",
                            color: "var(--purple-primary)",
                            border: "1px solid var(--border-subtle)"
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <a
                      href={buildWhatsAppUrl(
                        `Olá Gabriel, tenho interesse em contratar o serviço de ${service.title}. Poderíamos conversar?`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary btn-sm"
                      style={{ width: "100%" }}
                    >
                      <span>Solicitar este Serviço</span>
                      <ArrowRight size={14} />
                    </a>
                  </div>
                </div>
              </MagicCard>
            ))}
          </div>
        </RevealOnScroll>

        {/* Engineering Process Strip */}
        <RevealOnScroll delay={110}>
          <MagicCard
            spotlightSize={400}
            style={{
              padding: "clamp(1.75rem, 4vw, 2.5rem)",
              background: "var(--gradient-card)"
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "1rem",
                marginBottom: "2rem"
              }}
            >
              <div>
                <div
                  className="font-mono"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.45rem",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    color: "var(--purple-primary)",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    marginBottom: "0.4rem"
                  }}
                >
                  <Zap size={13} />
                  <span>FLUXO DE ENTREGA</span>
                </div>
                <h3 style={{ fontSize: "1.5rem", fontWeight: 800, letterSpacing: "-0.02em" }}>
                  Do diagnóstico ao deploy em produção
                </h3>
              </div>

              <a
                href={personalInfo.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary btn-sm"
              >
                <span>Iniciar Conversa</span>
                <ArrowRight size={14} />
              </a>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
                gap: "1rem"
              }}
            >
              {steps.map((step) => (
                <div key={step.number} className="process-step-card">
                  <div
                    className="font-mono"
                    style={{
                      fontSize: "0.82rem",
                      fontWeight: 700,
                      color: "var(--purple-primary)",
                      marginBottom: "0.45rem"
                    }}
                  >
                    ETAPA {step.number}
                  </div>
                  <h4 style={{ fontSize: "1.02rem", fontWeight: 700, marginBottom: "0.4rem" }}>
                    {step.title}
                  </h4>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.55 }}>
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                marginTop: "1.5rem",
                paddingTop: "1.25rem",
                borderTop: "1px solid var(--border-color)",
                fontSize: "0.85rem",
                color: "var(--text-secondary)"
              }}
            >
              <ShieldCheck size={18} color="var(--purple-primary)" style={{ flexShrink: 0 }} />
              <span>
                <strong style={{ color: "var(--text-primary)" }}>Garantia de qualidade:</strong> documentação técnica, versionamento Git e suporte pós-implantação.
              </span>
            </div>
          </MagicCard>
        </RevealOnScroll>
      </div>
    </section>
  );
}
