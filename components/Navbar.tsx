"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Moon, Sun, Menu, X, MessageCircle, Code2 } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";

const navLinks = [
  { name: "Início", href: "#inicio", id: "inicio" },
  { name: "Serviços", href: "#servicos", id: "servicos" },
  { name: "Projetos", href: "#projetos", id: "projetos" },
  { name: "GitHub", href: "#github", id: "github" },
  { name: "Sobre", href: "#sobre", id: "sobre" },
  { name: "Experiência", href: "#resumo", id: "resumo" },
  { name: "Habilidades", href: "#habilidades", id: "habilidades" },
  { name: "Contato", href: "#contato", id: "contato" }
];

export default function Navbar() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("inicio");

  useEffect(() => {
    const currentAttr = document.documentElement.getAttribute("data-theme") as "dark" | "light" | null;
    const saved = localStorage.getItem("theme") as "dark" | "light" | null;
    const initial = currentAttr || saved || "dark";
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);

    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 20);
      const docHeight =
        Math.max(document.body.scrollHeight, document.documentElement.scrollHeight) -
        window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    // Scroll spy for active nav section
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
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
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((sec) => observer.observe(sec));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
      observer.disconnect();
    };
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("theme", next);
    document.documentElement.setAttribute("data-theme", next);
  };

  return (
    <nav
      aria-label="Navegação principal"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: isScrolled || isMenuOpen ? "var(--navbar-bg)" : "transparent",
        backdropFilter: isScrolled || isMenuOpen ? "blur(16px)" : "none",
        WebkitBackdropFilter: isScrolled || isMenuOpen ? "blur(16px)" : "none",
        borderBottom: isScrolled ? "1px solid var(--border-color)" : "1px solid transparent",
        transition: "background 0.3s ease, border-color 0.3s ease"
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "4.75rem"
        }}
      >
        {/* Brand */}
        <Link
          href="#inicio"
          style={{
            textDecoration: "none",
            fontSize: "1.25rem",
            fontWeight: 800,
            letterSpacing: "-0.02em",
            display: "flex",
            alignItems: "center",
            gap: "0.6rem"
          }}
        >
          <div
            style={{
              width: "2.2rem",
              height: "2.2rem",
              borderRadius: "8px",
              background: "var(--purple-subtle)",
              border: "1px solid var(--purple-primary)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--purple-primary)",
              boxShadow: "0 0 12px var(--purple-glow)"
            }}
          >
            <Code2 size={16} />
          </div>
          <span style={{ color: "var(--text-primary)", fontWeight: 800 }}>
            gabrielyan<span style={{ color: "var(--purple-primary)" }}>.dev</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <div
          style={{
            display: "none",
            alignItems: "center",
            gap: "1.65rem"
          }}
          className="desktop-nav"
        >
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

        {/* Right Actions: Theme Toggle + Contact CTA */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Mudar para Modo Claro" : "Mudar para Modo Escuro"}
            title={theme === "dark" ? "Mudar para Modo Claro" : "Mudar para Modo Escuro"}
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border-color)",
              color: "var(--text-primary)",
              borderRadius: "10px",
              width: "2.5rem",
              height: "2.5rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              transition: "all 0.2s ease"
            }}
          >
            {theme === "dark" ? (
              <Sun size={18} color="var(--purple-primary)" />
            ) : (
              <Moon size={18} color="var(--purple-primary)" />
            )}
          </button>

          <a
            href={personalInfo.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary btn-sm desktop-only"
          >
            <MessageCircle size={15} />
            <span>Contratar</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="mobile-toggle"
            style={{
              display: "flex",
              background: "var(--bg-card)",
              border: "1px solid var(--border-color)",
              borderRadius: "8px",
              color: "var(--text-primary)",
              cursor: "pointer",
              padding: "0.5rem"
            }}
          >
            {isMenuOpen ? <X size={20} color="var(--purple-primary)" /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Scroll Progress Indicator */}
      <div
        className="scroll-progress-bar"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div
          id="mobile-nav-drawer"
          style={{
            position: "absolute",
            top: "4.75rem",
            left: 0,
            right: 0,
            background: "var(--bg-card)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            borderBottom: "1px solid var(--border-color)",
            padding: "1.5rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.75rem",
            boxShadow: "0 10px 40px rgba(0,0,0,0.35)"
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
                  fontSize: "1rem",
                  fontWeight: 600,
                  padding: "0.6rem 0.85rem"
                }}
              >
                {link.name}
              </a>
            );
          })}
          <a
            href={personalInfo.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            onClick={() => setIsMenuOpen(false)}
            style={{ marginTop: "0.5rem", width: "100%" }}
          >
            <MessageCircle size={17} />
            <span>Falar no WhatsApp</span>
          </a>
        </div>
      )}
    </nav>
  );
}
