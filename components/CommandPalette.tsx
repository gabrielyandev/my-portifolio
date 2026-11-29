"use client";

import { useEffect, useState, useMemo, useRef } from "react";
import {
  Search,
  ArrowRight,
  Sun,
  Moon,
  Download,
  MessageCircle,
  Github,
  Linkedin,
  Layers,
  Code2,
  Briefcase,
  FolderKanban,
  User,
  Sparkles,
  X
} from "lucide-react";
import { personalInfo, projects } from "@/data/portfolioData";

interface CommandItem {
  id: string;
  label: string;
  group: "Navegação" | "Cases" | "Ações rápidas";
  keywords: string;
  icon: React.ReactNode;
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

export default function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const navigateTo = (hash: string) => {
    onClose();
    const target = document.querySelector(hash);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const commands: CommandItem[] = useMemo(
    () => [
      {
        id: "nav-inicio",
        label: "Ir para Início",
        group: "Navegação",
        keywords: "home hero topo inicio",
        icon: <Sparkles size={15} />,
        action: () => navigateTo("#inicio")
      },
      {
        id: "nav-projetos",
        label: "Ir para Projetos & Cases",
        group: "Navegação",
        keywords: "projetos cases portfolio trabalhos",
        icon: <FolderKanban size={15} />,
        action: () => navigateTo("#projetos")
      },
      {
        id: "nav-servicos",
        label: "Ir para Serviços & Processo",
        group: "Navegação",
        keywords: "servicos solucoes pwa sistemas landing",
        icon: <Layers size={15} />,
        action: () => navigateTo("#servicos")
      },
      {
        id: "nav-github",
        label: "Ir para Atividade GitHub",
        group: "Navegação",
        keywords: "github commits heatmap repositorios codigo",
        icon: <Github size={15} />,
        action: () => navigateTo("#github")
      },
      {
        id: "nav-sobre",
        label: "Ir para Sobre Mim",
        group: "Navegação",
        keywords: "sobre perfil bio salvador",
        icon: <User size={15} />,
        action: () => navigateTo("#sobre")
      },
      {
        id: "nav-resumo",
        label: "Ir para Experiência & Formação",
        group: "Navegação",
        keywords: "experiencia carreira curriculo formacao ourobras",
        icon: <Briefcase size={15} />,
        action: () => navigateTo("#resumo")
      },
      {
        id: "nav-habilidades",
        label: "Ir para Stack & Habilidades",
        group: "Navegação",
        keywords: "skills stack tecnologias laravel react vue next",
        icon: <Code2 size={15} />,
        action: () => navigateTo("#habilidades")
      },
      {
        id: "nav-contato",
        label: "Ir para Solicitar Proposta",
        group: "Navegação",
        keywords: "contato orcamento contratar whatsapp",
        icon: <MessageCircle size={15} />,
        action: () => navigateTo("#contato")
      },
      ...projects.map((p) => ({
        id: `case-${p.id}`,
        label: `Ver case: ${p.title}`,
        group: "Cases" as const,
        keywords: `${p.title} ${p.subtitle} ${p.tags.join(" ")}`,
        icon: <FolderKanban size={15} />,
        action: () => navigateTo("#projetos")
      })),
      {
        id: "act-theme",
        label: theme === "dark" ? "Alternar para Modo Claro" : "Alternar para Modo Escuro",
        group: "Ações rápidas",
        keywords: "tema claro escuro dark light mode",
        icon: theme === "dark" ? <Sun size={15} /> : <Moon size={15} />,
        action: () => {
          onToggleTheme();
          onClose();
        }
      },
      {
        id: "act-cv",
        label: "Baixar Currículo (PDF)",
        group: "Ações rápidas",
        keywords: "curriculo cv pdf download",
        icon: <Download size={15} />,
        action: () => {
          onClose();
          window.open(personalInfo.cvPath, "_blank", "noopener,noreferrer");
        }
      },
      {
        id: "act-whatsapp",
        label: "Falar no WhatsApp agora",
        group: "Ações rápidas",
        keywords: "whatsapp mensagem orcamento projeto",
        icon: <MessageCircle size={15} />,
        action: () => {
          onClose();
          window.open(personalInfo.whatsapp, "_blank", "noopener,noreferrer");
        }
      },
      {
        id: "act-linkedin",
        label: "Abrir LinkedIn",
        group: "Ações rápidas",
        keywords: "linkedin perfil rede social",
        icon: <Linkedin size={15} />,
        action: () => {
          onClose();
          window.open(personalInfo.linkedin, "_blank", "noopener,noreferrer");
        }
      }
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [theme]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }
    inputRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].action();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose, filtered, selectedIndex]);

  if (!open) return null;

  return (
    <div
      className="cmdk-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Menu de comandos rápidos"
      onClick={onClose}
    >
      <div className="cmdk-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="cmdk-header">
          <Search size={16} color="var(--text-muted)" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar seção, projeto ou ação..."
            className="cmdk-input"
            aria-label="Buscar comando"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar busca"
            className="cmdk-close"
          >
            <X size={15} />
          </button>
        </div>

        <div className="cmdk-list" role="listbox">
          {filtered.length === 0 ? (
            <div className="cmdk-empty">Nenhum comando encontrado para &ldquo;{query}&rdquo;.</div>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className={`cmdk-item ${isSelected ? "is-selected" : ""}`}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={item.action}
                >
                  <span className="cmdk-item-left">
                    <span className="cmdk-item-icon">{item.icon}</span>
                    <span>{item.label}</span>
                  </span>
                  <span className="cmdk-item-right">
                    <span className="cmdk-group-tag">{item.group}</span>
                    <ArrowRight size={13} />
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="cmdk-footer">
          <span>
            <kbd>↑↓</kbd> navegar
          </span>
          <span>
            <kbd>↵</kbd> abrir
          </span>
          <span>
            <kbd>Esc</kbd> fechar
          </span>
        </div>
      </div>
    </div>
  );
}
