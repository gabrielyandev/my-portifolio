"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { Moon, Sun, Menu, X, MessageCircle, Code2, Search } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import CommandPalette from "./CommandPalette";

const navLinks = [
  { name: "Projetos", href: "#projetos", id: "projetos" },
  { name: "Serviços", href: "#servicos", id: "servicos" },
  { name: "GitHub", href: "#github", id: "github" },
  { name: "Sobre", href: "#sobre", id: "sobre" },
  { name: "Experiência", href: "#resumo", id: "resumo" },
  { name: "Stack", href: "#habilidades", id: "habilidades" },
  { name: "Contato", href: "#contato", id: "contato" }
];

export default function Navbar() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCmdOpen, setIsCmdOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("inicio");
  const themeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const currentAttr = document.documentElement.getAttribute("data-theme") as "dark" | "light" | null;
    const saved = localStorage.getItem("theme") as "dark" | "light" | null;
    const initial = currentAttr || saved || "dark";
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);

    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 16);
      const docHeight =
        Math.max(document.body.scrollHeight, document.documentElement.scrollHeight) -
        window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsCmdOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    const sectionIds = ["inicio", ...navLinks.map((l) => l.id)];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-22% 0px -58% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((sec) => observer.observe(sec));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
      observer.disconnect();
    };
  }, []);

  // Circular clip-path View Transition adapted from Magic UI AnimatedThemeToggler
  const toggleTheme = useCallback(() => {
    const next: "dark" | "light" = theme === "dark" ? "light" : "dark";
    const apply = () => {
      setTheme(next);
      localStorage.setItem("theme", next);
      document.documentElement.setAttribute("data-theme", next);
      const color = next === "light" ? "#fafafa" : "#09090b";
      document.querySelectorAll('meta[name="theme-color"]').forEach((m) => {
        m.setAttribute("content", color);
      });
    };

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    if (!doc.startViewTransition || reducedMotion || !themeBtnRef.current) {
      apply();
      return;
    }

    const rect = themeBtnRef.current.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = doc.startViewTransition(apply);
    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${maxRadius}px at ${x}px ${y}px)`
            ]
          },
          {
            duration: 420,
            easing: "cubic-bezier(0.23, 1, 0.32, 1)",
            pseudoElement: "::view-transition-new(root)"
          }
        );
      })
      .catch(() => {
        // Fallback already applied
      });
  }, [theme]);

  return (
    <>
      <nav aria-label="Navegação principal" className="navbar-root">
        <div className={`navbar-shell ${isScrolled || isMenuOpen ? "is-scrolled" : ""}`}>
          {/* Brand */}
          <Link
            href="#inicio"
            style={{
              textDecoration: "none",
              fontSize: "1.08rem",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              display: "flex",
              alignItems: "center",
              gap: "0.55rem"
            }}
          >
            <div
              style={{
                width: "2rem",
                height: "2rem",
                borderRadius: "8px",
                background: "var(--purple-subtle)",
                border: "1px solid var(--border-hover)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--purple-primary)"
              }}
            >
              <Code2 size={15} />
            </div>
            <span style={{ color: "var(--text-primary)", fontWeight: 800 }}>
              gabrielyan<span style={{ color: "var(--purple-primary)" }}>.dev</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="desktop-nav" style={{ alignItems: "center", gap: "0.25rem" }}>
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={`nav-link ${activeSection === link.id ? "is-active" : ""}`}
                aria-current={activeSection === link.id ? "page" : undefined}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right Actions */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.55rem" }}>
            <button
              type="button"
              onClick={() => setIsCmdOpen(true)}
              className="cmdk-trigger desktop-only"
              aria-label="Abrir busca rápida (Ctrl+K)"
            >
              <Search size={13} />
              <span>Buscar</span>
              <kbd>⌘K</kbd>
            </button>

            <button
              ref={themeBtnRef}
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Mudar para Modo Claro" : "Mudar para Modo Escuro"}
              title={theme === "dark" ? "Mudar para Modo Claro" : "Mudar para Modo Escuro"}
              className="icon-btn"
            >
              {theme === "dark" ? (
                <Sun size={16} color="var(--purple-primary)" />
              ) : (
                <Moon size={16} color="var(--purple-primary)" />
              )}
            </button>

            <a
              href={personalInfo.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary btn-sm desktop-only"
            >
              <MessageCircle size={14} />
              <span>Orçamento</span>
            </a>

            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav-drawer"
              className="icon-btn mobile-toggle"
            >
              {isMenuOpen ? <X size={18} color="var(--purple-primary)" /> : <Menu size={18} />}
            </button>
          </div>

          <div
            className="scroll-progress-bar"
            style={{ width: `${scrollProgress}%` }}
            aria-hidden="true"
          />
        </div>

        {/* Mobile Drawer */}
        {isMenuOpen && (
          <div
            id="mobile-nav-drawer"
            style={{
              pointerEvents: "auto",
              maxWidth: "1200px",
              margin: "0.5rem auto 0",
              background: "var(--bg-elevated)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid var(--border-color)",
              borderRadius: "16px",
              padding: "1rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.35rem",
              boxShadow: "0 18px 40px rgba(0, 0, 0, 0.35)"
            }}
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  style={{
                    textDecoration: "none",
                    color: isActive ? "var(--purple-primary)" : "var(--text-primary)",
                    background: isActive ? "var(--purple-subtle)" : "transparent",
                    borderRadius: "8px",
                    fontSize: "0.95rem",
                    fontWeight: 600,
                    padding: "0.6rem 0.85rem"
                  }}
                >
                  {link.name}
                </a>
              );
            })}

            <div style={{ display: "flex", gap: "0.6rem", marginTop: "0.5rem" }}>
              <button
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);
                  setIsCmdOpen(true);
                }}
                className="btn-secondary btn-sm"
                style={{ flex: 1 }}
              >
                <Search size={15} />
                <span>Comandos</span>
              </button>
              <a
                href={personalInfo.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary btn-sm"
                onClick={() => setIsMenuOpen(false)}
                style={{ flex: 1 }}
              >
                <MessageCircle size={15} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </nav>

      <CommandPalette
        open={isCmdOpen}
        onClose={() => setIsCmdOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    </>
  );
}
