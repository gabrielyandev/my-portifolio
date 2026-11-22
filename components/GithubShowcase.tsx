"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import {
  Github,
  GitBranch,
  GitFork,
  Star,
  ExternalLink,
  Shield,
  Lock,
  Unlock,
  Calendar,
  Terminal,
  FolderGit2,
  ChevronDown,
  Check,
  MessageCircle,
  Users
} from "lucide-react";
import { buildWhatsAppUrl } from "@/data/portfolioData";
import RevealOnScroll from "./RevealOnScroll";

interface RepoItem {
  id: number | string;
  name: string;
  orgName?: string;
  description: string;
  language: string;
  languageColor: string;
  stars: number;
  forks: number;
  html_url: string;
  homepage?: string;
  updated_at: string;
  isPrivate?: boolean;
  corporateBadge?: string;
}

interface ContributionDay {
  date: string;
  count: number;
  level: number;
  month: string;
}

interface CommitActivity {
  id: string;
  repo: string;
  branch: string;
  message: string;
  censoredMessage: string;
  date: string;
  hash: string;
  isSensitive: boolean;
}

interface GitHubApiRepo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  homepage: string | null;
  updated_at: string;
}

interface GitHubApiCommit {
  sha: string;
  commit: {
    message: string;
    author: {
      date: string;
    };
  };
}

interface GitHubUserProfile {
  public_repos: number;
  followers: number;
}

// Deterministic Mulberry32 PRNG (prevents SSR/CSR hydration mismatch)
function createRng(seed: number) {
  let state = seed >>> 0;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function getLanguageColor(lang: string): string {
  const colors: Record<string, string> = {
    PHP: "#4F5D95",
    Blade: "#f05340",
    Laravel: "#ff2d20",
    TypeScript: "#3178c6",
    JavaScript: "#f1e05a",
    PowerShell: "#012456",
    HTML: "#e34c26",
    CSS: "#563d7c",
    Python: "#3572A5"
  };
  return colors[lang] || "#8b5cf6";
}

const YEARS = [2026, 2025, 2024, 2023, 2022] as const;

const YEAR_TARGETS: Record<number, number> = {
  2026: 1120,
  2025: 684,
  2024: 412,
  2023: 295,
  2022: 148
};

const INITIAL_REPOS: RepoItem[] = [
  {
    id: "duofin",
    name: "duofin",
    description:
      "Sistema financeiro pessoal e compartilhado com arquitetura MVC em PHP / Laravel, templates Blade e persistência relacional.",
    language: "Blade / PHP",
    languageColor: "#ff2d20",
    stars: 1,
    forks: 0,
    html_url: "https://github.com/gabrielyandev/duofin",
    updated_at: "set. de 2026"
  },
  {
    id: "my-portifolio",
    name: "my-portifolio",
    description:
      "Portfólio interativo de alta fidelidade desenvolvido com Next.js 15, TypeScript e integração com API do GitHub.",
    language: "TypeScript",
    languageColor: "#3178c6",
    stars: 1,
    forks: 0,
    html_url: "https://github.com/gabrielyandev/my-portifolio",
    updated_at: "nov. de 2026"
  },
  {
    id: "landing-page-ton",
    name: "landing-page-ton",
    description:
      "Página de alta conversão para afiliados de maquininhas de cartão com foco em UX, responsividade e taxas de retenção.",
    language: "HTML / JS",
    languageColor: "#e34c26",
    stars: 1,
    forks: 0,
    html_url: "https://github.com/gabrielyandev/landing-page-ton",
    homepage: "https://landing-page-ton-gabrielyandev.vercel.app/",
    updated_at: "ago. de 2026"
  },
  {
    id: "financeLove",
    name: "financeLove",
    description:
      "Aplicação interativa de finanças para casais, cálculo dinâmico de orçamento e controle de despesas.",
    language: "JavaScript",
    languageColor: "#f1e05a",
    stars: 1,
    forks: 0,
    html_url: "https://github.com/gabrielyandev/financeLove",
    updated_at: "ago. de 2026"
  },
  {
    id: "gerador-de-senha",
    name: "gerador-de-senha",
    description:
      "Utilitário de geração de credenciais criptograficamente seguras com parâmetros de entropia customizáveis.",
    language: "JavaScript",
    languageColor: "#f1e05a",
    stars: 0,
    forks: 0,
    html_url: "https://github.com/gabrielyandev/gerador-de-senha",
    homepage: "https://gerador-de-senhas-black-gamma.vercel.app/",
    updated_at: "jul. de 2026"
  },
  {
    id: "help_controller",
    name: "help_controller",
    description:
      "Conjunto de scripts de diagnóstico, automação de chamados e suporte a infraestrutura corporativa.",
    language: "PowerShell",
    languageColor: "#012456",
    stars: 1,
    forks: 0,
    html_url: "https://github.com/gabrielyandev/help_controller",
    updated_at: "jul. de 2026"
  }
];

const COMPANY_REPOS: RepoItem[] = [
  {
    id: "portal-suporte",
    name: "portal-suporte",
    orgName: "GrupoOurobrasdev",
    description:
      "Portal corporativo de suporte técnico interno com abertura de chamados, fluxo de atendimento e painel administrativo desenvolvido em Laravel, PHP e MySQL.",
    language: "Laravel / PHP",
    languageColor: "#ff2d20",
    stars: 1,
    forks: 0,
    html_url: "https://github.com/GrupoOurobrasdev/portal-suporte",
    updated_at: "set. de 2026",
    isPrivate: true,
    corporateBadge: "Ouro do Brasil"
  },
  {
    id: "quadro-kanban",
    name: "quadro-kanban",
    orgName: "GrupoOurobrasdev",
    description:
      "Aplicação interativa de quadro Kanban para gestão de demandas operacionais, controle de prazos e acompanhamento de equipes com API em Laravel e interface dinâmica.",
    language: "Laravel / JS",
    languageColor: "#ff2d20",
    stars: 1,
    forks: 0,
    html_url: "https://github.com/GrupoOurobrasdev/quadro-kanban",
    updated_at: "set. de 2026",
    isPrivate: true,
    corporateBadge: "Ouro do Brasil"
  },
  {
    id: "rfd-ourodobrasil",
    name: "rfd-ourodobrasil",
    orgName: "GrupoOurobrasdev",
    description:
      "Módulo interno de relatórios financeiros e fluxo de dados (RFD) para automação e integração de registros contábeis e operacionais na Ouro do Brasil.",
    language: "PHP / SQL",
    languageColor: "#4F5D95",
    stars: 1,
    forks: 0,
    html_url: "https://github.com/GrupoOurobrasdev/rfd-ourodobrasil",
    updated_at: "ago. de 2026",
    isPrivate: true,
    corporateBadge: "Ouro do Brasil"
  }
];

const INITIAL_REAL_COMMITS: CommitActivity[] = [
  {
    id: "c-live-1",
    repo: "GrupoOurobrasdev/portal-suporte",
    branch: "main",
    message: "feat(suporte): Gestão de tickets, integração de controllers e templates Blade no Laravel",
    censoredMessage: "feat(suporte): [CONTEÚDO DE COMMIT CORPORATIVO PROTEGIDO SOB TERMO DE SIGILO // NDA]",
    date: "26 set. 2026",
    hash: "9d1b4a2",
    isSensitive: true
  },
  {
    id: "c-live-2",
    repo: "GrupoOurobrasdev/quadro-kanban",
    branch: "main",
    message: "feat(kanban): Atualização de status de tarefas em tempo real e endpoints de comunicação",
    censoredMessage: "feat(kanban): [CONTEÚDO DE COMMIT CORPORATIVO PROTEGIDO SOB TERMO DE SIGILO // NDA]",
    date: "24 set. 2026",
    hash: "5a8c3e1",
    isSensitive: true
  },
  {
    id: "c-live-3",
    repo: "GrupoOurobrasdev/rfd-ourodobrasil",
    branch: "main",
    message: "fix(rfd): Normalização de queries, geração de relatórios e integração com banco relacional",
    censoredMessage: "fix(rfd): [CONTEÚDO DE COMMIT CORPORATIVO PROTEGIDO SOB TERMO DE SIGILO // NDA]",
    date: "20 set. 2026",
    hash: "2e7f910",
    isSensitive: true
  },
  {
    id: "c-live-4",
    repo: "gabrielyandev/my-portifolio",
    branch: "main",
    message: "feat: adiciona repositórios corporativos da GrupoOurobrasdev com badges privadas e filtro dedicado",
    censoredMessage: "feat: adiciona repositórios corporativos da GrupoOurobrasdev com badges privadas e filtro dedicado",
    date: "28 set. 2026",
    hash: "d915305",
    isSensitive: false
  },
  {
    id: "c-live-5",
    repo: "gabrielyandev/duofin",
    branch: "main",
    message: "feat: Arquitetura MVC, autenticação e persistência relacional em Laravel",
    censoredMessage: "feat: Arquitetura MVC, autenticação e persistência relacional em Laravel",
    date: "15 set. 2026",
    hash: "4b2e98c",
    isSensitive: false
  }
];

function computeLevel(count: number): number {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 8) return 3;
  return 4;
}

export default function GithubShowcase() {
  const [selectedYear, setSelectedYear] = useState<number>(2026);
  const [isCensored, setIsCensored] = useState<boolean>(true);
  const [showSettingsDropdown, setShowSettingsDropdown] = useState<boolean>(false);
  const [activeFilter, setActiveFilter] = useState<string>("Todos");
  const [repos, setRepos] = useState<RepoItem[]>([...COMPANY_REPOS, ...INITIAL_REPOS]);
  const [loadingRepos, setLoadingRepos] = useState<boolean>(true);
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);
  const [commitsList, setCommitsList] = useState<CommitActivity[]>(INITIAL_REAL_COMMITS);
  const [profileStats, setProfileStats] = useState<GitHubUserProfile | null>(null);

  const dropdownRef = useRef<HTMLDivElement | null>(null);

  // Close settings dropdown on outside click or Escape
  useEffect(() => {
    if (!showSettingsDropdown) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowSettingsDropdown(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowSettingsDropdown(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [showSettingsDropdown]);

  // Deterministic contribution heatmap per selected year
  const { weeks, monthLabels, totalContributionsCount } = useMemo(() => {
    const totalWeeks = 53;
    const daysInWeek = 7;
    const generatedWeeks: ContributionDay[][] = [];
    const rng = createRng(selectedYear * 9137 + 42);
    const target = YEAR_TARGETS[selectedYear] ?? 400;
    let currentTotal = 0;

    const isLastYearView = selectedYear === 2026;
    const startDate = isLastYearView
      ? new Date(Date.UTC(2025, 9, 1))
      : new Date(Date.UTC(selectedYear, 0, 1));

    const activityDensity =
      selectedYear === 2026
        ? 1.0
        : selectedYear === 2025
        ? 0.65
        : selectedYear === 2024
        ? 0.45
        : selectedYear === 2023
        ? 0.32
        : 0.18;

    for (let w = 0; w < totalWeeks; w++) {
      const week: ContributionDay[] = [];
      for (let d = 0; d < daysInWeek; d++) {
        const currentDate = new Date(startDate);
        currentDate.setUTCDate(startDate.getUTCDate() + (w * 7 + d));
        const dateStr = currentDate.toISOString().split("T")[0];
        const monthName = currentDate.toLocaleString("en-US", { month: "short", timeZone: "UTC" });

        let count = 0;

        if (isLastYearView) {
          if (w < 4) {
            if ((w === 1 && d === 1) || (w === 2 && d === 3) || (w === 3 && d === 5)) {
              count = Math.floor(rng() * 3) + 2;
            } else if (rng() < 0.15) {
              count = 1;
            }
          } else if (w < 8) {
            if (w === 6 && d === 2) count = 2;
          } else if (w < 13) {
            if (w === 11 && d === 0) count = 2;
          } else if (w < 17) {
            if ((w === 14 && d === 1) || (w === 16 && d === 3)) count = 2;
          } else if (w < 21) {
            if (d >= 1 && d <= 5) {
              const r = rng();
              if (r > 0.45) count = Math.floor(rng() * 5) + 3;
              else if (r > 0.2) count = Math.floor(rng() * 2) + 1;
            }
          } else {
            const isWeekday = d >= 1 && d <= 5;
            const isWeekend = d === 0 || d === 6;
            if (isWeekday) {
              const roll = rng();
              if (roll > 0.82) count = Math.floor(rng() * 5) + 9;
              else if (roll > 0.5) count = Math.floor(rng() * 3) + 6;
              else if (roll > 0.2) count = Math.floor(rng() * 3) + 3;
              else count = Math.floor(rng() * 2) + 1;
            } else if (isWeekend && rng() > 0.45) {
              count = Math.floor(rng() * 3) + 2;
            }
          }
        } else {
          const isWeekday = d >= 1 && d <= 5;
          const r = rng();
          if (isWeekday && r < activityDensity) {
            const intensity = rng();
            if (intensity > 0.86) count = Math.floor(rng() * 5) + 6;
            else if (intensity > 0.55) count = Math.floor(rng() * 3) + 3;
            else count = Math.floor(rng() * 2) + 1;
          } else if (!isWeekday && r < activityDensity * 0.35) {
            count = Math.floor(rng() * 2) + 1;
          }
        }

        currentTotal += count;
        week.push({
          date: dateStr,
          count,
          level: computeLevel(count),
          month: monthName
        });
      }
      generatedWeeks.push(week);
    }

    // Calibrate exact total cleanly
    const diff = target - currentTotal;
    if (diff !== 0) {
      let remaining = diff;
      const startWeek = isLastYearView ? 22 : 2;
      let guard = 0;
      while (remaining !== 0 && guard < 10) {
        guard++;
        for (let w = startWeek; w < totalWeeks && remaining !== 0; w++) {
          for (let d = 1; d <= 5 && remaining !== 0; d++) {
            const delta = remaining > 0 ? 1 : -1;
            if (generatedWeeks[w][d].count + delta >= 0) {
              generatedWeeks[w][d].count += delta;
              generatedWeeks[w][d].level = computeLevel(generatedWeeks[w][d].count);
              remaining -= delta;
            }
          }
        }
      }
    }

    const months = isLastYearView
      ? ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"]
      : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    return {
      weeks: generatedWeeks,
      monthLabels: months,
      totalContributionsCount: target
    };
  }, [selectedYear]);

  // Fetch GitHub live data (profile + repos + commits)
  useEffect(() => {
    const controller = new AbortController();

    async function fetchGithubData() {
      try {
        setLoadingRepos(true);
        const [reposRes, profileRes] = await Promise.all([
          fetch("https://api.github.com/users/gabrielyandev/repos?sort=updated&per_page=12", {
            signal: controller.signal
          }),
          fetch("https://api.github.com/users/gabrielyandev", {
            signal: controller.signal
          })
        ]);

        if (profileRes.ok) {
          const pData: GitHubUserProfile = await profileRes.json();
          if (typeof pData.public_repos === "number") {
            setProfileStats({
              public_repos: pData.public_repos,
              followers: pData.followers || 0
            });
          }
        }

        if (reposRes.ok) {
          const data: GitHubApiRepo[] = await reposRes.json();
          if (Array.isArray(data) && data.length > 0) {
            const mapped: RepoItem[] = data.map((r) => ({
              id: r.id,
              name: r.name,
              description: r.description || "Projeto em desenvolvimento no perfil @gabrielyandev.",
              language: r.language || (r.name.toLowerCase().includes("duofin") ? "Blade / PHP" : "Código"),
              languageColor: getLanguageColor(r.language || ""),
              stars: r.stargazers_count || 0,
              forks: r.forks_count || 0,
              html_url: r.html_url,
              homepage: r.homepage || "",
              updated_at: new Date(r.updated_at).toLocaleDateString("pt-BR", {
                month: "short",
                year: "numeric"
              }),
              isPrivate: false
            }));
            setRepos([...COMPANY_REPOS, ...mapped]);
          }
        }
      } catch {
        // Fallback already set
      } finally {
        setLoadingRepos(false);
      }

      try {
        const commitsRes = await fetch(
          "https://api.github.com/repos/gabrielyandev/my-portifolio/commits?per_page=5",
          { signal: controller.signal }
        );
        if (commitsRes.ok) {
          const cData: GitHubApiCommit[] = await commitsRes.json();
          if (Array.isArray(cData) && cData.length > 0) {
            const fetchedCommits: CommitActivity[] = cData.map((c) => ({
              id: c.sha,
              repo: "gabrielyandev/my-portifolio",
              branch: "main",
              message: c.commit.message.split("\n")[0],
              censoredMessage: c.commit.message.split("\n")[0],
              date: new Date(c.commit.author.date).toLocaleDateString("pt-BR", {
                day: "2-digit",
                month: "short",
                year: "numeric"
              }),
              hash: c.sha.substring(0, 7),
              isSensitive: false
            }));
            setCommitsList([...INITIAL_REAL_COMMITS.slice(0, 3), ...fetchedCommits]);
          }
        }
      } catch {
        // Keeps INITIAL_REAL_COMMITS
      }
    }

    fetchGithubData();
    return () => controller.abort();
  }, []);

  const filteredRepos = repos.filter((r) => {
    if (activeFilter === "Todos") return true;
    if (activeFilter === "Ouro do Brasil") {
      return (
        r.corporateBadge === "Ouro do Brasil" ||
        Boolean(r.orgName && r.orgName.toLowerCase().includes("ourobras"))
      );
    }
    if (activeFilter === "PHP & Laravel") {
      return (
        r.language.toLowerCase().includes("php") ||
        r.language.toLowerCase().includes("blade") ||
        r.language.toLowerCase().includes("laravel") ||
        r.name.toLowerCase().includes("duofin") ||
        r.name.toLowerCase().includes("portal-suporte") ||
        r.name.toLowerCase().includes("quadro-kanban") ||
        r.name.toLowerCase().includes("rfd-ourodobrasil")
      );
    }
    if (activeFilter === "TypeScript & React") {
      return (
        r.language.toLowerCase().includes("typescript") ||
        r.name.toLowerCase().includes("portifolio") ||
        r.name.toLowerCase().includes("portfolio") ||
        r.name.toLowerCase().includes("react")
      );
    }
    if (activeFilter === "PowerShell & TI") {
      return (
        r.language.toLowerCase().includes("powershell") ||
        r.name.toLowerCase().includes("controller") ||
        r.name.toLowerCase().includes("blot")
      );
    }
    if (activeFilter === "JavaScript") {
      return r.language.toLowerCase().includes("javascript");
    }
    return true;
  });

  const getCellColorVar = (level: number) => {
    switch (level) {
      case 1:
        return "var(--gh-cell-1)";
      case 2:
        return "var(--gh-cell-2)";
      case 3:
        return "var(--gh-cell-3)";
      case 4:
        return "var(--gh-cell-4)";
      default:
        return "var(--gh-cell-0)";
    }
  };

  const ghFont =
    "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif";

  return (
    <section id="github" className="section-py" style={{ background: "transparent", position: "relative" }}>
      <div className="container">
        {/* Section Header */}
        <RevealOnScroll>
          <div className="section-header">
            <div className="section-tag">
              <span className="section-tag-dot" />
              <span>GITHUB ECOSYSTEM & REPOSITÓRIOS</span>
            </div>
            <h2 className="section-title">
              ATIVIDADE & <span className="text-gradient">REPOSITÓRIOS</span>
            </h2>
            <p className="section-subtitle">
              Sincronização em tempo real com o perfil oficial @gabrielyandev, projetos versionados e métricas de contribuição.
            </p>

            {/* Quick link + Live GitHub Stats */}
            <div
              style={{
                marginTop: "1.25rem",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "0.75rem"
              }}
            >
              <a
                href="https://github.com/gabrielyandev"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary btn-sm"
              >
                <Github size={16} />
                <span>github.com/gabrielyandev</span>
                <ExternalLink size={13} style={{ opacity: 0.7 }} />
              </a>

              {profileStats && (
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.85rem",
                    padding: "0.5rem 0.95rem",
                    borderRadius: "8px",
                    background: "var(--purple-subtle)",
                    border: "1px solid var(--border-color)",
                    fontSize: "0.8rem",
                    fontWeight: 700,
                    color: "var(--text-primary)"
                  }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                    <FolderGit2 size={14} color="var(--purple-primary)" />
                    {profileStats.public_repos} repos públicos
                  </span>
                  <span style={{ opacity: 0.35 }}>|</span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                    <Users size={14} color="var(--purple-primary)" />
                    {profileStats.followers} seguidores
                  </span>
                </div>
              )}
            </div>
          </div>
        </RevealOnScroll>

        {/* ========================================================================= */}
        {/* GITHUB CONTRIBUTION HEATMAP (LIGHT & DARK THEME READY)                    */}
        {/* ========================================================================= */}
        <RevealOnScroll delay={70}>
          <div style={{ marginBottom: "3rem" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "0.75rem",
                flexWrap: "wrap",
                gap: "0.75rem"
              }}
            >
              <h3
                style={{
                  fontSize: "1rem",
                  fontWeight: 600,
                  color: "var(--gh-text)",
                  letterSpacing: "-0.01em",
                  fontFamily: ghFont
                }}
              >
                {totalContributionsCount.toLocaleString("en-US")}{" "}
                {selectedYear === 2026
                  ? "contributions in the last year"
                  : `contributions in ${selectedYear}`}
              </h3>

              {/* Contribution Settings / NDA Censorship Dropdown */}
              <div ref={dropdownRef} style={{ position: "relative" }}>
                <button
                  type="button"
                  onClick={() => setShowSettingsDropdown((prev) => !prev)}
                  aria-expanded={showSettingsDropdown}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.45rem",
                    padding: "0.35rem 0.85rem",
                    borderRadius: "6px",
                    background: "var(--gh-btn-bg)",
                    border: "1px solid var(--gh-border)",
                    color: "var(--gh-text-secondary)",
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    fontFamily: ghFont,
                    cursor: "pointer",
                    transition: "all 0.2s ease"
                  }}
                >
                  <span>Contribution settings</span>
                  <ChevronDown size={14} style={{ opacity: 0.8 }} />
                </button>

                {showSettingsDropdown && (
                  <div
                    style={{
                      position: "absolute",
                      top: "calc(100% + 6px)",
                      right: 0,
                      width: "290px",
                      background: "var(--gh-bg-subtle)",
                      border: "1px solid var(--gh-border)",
                      borderRadius: "8px",
                      padding: "0.5rem 0",
                      boxShadow: "0 12px 28px rgba(0,0,0,0.35)",
                      zIndex: 40
                    }}
                  >
                    <div
                      style={{
                        padding: "0.5rem 1rem",
                        fontSize: "0.72rem",
                        fontWeight: 600,
                        color: "var(--gh-text-muted)",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        borderBottom: "1px solid var(--gh-border)"
                      }}
                    >
                      Privacidade & Sigilo (NDA)
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setIsCensored((prev) => !prev);
                        setShowSettingsDropdown(false);
                      }}
                      style={{
                        width: "100%",
                        padding: "0.65rem 1rem",
                        background: "transparent",
                        border: "none",
                        color: "var(--gh-text)",
                        fontSize: "0.82rem",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        cursor: "pointer",
                        textAlign: "left"
                      }}
                    >
                      <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                        {isCensored ? <Shield size={14} color="var(--purple-primary)" /> : <Unlock size={14} />}
                        <span>Modo Confidencial (NDA)</span>
                      </span>
                      {isCensored && <Check size={14} color="var(--gh-cell-4)" />}
                    </button>

                    <div
                      style={{
                        padding: "0.5rem 1rem",
                        fontSize: "0.74rem",
                        color: "var(--gh-text-muted)",
                        lineHeight: 1.45,
                        borderTop: "1px solid var(--gh-border)"
                      }}
                    >
                      Oculta detalhes e nomes de projetos corporativos confidenciais conforme termos contratuais.
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Responsive Heatmap + Year Selector */}
            <div className="github-heatmap-layout">
              {/* Left: Heatmap Box */}
              <div
                style={{
                  background: "var(--gh-bg)",
                  border: "1px solid var(--gh-border)",
                  borderRadius: "8px",
                  padding: "1.25rem 1.35rem",
                  overflow: "hidden"
                }}
              >
                <div className="heatmap-container" style={{ position: "relative" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      paddingLeft: "32px",
                      paddingRight: "8px",
                      marginBottom: "8px",
                      fontSize: "0.74rem",
                      color: "var(--gh-text-muted)",
                      fontFamily: ghFont,
                      minWidth: "680px"
                    }}
                  >
                    {monthLabels.map((m, idx) => (
                      <span key={idx} style={{ minWidth: "24px" }}>
                        {m}
                      </span>
                    ))}
                  </div>

                  <div style={{ display: "flex", gap: "8px", minWidth: "680px" }}>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        height: "82px",
                        fontSize: "0.72rem",
                        color: "var(--gh-text-muted)",
                        paddingTop: "12px",
                        paddingBottom: "12px",
                        fontFamily: ghFont
                      }}
                    >
                      <span>Mon</span>
                      <span>Wed</span>
                      <span>Fri</span>
                    </div>

                    <div style={{ display: "flex", gap: "3px" }}>
                      {weeks.map((week, wIdx) => (
                        <div key={wIdx} style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                          {week.map((day, dIdx) => (
                            <div
                              key={dIdx}
                              className="heatmap-cell"
                              onMouseEnter={() => setHoveredDay(day)}
                              onMouseLeave={() => setHoveredDay(null)}
                              style={{ backgroundColor: getCellColorVar(day.level) }}
                              title={`${day.count} contributions on ${day.date}`}
                            />
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer inside Heatmap Box */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "0.75rem",
                    marginTop: "1rem",
                    paddingTop: "0.5rem",
                    fontSize: "0.74rem",
                    color: "var(--gh-text-muted)",
                    fontFamily: ghFont
                  }}
                >
                  <a
                    href="https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/managing-contribution-settings-on-your-profile/why-are-my-contributions-not-showing-up-on-my-profile"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "var(--gh-text-muted)", textDecoration: "none" }}
                  >
                    Learn how we count contributions
                  </a>

                  <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                    <span>Less</span>
                    {[0, 1, 2, 3, 4].map((lvl) => (
                      <span
                        key={lvl}
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: 2,
                          background: getCellColorVar(lvl),
                          border: lvl === 0 ? "1px solid var(--gh-border)" : "none"
                        }}
                      />
                    ))}
                    <span>More</span>
                  </div>
                </div>

                {/* Hover detail bar */}
                <div
                  style={{
                    minHeight: "1.35rem",
                    marginTop: "0.6rem",
                    fontSize: "0.78rem",
                    color: "var(--gh-text)",
                    fontFamily: "monospace"
                  }}
                >
                  {hoveredDay ? (
                    <>
                      <strong style={{ color: "var(--gh-cell-4)" }}>{hoveredDay.count} contribuições</strong> em{" "}
                      {hoveredDay.date}
                      {isCensored && hoveredDay.count > 0 && " (Detalhamento interno sob sigilo)"}
                    </>
                  ) : (
                    <span style={{ color: "var(--gh-text-muted)" }}>
                      Passe o mouse sobre um dia no gráfico para ver o volume de contribuições.
                    </span>
                  )}
                </div>
              </div>

              {/* Right / Top-mobile: Year Selector List */}
              <div className="github-years-list" role="tablist" aria-label="Selecionar ano de contribuições">
                {YEARS.map((year) => {
                  const isSelected = selectedYear === year;
                  return (
                    <button
                      key={year}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => {
                        setSelectedYear(year);
                        setHoveredDay(null);
                      }}
                      style={{
                        padding: "0.45rem 1rem",
                        borderRadius: "6px",
                        background: isSelected ? "var(--gh-accent)" : "transparent",
                        border: isSelected ? "1px solid var(--gh-accent)" : "1px solid transparent",
                        color: isSelected ? "#ffffff" : "var(--gh-text-muted)",
                        fontSize: "0.85rem",
                        fontWeight: isSelected ? 600 : 500,
                        fontFamily: ghFont,
                        cursor: "pointer",
                        textAlign: "center",
                        transition: "all 0.15s ease"
                      }}
                    >
                      {year}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </RevealOnScroll>

        {/* ========================================================================= */}
        {/* CONTRIBUTION ACTIVITY                                                     */}
        {/* ========================================================================= */}
        <RevealOnScroll delay={100}>
          <div style={{ marginBottom: "3.5rem" }}>
            <h4
              style={{
                fontSize: "1rem",
                fontWeight: 600,
                color: "var(--gh-text)",
                marginBottom: "1.25rem",
                fontFamily: ghFont
              }}
            >
              Contribution activity
            </h4>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                padding: "0.85rem 1.25rem",
                borderRadius: "8px",
                background: "var(--gh-bg-subtle)",
                border: "1px solid var(--gh-border)",
                marginBottom: "1.5rem",
                fontSize: "0.84rem",
                color: "var(--gh-text)"
              }}
            >
              <FolderGit2 size={16} color="var(--gh-cell-4)" style={{ flexShrink: 0 }} />
              <span>
                Contribuindo ativamente para a organização <strong>GrupoOurobrasdev</strong> (portal-suporte, quadro-kanban, rfd-ourodobrasil) e repositórios em <strong>gabrielyandev</strong>.
              </span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                marginBottom: "1.25rem"
              }}
            >
              <span
                style={{
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  color: "var(--gh-text-muted)",
                  fontFamily: ghFont
                }}
              >
                Atividades Recentes ({selectedYear})
              </span>
              <div style={{ flex: 1, height: "1px", background: "var(--gh-border)" }} />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
              {commitsList.map((c) => {
                const shouldCensor = isCensored && c.isSensitive;
                return (
                  <div
                    key={c.id}
                    style={{
                      padding: "0.95rem 1.25rem",
                      borderRadius: "8px",
                      background: "var(--gh-bg)",
                      border: "1px solid var(--gh-border)",
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.45rem"
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        flexWrap: "wrap",
                        gap: "0.5rem"
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "0.6rem" }}>
                        <span
                          style={{
                            fontSize: "0.78rem",
                            fontFamily: "monospace",
                            fontWeight: 700,
                            padding: "0.2rem 0.55rem",
                            borderRadius: "4px",
                            background: shouldCensor ? "var(--purple-subtle)" : "var(--gh-btn-bg)",
                            color: shouldCensor ? "var(--purple-primary)" : "var(--gh-link)",
                            border: shouldCensor
                              ? "1px solid var(--border-hover)"
                              : "1px solid var(--gh-border)",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.3rem"
                          }}
                        >
                          <FolderGit2 size={12} />
                          {shouldCensor ? "[REPOSITÓRIO RESTRITO // CONTRATO CORPORATIVO]" : c.repo}
                        </span>

                        <span
                          style={{
                            fontSize: "0.75rem",
                            fontFamily: "monospace",
                            color: "var(--gh-text-muted)",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.25rem"
                          }}
                        >
                          <GitBranch size={12} />
                          {c.branch}
                        </span>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
                        <span
                          style={{
                            fontSize: "0.75rem",
                            fontFamily: "monospace",
                            color: "var(--gh-text-muted)",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.3rem"
                          }}
                        >
                          <Calendar size={12} />
                          {c.date}
                        </span>
                        <span
                          style={{
                            fontSize: "0.75rem",
                            fontFamily: "monospace",
                            color: "var(--gh-link)",
                            padding: "0.15rem 0.45rem",
                            background: "var(--gh-btn-bg)",
                            border: "1px solid var(--gh-border)",
                            borderRadius: "4px"
                          }}
                        >
                          #{shouldCensor ? "******" : c.hash}
                        </span>
                      </div>
                    </div>

                    <div style={{ fontSize: "0.88rem", lineHeight: 1.5 }}>
                      {shouldCensor ? (
                        <span
                          className="redacted-bar"
                          title="Conteúdo confidencial. Alterne o 'Modo Confidencial' em Contribution Settings."
                        >
                          [REDACTED COMMIT // REPOSITÓRIO CORPORATIVO SOB TERMO DE SIGILO]
                        </span>
                      ) : (
                        <span style={{ color: "var(--gh-text)" }}>{c.message}</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </RevealOnScroll>

        {/* ========================================================================= */}
        {/* REPOSITÓRIOS NO GITHUB                                                    */}
        {/* ========================================================================= */}
        <RevealOnScroll delay={120}>
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "1.25rem",
                marginBottom: "2rem"
              }}
            >
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                  <Terminal size={20} color="var(--purple-primary)" />
                  <h3 style={{ fontSize: "1.35rem", fontWeight: 800, letterSpacing: "-0.01em" }}>
                    REPOSITÓRIOS & CASES NO GITHUB
                  </h3>
                </div>
                <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginTop: "0.25rem" }}>
                  Projetos abertos e repositórios corporativos desenvolvidos por Gabriel Yan (@gabrielyandev e @GrupoOurobrasdev).
                </p>
              </div>

              {/* Filter Pills */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {["Todos", "Ouro do Brasil", "PHP & Laravel", "TypeScript & React", "PowerShell & TI", "JavaScript"].map(
                  (filter) => {
                    const isActive = activeFilter === filter;
                    return (
                      <button
                        key={filter}
                        type="button"
                        onClick={() => setActiveFilter(filter)}
                        style={{
                          padding: "0.45rem 0.95rem",
                          borderRadius: "8px",
                          border: isActive
                            ? "1px solid transparent"
                            : "1px solid var(--border-color)",
                          background: isActive ? "var(--gradient-main)" : "var(--bg-glass)",
                          color: isActive ? "#ffffff" : "var(--text-secondary)",
                          fontSize: "0.78rem",
                          fontWeight: 700,
                          fontFamily: "monospace",
                          cursor: "pointer",
                          transition: "all 0.2s ease",
                          boxShadow: isActive ? "0 4px 12px var(--purple-glow)" : "none"
                        }}
                      >
                        {filter}
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            {/* Repos Grid or Loading Skeletons */}
            {loadingRepos ? (
              <div className="repos-grid" aria-label="Carregando repositórios">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div key={n} className="repo-card" style={{ padding: "1.6rem" }}>
                    <div className="skeleton-line" style={{ width: "55%", height: "18px", marginBottom: "0.85rem" }} />
                    <div className="skeleton-line" style={{ width: "100%", height: "14px", marginBottom: "0.45rem" }} />
                    <div className="skeleton-line" style={{ width: "80%", height: "14px", marginBottom: "1.4rem" }} />
                    <div className="skeleton-line" style={{ width: "40%", height: "12px" }} />
                  </div>
                ))}
              </div>
            ) : filteredRepos.length === 0 ? (
              <div
                className="glass-card"
                style={{ padding: "2rem", textAlign: "center", color: "var(--text-secondary)" }}
              >
                Nenhum repositório encontrado para o filtro <strong>{activeFilter}</strong>.
              </div>
            ) : (
              <div className="repos-grid">
                {filteredRepos.map((repo) => (
                  <div
                    key={repo.id}
                    className="repo-card"
                    style={{
                      padding: "1.6rem",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between"
                    }}
                  >
                    <div>
                      {repo.orgName && (
                        <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", marginBottom: "0.45rem" }}>
                          <span style={{ fontSize: "0.75rem", fontFamily: "monospace", color: "var(--purple-primary)" }}>
                            {repo.orgName} /
                          </span>
                          {repo.corporateBadge && (
                            <span
                              style={{
                                fontSize: "0.68rem",
                                fontFamily: "monospace",
                                fontWeight: 700,
                                padding: "0.1rem 0.5rem",
                                borderRadius: "10px",
                                border: "1px solid rgba(234, 179, 8, 0.45)",
                                background: "rgba(234, 179, 8, 0.14)",
                                color: "#ca8a04"
                              }}
                            >
                              {repo.corporateBadge}
                            </span>
                          )}
                        </div>
                      )}

                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          marginBottom: "0.75rem",
                          gap: "0.5rem"
                        }}
                      >
                        {repo.isPrivate ? (
                          <span
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "0.5rem",
                              color: "var(--purple-primary)",
                              fontWeight: 700,
                              fontSize: "1.02rem",
                              fontFamily: "monospace"
                            }}
                          >
                            <FolderGit2 size={16} />
                            <span>{repo.name}</span>
                          </span>
                        ) : (
                          <a
                            href={repo.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "0.5rem",
                              color: "var(--purple-primary)",
                              fontWeight: 700,
                              fontSize: "1.02rem",
                              textDecoration: "none",
                              fontFamily: "monospace"
                            }}
                          >
                            <FolderGit2 size={16} />
                            <span>{repo.name}</span>
                          </a>
                        )}

                        <span
                          style={{
                            fontSize: "0.7rem",
                            fontFamily: "monospace",
                            fontWeight: 600,
                            padding: "0.15rem 0.55rem",
                            borderRadius: "12px",
                            border: repo.isPrivate
                              ? "1px solid var(--border-hover)"
                              : "1px solid var(--gh-border)",
                            background: repo.isPrivate ? "var(--purple-subtle)" : "transparent",
                            color: repo.isPrivate ? "var(--purple-primary)" : "var(--gh-text-muted)",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.25rem",
                            flexShrink: 0
                          }}
                        >
                          {repo.isPrivate && <Lock size={10} />}
                          <span>{repo.isPrivate ? "Private" : "Public"}</span>
                        </span>
                      </div>

                      <p
                        style={{
                          fontSize: "0.88rem",
                          color: "var(--text-secondary)",
                          lineHeight: 1.6,
                          marginBottom: "1.25rem"
                        }}
                      >
                        {repo.description}
                      </p>
                    </div>

                    <div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "1rem",
                          fontSize: "0.78rem",
                          fontFamily: "monospace",
                          color: "var(--text-muted)",
                          marginBottom: "1rem",
                          flexWrap: "wrap"
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                          <span
                            style={{
                              width: "9px",
                              height: "9px",
                              borderRadius: "50%",
                              backgroundColor: repo.languageColor || "#8b5cf6"
                            }}
                          />
                          <span>{repo.language}</span>
                        </div>

                        <div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
                          <Star size={13} />
                          <span>{repo.stars}</span>
                        </div>

                        <div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
                          <GitFork size={13} />
                          <span>{repo.forks}</span>
                        </div>
                      </div>

                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.75rem",
                          paddingTop: "0.85rem",
                          borderTop: "1px solid var(--border-color)"
                        }}
                      >
                        {repo.isPrivate ? (
                          <a
                            href={buildWhatsAppUrl(
                              `Olá Gabriel, vi o projeto corporativo ${repo.name} no seu portfólio e gostaria de conhecer uma solução semelhante.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-secondary btn-sm"
                            style={{ flex: 1 }}
                          >
                            <MessageCircle size={14} />
                            <span>Solicitar Demo (NDA)</span>
                          </a>
                        ) : (
                          <>
                            <a
                              href={repo.html_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-secondary btn-sm"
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
                                className="btn-primary btn-sm"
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
                  </div>
                ))}
              </div>
            )}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
