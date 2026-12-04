import { Button } from "@components/ui/Button";
import type { Project } from "@data/projects";
import { useState } from "react";
import { ProjectPreview } from "./ProjectPreview";

interface ProjectCardProps {
  project: Project;
  index: number;
  onInspect: (index: number) => void;
  registerTrigger?: (index: number, el: HTMLButtonElement | null) => void;
}

const MAX_VISIBLE_TAGS = 4;

export function ProjectCard({ project, index, onInspect, registerTrigger }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const indexLabel = String(index + 1).padStart(2, "0");
  const visibleTech = project.tech.slice(0, MAX_VISIBLE_TAGS);
  const overflowCount = Math.max(0, project.tech.length - MAX_VISIBLE_TAGS);
  const hasExternalActions = Boolean(project.repoUrl || project.liveUrl || project.downloadUrl);

  const handlePointerEnter = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setIsHovered(true);
  };

  const handlePointerLeave = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    setIsHovered(false);
  };

  const handleInspect = () => {
    setIsHovered(false);
    onInspect(index);
  };

  return (
    <article
      className="project-card"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      {/* Zone 1: Header Strip */}
      <header className="project-card__zone project-card__header">
        <div className="project-card__meta caps">
          <span className={`status-badge status-badge--${project.status.toLowerCase()}`}>
            <span className="status-badge__dot" aria-hidden="true" />
            {project.status}
          </span>
          <span className="project-year">YEAR: {project.year}</span>
        </div>

        <h3 className="project-card__title">
          <span className="project-card__code">ARCHIVE_{indexLabel}</span>
          <span className="project-card__sep" aria-hidden="true">
            {" // "}
          </span>
          <span className="sr-only">: </span>
          {project.name}
        </h3>
      </header>

      {/* Zone 2: Compact Unified <PREVIEW> Frame */}
      <div className="project-card__zone project-card__preview-zone">
        <ProjectPreview
          variant="card"
          isHovered={isHovered}
          previewImage={project.previewImage}
          previewVideo={project.previewVideo}
          previewAlt={project.previewAlt}
          previewMedia={project.previewMedia}
          projectName={project.name}
          indexLabel={indexLabel}
        />
      </div>

      {/* Zone 3: Role & Clamped Summary */}
      <div className="project-card__zone project-card__body">
        <p className="project-kind caps">
          {project.type} <span aria-hidden="true">{"//"}</span>
          <span className="sr-only">, </span> {project.role}
        </p>
        <p className="project-description project-description--clamped prose">
          {project.description}
        </p>
      </div>

      {/* Zone 4: Tech Stack Strip */}
      <div className="project-card__zone project-card__tech-zone">
        <ul className="project-tech" aria-label={`Primary technologies for ${project.name}`}>
          {visibleTech.map((tech) => (
            <li key={tech} className="tag-terminal">
              {tech}
            </li>
          ))}
          {overflowCount > 0 && (
            <li
              className="tag-terminal tag-terminal--overflow"
              aria-label={`${overflowCount} more technologies in full dossier`}
            >
              +{overflowCount}
            </li>
          )}
        </ul>
      </div>

      {/* Zone 5: Action Footer */}
      <footer className="project-card__zone project-card__footer">
        <button
          ref={(el) => registerTrigger?.(index, el)}
          type="button"
          className="project-card__inspect"
          aria-haspopup="dialog"
          aria-label={`Inspect dossier for ${project.name}`}
          onClick={handleInspect}
        >
          <span className="project-card__inspect-label caps" aria-hidden="true">
            [ <span className="action-arrow">&gt;</span> INSPECT_DOSSIER ]
          </span>
        </button>

        {hasExternalActions && (
          <div className="project-card__links">
            {project.repoUrl && (
              <Button
                variant="secondary"
                className="btn-terminal--compact"
                as="a"
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View source code for ${project.name} (opens in a new tab)`}
                onClick={(e) => e.stopPropagation()}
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
                onClick={(e) => e.stopPropagation()}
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
                onClick={(e) => e.stopPropagation()}
              >
                <span aria-hidden="true">
                  [ <span className="action-arrow">&gt;</span> LAUNCH_DEPLOYMENT ]
                </span>
              </Button>
            )}
          </div>
        )}
      </footer>
    </article>
  );
}
