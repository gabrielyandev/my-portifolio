"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  MessageCircle,
  Linkedin,
  Github,
  CheckCircle2,
  Clock,
  Copy,
  Check
} from "lucide-react";
import { personalInfo, buildWhatsAppUrl } from "@/data/portfolioData";

const projectTypes = [
  "Sistema Web / Dashboard",
  "PWA & App Multiplataforma",
  "Landing Page de Alta Conversão",
  "Banco de Dados & Integrações",
  "Outra Solução Sob Medida"
];

const timelines = ["Início Imediato", "Próximos 15–30 dias", "Planejamento / Cotação"];

const benefits = [
  "Atendimento direto com o desenvolvedor, sem intermediários",
  "Código versionado, limpo e documentado",
  "Arquitetura moderna (Laravel, Vue.js, React/Next.js, MySQL)",
  "Entrega no prazo combinado com suporte contínuo"
];

export default function HireCTA() {
  const [selectedProjectType, setSelectedProjectType] = useState(projectTypes[0]);
  const [selectedTimeline, setSelectedTimeline] = useState(timelines[0]);
  const [projectNotes, setProjectNotes] = useState("");
  const [copied, setCopied] = useState(false);

  const buildProposalMessage = () => {
    const noteLine = projectNotes.trim() ? `\n*Resumo:* ${projectNotes.trim()}` : "";
    return `Olá Gabriel! Vim através do seu portfólio e gostaria de solicitar uma proposta comercial.\n*Tipo de Projeto:* ${selectedProjectType}\n*Previsão de Início:* ${selectedTimeline}${noteLine}\nPodemos alinhar os detalhes?`;
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildProposalMessage());
      setCopied(true);
      toast.success("Briefing copiado", {
        description: "Pronto para colar no WhatsApp ou e-mail."
      });
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Não foi possível copiar", {
        description: "Seu navegador bloqueou o acesso à área de transferência."
      });
    }
  };

  return (
    <section id="contato" className="section">
      <div className="container">
        <div className="surface-card hire-panel">
          <div className="hire-grid">
            <div>
              <div className="hero-badge" style={{ animation: "none", marginBottom: "1.25rem" }}>
                <span className="status-dot" aria-hidden="true" />
                <span>Agenda aberta para projetos & contratos</span>
              </div>

              <h2 className="section-title" style={{ marginBottom: "1rem" }}>
                Pronto para transformar sua ideia em um{" "}
                <span className="text-accent">sistema de alto nível?</span>
              </h2>

              <p className="card-body" style={{ marginBottom: "1.65rem" }}>
                Seja para informatizar processos internos, lançar um produto digital escalável ou criar páginas que maximizam vendas, estou pronto para entregar uma solução completa e segura.
              </p>

              <ul className="deliverables-list" style={{ marginTop: 0, marginBottom: "1.75rem" }}>
                {benefits.map((item) => (
                  <li key={item} style={{ color: "var(--text-primary)", fontSize: "0.9rem" }}>
                    <CheckCircle2
                      size={16}
                      className="text-accent"
                      style={{ flexShrink: 0, marginTop: "3px" }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  <Linkedin size={15} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  <Github size={15} />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            <div className="proposal-card">
              <div className="card-kicker">Solicitação rápida de proposta</div>
              <h3 className="card-title" style={{ marginBottom: "1.25rem" }}>
                Qual solução você precisa?
              </h3>

              <div className="field-label">Tipo de aplicação</div>
              <div className="option-chips" role="group" aria-label="Tipo de aplicação">
                {projectTypes.map((type) => {
                  const isSelected = selectedProjectType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedProjectType(type)}
                      className={`option-chip ${isSelected ? "is-active" : ""}`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>

              <div className="field-label">Previsão de início</div>
              <div className="option-chips" role="group" aria-label="Previsão de início">
                {timelines.map((timeline) => {
                  const isSelected = selectedTimeline === timeline;
                  return (
                    <button
                      key={timeline}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedTimeline(timeline)}
                      className={`option-chip ${isSelected ? "is-active" : ""}`}
                    >
                      {timeline}
                    </button>
                  );
                })}
              </div>

              <label htmlFor="project-notes" className="field-label">
                Resumo do projeto (opcional)
              </label>
              <textarea
                id="project-notes"
                rows={3}
                value={projectNotes}
                onChange={(e) => setProjectNotes(e.target.value)}
                enterKeyHint="done"
                placeholder="Ex: Preciso de um sistema de chamados com dashboard e login para 15 usuários..."
                className="proposal-textarea"
              />

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
                <a
                  href={buildWhatsAppUrl(buildProposalMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  style={{ flex: 1, minWidth: "200px" }}
                >
                  <MessageCircle size={17} />
                  <span>Enviar via WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="btn btn-secondary"
                  title="Copiar texto da solicitação"
                >
                  {copied ? <Check size={16} style={{ color: "var(--status-green)" }} /> : <Copy size={16} />}
                  <span>{copied ? "Copiado" : "Copiar"}</span>
                </button>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.4rem",
                  fontSize: "0.78rem",
                  color: "var(--text-muted)",
                  marginTop: "0.9rem"
                }}
              >
                <Clock size={13} />
                <span>Resposta ágil em horário comercial</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
