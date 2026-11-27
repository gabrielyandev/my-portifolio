import {
  LayoutDashboard,
  Smartphone,
  TrendingUp,
  Database,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Code2
} from "lucide-react";
import { services, personalInfo, buildWhatsAppUrl, type ServiceItem } from "@/data/portfolioData";

const workflowSteps = [
  {
    number: "01",
    title: "Diagnóstico & Escopo",
    desc: "Análise aprofundada da necessidade da sua empresa, definição de requisitos técnicos e planejamento de entregas."
  },
  {
    number: "02",
    title: "Arquitetura & Design",
    desc: "Modelagem do banco de dados, definição de fluxos de usuário e prototipagem de interfaces focadas em usabilidade."
  },
  {
    number: "03",
    title: "Desenvolvimento Ágil",
    desc: "Construção com código limpo, testes contínuos, versionamento no Git e relatórios periódicos de progresso."
  },
  {
    number: "04",
    title: "Deploy & Suporte",
    desc: "Publicação do sistema em produção, empacotamento de aplicativo (quando aplicável) e suporte técnico dedicado."
  }
];

function renderServiceIcon(iconName: ServiceItem["icon"]) {
  switch (iconName) {
    case "LayoutDashboard":
      return <LayoutDashboard size={22} />;
    case "Smartphone":
      return <Smartphone size={22} />;
    case "TrendingUp":
      return <TrendingUp size={22} />;
    case "Database":
      return <Database size={22} />;
    default:
      return <Code2 size={22} />;
  }
}

export default function Services() {
  return (
    <section id="servicos" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <span className="section-eyebrow-dot" aria-hidden="true" />
            <span>Soluções & Serviços</span>
          </div>
          <h2 className="section-title">
            Desenvolvimento de software <span className="text-accent">sob medida</span>
          </h2>
          <p className="section-subtitle">
            Transformo operações empresariais em aplicações digitais rápidas, escaláveis e focadas no retorno sobre o investimento.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article key={service.id} className="surface-card surface-card-interactive service-card">
              <div>
                <div className="service-icon-box" aria-hidden="true">
                  {renderServiceIcon(service.icon)}
                </div>
                <div className="card-kicker">{service.subtitle}</div>
                <h3 className="card-title">{service.title}</h3>
                <p className="card-body">{service.description}</p>

                <ul className="deliverables-list">
                  {service.deliverables.map((item) => (
                    <li key={item}>
                      <CheckCircle2
                        size={15}
                        className="text-accent"
                        style={{ flexShrink: 0, marginTop: "3px" }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div
                  className="tag-row"
                  style={{
                    paddingTop: "1rem",
                    borderTop: "1px solid var(--border-subtle)",
                    marginBottom: "1rem"
                  }}
                >
                  {service.technologies.map((tech) => (
                    <span key={tech} className="tag-chip tag-chip-accent">
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={buildWhatsAppUrl(
                    `Olá Gabriel, tenho interesse em contratar o serviço de ${service.title}. Poderíamos conversar?`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                  style={{ width: "100%" }}
                >
                  <span>Solicitar este serviço</span>
                  <ArrowRight size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="surface-card process-panel">
          <div className="card-kicker">Metodologia de entrega</div>
          <h3 className="card-title" style={{ fontSize: "1.4rem" }}>
            Como funciona o processo de desenvolvimento
          </h3>
          <p className="card-body" style={{ maxWidth: "40rem" }}>
            Um fluxo estruturado e transparente desde o alinhamento da ideia até a entrega em produção com garantia.
          </p>

          <div className="process-grid">
            {workflowSteps.map((step) => (
              <div key={step.number} className="process-step">
                <div className="process-step-num tabular-nums">{step.number}</div>
                <h4 className="process-step-title">{step.title}</h4>
                <p className="card-body" style={{ fontSize: "0.84rem" }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="process-footer">
            <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
              <div className="service-icon-box" style={{ marginBottom: 0, flexShrink: 0 }}>
                <ShieldCheck size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: "0.95rem", color: "var(--text-primary)" }}>
                  Garantia de qualidade & código limpo
                </div>
                <div style={{ fontSize: "0.84rem", color: "var(--text-secondary)" }}>
                  Documentação técnica, segurança de dados e suporte pós-implantação.
                </div>
              </div>
            </div>

            <a
              href={personalInfo.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <span>Conversar sobre meu projeto</span>
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
