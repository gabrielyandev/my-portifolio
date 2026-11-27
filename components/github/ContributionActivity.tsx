"use client";

import { FolderGit2, GitBranch, Calendar, Lock } from "lucide-react";
import type { CommitActivity } from "@/lib/github";

interface ContributionActivityProps {
  selectedYear: number;
  commits: CommitActivity[];
  isCensored: boolean;
}

export default function ContributionActivity({
  selectedYear,
  commits,
  isCensored
}: ContributionActivityProps) {
  return (
    <div className="gh-activity-block">
      <div className="gh-org-banner">
        {isCensored ? (
          <Lock size={15} className="text-accent" style={{ flexShrink: 0 }} />
        ) : (
          <FolderGit2 size={16} style={{ color: "var(--gh-cell-4)", flexShrink: 0 }} />
        )}
        <span>
          {isCensored ? (
            <>
              Contribuindo ativamente em <strong>organização corporativa privada (3 repositórios sob NDA)</strong> e repositórios públicos em <strong>@gabrielyandev</strong>.
            </>
          ) : (
            <>
              Contribuindo ativamente na organização <strong>GrupoOurobrasdev</strong> (portal-suporte, quadro-kanban, rfd-ourodobrasil) e repositórios em <strong>@gabrielyandev</strong>.
            </>
          )}
        </span>
      </div>

      <div className="gh-divider-row">
        <span className="tabular-nums">Atividades de {selectedYear}</span>
        <div className="gh-divider-line" />
      </div>

      <div className="gh-commits-list">
        {commits.map((commit) => {
          const shouldCensor = isCensored && commit.isSensitive;
          return (
            <article key={commit.id} className="gh-commit-card">
              <div className="gh-commit-meta">
                <div className="gh-commit-left">
                  <span className={`mono-badge ${shouldCensor ? "mono-badge-accent" : ""}`}>
                    {shouldCensor ? <Lock size={11} /> : <FolderGit2 size={12} />}
                    <span>
                      {shouldCensor ? "repositório-privado // NDA" : commit.repo}
                    </span>
                  </span>

                  <span
                    style={{
                      fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                      fontSize: "0.74rem",
                      color: "var(--text-muted)",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.25rem"
                    }}
                  >
                    <GitBranch size={12} />
                    <span>{commit.branch}</span>
                  </span>
                </div>

                <div className="gh-commit-right tabular-nums">
                  <span
                    style={{
                      fontSize: "0.75rem",
                      color: "var(--text-muted)",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.3rem"
                    }}
                  >
                    <Calendar size={12} />
                    <span>{commit.date}</span>
                  </span>
                  <span className="mono-badge">#{shouldCensor ? "••••••" : commit.hash}</span>
                </div>
              </div>

              <div style={{ fontSize: "0.86rem", lineHeight: 1.5 }}>
                {shouldCensor ? (
                  <span
                    className="redacted-pill"
                    title="Desative o Modo Confidencial em Privacidade (NDA) para ver o resumo autorizado."
                  >
                    {commit.censoredMessage}
                  </span>
                ) : (
                  <span style={{ color: "var(--text-primary)" }}>{commit.message}</span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
