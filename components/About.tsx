import { Github, Linkedin, MapPin, Target, Database, Code2 } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";

const highlights = [
  {
    icon: <Code2 size={18} />,
    title: "Desenvolvimento",
    desc: "Full-Stack Web & PWAs"
  },
  {
    icon: <Database size={18} />,
    title: "Bancos de Dados",
    desc: "MySQL, PostgreSQL & Firebird"
  },
  {
    icon: <MapPin size={18} />,
    title: "Localização",
    desc: "Salvador, BA - Brasil"
  },
  {
    icon: <Target size={18} />,
    title: "Foco Técnico",
    desc: "Engenharia de Software"
  }
];

export default function About() {
  return (
    <section id="sobre" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <span className="section-eyebrow-dot" aria-hidden="true" />
            <span>Sobre mim</span>
          </div>
          <h2 className="section-title">
            Compromisso com <span className="text-accent">excelência técnica</span>
          </h2>
          <p className="section-subtitle">{personalInfo.bioTitle}</p>
        </div>

        <div className="about-grid">
          <div className="surface-card" style={{ padding: "clamp(1.5rem, 3vw, 2.25rem)" }}>
            <p className="card-body" style={{ fontSize: "1rem", marginBottom: "1.75rem" }}>
              {personalInfo.bioDescription}
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <Linkedin size={15} />
                <span>Perfil no LinkedIn</span>
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <Github size={15} />
                <span>Repositórios no GitHub</span>
              </a>
            </div>
          </div>

          <div className="about-facts-grid">
            {highlights.map((item) => (
              <div key={item.title} className="surface-card fact-card">
                <div
                  className="service-icon-box"
                  style={{ width: "2.25rem", height: "2.25rem", marginBottom: 0, flexShrink: 0 }}
                  aria-hidden="true"
                >
                  {item.icon}
                </div>
                <div>
                  <div className="card-kicker" style={{ color: "var(--text-muted)" }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: "0.92rem", fontWeight: 600, color: "var(--text-primary)" }}>
                    {item.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
