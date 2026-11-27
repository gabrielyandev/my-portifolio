import { Briefcase, GraduationCap, Download, Calendar, MapPin } from "lucide-react";
import { experiences, educations, personalInfo } from "@/data/portfolioData";

export default function Experience() {
  return (
    <section id="resumo" className="section">
      <div className="container">
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1.25rem",
            marginBottom: "clamp(2.25rem, 4vw, 3.25rem)"
          }}
        >
          <div className="section-header" style={{ marginBottom: 0 }}>
            <div className="section-eyebrow">
              <span className="section-eyebrow-dot" aria-hidden="true" />
              <span>Trajetória técnica</span>
            </div>
            <h2 className="section-title">
              Experiência & <span className="text-accent">formação</span>
            </h2>
            <p className="section-subtitle">
              Histórico profissional no mercado de tecnologia e base acadêmica sólida em Engenharia de Software.
            </p>
          </div>

          <a
            href={personalInfo.cvPath}
            download="Curriculo_Gabriel_Yan.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <Download size={16} />
            <span>Baixar currículo (PDF)</span>
          </a>
        </div>

        <div className="experience-grid">
          <div>
            <div className="timeline-column-head">
              <div
                className="service-icon-box"
                style={{ width: "2.35rem", height: "2.35rem", marginBottom: 0 }}
                aria-hidden="true"
              >
                <Briefcase size={18} />
              </div>
              <h3 className="card-title" style={{ marginBottom: 0 }}>
                Experiência profissional
              </h3>
            </div>

            <div className="timeline-stack">
              {experiences.map((exp) => (
                <article
                  key={`${exp.company}-${exp.role}-${exp.period}`}
                  className="surface-card timeline-card"
                >
                  <div className="timeline-card-meta">
                    <span className="tag-chip tag-chip-accent tabular-nums">
                      <Calendar size={12} />
                      <span>{exp.period}</span>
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
                      <span>{exp.location}</span>
                    </span>
                  </div>

                  <h4 style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--text-primary)" }}>
                    {exp.role}
                  </h4>
                  <div
                    style={{
                      fontSize: "0.86rem",
                      fontWeight: 600,
                      color: "var(--accent-text)",
                      marginBottom: "0.65rem"
                    }}
                  >
                    {exp.company}
                  </div>
                  <p className="card-body" style={{ fontSize: "0.88rem" }}>
                    {exp.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div>
            <div className="timeline-column-head">
              <div
                className="service-icon-box"
                style={{ width: "2.35rem", height: "2.35rem", marginBottom: 0 }}
                aria-hidden="true"
              >
                <GraduationCap size={18} />
              </div>
              <h3 className="card-title" style={{ marginBottom: 0 }}>
                Formação acadêmica
              </h3>
            </div>

            <div className="timeline-stack">
              {educations.map((edu) => (
                <article
                  key={`${edu.institution}-${edu.degree}`}
                  className="surface-card timeline-card"
                >
                  <div className="timeline-card-meta">
                    <span className="tag-chip tag-chip-accent tabular-nums">
                      <Calendar size={12} />
                      <span>{edu.period}</span>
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
                      <span>{edu.location}</span>
                    </span>
                  </div>

                  <h4 style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--text-primary)" }}>
                    {edu.degree}
                  </h4>
                  <div
                    style={{
                      fontSize: "0.86rem",
                      fontWeight: 600,
                      color: "var(--accent-text)",
                      marginBottom: "0.65rem"
                    }}
                  >
                    {edu.institution}
                  </div>
                  <p className="card-body" style={{ fontSize: "0.88rem" }}>
                    {edu.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
