import { Button } from "@components/ui/Button";
import type { Project } from "@data/projects";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { ProjectPreview } from "./ProjectPreview";

interface ProjectModalProps {
  projects: Project[];
  activeIndex: number;
  onClose: () => void;
  onSelectIndex: (nextIndex: number) => void;
}

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(", ");

export function ProjectModal({ projects, activeIndex, onClose, onSelectIndex }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const total = projects.length;
  const project = projects[activeIndex];
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;
  const prevProject = projects[prevIndex];
  const nextProject = projects[nextIndex];
  const indexLabel = String(activeIndex + 1).padStart(2, "0");
  const totalLabel = String(total).padStart(2, "0");

  // Strict background scroll lock + exact scroll position restoration
  useEffect(() => {
    const savedWindowX = window.scrollX;
    const savedWindowY = window.scrollY;
    const html = document.documentElement;
    const body = document.body;
    const appShell = document.querySelector<HTMLElement>(".app-shell");
    const centerStage = document.querySelector<HTMLElement>(".center-stage");
    const leftSidebar = document.querySelector<HTMLElement>(".left-sidebar");
    const savedCenterTop = centerStage?.scrollTop ?? 0;
    const savedLeftTop = leftSidebar?.scrollTop ?? 0;
    const scrollbarWidth = window.innerWidth - html.clientWidth;

    html.classList.add("archive-modal-open");
    body.style.position = "fixed";
    body.style.top = `-${savedWindowY}px`;
    body.style.left = `-${savedWindowX}px`;
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    if (centerStage) {
      centerStage.style.overflow = "hidden";
      centerStage.style.overscrollBehavior = "none";
      centerStage.scrollTop = savedCenterTop;
    }
    if (leftSidebar) {
      leftSidebar.style.overflow = "hidden";
      leftSidebar.scrollTop = savedLeftTop;
    }

    if (appShell) {
      appShell.setAttribute("aria-hidden", "true");
      appShell.inert = true;
    }

    // Block wheel and touch-scroll bleed anywhere outside a scrollable modal body
    const preventBackgroundScroll = (event: WheelEvent | TouchEvent) => {
      const scrollContainer = bodyRef.current;
      const target = event.target as Node | null;
      if (!scrollContainer || !target || !scrollContainer.contains(target)) {
        event.preventDefault();
        return;
      }
      if (scrollContainer.scrollHeight <= scrollContainer.clientHeight) {
        event.preventDefault();
      }
    };

    document.addEventListener("wheel", preventBackgroundScroll, { passive: false });
    document.addEventListener("touchmove", preventBackgroundScroll, { passive: false });

    return () => {
      document.removeEventListener("wheel", preventBackgroundScroll);
      document.removeEventListener("touchmove", preventBackgroundScroll);

      if (appShell) {
        appShell.removeAttribute("aria-hidden");
        appShell.inert = false;
      }

      html.classList.remove("archive-modal-open");
      body.style.position = "";
      body.style.top = "";
      body.style.left = "";
      body.style.right = "";
      body.style.width = "";
      body.style.overflow = "";
      body.style.paddingRight = "";

      if (centerStage) {
        centerStage.style.overflow = "";
        centerStage.style.overscrollBehavior = "";
        centerStage.scrollTop = savedCenterTop;
      }
      if (leftSidebar) {
        leftSidebar.style.overflow = "";
        leftSidebar.scrollTop = savedLeftTop;
      }

      window.scrollTo({ top: savedWindowY, left: savedWindowX, behavior: "instant" });
    };
  }, []);

  // Initial focus placement into the modal header close button
  useEffect(() => {
    closeBtnRef.current?.focus();
  }, []);

  // Reset modal scroll position when cycling between projects
  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll modal body to top whenever activeIndex changes
  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
  }, [activeIndex]);

  // Keyboard shortcuts (Escape, ArrowLeft, ArrowRight) + Tab focus trap
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (
        event.key === "ArrowLeft" &&
        !event.altKey &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.shiftKey
      ) {
        event.preventDefault();
        onSelectIndex(prevIndex);
        return;
      }

      if (
        event.key === "ArrowRight" &&
        !event.altKey &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.shiftKey
      ) {
        event.preventDefault();
        onSelectIndex(nextIndex);
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null || el === document.activeElement);

        if (focusables.length === 0) {
          event.preventDefault();
          dialogRef.current.focus();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextIndex, onClose, onSelectIndex, prevIndex]);

  if (!project || typeof document === "undefined") return null;

  return createPortal(
    <div className="project-modal-backdrop">
      <button
        type="button"
        className="project-modal-backdrop__scrim"
        tabIndex={-1}
        aria-label="Close project dossier"
        onClick={onClose}
      />
      <div
        ref={dialogRef}
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        tabIndex={-1}
      >
        <header className="project-modal__header">
          <div className="project-modal__header-meta caps">
            <span className="project-modal__stage-id">
              STAGE_FOCUS {"//"} ARCHIVE_{indexLabel}
            </span>
            <span className={`status-badge status-badge--${project.status.toLowerCase()}`}>
              <span className="status-badge__dot" aria-hidden="true" />
              {project.status}
            </span>
            <span className="project-year">YEAR: {project.year}</span>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            className="btn-terminal btn-terminal--compact project-modal__close"
            onClick={onClose}
            aria-label={`Close ${project.name} dossier`}
          >
            <span aria-hidden="true">[ ESC / CLOSE ]</span>
          </button>
        </header>

        <div ref={bodyRef} className="project-modal__body">
          <div className="project-modal__title-block">
            <h2 id="project-modal-title" className="project-modal__title">
              {project.name}
            </h2>
            <p className="project-kind caps">
              {project.type} <span aria-hidden="true">{"//"}</span>
              <span className="sr-only">, </span> {project.role}
            </p>
          </div>

          <ProjectPreview
            key={project.id}
            variant="modal"
            previewImage={project.previewImage}
            previewVideo={project.previewVideo}
            previewAlt={project.previewAlt}
            previewMedia={project.previewMedia}
            projectName={project.name}
            indexLabel={indexLabel}
          />

          <div className="project-modal__section">
            <h3 className="project-modal__subhead caps">SYSTEM_OVERVIEW</h3>
            <p className="project-modal__description prose">{project.description}</p>
          </div>

          <div className="project-modal__section">
            <h3 className="project-modal__subhead caps">FEATURES [{project.features.length}]</h3>
            <ul className="timeline-bullets">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>

          {project.engineeringSolutions && project.engineeringSolutions.length > 0 && (
            <div className="project-modal__section">
              <h3 className="project-modal__subhead caps">
                ENGINEERING_SOLUTIONS [{project.engineeringSolutions.length}]
              </h3>
              <ul className="timeline-bullets">
                {project.engineeringSolutions.map((solution) => (
                  <li key={solution}>{solution}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="project-modal__section">
            <h3 className="project-modal__subhead caps">TECH_STACK [{project.tech.length}]</h3>
            <ul className="project-tech" aria-label={`Technologies used in ${project.name}`}>
              {project.tech.map((tech) => (
                <li key={tech} className="tag-terminal">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <footer className="project-modal__footer">
          <div className="project-modal__actions">
            {project.repoUrl && (
              <Button
                variant="secondary"
                className="btn-terminal--compact"
                as="a"
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View source code for ${project.name} (opens in a new tab)`}
              >
                <span aria-hidden="true">
                  [ <span className="action-arrow">&gt;</span> VIEW_SOURCE ]
                </span>
              </Button>
            )}
            {project.downloadUrl && (
              <Button
                variant="primary"
                className="btn-terminal--compact"
                as="a"
                href={project.downloadUrl}
                download
                aria-label={`Download the ${project.name} file`}
              >
                <span aria-hidden="true">
                  [ <span className="action-arrow">&gt;</span> {project.downloadLabel ?? "DOWNLOAD"}{" "}
                  ]
                </span>
              </Button>
            )}
            {project.liveUrl && (
              <Button
                variant="primary"
                className="btn-terminal--compact"
                as="a"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Launch live deployment of ${project.name} (opens in a new tab)`}
              >
                <span aria-hidden="true">
                  [ <span className="action-arrow">&gt;</span> LAUNCH_DEPLOYMENT ]
                </span>
              </Button>
            )}
          </div>

          <nav className="project-modal__nav" aria-label="Project navigation">
            <button
              type="button"
              className="btn-terminal btn-terminal--compact"
              onClick={() => onSelectIndex(prevIndex)}
              aria-label={`Previous project: ${prevProject.name}`}
            >
              <span aria-hidden="true">
                [ <span className="action-arrow action-arrow--prev">&lt;</span> PREV ]
              </span>
            </button>
            <span className="project-modal__counter caps" aria-live="polite">
              {indexLabel} / {totalLabel}
            </span>
            <button
              type="button"
              className="btn-terminal btn-terminal--compact"
              onClick={() => onSelectIndex(nextIndex)}
              aria-label={`Next project: ${nextProject.name}`}
            >
              <span aria-hidden="true">
                [ NEXT <span className="action-arrow">&gt;</span> ]
              </span>
            </button>
          </nav>
        </footer>
      </div>
    </div>,
    document.body
  );
}
