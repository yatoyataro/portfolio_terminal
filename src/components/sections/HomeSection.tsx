import { Button } from "@components/ui/Button";
import { TerminalBox } from "@components/widgets/TerminalBox";
import { profile } from "@data/profile";
import { projects } from "@data/projects";
import type { ReactNode } from "react";

interface HomeSectionProps {
  /** Optional portrait card (see IdCard.astro). */
  children?: ReactNode;
  /** Interactive dossier tabs rendered inside SYSTEM_BRIEF (slot="brief"). */
  brief?: ReactNode;
}

export function HomeSection({ children, brief }: HomeSectionProps) {
  const archiveCount = String(projects.length).padStart(2, "0");

  return (
    <section id="home" className="section" aria-labelledby="hero-name">
      <div className="hero">
        <div className="hero-eyebrow caps">
          <span className="hero-eyebrow__dot" aria-hidden="true" />
          <span>{profile.brief.eyebrow}</span>
        </div>

        <div className={`hero-grid${children ? "" : " hero-grid--solo"}`}>
          <div className="hero-title">
            <h1 id="hero-name" className="hero-name">
              {profile.name}
            </h1>
            <p className="hero-subtitle caps">{profile.title}</p>
            <p className="hero-pitch">{profile.brief.pitch}</p>
          </div>

          {children && <div className="hero-id">{children}</div>}

          <div className="hero-actions">
            <Button as="a" variant="primary" href="#archive" className="hero-action--tablet-up">
              [ {">"} EXPLORE_ARCHIVE ({archiveCount}) ]
            </Button>
            {profile.resumeFile && (
              <Button
                as="a"
                href={`${import.meta.env.BASE_URL}${profile.resumeFile}`}
                download
                className="hero-action--mobile-primary"
              >
                [ {">"} DOWNLOAD_CV ]
              </Button>
            )}
            <Button as="a" href="#uplink">
              [ {">"} CONTACT ]
            </Button>
            <Button
              as="a"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-action--mobile-only"
            >
              [ {">"} GITHUB ]<span className="sr-only"> (opens in a new tab)</span>
            </Button>
            <Button
              as="a"
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-action--mobile-only"
            >
              [ {">"} LINKEDIN ]<span className="sr-only"> (opens in a new tab)</span>
            </Button>
          </div>
        </div>
      </div>

      <h2 className="sr-only">Profile</h2>

      <TerminalBox title="SYSTEM_BRIEF // OPERATOR_DOSSIER" className="terminal-box--glass">
        {brief}
      </TerminalBox>

      <a href="#archive" className="scroll-dock">
        <span>
          &gt; NEXT_MODULE: <strong className="scroll-dock__accent">01_ARCHIVE</strong> [
          {archiveCount} PROJECTS · HOVER PREVIEWS]
        </span>
        <span className="scroll-dock__cta">
          [ <span className="scroll-dock__chev">v</span> SCROLL_TO_INSPECT ]
        </span>
      </a>
    </section>
  );
}
