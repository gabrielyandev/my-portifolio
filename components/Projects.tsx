"use client";

import { useState } from "react";
import Image from "next/image";
import { Lock, Eye, MessageCircle, Sparkles, Images } from "lucide-react";
import { projects, Project, buildWhatsAppUrl } from "@/data/portfolioData";
import ProjectModal from "./ProjectModal";
import RevealOnScroll from "./RevealOnScroll";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projetos" className="section-py" style={{ position: "relative" }}>
      <div className="container">
        <RevealOnScroll>
          <div className="section-header">
            <div className="section-tag">
              <span className="section-tag-dot" />
              <span>PROJETOS EM DESTAQUE & CASES</span>
            </div>
            <h2 className="section-title">
              SOLUÇÕES REAIS <span className="text-gradient">DESENVOLVIDAS</span>
            </h2>
            <p className="section-subtitle">
              Aplicações corporativas completas, PWAs empacotados para mobile e landing pages de conversão construídas para resolver dores operacionais e comerciais.
            </p>
          </div>
        </RevealOnScroll>

        {/* Projects Grid */}
        <RevealOnScroll delay={80}>
          <div className="projects-grid">
            {projects.map((project) => {
              const galleryCount = project.galleryImages?.length || 1;
              return (
                <article
                  key={project.id}
                  className="glass-card"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    overflow: "hidden"
                  }}
                >
                  {/* Image Thumbnail Container */}
                  <div
                    role="button"
                    tabIndex={0}
                    aria-label={`Abrir detalhes do projeto ${project.title}`}
                    style={{
                      position: "relative",
                      width: "100%",
                      height: "230px",
                      background: "#06040b",
                      overflow: "hidden",
                      cursor: "pointer"
                    }}
                    onClick={() => setSelectedProject(project)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedProject(project);
                      }
                    }}
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      style={{
                        objectFit: "cover",
                        objectPosition: "top center",
                        transition: "transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)"
                      }}
                      className="project-img-preview"
                    />
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background: "linear-gradient(180deg, transparent 55%, var(--bg-card) 100%)"
                      }}
                    />

                    {/* Hover Preview Cue */}
                    <div className="project-hover-cue">
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "0.45rem",
                          padding: "0.5rem 1rem",
                          borderRadius: "999px",
                          background: "rgba(9, 7, 20, 0.88)",
                          border: "1px solid var(--purple-primary)",
                          color: "#ffffff",
                          fontSize: "0.8rem",
                          fontWeight: 700
                        }}
                      >
                        <Eye size={14} color="var(--purple-light)" />
                        <span>Explorar Case</span>
                      </span>
                    </div>

                    {/* Multi-image badge */}
                    {galleryCount > 1 && (
                      <div
                        style={{
                          position: "absolute",
                          top: "1rem",
                          left: "1rem",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "0.3rem",
                          padding: "0.28rem 0.65rem",
                          borderRadius: "999px",
                          background: "rgba(9, 7, 20, 0.8)",
                          backdropFilter: "blur(8px)",
                          color: "#ffffff",
                          fontSize: "0.72rem",
                          fontWeight: 700,
                          border: "1px solid var(--border-color)"
                        }}
                      >
                        <Images size={12} color="var(--purple-light)" />
                        <span>{galleryCount} telas</span>
                      </div>
                    )}

                    {/* Status Badge Over Image */}
                    <div
                      style={{
                        position: "absolute",
                        top: "1rem",
                        right: "1rem",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.35rem",
                        padding: "0.3rem 0.75rem",
                        borderRadius: "999px",
                        background: "rgba(9, 7, 20, 0.82)",
                        backdropFilter: "blur(8px)",
                        color: "#ffffff",
                        fontSize: "0.74rem",
                        fontWeight: 700,
                        border: "1px solid var(--border-color)"
                      }}
                    >
                      <Lock size={12} color="var(--purple-light)" />
                      <span>{project.statusBadge}</span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div
                    style={{
                      padding: "1.85rem",
                      display: "flex",
                      flexDirection: "column",
                      flex: 1
                    }}
                  >
                    <div
                      style={{
                        fontSize: "0.78rem",
                        fontWeight: 700,
                        color: "var(--purple-primary)",
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                        marginBottom: "0.4rem"
                      }}
                    >
                      {project.subtitle}
                    </div>

                    <h3
                      style={{
                        fontSize: "1.35rem",
                        fontWeight: 800,
                        marginBottom: "0.75rem",
                        color: "var(--text-primary)"
                      }}
                    >
                      {project.title}
                    </h3>

                    <p
                      style={{
                        fontSize: "0.92rem",
                        color: "var(--text-secondary)",
                        lineHeight: 1.65,
                        marginBottom: "1.25rem",
                        flex: 1
                      }}
                    >
                      {project.description}
                    </p>

                    {/* Differentiators Mini Box */}
                    <div
                      style={{
                        padding: "0.85rem 1rem",
                        borderRadius: "8px",
                        background: "var(--purple-subtle)",
                        border: "1px solid var(--border-color)",
                        marginBottom: "1.5rem"
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.4rem",
                          fontSize: "0.75rem",
                          fontWeight: 700,
                          color: "var(--purple-primary)",
                          textTransform: "uppercase",
                          marginBottom: "0.25rem"
                        }}
                      >
                        <Sparkles size={13} />
                        <span>Destaque & Diferencial</span>
                      </div>
                      <div
                        style={{
                          fontSize: "0.82rem",
                          color: "var(--text-secondary)",
                          lineHeight: 1.45
                        }}
                      >
                        {project.diferenciais}
                      </div>
                    </div>

                    {/* Tech Pills */}
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "0.4rem",
                        marginBottom: "1.5rem"
                      }}
                    >
                      {project.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          style={{
                            fontSize: "0.74rem",
                            fontWeight: 600,
                            padding: "0.25rem 0.65rem",
                            borderRadius: "6px",
                            background: "var(--bg-glass)",
                            color: "var(--text-secondary)",
                            border: "1px solid var(--border-color)"
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Card Actions */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.75rem",
                        marginTop: "auto",
                        paddingTop: "1.25rem",
                        borderTop: "1px solid var(--border-color)"
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="btn-primary btn-sm"
                        style={{ flex: 1, cursor: "pointer" }}
                      >
                        <Eye size={16} />
                        <span>Ver Detalhes do Case</span>
                      </button>

                      <a
                        href={buildWhatsAppUrl(
                          `Olá Gabriel, vi o case do ${project.title} e quero um orçamento para minha empresa.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary btn-sm"
                        title="Solicitar projeto semelhante"
                        aria-label={`Solicitar orçamento semelhante a ${project.title}`}
                        style={{ padding: "0.55rem 0.85rem" }}
                      >
                        <MessageCircle size={17} />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </RevealOnScroll>
      </div>

      {/* Case Study Modal for Private Projects */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
