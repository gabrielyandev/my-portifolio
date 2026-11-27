"use client";

import { useState } from "react";
import {
  Terminal,
  FolderGit2,
  Lock,
  Star,
  GitFork,
  MessageCircle,
  Github,
  ExternalLink,
  Clock
} from "lucide-react";
import type { RepoItem } from "@/lib/github";
import { buildWhatsAppUrl } from "@/data/portfolioData";

interface RepositoryGridProps {
  repos: RepoItem[];
  isCensored: boolean;
}

const FILTERS = [
  "Todos",
  "Corporativos",
  "PHP & Laravel",
  "TypeScript & React",
  "JavaScript",
  "PowerShell & TI"
] as const;

export default function RepositoryGrid({ repos, isCensored }: RepositoryGridProps) {
  const [activeFilter, setActiveFilter] = useState<(typeof FILTERS)[number]>("Todos");

  const filteredRepos = repos.filter((r) => {
    if (activeFilter === "Todos") return true;
    if (activeFilter === "Corporativos") {
      return Boolean(r.isPrivate || r.corporateBadge);
    }
    if (activeFilter === "PHP & Laravel") {
      const lang = r.language.toLowerCase();
      const name = r.name.toLowerCase();
      return (
        lang.includes("php") ||
        lang.includes("blade") ||
        lang.includes("laravel") ||
        name.includes("duofin") ||
        name.includes("portal-suporte") ||
        name.includes("quadro-kanban") ||
        name.includes("rfd-ourodobrasil")
      );
    }
    if (activeFilter === "TypeScript & React") {
      const lang = r.language.toLowerCase();
      const name = r.name.toLowerCase();
      return (
        lang.includes("typescript") ||
        name.includes("portifolio") ||
        name.includes("portfolio") ||
        name.includes("react")
      );
    }
    if (activeFilter === "JavaScript") {
      const lang = r.language.toLowerCase();
      return lang.includes("javascript") || lang.includes("js");
    }
    if (activeFilter === "PowerShell & TI") {
      const lang = r.language.toLowerCase();
      const name = r.name.toLowerCase();
      return lang.includes("powershell") || name.includes("controller");
    }
    return true;
  });

  return (
    <div>
      <div className="repos-toolbar">
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.25rem" }}>
            <Terminal size={18} className="text-accent" />
            <h3 className="card-title" style={{ marginBottom: 0 }}>
              Repositórios & cases técnicos
            </h3>
          </div>
          <p className="card-body" style={{ fontSize: "0.86rem" }}>
            {isCensored
              ? "Projetos abertos em @gabrielyandev e soluções corporativas privadas protegidas por NDA."
              : "Projetos abertos em @gabrielyandev e repositórios corporativos desenvolvidos em @GrupoOurobrasdev."}
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filtrar repositórios por stack">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`filter-pill ${isActive ? "is-active" : ""}`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      {filteredRepos.length === 0 ? (
        <div className="surface-card" style={{ padding: "2rem", textAlign: "center", color: "var(--text-secondary)" }}>
          Nenhum repositório encontrado para o filtro <strong>{activeFilter}</strong>.
        </div>
      ) : (
        <div className="repos-grid">
          {filteredRepos.map((repo) => {
            const maskPrivate = Boolean(repo.isPrivate && isCensored);
            const displayName = maskPrivate && repo.censoredName ? repo.censoredName : repo.name;
            const displayDesc =
              maskPrivate && repo.censoredDescription ? repo.censoredDescription : repo.description;
            const displayOrg = maskPrivate ? "organização-privada" : repo.orgName;
            const displayCorpBadge = maskPrivate ? "Corporativo NDA" : repo.corporateBadge;

            return (
              <article key={repo.id} className="repo-card">
                <div>
                  {(displayOrg || displayCorpBadge) && (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.45rem",
                        marginBottom: "0.45rem",
                        flexWrap: "wrap"
                      }}
                    >
                      {displayOrg && (
                        <span
                          style={{
                            fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                            fontSize: "0.73rem",
                            color: "var(--text-muted)"
                          }}
                        >
                          {displayOrg} /
                        </span>
                      )}
                      {displayCorpBadge && (
                        <span className="repo-corp-badge">{displayCorpBadge}</span>
                      )}
                    </div>
                  )}

                  <div className="repo-head">
                    {repo.isPrivate ? (
                      <span className="repo-title-link">
                        <FolderGit2 size={15} className="text-accent" style={{ flexShrink: 0 }} />
                        <span>{displayName}</span>
                      </span>
                    ) : (
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="repo-title-link"
                      >
                        <FolderGit2 size={15} className="text-accent" style={{ flexShrink: 0 }} />
                        <span>{displayName}</span>
                      </a>
                    )}

                    <span
                      className={`repo-visibility ${repo.isPrivate ? "repo-visibility-private" : ""}`}
                    >
                      {repo.isPrivate && <Lock size={10} />}
                      <span>{repo.isPrivate ? "Privado" : "Público"}</span>
                    </span>
                  </div>

                  <p className="card-body" style={{ fontSize: "0.85rem" }}>
                    {displayDesc}
                  </p>
                </div>

                <div>
                  <div className="repo-meta-row tabular-nums">
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                      <span
                        style={{
                          width: "8px",
                          height: "8px",
                          borderRadius: "50%",
                          backgroundColor: repo.languageColor
                        }}
                        aria-hidden="true"
                      />
                      <span>{repo.language}</span>
                    </span>

                    <span style={{ display: "inline-flex", alignItems: "center", gap: "0.25rem" }}>
                      <Star size={12} />
                      <span>{repo.stars}</span>
                    </span>

                    <span style={{ display: "inline-flex", alignItems: "center", gap: "0.25rem" }}>
                      <GitFork size={12} />
                      <span>{repo.forks}</span>
                    </span>

                    {repo.updated_at && (
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "0.25rem" }}>
                        <Clock size={12} />
                        <span>{repo.updated_at}</span>
                      </span>
                    )}
                  </div>

                  <div className="repo-actions">
                    {repo.isPrivate ? (
                      <a
                        href={buildWhatsAppUrl(
                          `Olá Gabriel, vi o case corporativo ${displayName} no seu portfólio e gostaria de conhecer uma solução semelhante.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary btn-sm"
                        style={{ flex: 1 }}
                      >
                        <MessageCircle size={14} />
                        <span>Solicitar demo (NDA)</span>
                      </a>
                    ) : (
                      <>
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-secondary btn-sm"
                          style={{ flex: 1 }}
                        >
                          <Github size={14} />
                          <span>Código</span>
                        </a>

                        {repo.homepage && (
                          <a
                            href={repo.homepage}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary btn-sm"
                            style={{ flex: 1 }}
                          >
                            <ExternalLink size={14} />
                            <span>Deploy</span>
                          </a>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
