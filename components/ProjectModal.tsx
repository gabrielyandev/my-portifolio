"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Drawer } from "vaul";
import {
  X,
  Lock,
  MessageCircle,
  Shield,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { type Project, buildWhatsAppUrl } from "@/data/portfolioData";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isMobile, setIsMobile] = useState(false);
  const reduceMotion = useReducedMotion();

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const images =
    project && project.galleryImages && project.galleryImages.length > 0
      ? project.galleryImages
      : project
        ? [project.image]
        : [];

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setActiveImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }, [images.length]);

  const handleNext = useCallback(() => {
    setDirection(1);
    setActiveImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }, [images.length]);

  const selectIndex = (idx: number) => {
    if (idx === activeImageIndex) return;
    setDirection(idx > activeImageIndex ? 1 : -1);
    setActiveImageIndex(idx);
  };

  useEffect(() => {
    setActiveImageIndex(0);
    setDirection(1);
  }, [project]);

  // Desktop modal keyboard handling, scroll lock, focus trap & focus restoration
  useEffect(() => {
    if (!project || isMobile) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      const container = dialogRef.current;
      if (!container) return;
      const firstFocusable = container.querySelector<HTMLElement>(
        'button, [href], input, textarea, select, [tabindex]:not([tabindex="-1"])'
      );
      firstFocusable?.focus();
    }, 10);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (images.length > 1) {
        if (e.key === "ArrowLeft") handlePrev();
        if (e.key === "ArrowRight") handleNext();
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [project, isMobile, onClose, images.length, handlePrev, handleNext]);

  const renderCaseBody = (activeProject: Project) => (
    <>
      <div className="modal-gallery-stage">
        <AnimatePresence initial={false} mode="popLayout" custom={direction}>
          <motion.div
            key={`${activeProject.id}-${activeImageIndex}`}
            custom={direction}
            variants={{
              enter: (dir: number) => ({
                opacity: 0,
                transform: reduceMotion ? "translateX(0px)" : `translateX(${dir * 28}px)`
              }),
              center: {
                opacity: 1,
                transform: "translateX(0px)"
              },
              exit: (dir: number) => ({
                opacity: 0,
                transform: reduceMotion ? "translateX(0px)" : `translateX(${dir * -28}px)`
              })
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={
              reduceMotion
                ? { duration: 0.16 }
                : { type: "spring", duration: 0.32, bounce: 0 }
            }
            style={{ position: "absolute", inset: 0 }}
          >
            <Image
              src={images[activeImageIndex]}
              alt={`${activeProject.title} — tela ${activeImageIndex + 1}`}
              fill
              sizes="(max-width: 767px) 100vw, 820px"
              style={{ objectFit: "contain" }}
              priority
            />
          </motion.div>
        </AnimatePresence>

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Imagem anterior"
              className="gallery-nav-btn gallery-nav-prev"
              data-vaul-no-drag=""
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Próxima imagem"
              className="gallery-nav-btn gallery-nav-next"
              data-vaul-no-drag=""
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="gallery-thumbs" data-vaul-no-drag="">
          {images.map((img, idx) => (
            <button
              key={img}
              type="button"
              onClick={() => selectIndex(idx)}
              aria-label={`Ver tela ${idx + 1}`}
              aria-pressed={activeImageIndex === idx}
              className={`gallery-thumb-btn ${activeImageIndex === idx ? "is-active" : ""}`}
            >
              <Image src={img} alt={`Miniatura ${idx + 1}`} fill sizes="88px" style={{ objectFit: "cover" }} />
            </button>
          ))}
        </div>
      )}

      <div className="modal-content-body">
        <div className="card-kicker">{activeProject.subtitle}</div>
        <h2
          id="project-modal-title"
          className="section-title"
          style={{ fontSize: "clamp(1.35rem, 2.5vw, 1.75rem)", marginBottom: "0.75rem" }}
        >
          {activeProject.title}
        </h2>

        <p className="card-body" style={{ marginBottom: "1.35rem" }}>
          {activeProject.description}
        </p>

        <div className="case-highlight" style={{ marginTop: 0, marginBottom: "1.35rem" }}>
          <div className="card-kicker" style={{ marginBottom: "0.3rem" }}>
            Diferenciais de engenharia & arquitetura
          </div>
          <p style={{ fontSize: "0.88rem", color: "var(--text-primary)", lineHeight: 1.6 }}>
            {activeProject.diferenciais}
          </p>
        </div>

        <div style={{ marginBottom: "1.5rem" }}>
          <div className="field-label">Tecnologias & arquitetura utilizadas</div>
          <div className="tag-row">
            {activeProject.techStack.map((tech) => (
              <span key={tech} className="tag-chip">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {activeProject.isPrivate && (
          <div className="modal-nda-notice">
            <Shield size={17} className="text-accent" style={{ flexShrink: 0, marginTop: "2px" }} />
            <div>
              <strong style={{ color: "var(--text-primary)" }}>Acesso e código restritos:</strong>{" "}
              Este projeto é uma solução corporativa sob contrato de confidencialidade (NDA). Para demonstração de fluxos ou desenvolvimento de solução similar, entre em contato diretamente.
            </div>
          </div>
        )}

        <div className="modal-footer">
          <button type="button" onClick={onClose} className="btn btn-secondary btn-sm">
            Fechar
          </button>

          <a
            href={buildWhatsAppUrl(
              `Olá Gabriel, vi o case do ${activeProject.title} no seu portfólio e gostaria de um orçamento para uma solução semelhante.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            <MessageCircle size={15} />
            <span>Solicitar solução similar</span>
          </a>
        </div>
      </div>
    </>
  );

  // Mobile native bottom sheet via Vaul
  if (isMobile) {
    return (
      <Drawer.Root
        open={Boolean(project)}
        onOpenChange={(open) => {
          if (!open) onClose();
        }}
      >
        <Drawer.Portal>
          <Drawer.Overlay className="vaul-overlay" />
          <Drawer.Content className="vaul-content" aria-describedby={undefined}>
            <div className="vaul-handle" aria-hidden="true" />
            {project && (
              <>
                <div className="modal-header" style={{ paddingTop: "0.4rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <span className="tag-chip tag-chip-accent">
                      {project.isPrivate && <Lock size={11} />}
                      <span>{project.statusBadge}</span>
                    </span>
                    {images.length > 1 && (
                      <span className="tabular-nums" style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                        {activeImageIndex + 1} / {images.length}
                      </span>
                    )}
                  </div>
                  <Drawer.Title className="skip-to-content">{project.title}</Drawer.Title>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Fechar detalhes do projeto"
                    className="icon-btn"
                    style={{ width: "34px", height: "34px" }}
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="vaul-scroll-area">{renderCaseBody(project)}</div>
              </>
            )}
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>
    );
  }

  // Desktop centered modal with interruptible transitions (enter 220ms, exit 160ms)
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0.14 : 0.2, ease: EASE_OUT }}
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            className="modal-panel"
            initial={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, transform: "scale(0.96)" }
            }
            animate={{
              opacity: 1,
              transform: "scale(1)",
              transition: { duration: reduceMotion ? 0.14 : 0.22, ease: EASE_OUT }
            }}
            exit={
              reduceMotion
                ? { opacity: 0, transition: { duration: 0.12, ease: EASE_OUT } }
                : {
                    opacity: 0,
                    transform: "scale(0.97)",
                    transition: { duration: 0.16, ease: EASE_OUT }
                  }
            }
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
                <span className="tag-chip tag-chip-accent">
                  {project.isPrivate && <Lock size={11} />}
                  <span>{project.statusBadge}</span>
                </span>
                {images.length > 1 && (
                  <span className="tabular-nums" style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                    {activeImageIndex + 1} / {images.length}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar modal"
                className="icon-btn"
                style={{ width: "36px", height: "36px" }}
              >
                <X size={17} />
              </button>
            </div>

            <div className="modal-scroll">{renderCaseBody(project)}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
