import { ProjectCard } from "@components/widgets/ProjectCard";
import { ProjectModal } from "@components/widgets/ProjectModal";
import { projects } from "@data/projects";
import { consoleStore } from "@scripts/consoleStore";
import { useCallback, useRef, useState } from "react";

export function ArchiveSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRefs = useRef<Map<number, HTMLButtonElement>>(new Map());

  const registerTrigger = useCallback((index: number, el: HTMLButtonElement | null) => {
    if (el) {
      triggerRefs.current.set(index, el);
    } else {
      triggerRefs.current.delete(index);
    }
  }, []);

  const openProject = useCallback((index: number) => {
    setActiveIndex(index);
    consoleStore.append(`> STAGE_OPENED // ARCHIVE_${String(index + 1).padStart(2, "0")}`, "info");
  }, []);

  const selectProject = useCallback((nextIndex: number) => {
    setActiveIndex(nextIndex);
    consoleStore.append(
      `> STAGE_FOCUSED // ARCHIVE_${String(nextIndex + 1).padStart(2, "0")}`,
      "info"
    );
  }, []);

  const closeModal = useCallback(() => {
    setActiveIndex((current) => {
      if (current !== null) {
        const restoreTarget = triggerRefs.current.get(current);
        requestAnimationFrame(() => {
          restoreTarget?.focus({ preventScroll: true });
        });
      }
      return null;
    });
    consoleStore.append("> STAGE_CLOSED // ARCHIVE_INDEX", "ok");
  }, []);

  return (
    <section id="archive" className="section" aria-labelledby="archive-heading">
      <h2 id="archive-heading" className="section-header">
        {"// 01_ARCHIVE :: DEPLOYED_SYSTEMS_&_INDEX"}
      </h2>

      <div className="project-grid">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            onInspect={openProject}
            registerTrigger={registerTrigger}
          />
        ))}
      </div>

      {activeIndex !== null && (
        <ProjectModal
          projects={projects}
          activeIndex={activeIndex}
          onClose={closeModal}
          onSelectIndex={selectProject}
        />
      )}
    </section>
  );
}
