import { Code2, Database, Wrench, Server } from "lucide-react";
import { skills } from "@/data/portfolioData";

const categories = [
  {
    key: "frontend" as const,
    title: "Front-end & Interface",
    icon: <Code2 size={18} />
  },
  {
    key: "backend" as const,
    title: "Back-end & APIs",
    icon: <Server size={18} />
  },
  {
    key: "database" as const,
    title: "Bancos de Dados",
    icon: <Database size={18} />
  },
  {
    key: "tools" as const,
    title: "Mobile, DevOps & Ferramentas",
    icon: <Wrench size={18} />
  }
];

export default function Skills() {
  return (
    <section id="habilidades" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <span className="section-eyebrow-dot" aria-hidden="true" />
            <span>Domínio técnico & Stack</span>
          </div>
          <h2 className="section-title">
            Tecnologias de <span className="text-accent">alta performance</span>
          </h2>
          <p className="section-subtitle">
            Ferramentas e linguagens consolidadas em produção para construir sistemas escaláveis, seguros e fáceis de manter.
          </p>
        </div>

        <div className="skills-grid">
          {categories.map((cat) => {
            const items = skills.filter((s) => s.category === cat.key);
            return (
              <div key={cat.key} className="surface-card skill-group-card">
                <div style={{ display: "flex", alignItems: "center", gap: "0.7rem", marginBottom: "1.15rem" }}>
                  <div
                    className="service-icon-box"
                    style={{ width: "2.25rem", height: "2.25rem", marginBottom: 0, flexShrink: 0 }}
                    aria-hidden="true"
                  >
                    {cat.icon}
                  </div>
                  <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)" }}>
                    {cat.title}
                  </h3>
                </div>

                <div className="tag-row">
                  {items.map((skill) => (
                    <span key={skill.name} className="tag-chip">
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
