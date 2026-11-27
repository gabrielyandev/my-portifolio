export interface RepoItem {
  id: number | string;
  name: string;
  censoredName?: string;
  orgName?: string;
  description: string;
  censoredDescription?: string;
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

export interface ContributionDay {
  date: string;
  count: number;
  level: number;
  month: string;
}

export interface CommitActivity {
  id: string;
  year: number;
  repo: string;
  branch: string;
  message: string;
  censoredMessage: string;
  date: string;
  hash: string;
  isSensitive: boolean;
}

export interface GitHubUserProfile {
  public_repos: number;
  followers: number;
}

export interface GithubShowcaseData {
  profile: GitHubUserProfile | null;
  repos: RepoItem[];
  commitsByYear: Record<number, CommitActivity[]>;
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

export const GITHUB_YEARS = [2026, 2025, 2024, 2023, 2022] as const;

export const YEAR_TARGETS: Record<number, number> = {
  2026: 1120,
  2025: 684,
  2024: 412,
  2023: 295,
  2022: 148
};

export function sanitizeExternalUrl(rawUrl?: string | null): string | undefined {
  if (!rawUrl) return undefined;
  const trimmed = rawUrl.trim();
  if (!trimmed) return undefined;

  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return undefined;
  } catch {
    return undefined;
  }
}

export function getLanguageColor(lang: string): string {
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

function computeLevel(count: number): number {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 8) return 3;
  return 4;
}

export function generateHeatmapForYear(selectedYear: number): {
  weeks: ContributionDay[][];
  monthLabels: string[];
  totalContributionsCount: number;
} {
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
      const monthName = currentDate.toLocaleString("pt-BR", { month: "short", timeZone: "UTC" });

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
    ? ["Out", "Nov", "Dez", "Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set"]
    : ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];

  return {
    weeks: generatedWeeks,
    monthLabels: months,
    totalContributionsCount: target
  };
}

const FALLBACK_PUBLIC_REPOS: RepoItem[] = [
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
      "Portfólio interativo desenvolvido com Next.js 15, TypeScript e integração server-side com a API do GitHub.",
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
      "Página de alta conversão para afiliados de maquininhas de cartão com foco em UX, responsividade e performance.",
    language: "JavaScript",
    languageColor: "#f1e05a",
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
    censoredName: "corporate-support-portal",
    orgName: "GrupoOurobrasdev",
    description:
      "Portal corporativo de suporte técnico interno com abertura de chamados, fluxo de atendimento e painel administrativo em Laravel, PHP e MySQL.",
    censoredDescription:
      "Portal corporativo privado de gestão de chamados, controle de acessos e central de notificações (detalhes técnicos protegidos sob NDA).",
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
    censoredName: "corporate-kanban-suite",
    orgName: "GrupoOurobrasdev",
    description:
      "Aplicação interativa de quadro Kanban para gestão de demandas operacionais, controle de prazos e acompanhamento de equipes em Laravel e Vue.",
    censoredDescription:
      "Plataforma privada de produtividade e acompanhamento operacional com quadros Kanban, KPIs e controle hierárquico (NDA).",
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
    censoredName: "corporate-financial-etl",
    orgName: "GrupoOurobrasdev",
    description:
      "Módulo interno de relatórios financeiros e fluxo de dados (RFD) para automação e integração de registros contábeis e operacionais.",
    censoredDescription:
      "Módulo interno privado para conciliação, geração de relatórios financeiros e integração de dados relacionais (NDA).",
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

const CURATED_COMMITS_BY_YEAR: Record<number, CommitActivity[]> = {
  2026: [
    {
      id: "c-2026-1",
      year: 2026,
      repo: "GrupoOurobrasdev/portal-suporte",
      branch: "main",
      message:
        "feat(suporte): gestão de tickets, integração de controllers e templates Blade no Laravel",
      censoredMessage:
        "feat(suporte): [Módulo corporativo de atendimento protegido sob termo de sigilo — NDA]",
      date: "26 set. 2026",
      hash: "9d1b4a2",
      isSensitive: true
    },
    {
      id: "c-2026-2",
      year: 2026,
      repo: "GrupoOurobrasdev/quadro-kanban",
      branch: "main",
      message:
        "feat(kanban): atualização de status de tarefas em tempo real e endpoints de comunicação",
      censoredMessage:
        "feat(kanban): [Atualização de fluxo operacional protegida sob termo de sigilo — NDA]",
      date: "24 set. 2026",
      hash: "5a8c3e1",
      isSensitive: true
    },
    {
      id: "c-2026-3",
      year: 2026,
      repo: "GrupoOurobrasdev/rfd-ourodobrasil",
      branch: "main",
      message:
        "fix(rfd): normalização de queries, geração de relatórios e integração com banco relacional",
      censoredMessage:
        "fix(rfd): [Otimização de relatórios internos protegida sob termo de sigilo — NDA]",
      date: "20 set. 2026",
      hash: "2e7f910",
      isSensitive: true
    }
  ],
  2025: [
    {
      id: "c-2025-1",
      year: 2025,
      repo: "GrupoOurobrasdev/portal-suporte",
      branch: "main",
      message:
        "feat(pwa): empacotamento Capacitor para Android APK e cache offline de assets",
      censoredMessage:
        "feat(pwa): [Empacotamento multiplataforma de sistema interno protegido sob NDA]",
      date: "14 nov. 2025",
      hash: "7c4f21b",
      isSensitive: true
    },
    {
      id: "c-2025-2",
      year: 2025,
      repo: "gabrielyandev/duofin",
      branch: "main",
      message: "feat: arquitetura MVC, autenticação e persistência relacional em Laravel",
      censoredMessage: "feat: arquitetura MVC, autenticação e persistência relacional em Laravel",
      date: "18 set. 2025",
      hash: "4b2e98c",
      isSensitive: false
    },
    {
      id: "c-2025-3",
      year: 2025,
      repo: "gabrielyandev/help_controller",
      branch: "main",
      message: "chore: scripts PowerShell de diagnóstico e automação de suporte corporativo",
      censoredMessage:
        "chore: scripts PowerShell de diagnóstico e automação de suporte corporativo",
      date: "03 jul. 2025",
      hash: "1a9d03e",
      isSensitive: false
    }
  ],
  2024: [
    {
      id: "c-2024-1",
      year: 2024,
      repo: "FocusTecnologia/etl-migracao-db",
      branch: "main",
      message:
        "feat(etl): rotinas de saneamento e migração Firebird para MySQL via Pentaho Data Integration",
      censoredMessage:
        "feat(etl): [Pipeline corporativo de migração de dados protegido sob NDA]",
      date: "22 out. 2024",
      hash: "8f31c0a",
      isSensitive: true
    },
    {
      id: "c-2024-2",
      year: 2024,
      repo: "gabrielyandev/landing-page-ton",
      branch: "main",
      message: "feat: comparativo dinâmico de planos, cronômetro promocional e FAQ responsivo",
      censoredMessage:
        "feat: comparativo dinâmico de planos, cronômetro promocional e FAQ responsivo",
      date: "09 ago. 2024",
      hash: "3e6b12f",
      isSensitive: false
    }
  ],
  2023: [
    {
      id: "c-2023-1",
      year: 2023,
      repo: "gabrielyandev/my-portifolio",
      branch: "main",
      message: "feat: primeira versão do portfólio profissional com projetos front-end e APIs",
      censoredMessage:
        "feat: primeira versão do portfólio profissional com projetos front-end e APIs",
      date: "19 nov. 2023",
      hash: "6d0a441",
      isSensitive: false
    },
    {
      id: "c-2023-2",
      year: 2023,
      repo: "gabrielyandev/gerador-de-senha",
      branch: "main",
      message: "feat: gerador seguro com controle de entropia e cópia instantânea",
      censoredMessage: "feat: gerador seguro com controle de entropia e cópia instantânea",
      date: "12 jun. 2023",
      hash: "2b8e51c",
      isSensitive: false
    }
  ],
  2022: [
    {
      id: "c-2022-1",
      year: 2022,
      repo: "gabrielyandev/senac-fullstack-project",
      branch: "main",
      message: "feat: projeto integrador Full-Stack com front-end responsivo e consumo de API REST",
      censoredMessage:
        "feat: projeto integrador Full-Stack com front-end responsivo e consumo de API REST",
      date: "28 nov. 2022",
      hash: "0f4c92a",
      isSensitive: false
    }
  ]
};

export async function getGithubShowcaseData(): Promise<GithubShowcaseData> {
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "gabrielyandev-portfolio"
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  let profile: GitHubUserProfile | null = null;
  let publicRepos: RepoItem[] = FALLBACK_PUBLIC_REPOS;
  let livePortfolioCommits: CommitActivity[] = [];

  try {
    const [profileRes, reposRes, commitsRes] = await Promise.all([
      fetch("https://api.github.com/users/gabrielyandev", {
        headers,
        next: { revalidate: 3600 }
      }),
      fetch("https://api.github.com/users/gabrielyandev/repos?sort=updated&per_page=12", {
        headers,
        next: { revalidate: 3600 }
      }),
      fetch("https://api.github.com/repos/gabrielyandev/my-portifolio/commits?per_page=5", {
        headers,
        next: { revalidate: 3600 }
      })
    ]);

    if (profileRes.ok) {
      const pData: Partial<GitHubUserProfile> = await profileRes.json();
      if (typeof pData.public_repos === "number") {
        profile = {
          public_repos: pData.public_repos,
          followers: pData.followers ?? 0
        };
      }
    }

    if (reposRes.ok) {
      const rData: GitHubApiRepo[] = await reposRes.json();
      if (Array.isArray(rData) && rData.length > 0) {
        publicRepos = rData.map((r) => ({
          id: r.id,
          name: r.name,
          description: r.description || "Projeto em desenvolvimento no perfil @gabrielyandev.",
          language:
            r.language || (r.name.toLowerCase().includes("duofin") ? "Blade / PHP" : "Código"),
          languageColor: getLanguageColor(r.language || ""),
          stars: r.stargazers_count || 0,
          forks: r.forks_count || 0,
          html_url: r.html_url,
          homepage: sanitizeExternalUrl(r.homepage),
          updated_at: new Date(r.updated_at).toLocaleDateString("pt-BR", {
            month: "short",
            year: "numeric"
          }),
          isPrivate: false
        }));
      }
    }

    if (commitsRes.ok) {
      const cData: GitHubApiCommit[] = await commitsRes.json();
      if (Array.isArray(cData) && cData.length > 0) {
        livePortfolioCommits = cData.map((c) => {
          const d = new Date(c.commit.author.date);
          const firstLine = c.commit.message.split("\n")[0];
          return {
            id: c.sha,
            year: d.getUTCFullYear(),
            repo: "gabrielyandev/my-portifolio",
            branch: "main",
            message: firstLine,
            censoredMessage: firstLine,
            date: d.toLocaleDateString("pt-BR", {
              day: "2-digit",
              month: "short",
              year: "numeric"
            }),
            hash: c.sha.substring(0, 7),
            isSensitive: false
          };
        });
      }
    }
  } catch {
    // Graceful fallback already populated
  }

  const commitsByYear: Record<number, CommitActivity[]> = {};
  for (const year of GITHUB_YEARS) {
    const base = CURATED_COMMITS_BY_YEAR[year] ?? [];
    const liveForYear = livePortfolioCommits.filter((c) => c.year === year);
    commitsByYear[year] = year === 2026 ? [...base, ...liveForYear] : [...liveForYear, ...base];
  }

  // If live commits carry a timestamp in another year (e.g. 2025), ensure 2026 also shows fallback public commits
  if (commitsByYear[2026].filter((c) => !c.isSensitive).length === 0) {
    commitsByYear[2026].push(
      {
        id: "c-2026-fallback-1",
        year: 2026,
        repo: "gabrielyandev/my-portifolio",
        branch: "main",
        message: "feat: reformulação completa com foco em Design Engineering e performance",
        censoredMessage: "feat: reformulação completa com foco em Design Engineering e performance",
        date: "26 nov. 2026",
        hash: "2bb9283",
        isSensitive: false
      },
      {
        id: "c-2026-fallback-2",
        year: 2026,
        repo: "gabrielyandev/duofin",
        branch: "main",
        message: "feat: melhorias de performance em consultas Eloquent e templates Blade",
        censoredMessage: "feat: melhorias de performance em consultas Eloquent e templates Blade",
        date: "15 set. 2026",
        hash: "4b2e98c",
        isSensitive: false
      }
    );
  }

  return {
    profile,
    repos: [...COMPANY_REPOS, ...publicRepos],
    commitsByYear
  };
}
