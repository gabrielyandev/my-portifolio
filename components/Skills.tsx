"use client";

import { useState } from "react";
import { Code2, Database, Wrench, Server } from "lucide-react";
import { skills, type Skill } from "@/data/portfolioData";
import RevealOnScroll from "./RevealOnScroll";
import { MagicCard } from "@/components/ui/MagicCard";

type CategoryFilter = "all" | Skill["category"];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");

  const categories: {
    id: Skill["category"];
    title: string;
    shortLabel: string;
    icon: React.ReactNode;
    items: Skill[];
  }[] = [
    {
      id: "frontend",
      title: "Front-end & Interface",
      shortLabel: "Front-end",
      icon: <Code2 size={18} color="var(--purple-primary)" />,
      items: skills.filter((s) => s.category === "frontend")
    },
    {
      id: "backend",
      title: "Back-end & APIs",
      shortLabel: "Back-end",
      icon: <Server size={18} color="var(--purple-primary)" />,
      items: skills.filter((s) => s.category === "backend")
    },
    {
      id: "database",
      title: "Bancos de Dados",
      shortLabel: "Dados",
      icon: <Database size={18} color="var(--purple-primary)" />,
      items: skills.filter((s) => s.category === "database")
    },
    {
      id: "tools",
      title: "Mobile, DevOps & Ferramentas",
      shortLabel: "Mobile & DevOps",
      icon: <Wrench size={18} color="var(--purple-primary)" />,
      items: skills.filter((s) => s.category === "tools")
    }
  ];

  const visibleCategories =
    activeCategory === "all"
      ? categories
      : categories.filter((c) => c.id === activeCategory);

  return (
    <section id="habilidades" className="section-py" style={{ position: "relative" }}>
      <div className="container">
        <RevealOnScroll>
          <div
            className="section-header"
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "1.5rem"
            }}
          >
            <div>
              <div className="section-eyebrow">
                <span className="section-tag-dot" />
                <span>06 / DOMÍNIO TÉCNICO</span>
              </div>
              <h2 className="section-title">
                Stack de <span className="text-gradient">alta performance</span>
              </h2>
              <p className="section-subtitle">
                Linguagens, frameworks e bancos consolidados em produção para construir sistemas rápidos e seguros.
              </p>
            </div>

            {/* Interactive Category Filter Tabs */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }} role="tablist" aria-label="Filtrar stack por categoria">
              {[
                { id: "all" as const, label: `Todas (${skills.length})` },
                ...categories.map((c) => ({ id: c.id, label: c.shortLabel }))
              ].map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(tab.id)}
                    className="font-mono"
                    style={{
                      padding: "0.42rem 0.85rem",
                      borderRadius: "8px",
                      fontSize: "0.76rem",
                      fontWeight: 700,
                      cursor: "pointer",
                      border: isActive ? "1px solid transparent" : "1px solid var(--border-color)",
                      background: isActive ? "var(--gradient-main)" : "var(--bg-glass)",
                      color: isActive ? "#ffffff" : "var(--text-secondary)",
                      transition: "background-color 160ms ease, color 160ms ease, border-color 160ms ease"
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={70}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                visibleCategories.length === 1
                  ? "1fr"
                  : "repeat(auto-fit, minmax(min(265px, 100%), 1fr))",
              gap: "1.35rem"
            }}
          >
            {visibleCategories.map((cat) => (
              <MagicCard key={cat.id} style={{ padding: "1.65rem" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "0.75rem",
                    marginBottom: "1.25rem"
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
                    <div
                      style={{
                        padding: "0.52rem",
                        borderRadius: "9px",
                        background: "var(--purple-subtle)",
                        border: "1px solid var(--border-subtle)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      }}
                    >
                      {cat.icon}
                    </div>
                    <h3 style={{ fontSize: "0.98rem", fontWeight: 800, color: "var(--text-primary)" }}>
                      {cat.title}
                    </h3>
                  </div>
                  <span className="font-mono" style={{ fontSize: "0.74rem", color: "var(--text-muted)" }}>
                    {cat.items.length}
                  </span>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  {cat.items.map((skill) => (
                    <div key={skill.name} className="skill-pill">
                      <span style={{ color: "var(--purple-primary)", fontWeight: 700 }}>&bull;</span>
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </MagicCard>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
