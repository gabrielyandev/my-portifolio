"use client";

import { useState, useRef, useEffect } from "react";
import { toast } from "sonner";
import {
  Github,
  ExternalLink,
  FolderGit2,
  Users,
  ChevronDown,
  Shield,
  Unlock,
  Check
} from "lucide-react";
import type { GithubShowcaseData } from "@/lib/github";
import ContributionHeatmap from "./ContributionHeatmap";
import ContributionActivity from "./ContributionActivity";
import RepositoryGrid from "./RepositoryGrid";

interface GithubShowcaseClientProps {
  initialData: GithubShowcaseData;
}

export default function GithubShowcaseClient({ initialData }: GithubShowcaseClientProps) {
  const [selectedYear, setSelectedYear] = useState<number>(2026);
  const [isCensored, setIsCensored] = useState<boolean>(true);
  const [showSettings, setShowSettings] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!showSettings) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowSettings(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowSettings(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [showSettings]);

  const toggleConfidentialMode = () => {
    const next = !isCensored;
    setIsCensored(next);
    setShowSettings(false);
    toast(next ? "Modo Confidencial (NDA) ativado" : "Visão expandida ativada", {
      description: next
        ? "Identificadores corporativos privados estão mascarados."
        : "Exibindo nomes e resumos técnicos autorizados dos projetos privados."
    });
  };

  const yearCommits = initialData.commitsByYear[selectedYear] ?? [];

  return (
    <section id="github" className="section">
      <div className="container">
        <div className="gh-header-row">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <div className="section-eyebrow">
              <span className="section-eyebrow-dot" aria-hidden="true" />
              <span>03 / GitHub & Repositórios</span>
            </div>
            <h2 className="section-title">
              Atividade & <span className="text-accent">código aberto</span>
            </h2>
            <p className="section-subtitle">
              Repositórios públicos sincronizados via cache no servidor com o perfil @gabrielyandev e histórico consolidado de entregas públicas e privadas (NDA).
            </p>
          </div>

          <div className="gh-profile-meta">
            <a
              href="https://github.com/gabrielyandev"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <Github size={15} />
              <span>@gabrielyandev</span>
              <ExternalLink size={13} style={{ opacity: 0.65 }} />
            </a>

            {initialData.profile && (
              <div className="gh-stat-pill tabular-nums">
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                  <FolderGit2 size={14} className="text-accent" />
                  <span>{initialData.profile.public_repos} públicos</span>
                </span>
                <span style={{ color: "var(--border-strong)" }} aria-hidden="true">
                  |
                </span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                  <Users size={14} className="text-accent" />
                  <span>{initialData.profile.followers} seguidores</span>
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Contribution Header + Origin-Aware Privacy Dropdown */}
        <div className="gh-toolbar">
          <h3 className="gh-heading tabular-nums">
            Histórico de contribuições ({selectedYear === 2026 ? "último ano" : selectedYear})
          </h3>

          <div ref={dropdownRef} className="gh-dropdown-anchor">
            <button
              type="button"
              onClick={() => setShowSettings((prev) => !prev)}
              aria-expanded={showSettings}
              aria-haspopup="menu"
              className="gh-settings-btn"
            >
              {isCensored ? (
                <Shield size={14} className="text-accent" />
              ) : (
                <Unlock size={14} style={{ color: "var(--text-muted)" }} />
              )}
              <span>Privacidade (NDA)</span>
              <ChevronDown size={14} style={{ opacity: 0.7 }} />
            </button>

            {showSettings && (
              <div role="menu" className="gh-dropdown-menu">
                <div className="gh-dropdown-label">Privacidade & Sigilo (NDA)</div>
                <button
                  type="button"
                  role="menuitemcheckbox"
                  aria-checked={isCensored}
                  onClick={toggleConfidentialMode}
                  className="gh-dropdown-item"
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                    {isCensored ? <Shield size={14} className="text-accent" /> : <Unlock size={14} />}
                    <span>Modo Confidencial (NDA)</span>
                  </span>
                  {isCensored && <Check size={14} style={{ color: "var(--status-green)" }} />}
                </button>
                <div className="gh-dropdown-hint">
                  Mascara nomes, hashes e mensagens de repositórios corporativos sob acordo de confidencialidade.
                </div>
              </div>
            )}
          </div>
        </div>

        <ContributionHeatmap
          selectedYear={selectedYear}
          onSelectYear={setSelectedYear}
          isCensored={isCensored}
        />

        <ContributionActivity
          selectedYear={selectedYear}
          commits={yearCommits}
          isCensored={isCensored}
        />

        <RepositoryGrid repos={initialData.repos} isCensored={isCensored} />
      </div>
    </section>
  );
}
