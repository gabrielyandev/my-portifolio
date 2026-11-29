"use client";

import Image from "next/image";
import {
  Github,
  Linkedin,
  ArrowRight,
  MessageCircle,
  Download,
  MapPin,
  Terminal
} from "lucide-react";
import { personalInfo, heroMetrics, skills } from "@/data/portfolioData";
import { MagicCard } from "@/components/ui/MagicCard";
import { BorderBeam } from "@/components/ui/BorderBeam";
import { TechMarquee } from "@/components/ui/TechMarquee";

export default function Hero() {
  const stackNames = skills.map((s) => s.name);

  return (
    <header
      id="inicio"
      style={{
        position: "relative",
        paddingTop: "6.75rem",
        paddingBottom: "2.5rem",
        overflow: "hidden"
      }}
    >
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        {/* Asymmetric Bento Hero Command Center */}
        <div className="hero-bento-grid" style={{ marginBottom: "1.5rem" }}>
          {/* Main Identity & Value Proposition Card */}
          <MagicCard
            spotlightSize={380}
            style={{
              background: "var(--gradient-card)",
              padding: "clamp(1.75rem, 4vw, 3rem)"
            }}
          >
            <BorderBeam size={140} duration={10} borderWidth={1.5} />

            <div style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between", gap: "2rem" }}>
              <div>
                {/* Top Status Row */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "0.75rem",
                    marginBottom: "1.75rem"
                  }}
                >
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.55rem",
                      padding: "0.38rem 0.9rem",
                      borderRadius: "999px",
                      background: "var(--purple-subtle)",
                      border: "1px solid var(--border-subtle)",
                      fontSize: "0.8rem",
                      fontWeight: 700
                    }}
                  >
                    <div className="pulse-status" />
                    <span className="shiny-text">{personalInfo.badge}</span>
                  </div>

                  <span
                    className="font-mono"
                    style={{
                      fontSize: "0.76rem",
                      color: "var(--text-muted)",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.35rem"
                    }}
                  >
                    <Terminal size={13} color="var(--purple-primary)" />
                    {personalInfo.handle}
                  </span>
                </div>

                {/* Editorial Headline */}
                <h1
                  style={{
                    fontSize: "clamp(2.2rem, 4.4vw, 3.45rem)",
                    fontWeight: 800,
                    lineHeight: 1.09,
                    letterSpacing: "-0.035em",
                    marginBottom: "1.25rem",
                    maxWidth: "16ch"
                  }}
                >
                  Sistemas web, PWAs e{" "}
                  <span className="text-gradient">produtos digitais</span> sob medida.
                </h1>

                <p
                  style={{
                    fontSize: "1.02rem",
                    color: "var(--text-secondary)",
                    maxWidth: "56ch",
                    lineHeight: 1.72,
                    marginBottom: "2rem"
                  }}
                >
                  Sou <strong style={{ color: "var(--text-primary)" }}>{personalInfo.name}</strong>, engenheiro de software full-stack. Projeto e entrego dashboards corporativos, aplicativos multiplataforma (PWA + Android APK) e landing pages de alta conversão com código limpo e arquitetura escalável.
                </p>

                {/* Primary & Secondary Actions */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem", alignItems: "center" }}>
                  <a
                    href={personalInfo.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <MessageCircle size={17} />
                    <span>Solicitar Orçamento</span>
                  </a>

                  <a href="#projetos" className="btn-secondary">
                    <span>Ver Cases Reais</span>
                    <ArrowRight size={15} />
                  </a>

                  <a
                    href={personalInfo.cvPath}
                    download="Curriculo_Gabriel_Yan.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    <Download size={15} />
                    <span>Currículo</span>
                  </a>
                </div>
              </div>

              {/* Bottom Social Strip */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "1rem",
                  paddingTop: "1.25rem",
                  borderTop: "1px solid var(--border-color)"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nav-link"
                    style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}
                  >
                    <Github size={16} />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nav-link"
                    style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}
                  >
                    <Linkedin size={16} />
                    <span>LinkedIn</span>
                  </a>
                </div>

                <span
                  className="font-mono"
                  style={{
                    fontSize: "0.76rem",
                    color: "var(--text-muted)",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.35rem"
                  }}
                >
                  <MapPin size={13} color="var(--purple-primary)" />
                  Salvador, BA &middot; Remoto BR
                </span>
              </div>
            </div>
          </MagicCard>

          {/* Right Bento Column: Portrait + Live Metrics */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <MagicCard style={{ padding: "0.85rem", flex: 1 }}>
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  minHeight: "300px",
                  height: "100%",
                  borderRadius: "12px",
                  overflow: "hidden",
                  background: "var(--bg-secondary)"
                }}
              >
                <Image
                  src={personalInfo.profileImage}
                  alt={`Foto de ${personalInfo.name}`}
                  fill
                  style={{ objectFit: "cover", objectPosition: "center top" }}
                  priority
                />
                <div
                  style={{
                    position: "absolute",
                    inset: "auto 0 0 0",
                    padding: "1.25rem 1rem 0.9rem",
                    background: "linear-gradient(180deg, transparent 0%, rgba(7, 6, 13, 0.88) 100%)",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "space-between",
                    gap: "0.5rem"
                  }}
                >
                  <div>
                    <div style={{ color: "#ffffff", fontWeight: 700, fontSize: "0.95rem" }}>
                      {personalInfo.name}
                    </div>
                    <div className="font-mono" style={{ color: "#c4b5fd", fontSize: "0.74rem" }}>
                      Full-Stack &middot; Laravel &middot; Next.js &middot; Vue
                    </div>
                  </div>
                </div>
              </div>
            </MagicCard>

            {/* Compact 3-Metric Bento Row */}
            <div className="hero-metrics-grid">
              {heroMetrics.map((metric) => (
                <MagicCard
                  key={metric.label}
                  spotlightSize={160}
                  style={{ padding: "0.95rem 0.85rem", borderRadius: "14px" }}
                >
                  <div
                    className="text-gradient font-mono"
                    style={{ fontSize: "1.08rem", fontWeight: 700, lineHeight: 1.2 }}
                  >
                    {metric.value}
                  </div>
                  <div
                    style={{
                      fontSize: "0.72rem",
                      color: "var(--text-muted)",
                      fontWeight: 600,
                      marginTop: "0.25rem",
                      lineHeight: 1.35
                    }}
                  >
                    {metric.label}
                  </div>
                </MagicCard>
              ))}
            </div>
          </div>
        </div>

        {/* Edge-Masked Tech Marquee (Magic UI Marquee pattern) */}
        <TechMarquee items={stackNames} speedSeconds={38} />
      </div>
    </header>
  );
}
