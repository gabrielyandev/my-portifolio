"use client";

import { useState } from "react";
import { toast } from "sonner";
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
import { MagicCard } from "@/components/ui/MagicCard";
import { BorderBeam } from "@/components/ui/BorderBeam";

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
    const noteLine = projectNotes.trim() ? `\n*Resumo:* ${projectNotes.trim()}` : "";
    return `Olá Gabriel! Vim através do seu portfólio e gostaria de solicitar uma proposta comercial.\n*Tipo de Projeto:* ${selectedProjectType}\n*Previsão de Início:* ${selectedTimeline}${noteLine}\nPodemos alinhar os detalhes?`;
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildProposalMessage());
      setCopied(true);
      toast.success("Proposta copiada para a área de transferência");
      setTimeout(() => setCopied(false), 2200);
    } catch {
      toast.error("Não foi possível copiar automaticamente");
    }
  };

  return (
    <section id="contato" className="section-py" style={{ position: "relative" }}>
      <div className="container">
        <RevealOnScroll>
          <MagicCard
            spotlightSize={460}
            style={{
              padding: "clamp(1.75rem, 5vw, 3.5rem) clamp(1.35rem, 4vw, 3rem)",
              background: "var(--gradient-card)",
              borderColor: "var(--border-hover)"
            }}
          >
            <BorderBeam size={150} duration={9} borderWidth={1.5} />

            <div className="hero-grid">
              {/* Left Info Column */}
              <div>
                <div className="section-eyebrow" style={{ marginBottom: "1.15rem" }}>
                  <div className="pulse-status" />
                  <span>07 / AGENDA ABERTA</span>
                </div>

                <h2
                  style={{
                    fontSize: "clamp(1.95rem, 3.8vw, 2.95rem)",
                    fontWeight: 800,
                    letterSpacing: "-0.03em",
                    lineHeight: 1.14,
                    marginBottom: "1.15rem"
                  }}
                >
                  Vamos tirar seu próximo <span className="text-gradient">sistema do papel?</span>
                </h2>

                <p
                  style={{
                    fontSize: "1rem",
                    color: "var(--text-secondary)",
                    lineHeight: 1.75,
                    marginBottom: "1.75rem"
                  }}
                >
                  Seja para automatizar operações internas, lançar um produto digital escalável ou criar páginas que maximizam vendas, estou pronto para entregar uma solução completa e segura.
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.7rem", marginBottom: "2rem" }}>
                  {[
                    "Atendimento direto com o desenvolvedor, sem intermediários",
                    "Código versionado, limpo e documentado",
                    "Arquitetura moderna (Laravel, Vue.js, React/Next.js, MySQL)",
                    "Entrega no prazo combinado com suporte contínuo"
                  ].map((item) => (
                    <div key={item} style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                      <CheckCircle size={17} color="var(--purple-primary)" style={{ flexShrink: 0 }} />
                      <span style={{ fontSize: "0.92rem", color: "var(--text-primary)" }}>{item}</span>
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary btn-sm"
                  >
                    <Linkedin size={15} />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary btn-sm"
                  >
                    <Github size={15} />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>

              {/* Right Interactive Estimator Card */}
              <div
                style={{
                  background: "var(--bg-elevated)",
                  borderRadius: "16px",
                  padding: "clamp(1.4rem, 3vw, 2rem)",
                  border: "1px solid var(--border-color)",
                  boxShadow: "var(--shadow-card)"
                }}
              >
                <div
                  className="font-mono"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.45rem",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    color: "var(--purple-primary)",
                    textTransform: "uppercase",
                    marginBottom: "0.4rem"
                  }}
                >
                  <Sparkles size={14} />
                  <span>CONFIGURADOR DE PROPOSTA</span>
                </div>

                <h3
                  style={{
                    fontSize: "1.32rem",
                    fontWeight: 800,
                    letterSpacing: "-0.02em",
                    color: "var(--text-primary)",
                    marginBottom: "1.25rem"
                  }}
                >
                  Qual solução você precisa?
                </h3>

                <div style={{ marginBottom: "1.35rem" }}>
                  <div
                    className="font-mono"
                    style={{
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      color: "var(--text-muted)",
                      marginBottom: "0.55rem",
                      textTransform: "uppercase"
                    }}
                  >
                    Tipo de Aplicação:
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                    {projectTypes.map((type) => {
                      const isSelected = selectedProjectType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setSelectedProjectType(type)}
                          style={{
                            padding: "0.5rem 0.85rem",
                            borderRadius: "8px",
                            fontSize: "0.79rem",
                            fontWeight: 600,
                            cursor: "pointer",
                            transition: "background-color 160ms ease, color 160ms ease, border-color 160ms ease",
                            background: isSelected ? "var(--gradient-main)" : "var(--bg-glass)",
                            color: isSelected ? "#ffffff" : "var(--text-secondary)",
                            border: isSelected ? "1px solid transparent" : "1px solid var(--border-color)",
                            boxShadow: isSelected ? "0 4px 14px var(--purple-glow)" : "none"
                          }}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div style={{ marginBottom: "1.35rem" }}>
                  <div
                    className="font-mono"
                    style={{
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      color: "var(--text-muted)",
                      marginBottom: "0.55rem",
                      textTransform: "uppercase"
                    }}
                  >
                    Previsão de Início:
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                    {timelines.map((timeline) => {
                      const isSelected = selectedTimeline === timeline;
                      return (
                        <button
                          key={timeline}
                          type="button"
                          onClick={() => setSelectedTimeline(timeline)}
                          style={{
                            padding: "0.48rem 0.82rem",
                            borderRadius: "8px",
                            fontSize: "0.79rem",
                            fontWeight: 600,
                            cursor: "pointer",
                            transition: "background-color 160ms ease, color 160ms ease, border-color 160ms ease",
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

                <div style={{ marginBottom: "1.35rem" }}>
                  <label
                    htmlFor="project-notes"
                    className="font-mono"
                    style={{
                      display: "block",
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      color: "var(--text-muted)",
                      marginBottom: "0.45rem",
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
                      padding: "0.7rem 0.85rem",
                      borderRadius: "10px",
                      background: "var(--bg-glass)",
                      border: "1px solid var(--border-color)",
                      color: "var(--text-primary)",
                      fontSize: "0.85rem",
                      fontFamily: "inherit",
                      resize: "vertical",
                      lineHeight: 1.5
                    }}
                  />
                </div>

                <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
                  <a
                    href={buildWhatsAppUrl(buildProposalMessage())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                    style={{ flex: 1, minWidth: "200px", padding: "0.9rem 1.2rem" }}
                  >
                    <MessageCircle size={17} />
                    <span>Enviar via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="btn-secondary"
                    title="Copiar texto da solicitação"
                    style={{ padding: "0.9rem 1rem" }}
                  >
                    {copied ? <Check size={16} color="#10b981" /> : <Copy size={16} />}
                    <span>{copied ? "Copiado!" : "Copiar"}</span>
                  </button>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.45rem",
                    fontSize: "0.76rem",
                    color: "var(--text-muted)",
                    marginTop: "0.9rem"
                  }}
                >
                  <Clock size={12} />
                  <span>Resposta ágil em horário comercial</span>
                </div>
              </div>
            </div>
          </MagicCard>
        </RevealOnScroll>
      </div>
    </section>
  );
}
