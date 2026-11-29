"use client";

import { useState } from "react";
import Image from "next/image";
import { Lock, Eye, MessageCircle, Sparkles, Images, ArrowUpRight } from "lucide-react";
import { projects, Project, buildWhatsAppUrl } from "@/data/portfolioData";
import ProjectModal from "./ProjectModal";
import RevealOnScroll from "./RevealOnScroll";
import { MagicCard } from "@/components/ui/MagicCard";
import { BorderBeam } from "@/components/ui/BorderBeam";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [featuredProject, ...secondaryProjects] = projects;

  return (
    <section id="projetos" className="section-py" style={{ position: "relative" }}>
      <div className="container">
        <RevealOnScroll>
          <div className="section-header">
            <div className="section-eyebrow">
              <span className="section-tag-dot" />
              <span>01 / PROJETOS EM DESTAQUE</span>
            </div>
            <h2 className="section-title">
              Cases reais em <span className="text-gradient">produção</span>
            </h2>
            <p className="section-subtitle">
              Sistemas corporativos full-stack, PWAs empacotados para Android e páginas focadas em conversão construídos de ponta a ponta.
            </p>
          </div>
        </RevealOnScroll>

        {/* Asymmetric Bento Grid: Featured Case Span + 2 Secondary Cases */}
        <RevealOnScroll delay={70}>
          <div className="projects-bento">
            {/* Featured Spotlight Case (Full Width Span) */}
            {featuredProject && (
              <MagicCard
                className="project-featured-span"
                spotlightSize={420}
                style={{ padding: "clamp(1.25rem, 3vw, 2rem)" }}
              >
                <BorderBeam size={130} duration={11} borderWidth={1.5} />

                <div className="project-featured-inner">
                  {/* Left: Browser Chrome Screenshot Frame */}
                  <div
                    role="button"
                    tabIndex={0}
                    aria-label={`Explorar case ${featuredProject.title}`}
                    onClick={() => setSelectedProject(featuredProject)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedProject(featuredProject);
                      }
                    }}
                    className="browser-frame"
                    style={{ cursor: "pointer" }}
                  >
                    <div className="browser-frame-bar">
                      <div className="browser-dots" aria-hidden="true">
                        <span style={{ background: "#ef4444" }} />
                        <span style={{ background: "#f59e0b" }} />
                        <span style={{ background: "#10b981" }} />
                      </div>
                      <span className="browser-url-pill">case://{featuredProject.id}</span>
                      <Lock size={12} color="#94a3b8" />
                    </div>

                    <div style={{ position: "relative", width: "100%", height: "clamp(220px, 28vw, 320px)" }}>
                      <Image
                        src={featuredProject.image}
                        alt={featuredProject.title}
                        fill
                        style={{
                          objectFit: "cover",
                          objectPosition: "top center",
                          transition: "transform 400ms var(--ease-out)"
                        }}
                        className="project-img-preview"
                      />
                      <div className="project-hover-cue">
                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.45rem",
                            padding: "0.5rem 1rem",
                            borderRadius: "999px",
                            background: "rgba(7, 6, 13, 0.9)",
                            border: "1px solid var(--border-hover)",
                            color: "#ffffff",
                            fontSize: "0.8rem",
                            fontWeight: 700
                          }}
                        >
                          <Eye size={14} color="var(--purple-light)" />
                          <span>Abrir Case Completo</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Structured Case Info */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
                      <span
                        className="font-mono"
                        style={{
                          fontSize: "0.72rem",
                          fontWeight: 700,
                          color: "var(--purple-primary)",
                          background: "var(--purple-subtle)",
                          border: "1px solid var(--border-subtle)",
                          padding: "0.24rem 0.65rem",
                          borderRadius: "999px"
                        }}
                      >
                        CASE PRINCIPAL
                      </span>
                      <span
                        className="font-mono"
                        style={{
                          fontSize: "0.72rem",
                          color: "var(--text-muted)",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "0.3rem"
                        }}
                      >
                        <Lock size={11} />
                        {featuredProject.statusBadge}
                      </span>
                    </div>

                    <div>
                      <div
                        style={{
                          fontSize: "0.8rem",
                          fontWeight: 700,
                          color: "var(--purple-primary)",
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                          marginBottom: "0.3rem"
                        }}
                      >
                        {featuredProject.subtitle}
                      </div>
                      <h3 style={{ fontSize: "clamp(1.5rem, 2.5vw, 1.95rem)", fontWeight: 800, letterSpacing: "-0.025em" }}>
                        {featuredProject.title}
                      </h3>
                    </div>

                    <p style={{ fontSize: "0.94rem", color: "var(--text-secondary)", lineHeight: 1.7 }}>
                      {featuredProject.description}
                    </p>

                    <div
                      style={{
                        padding: "0.8rem 1rem",
                        borderRadius: "10px",
                        background: "var(--purple-subtle)",
                        border: "1px solid var(--border-subtle)",
                        fontSize: "0.84rem",
                        color: "var(--text-secondary)",
                        lineHeight: 1.55
                      }}
                    >
                      <strong style={{ color: "var(--purple-primary)", display: "inline-flex", alignItems: "center", gap: "0.35rem", marginRight: "0.35rem" }}>
                        <Sparkles size={13} /> Diferencial:
                      </strong>
                      {featuredProject.diferenciais}
                    </div>

                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                      {featuredProject.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono"
                          style={{
                            fontSize: "0.73rem",
                            padding: "0.24rem 0.6rem",
                            borderRadius: "6px",
                            background: "var(--bg-glass)",
                            border: "1px solid var(--border-color)",
                            color: "var(--text-secondary)"
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", paddingTop: "0.35rem" }}>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(featuredProject)}
                        className="btn-primary btn-sm"
                      >
                        <Eye size={15} />
                        <span>Explorar Arquitetura & Telas</span>
                      </button>

                      <a
                        href={buildWhatsAppUrl(
                          `Olá Gabriel, vi o case do ${featuredProject.title} e quero um orçamento para minha empresa.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary btn-sm"
                      >
                        <MessageCircle size={15} />
                        <span>Solicitar Similar</span>
                      </a>
                    </div>
                  </div>
                </div>
              </MagicCard>
            )}

            {/* Secondary Bento Case Cards */}
            {secondaryProjects.map((project) => {
              const galleryCount = project.galleryImages?.length || 1;
              return (
                <MagicCard key={project.id} style={{ padding: "1.35rem" }}>
                  <article style={{ display: "flex", flexDirection: "column", height: "100%", gap: "1.15rem" }}>
                    {/* Browser Chrome Thumbnail */}
                    <div
                      role="button"
                      tabIndex={0}
                      aria-label={`Abrir detalhes do projeto ${project.title}`}
                      onClick={() => setSelectedProject(project)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedProject(project);
                        }
                      }}
                      className="browser-frame"
                      style={{ cursor: "pointer" }}
                    >
                      <div className="browser-frame-bar">
                        <div className="browser-dots" aria-hidden="true">
                          <span style={{ background: "#ef4444" }} />
                          <span style={{ background: "#f59e0b" }} />
                          <span style={{ background: "#10b981" }} />
                        </div>
                        <span className="browser-url-pill">case://{project.id}</span>
                        {galleryCount > 1 ? (
                          <span
                            className="font-mono"
                            style={{ fontSize: "0.68rem", color: "#c4b5fd", display: "inline-flex", alignItems: "center", gap: "0.25rem" }}
                          >
                            <Images size={11} /> {galleryCount}
                          </span>
                        ) : (
                          <Lock size={12} color="#94a3b8" />
                        )}
                      </div>

                      <div style={{ position: "relative", width: "100%", height: "215px" }}>
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          style={{
                            objectFit: "cover",
                            objectPosition: "top center",
                            transition: "transform 400ms var(--ease-out)"
                          }}
                          className="project-img-preview"
                        />
                        <div className="project-hover-cue">
                          <span
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "0.4rem",
                              padding: "0.45rem 0.9rem",
                              borderRadius: "999px",
                              background: "rgba(7, 6, 13, 0.9)",
                              border: "1px solid var(--border-hover)",
                              color: "#ffffff",
                              fontSize: "0.78rem",
                              fontWeight: 700
                            }}
                          >
                            <Eye size={13} color="var(--purple-light)" />
                            <span>Ver Detalhes</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Concise Body */}
                    <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: "0.5rem",
                          marginBottom: "0.35rem"
                        }}
                      >
                        <span
                          style={{
                            fontSize: "0.76rem",
                            fontWeight: 700,
                            color: "var(--purple-primary)",
                            textTransform: "uppercase",
                            letterSpacing: "0.05em"
                          }}
                        >
                          {project.subtitle}
                        </span>
                      </div>

                      <h3 style={{ fontSize: "1.35rem", fontWeight: 800, marginBottom: "0.6rem", letterSpacing: "-0.02em" }}>
                        {project.title}
                      </h3>

                      <p
                        style={{
                          fontSize: "0.9rem",
                          color: "var(--text-secondary)",
                          lineHeight: 1.65,
                          marginBottom: "1.1rem",
                          flex: 1
                        }}
                      >
                        {project.description}
                      </p>

                      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "1.25rem" }}>
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono"
                            style={{
                              fontSize: "0.72rem",
                              padding: "0.22rem 0.58rem",
                              borderRadius: "6px",
                              background: "var(--bg-glass)",
                              border: "1px solid var(--border-color)",
                              color: "var(--text-secondary)"
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.65rem",
                          paddingTop: "1rem",
                          borderTop: "1px solid var(--border-color)"
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="btn-primary btn-sm"
                          style={{ flex: 1 }}
                        >
                          <Eye size={15} />
                          <span>Detalhes do Case</span>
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
                        >
                          <span>Orçar</span>
                          <ArrowUpRight size={14} />
                        </a>
                      </div>
                    </div>
                  </article>
                </MagicCard>
              );
            })}
          </div>
        </RevealOnScroll>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
