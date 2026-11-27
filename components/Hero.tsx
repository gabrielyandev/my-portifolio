import Image from "next/image";
import { Github, Linkedin, ArrowRight, MessageCircle, Layers } from "lucide-react";
import { personalInfo, heroMetrics } from "@/data/portfolioData";

export default function Hero() {
  return (
    <header id="inicio" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="hero-badge">
              <span className="status-dot" aria-hidden="true" />
              <span>{personalInfo.badge}</span>
            </div>

            <p className="hero-intro">
              <strong>{personalInfo.name}</strong> &middot; {personalInfo.role}
            </p>

            <h1 className="hero-title">{personalInfo.heroHeadline}</h1>

            <p className="hero-subtitle">{personalInfo.heroSubtitle}</p>

            <div className="hero-actions">
              <a
                href={personalInfo.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <MessageCircle size={17} />
                <span>Solicitar orçamento</span>
              </a>

              <a href="#projetos" className="btn btn-secondary">
                <span>Ver projetos</span>
                <ArrowRight size={16} />
              </a>
            </div>

            <div className="hero-metrics">
              {heroMetrics.map((metric) => (
                <div key={metric.label} className="hero-metric-card">
                  <div className="hero-metric-value tabular-nums">{metric.value}</div>
                  <div className="hero-metric-label">{metric.label}</div>
                </div>
              ))}
            </div>

            <div className="hero-social">
              <span className="hero-social-label">Perfis</span>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                <Github size={16} />
                <span>GitHub</span>
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                <Linkedin size={16} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="hero-portrait-wrap">
            <div className="hero-portrait-card">
              <div className="hero-portrait-frame">
                <Image
                  src={personalInfo.profileImage}
                  alt={`Foto de ${personalInfo.name}`}
                  fill
                  sizes="(max-width: 768px) 88vw, 348px"
                  style={{ objectFit: "cover", objectPosition: "center top" }}
                  priority
                />
              </div>

              <div className="hero-portrait-meta">
                <span className="hero-portrait-stack">
                  <Layers size={14} className="text-accent" />
                  <span>Laravel &middot; Vue &middot; Next.js &middot; PWA</span>
                </span>
                <span>Salvador, BA</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
