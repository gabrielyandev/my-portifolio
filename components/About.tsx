"use client";

import { Github, Linkedin, MapPin, Target, Database, Code2 } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import RevealOnScroll from "./RevealOnScroll";
import { MagicCard } from "@/components/ui/MagicCard";

export default function About() {
  const highlights = [
    {
      icon: <Code2 size={18} color="var(--purple-primary)" />,
      title: "DESENVOLVIMENTO",
      desc: "Full-Stack Web & PWAs"
    },
    {
      icon: <Database size={18} color="var(--purple-primary)" />,
      title: "BANCOS DE DADOS",
      desc: "MySQL, Postgres & Firebird"
    },
    {
      icon: <MapPin size={18} color="var(--purple-primary)" />,
      title: "LOCALIZAÇÃO",
      desc: "Salvador, BA - Brasil"
    },
    {
      icon: <Target size={18} color="var(--purple-primary)" />,
      title: "FOCO TÉCNICO",
      desc: "Engenharia de Software"
    }
  ];

  return (
    <section id="sobre" className="section-py" style={{ position: "relative" }}>
      <div className="container">
        <RevealOnScroll>
          <div className="section-header">
            <div className="section-eyebrow">
              <span className="section-tag-dot" />
              <span>04 / SOBRE MIM</span>
            </div>
            <h2 className="section-title">
              Engenharia com <span className="text-gradient">excelência técnica</span>
            </h2>
            <p className="section-subtitle">{personalInfo.bioTitle}</p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={70}>
          <div className="about-bento">
            <MagicCard style={{ padding: "clamp(1.6rem, 3.5vw, 2.35rem)" }}>
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", gap: "1.75rem" }}>
                <p
                  style={{
                    fontSize: "1.02rem",
                    lineHeight: 1.85,
                    color: "var(--text-secondary)"
                  }}
                >
                  {personalInfo.bioDescription}
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", paddingTop: "1.25rem", borderTop: "1px solid var(--border-color)" }}>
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
            </MagicCard>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
                gap: "1rem"
              }}
            >
              {highlights.map((item) => (
                <MagicCard
                  key={item.title}
                  spotlightSize={200}
                  style={{ padding: "1.3rem", borderRadius: "16px" }}
                >
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                    <div
                      style={{
                        width: "2.4rem",
                        height: "2.4rem",
                        borderRadius: "9px",
                        background: "var(--purple-subtle)",
                        border: "1px solid var(--border-subtle)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      }}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <div
                        className="font-mono"
                        style={{
                          fontSize: "0.69rem",
                          color: "var(--text-muted)",
                          letterSpacing: "0.06em",
                          fontWeight: 700,
                          marginBottom: "0.2rem"
                        }}
                      >
                        {item.title}
                      </div>
                      <div style={{ fontSize: "0.94rem", color: "var(--text-primary)", fontWeight: 700 }}>
                        {item.desc}
                      </div>
                    </div>
                  </div>
                </MagicCard>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
