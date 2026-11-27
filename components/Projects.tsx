"use client";

import { useState } from "react";
import Image from "next/image";
import { Lock, Eye, MessageCircle, Images } from "lucide-react";
import { projects, type Project, buildWhatsAppUrl } from "@/data/portfolioData";
import ProjectModal from "./ProjectModal";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projetos" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <span className="section-eyebrow-dot" aria-hidden="true" />
            <span>Projetos em destaque & Cases</span>
          </div>
          <h2 className="section-title">
            Soluções reais <span className="text-accent">em produção</span>
          </h2>
          <p className="section-subtitle">
            Aplicações corporativas completas, PWAs empacotados para mobile e páginas de conversão construídas para resolver dores operacionais e comerciais.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => {
            const galleryCount = project.galleryImages?.length || 1;
            return (
              <article key={project.id} className="case-card">
                <button
                  type="button"
                  aria-label={`Abrir detalhes do case ${project.title}`}
                  onClick={() => setSelectedProject(project)}
                  className="case-media-trigger"
                >
                  <Image
                    src={project.image}
                    alt={`Prévia do projeto ${project.title}`}
                    fill
                    sizes="(max-width: 820px) 100vw, 33vw"
                    className="case-media-img"
                  />

                  <div className="case-media-badges">
                    {galleryCount > 1 ? (
                      <span className="media-pill">
                        <Images size={12} />
                        <span>{galleryCount} telas</span>
                      </span>
                    ) : (
                      <span />
                    )}

                    <span className="media-pill">
                      {project.isPrivate && <Lock size={11} />}
                      <span>{project.statusBadge}</span>
                    </span>
                  </div>
                </button>

                <div className="case-body">
                  <div className="card-kicker">{project.subtitle}</div>
                  <h3 className="card-title">{project.title}</h3>
                  <p className="card-body" style={{ fontSize: "0.88rem" }}>
                    {project.description}
                  </p>

                  <div className="case-highlight">
                    <div
                      className="card-kicker"
                      style={{ color: "var(--text-muted)", marginBottom: "0.25rem" }}
                    >
                      Destaque técnico
                    </div>
                    <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                      {project.diferenciais}
                    </p>
                  </div>

                  <div className="tag-row" style={{ marginBottom: "1.15rem" }}>
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag-chip">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="case-actions">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="btn btn-primary btn-sm"
                      style={{ flex: 1 }}
                    >
                      <Eye size={15} />
                      <span>Ver detalhes</span>
                    </button>

                    <a
                      href={buildWhatsAppUrl(
                        `Olá Gabriel, vi o case do ${project.title} e quero um orçamento para minha empresa.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="icon-btn"
                      title="Solicitar projeto semelhante"
                      aria-label={`Solicitar orçamento semelhante a ${project.title}`}
                    >
                      <MessageCircle size={16} />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
