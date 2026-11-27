"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Drawer } from "vaul";
import { Moon, Sun, Menu, MessageCircle, Code2, ArrowUpRight } from "lucide-react";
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

function syncThemeColorMeta(theme: "dark" | "light") {
  const color = theme === "light" ? "#fafafa" : "#09090b";
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    meta.setAttribute("content", color);
  });
}

export default function Navbar() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");
  const progressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const currentAttr = document.documentElement.getAttribute("data-theme") as
      | "dark"
      | "light"
      | null;
    const saved = localStorage.getItem("theme") as "dark" | "light" | null;
    const initial = currentAttr || saved || "dark";
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);
    syncThemeColorMeta(initial);

    let rafId = 0;

    const updateScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      setIsScrolled((prev) => (prev === (y > 16) ? prev : y > 16));

      const docHeight =
        Math.max(document.body.scrollHeight, document.documentElement.scrollHeight) -
        window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }

      if (docHeight > 0 && y >= docHeight - 60) {
        setActiveSection("contato");
      }
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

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
      { rootMargin: "-22% 0px -58% 0px", threshold: [0.05, 0.25, 0.5] }
    );

    sections.forEach((sec) => observer.observe(sec));

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      observer.disconnect();
    };
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("theme", next);
    document.documentElement.setAttribute("data-theme", next);
    syncThemeColorMeta(next);
  };

  return (
    <header className={`site-header ${isScrolled ? "is-scrolled" : ""}`}>
      <nav aria-label="Navegação principal" className="container site-header-inner">
        <Link href="#inicio" className="brand-link">
          <span className="brand-mark" aria-hidden="true">
            <Code2 size={16} />
          </span>
          <span>
            gabrielyan<span className="text-accent">.dev</span>
          </span>
        </Link>

        <div className="desktop-nav">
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

        <div className="header-actions">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Mudar para modo claro" : "Mudar para modo escuro"}
            title={theme === "dark" ? "Modo claro" : "Modo escuro"}
            className="icon-btn"
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <a
            href={personalInfo.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm desktop-only"
          >
            <MessageCircle size={15} />
            <span>Contratar</span>
          </a>

          <Drawer.Root open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
            <Drawer.Trigger asChild>
              <button
                type="button"
                aria-label="Abrir menu de navegação"
                className="icon-btn mobile-only"
              >
                <Menu size={18} />
              </button>
            </Drawer.Trigger>

            <Drawer.Portal>
              <Drawer.Overlay className="vaul-overlay" />
              <Drawer.Content className="vaul-content" aria-describedby={undefined}>
                <div className="vaul-handle" aria-hidden="true" />
                <Drawer.Title
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    color: "var(--text-muted)",
                    padding: "0.25rem 1.25rem 0.5rem"
                  }}
                >
                  Navegação
                </Drawer.Title>

                <div className="vaul-scroll-area">
                  <div className="mobile-nav-list">
                    {navLinks.map((link) => {
                      const isActive = activeSection === link.id;
                      return (
                        <a
                          key={link.id}
                          href={link.href}
                          onClick={() => setIsDrawerOpen(false)}
                          className={`mobile-nav-item ${isActive ? "is-active" : ""}`}
                          aria-current={isActive ? "page" : undefined}
                        >
                          <span>{link.name}</span>
                          <ArrowUpRight size={15} style={{ opacity: 0.5 }} />
                        </a>
                      );
                    })}

                    <a
                      href={personalInfo.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsDrawerOpen(false)}
                      className="btn btn-primary"
                      style={{ marginTop: "0.75rem", width: "100%" }}
                    >
                      <MessageCircle size={16} />
                      <span>Solicitar orçamento no WhatsApp</span>
                    </a>
                  </div>
                </div>
              </Drawer.Content>
            </Drawer.Portal>
          </Drawer.Root>
        </div>
      </nav>

      <div className="scroll-progress-track" aria-hidden="true">
        <div ref={progressRef} className="scroll-progress-fill" />
      </div>
    </header>
  );
}
