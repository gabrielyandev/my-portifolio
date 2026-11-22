"use client";

import { useState } from "react";
import {
  MessageCircle,
  Linkedin,
  Github,
  CheckCircle,
  Clock,
  Sparkles,
  Copy,
  Check
} from "lucide-react";
import { personalInfo, buildWhatsAppUrl } from "@/data/portfolioData";
import RevealOnScroll from "./RevealOnScroll";

export default function HireCTA() {
  const [selectedProjectType, setSelectedProjectType] = useState("Sistema Web / Dashboard");
  const [selectedTimeline, setSelectedTimeline] = useState("Início Imediato");
  const [projectNotes, setProjectNotes] = useState("");
  const [copied, setCopied] = useState(false);

  const projectTypes = [
    "Sistema Web / Dashboard",
    "PWA & App Multiplataforma",
    "Landing Page de Alta Conversão",
    "Banco de Dados & Integrações",
    "Outra Solução Sob Medida"
  ];

  const timelines = ["Início Imediato", "Próximos 15-30 dias", "Planejamento / Cotação"];

  const buildProposalMessage = () => {
    const noteLine = projectNotes.trim()
      ? `\n*Resumo:* ${projectNotes.trim()}`
      : "";
    return `Olá Gabriel! Vim através do seu portfólio e gostaria de solicitar uma proposta comercial.\n*Tipo de Projeto:* ${selectedProjectType}\n*Previsão de Início:* ${selectedTimeline}${noteLine}\nPodemos alinhar os detalhes?`;
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildProposalMessage());
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section id="contato" className="section-py" style={{ position: "relative" }}>
      <div className="container">
        <RevealOnScroll>
          <div
            className="glass-card"
            style={{
              padding: "clamp(1.75rem, 5vw, 3.75rem) clamp(1.35rem, 4vw, 3.25rem)",
              background: "var(--gradient-card)",
              borderColor: "var(--border-hover)",
              boxShadow: "var(--shadow-glow)"
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr",
                gap: "3.25rem",
                alignItems: "center"
              }}
              className="hero-grid"
            >
              {/* Left Info Column */}
              <div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.55rem",
                    padding: "0.4rem 0.95rem",
                    borderRadius: "999px",
                    background: "var(--purple-subtle)",
                    border: "1px solid var(--border-color)",
                    marginBottom: "1.5rem"
                  }}
                >
                  <div className="pulse-status" />
                  <span
                    style={{
                      fontSize: "0.82rem",
                      fontWeight: 700,
                      color: "var(--purple-primary)"
                    }}
                  >
                    AGENDA ABERTA PARA PROJETOS & CONTRATOS
                  </span>
                </div>

                <h2
                  style={{
                    fontSize: "clamp(2rem, 4vw, 3.1rem)",
                    fontWeight: 900,
                    letterSpacing: "-0.03em",
                    lineHeight: 1.18,
                    marginBottom: "1.25rem"
                  }}
                >
                  Pronto para transformar sua ideia em um{" "}
                  <span className="text-gradient">sistema de alto nível?</span>
                </h2>

                <p
                  style={{
                    fontSize: "1.03rem",
                    color: "var(--text-secondary)",
                    lineHeight: 1.75,
                    marginBottom: "2rem"
                  }}
                >
                  Seja para informatizar processos internos, lançar um produto digital escalável ou criar páginas que maximizam vendas, estou pronto para entregar uma solução completa e segura.
                </p>

                {/* Benefits Checklist */}
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "2.25rem" }}>
                  {[
                    "Atendimento direto com o desenvolvedor, sem intermediários",
                    "Código versionado, limpo e documentado",
                    "Arquitetura moderna (Laravel, Vue.js, React/Next.js, MySQL)",
                    "Entrega no prazo combinado com suporte contínuo"
                  ].map((item, idx) => (
                    <div key={idx} style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
                      <CheckCircle size={18} color="var(--purple-primary)" style={{ flexShrink: 0 }} />
                      <span style={{ fontSize: "0.93rem", color: "var(--text-primary)" }}>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Quick links */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem" }}>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary btn-sm"
                  >
                    <Linkedin size={16} />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary btn-sm"
                  >
                    <Github size={16} />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>

              {/* Right Interactive Estimator Card */}
              <div
                style={{
                  background: "var(--bg-card)",
                  borderRadius: "16px",
                  padding: "clamp(1.5rem, 3vw, 2.25rem)",
                  border: "1px solid var(--border-color)",
                  boxShadow: "var(--shadow-card)"
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    fontSize: "0.82rem",
                    fontWeight: 700,
                    color: "var(--purple-primary)",
                    textTransform: "uppercase",
                    marginBottom: "0.45rem"
                  }}
                >
                  <Sparkles size={15} />
                  <span>SOLICITAÇÃO RÁPIDA DE PROPOSTA</span>
                </div>

                <h3
                  style={{
                    fontSize: "1.4rem",
                    fontWeight: 800,
                    color: "var(--text-primary)",
                    marginBottom: "1.35rem"
                  }}
                >
                  Qual solução você precisa?
                </h3>

                {/* Project Type Buttons */}
                <div style={{ marginBottom: "1.5rem" }}>
                  <div
                    style={{
                      fontSize: "0.8rem",
                      fontWeight: 700,
                      color: "var(--text-muted)",
                      marginBottom: "0.65rem",
                      textTransform: "uppercase"
                    }}
                  >
                    Tipo de Aplicação:
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                    {projectTypes.map((type) => {
                      const isSelected = selectedProjectType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setSelectedProjectType(type)}
                          style={{
                            padding: "0.55rem 0.9rem",
                            borderRadius: "8px",
                            fontSize: "0.8rem",
                            fontWeight: 600,
                            cursor: "pointer",
                            transition: "all 0.2s ease",
                            background: isSelected ? "var(--gradient-main)" : "var(--bg-glass)",
                            color: isSelected ? "#ffffff" : "var(--text-secondary)",
                            border: isSelected
                              ? "1px solid transparent"
                              : "1px solid var(--border-color)",
                            boxShadow: isSelected ? "0 4px 14px var(--purple-glow)" : "none"
                          }}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Timeline Selector */}
                <div style={{ marginBottom: "1.5rem" }}>
                  <div
                    style={{
                      fontSize: "0.8rem",
                      fontWeight: 700,
                      color: "var(--text-muted)",
                      marginBottom: "0.65rem",
                      textTransform: "uppercase"
                    }}
                  >
                    Previsão de Início:
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                    {timelines.map((timeline) => {
                      const isSelected = selectedTimeline === timeline;
                      return (
                        <button
                          key={timeline}
                          type="button"
                          onClick={() => setSelectedTimeline(timeline)}
                          style={{
                            padding: "0.5rem 0.85rem",
                            borderRadius: "8px",
                            fontSize: "0.8rem",
                            fontWeight: 600,
                            cursor: "pointer",
                            transition: "all 0.2s ease",
                            background: isSelected ? "var(--purple-subtle)" : "transparent",
                            color: isSelected ? "var(--purple-primary)" : "var(--text-muted)",
                            border: isSelected
                              ? "1px solid var(--purple-primary)"
                              : "1px solid var(--border-color)"
                          }}
                        >
                          {timeline}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Optional Project Summary Input */}
                <div style={{ marginBottom: "1.5rem" }}>
                  <label
                    htmlFor="project-notes"
                    style={{
                      display: "block",
                      fontSize: "0.8rem",
                      fontWeight: 700,
                      color: "var(--text-muted)",
                      marginBottom: "0.5rem",
                      textTransform: "uppercase"
                    }}
                  >
                    Resumo do Projeto (Opcional):
                  </label>
                  <textarea
                    id="project-notes"
                    rows={2}
                    value={projectNotes}
                    onChange={(e) => setProjectNotes(e.target.value)}
                    placeholder="Ex: Preciso de um sistema de chamados com dashboard e login para 15 usuários..."
                    style={{
                      width: "100%",
                      padding: "0.75rem 0.9rem",
                      borderRadius: "10px",
                      background: "var(--bg-glass)",
                      border: "1px solid var(--border-color)",
                      color: "var(--text-primary)",
                      fontSize: "0.86rem",
                      fontFamily: "inherit",
                      resize: "vertical",
                      lineHeight: 1.5
                    }}
                  />
                </div>

                {/* Actions */}
                <div style={{ display: "flex", gap: "0.65rem", flexWrap: "wrap" }}>
                  <a
                    href={buildWhatsAppUrl(buildProposalMessage())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                    style={{ flex: 1, minWidth: "210px", textAlign: "center", padding: "0.95rem 1.25rem" }}
                  >
                    <MessageCircle size={18} />
                    <span>Enviar via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="btn-secondary"
                    title="Copiar texto da solicitação"
                    style={{ padding: "0.95rem 1rem" }}
                  >
                    {copied ? <Check size={17} color="#10b981" /> : <Copy size={17} />}
                    <span>{copied ? "Copiado!" : "Copiar"}</span>
                  </button>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.45rem",
                    fontSize: "0.78rem",
                    color: "var(--text-muted)",
                    marginTop: "1rem",
                    textAlign: "center"
                  }}
                >
                  <Clock size={13} />
                  <span>Resposta ágil em horário comercial</span>
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
