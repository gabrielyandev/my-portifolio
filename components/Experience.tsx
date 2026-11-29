"use client";

import { Briefcase, GraduationCap, Download, Calendar, MapPin } from "lucide-react";
import { experiences, educations, personalInfo } from "@/data/portfolioData";
import RevealOnScroll from "./RevealOnScroll";
import { MagicCard } from "@/components/ui/MagicCard";

export default function Experience() {
  return (
    <section id="resumo" className="section-py" style={{ position: "relative" }}>
      <div className="container">
        <RevealOnScroll>
          <div
            className="section-header"
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "1.5rem"
            }}
          >
            <div>
              <div className="section-eyebrow">
                <span className="section-tag-dot" />
                <span>05 / TRAJETÓRIA TÉCNICA</span>
              </div>
              <h2 className="section-title">
                Experiência e <span className="text-gradient">formação</span>
              </h2>
              <p className="section-subtitle">
                Histórico profissional em sistemas corporativos, engenharia de dados e base acadêmica em desenvolvimento.
              </p>
            </div>

            <a
              href={personalInfo.cvPath}
              download="Curriculo_Gabriel_Yan.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary btn-sm"
            >
              <Download size={16} />
              <span>Baixar Currículo PDF</span>
            </a>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={70}>
          <div className="experience-grid">
            {/* Column 1: Experiências */}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.7rem", marginBottom: "1.5rem" }}>
                <div
                  style={{
                    width: "2.4rem",
                    height: "2.4rem",
                    borderRadius: "10px",
                    background: "var(--purple-subtle)",
                    border: "1px solid var(--border-subtle)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--purple-primary)"
                  }}
                >
                  <Briefcase size={18} />
                </div>
                <h3 style={{ fontSize: "1.15rem", fontWeight: 800, letterSpacing: "-0.01em" }}>
                  Experiência Profissional
                </h3>
              </div>

              <div className="timeline-stack">
                {experiences.map((exp, idx) => (
                  <div key={idx} style={{ position: "relative" }}>
                    <span className="timeline-dot" aria-hidden="true" />
                    <MagicCard style={{ padding: "1.5rem" }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          flexWrap: "wrap",
                          gap: "0.5rem",
                          marginBottom: "0.7rem"
                        }}
                      >
                        <span
                          className="font-mono"
                          style={{
                            fontSize: "0.73rem",
                            fontWeight: 700,
                            padding: "0.22rem 0.6rem",
                            borderRadius: "6px",
                            background: "var(--purple-subtle)",
                            color: "var(--purple-primary)",
                            border: "1px solid var(--border-subtle)",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.35rem"
                          }}
                        >
                          <Calendar size={11} />
                          {exp.period}
                        </span>
                        <span
                          style={{
                            fontSize: "0.78rem",
                            color: "var(--text-muted)",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.25rem"
                          }}
                        >
                          <MapPin size={12} />
                          {exp.location}
                        </span>
                      </div>

                      <h4 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "0.2rem" }}>
                        {exp.role}
                      </h4>
                      <div
                        className="font-mono"
                        style={{
                          fontSize: "0.84rem",
                          color: "var(--purple-primary)",
                          fontWeight: 600,
                          marginBottom: "0.7rem"
                        }}
                      >
                        @{exp.company}
                      </div>
                      <p style={{ fontSize: "0.89rem", color: "var(--text-secondary)", lineHeight: 1.65 }}>
                        {exp.description}
                      </p>
                    </MagicCard>
                  </div>
                ))}
              </div>
            </div>

            {/* Column 2: Formações */}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.7rem", marginBottom: "1.5rem" }}>
                <div
                  style={{
                    width: "2.4rem",
                    height: "2.4rem",
                    borderRadius: "10px",
                    background: "var(--purple-subtle)",
                    border: "1px solid var(--border-subtle)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--purple-primary)"
                  }}
                >
                  <GraduationCap size={18} />
                </div>
                <h3 style={{ fontSize: "1.15rem", fontWeight: 800, letterSpacing: "-0.01em" }}>
                  Formação Acadêmica
                </h3>
              </div>

              <div className="timeline-stack">
                {educations.map((edu, idx) => (
                  <div key={idx} style={{ position: "relative" }}>
                    <span className="timeline-dot" aria-hidden="true" />
                    <MagicCard style={{ padding: "1.5rem" }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          flexWrap: "wrap",
                          gap: "0.5rem",
                          marginBottom: "0.7rem"
                        }}
                      >
                        <span
                          className="font-mono"
                          style={{
                            fontSize: "0.73rem",
                            fontWeight: 700,
                            padding: "0.22rem 0.6rem",
                            borderRadius: "6px",
                            background: "var(--purple-subtle)",
                            color: "var(--purple-primary)",
                            border: "1px solid var(--border-subtle)",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.35rem"
                          }}
                        >
                          <Calendar size={11} />
                          {edu.period}
                        </span>
                        <span
                          style={{
                            fontSize: "0.78rem",
                            color: "var(--text-muted)",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.25rem"
                          }}
                        >
                          <MapPin size={12} />
                          {edu.location}
                        </span>
                      </div>

                      <h4 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "0.2rem" }}>
                        {edu.degree}
                      </h4>
                      <div
                        className="font-mono"
                        style={{
                          fontSize: "0.84rem",
                          color: "var(--purple-primary)",
                          fontWeight: 600,
                          marginBottom: "0.7rem"
                        }}
                      >
                        @{edu.institution}
                      </div>
                      <p style={{ fontSize: "0.89rem", color: "var(--text-secondary)", lineHeight: 1.65 }}>
                        {edu.description}
                      </p>
                    </MagicCard>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
