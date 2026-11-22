"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Github, Linkedin, ArrowDown, ArrowRight, MessageCircle, Layers } from "lucide-react";
import { personalInfo, heroMetrics } from "@/data/portfolioData";

export default function Hero() {
  const [textIndex, setTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = personalInfo.typingTexts[textIndex];

    let delay = isDeleting ? 28 : 62;
    if (!isDeleting && currentText === fullText) {
      delay = 2200;
    } else if (isDeleting && currentText === "") {
      delay = 250;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && currentText === fullText) {
        setIsDeleting(true);
      } else if (isDeleting && currentText === "") {
        setIsDeleting(false);
        setTextIndex((prev) => (prev + 1) % personalInfo.typingTexts.length);
      } else if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, textIndex]);

  return (
    <header
      id="inicio"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        paddingTop: "7.25rem",
        paddingBottom: "4.5rem",
        overflow: "hidden"
      }}
    >
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div className="hero-grid">
          {/* Left Column - Presentation & Conversion CTA */}
          <div>
            {/* Availability Status Badge */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.55rem",
                padding: "0.4rem 0.95rem",
                borderRadius: "999px",
                background: "var(--purple-subtle)",
                border: "1px solid var(--border-color)",
                fontSize: "0.82rem",
                fontWeight: 700,
                color: "var(--purple-primary)",
                marginBottom: "1.4rem"
              }}
            >
              <div className="pulse-status" />
              <span>{personalInfo.badge}</span>
            </div>

            <p
              style={{
                fontSize: "1.12rem",
                color: "var(--text-secondary)",
                marginBottom: "0.55rem",
                fontWeight: 600,
                letterSpacing: "-0.01em"
              }}
            >
              Olá, sou <span style={{ color: "var(--text-primary)" }}>{personalInfo.name}</span> &mdash; Full-Stack Developer
            </p>

            {/* Dynamic Typewriter Headline */}
            <div style={{ marginBottom: "1.35rem" }}>
              <h1
                style={{
                  fontSize: "clamp(2.2rem, 4.8vw, 3.65rem)",
                  fontWeight: 900,
                  lineHeight: 1.15,
                  letterSpacing: "-0.03em",
                  minHeight: "clamp(6.4rem, 11vw, 8.8rem)"
                }}
              >
                Desenvolvo <br />
                <span className="text-gradient">{currentText || "\u00A0"}</span>
                <span className="cursor-blink" aria-hidden="true">|</span>
              </h1>
            </div>

            <p
              style={{
                fontSize: "1.03rem",
                color: "var(--text-secondary)",
                maxWidth: "560px",
                marginBottom: "2rem",
                lineHeight: 1.75
              }}
            >
              Engenharia de software aplicada para criar sistemas web completos, dashboards com métricas em tempo real, PWAs multiplataforma e landing pages de alta conversão.
            </p>

            {/* Action Buttons */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "1rem",
                alignItems: "center",
                marginBottom: "2.25rem"
              }}
            >
              <a
                href={personalInfo.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageCircle size={18} />
                <span>Solicitar Orçamento de Projeto</span>
              </a>

              <a href="#projetos" className="btn-secondary">
                <span>Explorar Projetos</span>
                <ArrowRight size={16} />
              </a>
            </div>

            {/* Impact Metrics Strip */}
            <div className="hero-metrics-grid" style={{ marginBottom: "2rem", maxWidth: "560px" }}>
              {heroMetrics.map((metric) => (
                <div
                  key={metric.label}
                  style={{
                    padding: "0.85rem 1rem",
                    borderRadius: "12px",
                    background: "var(--bg-card)",
                    border: "1px solid var(--border-color)",
                    backdropFilter: "blur(12px)"
                  }}
                >
                  <div
                    className="text-gradient"
                    style={{ fontSize: "1.2rem", fontWeight: 800, lineHeight: 1.2 }}
                  >
                    {metric.value}
                  </div>
                  <div
                    style={{
                      fontSize: "0.75rem",
                      color: "var(--text-muted)",
                      fontWeight: 600,
                      marginTop: "0.2rem"
                    }}
                  >
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Proof & Profiles */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "1.25rem",
                paddingTop: "1.25rem",
                borderTop: "1px solid var(--border-color)"
              }}
            >
              <span
                style={{
                  fontSize: "0.8rem",
                  color: "var(--text-muted)",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em"
                }}
              >
                Conecte-se:
              </span>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-link"
                style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}
              >
                <Github size={17} />
                <span>GitHub</span>
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-link"
                style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}
              >
                <Linkedin size={17} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right Column - Profile Card in Purple Frame */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center"
            }}
          >
            <div style={{ position: "relative" }}>
              <div
                className="floating-element"
                style={{
                  position: "relative",
                  width: "min(360px, 85vw)",
                  height: "min(360px, 85vw)",
                  borderRadius: "24px",
                  padding: "3px",
                  background: "var(--gradient-main)",
                  boxShadow: "var(--shadow-glow)"
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "21px",
                    overflow: "hidden",
                    position: "relative",
                    background: "var(--bg-secondary)"
                  }}
                >
                  <Image
                    src={personalInfo.profileImage}
                    alt={`Foto de ${personalInfo.name}`}
                    fill
                    style={{
                      objectFit: "cover",
                      objectPosition: "center top"
                    }}
                    priority
                  />
                </div>
              </div>

              {/* Floating Tech Stack Pill */}
              <div
                style={{
                  position: "absolute",
                  bottom: "-1rem",
                  left: "50%",
                  transform: "translateX(-50%)",
                  whiteSpace: "nowrap",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.55rem 1.05rem",
                  borderRadius: "999px",
                  background: "var(--bg-card)",
                  backdropFilter: "blur(16px)",
                  WebkitBackdropFilter: "blur(16px)",
                  border: "1px solid var(--border-hover)",
                  boxShadow: "var(--shadow-card)",
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  color: "var(--text-primary)"
                }}
              >
                <Layers size={14} color="var(--purple-primary)" />
                <span>Laravel &bull; Vue &bull; Next.js &bull; PWA</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginTop: "3.25rem",
          position: "relative",
          zIndex: 1
        }}
      >
        <a
          href="#servicos"
          className="nav-link"
          style={{
            display: "inline-flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "0.5rem",
            fontSize: "0.75rem",
            fontWeight: 700,
            letterSpacing: "0.15em",
            textTransform: "uppercase"
          }}
        >
          <span>CONHEÇA AS SOLUÇÕES</span>
          <ArrowDown size={16} color="var(--purple-primary)" style={{ animation: "float 2s infinite" }} />
        </a>
      </div>
    </header>
  );
}
