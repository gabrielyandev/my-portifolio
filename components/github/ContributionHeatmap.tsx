"use client";

import { useMemo, useState } from "react";
import {
  GITHUB_YEARS,
  generateHeatmapForYear,
  type ContributionDay
} from "@/lib/github";

interface ContributionHeatmapProps {
  selectedYear: number;
  onSelectYear: (year: number) => void;
  isCensored: boolean;
}

function getCellColorVar(level: number): string {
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
}

export default function ContributionHeatmap({
  selectedYear,
  onSelectYear,
  isCensored
}: ContributionHeatmapProps) {
  const [activeDay, setActiveDay] = useState<ContributionDay | null>(null);

  const { weeks, monthLabels, totalContributionsCount } = useMemo(
    () => generateHeatmapForYear(selectedYear),
    [selectedYear]
  );

  return (
    <div className="gh-heatmap-layout">
      <div className="gh-heatmap-card">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "0.5rem",
            marginBottom: "0.85rem"
          }}
        >
          <span
            className="tabular-nums"
            style={{ fontSize: "0.86rem", fontWeight: 600, color: "var(--gh-text)" }}
          >
            {totalContributionsCount.toLocaleString("pt-BR")} contribuições{" "}
            {selectedYear === 2026 ? "no último ano" : `em ${selectedYear}`}
          </span>
          <span style={{ fontSize: "0.73rem", color: "var(--gh-text-muted)" }}>
            Consolidado (repositórios públicos + privados)
          </span>
        </div>

        <div className="heatmap-scroll">
          <div className="heatmap-months" aria-hidden="true">
            {monthLabels.map((m, idx) => (
              <span key={`${m}-${idx}`}>{m}</span>
            ))}
          </div>

          <div className="heatmap-grid-row">
            <div className="heatmap-weekdays" aria-hidden="true">
              <span>Seg</span>
              <span>Qua</span>
              <span>Sex</span>
            </div>

            <div className="heatmap-weeks" role="grid" aria-label={`Mapa de contribuições de ${selectedYear}`}>
              {weeks.map((week, wIdx) => (
                <div key={wIdx} className="heatmap-week-col" role="row">
                  {week.map((day) => (
                    <button
                      key={day.date}
                      type="button"
                      className="heatmap-cell"
                      style={{ backgroundColor: getCellColorVar(day.level) }}
                      onMouseEnter={() => setActiveDay(day)}
                      onMouseLeave={() => setActiveDay(null)}
                      onFocus={() => setActiveDay(day)}
                      onBlur={() => setActiveDay(null)}
                      aria-label={`${day.count} contribuições em ${day.date}`}
                      title={`${day.count} contribuições em ${day.date}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="heatmap-footer">
          <a
            href="https://docs.github.com/pt/account-and-profile/setting-up-and-managing-your-github-profile/managing-contribution-settings-on-your-profile/why-are-my-contributions-not-showing-up-on-my-profile"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "var(--gh-text-muted)", textDecoration: "none" }}
          >
            Como o GitHub contabiliza contribuições
          </a>

          <div className="heatmap-legend" aria-label="Escala de intensidade">
            <span>Menos</span>
            {[0, 1, 2, 3, 4].map((lvl) => (
              <span
                key={lvl}
                className="heatmap-legend-swatch"
                style={{
                  backgroundColor: getCellColorVar(lvl),
                  border: lvl === 0 ? "1px solid var(--gh-border)" : "none"
                }}
              />
            ))}
            <span>Mais</span>
          </div>
        </div>

        <div className="heatmap-detail-bar tabular-nums" aria-live="polite">
          {activeDay ? (
            <>
              <strong style={{ color: "var(--gh-cell-4)" }}>{activeDay.count} contribuições</strong>{" "}
              em {activeDay.date}
              {isCensored && activeDay.count > 0 && " — detalhamento corporativo sob NDA"}
            </>
          ) : (
            <span style={{ color: "var(--gh-text-muted)" }}>
              Passe o cursor ou navegue por um dia para inspecionar o volume de contribuições.
            </span>
          )}
        </div>
      </div>

      <div className="gh-years-list" role="tablist" aria-label="Selecionar ano de contribuições">
        {GITHUB_YEARS.map((year) => {
          const isSelected = selectedYear === year;
          return (
            <button
              key={year}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => {
                onSelectYear(year);
                setActiveDay(null);
              }}
              className={`gh-year-btn tabular-nums ${isSelected ? "is-active" : ""}`}
            >
              {year}
            </button>
          );
        })}
      </div>
    </div>
  );
}
