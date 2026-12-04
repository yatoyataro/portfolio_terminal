import { profile } from "@data/profile";
import { consoleStore } from "@scripts/consoleStore";
import { useRef, useState } from "react";

type BriefTabId = "overview" | "principles" | "approach";

const BRIEF_TABS: { id: BriefTabId; label: string }[] = [
  { id: "overview", label: "01_OVERVIEW" },
  { id: "principles", label: "02_PRINCIPLES" },
  { id: "approach", label: "03_APPROACH" },
];

export function HomeBriefTabs() {
  const [activeTab, setActiveTab] = useState<BriefTabId>("overview");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const selectTab = (tabId: BriefTabId, shouldFocus = false, idx?: number) => {
    setActiveTab(tabId);
    consoleStore.append(`> DOSSIER_VIEW // ${tabId.toUpperCase()}`, "info");
    if (shouldFocus && typeof idx === "number") {
      const btn = tabRefs.current[idx];
      btn?.focus();
      btn?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const len = BRIEF_TABS.length;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      const next = (idx + 1) % len;
      selectTab(BRIEF_TABS[next].id, true, next);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      const prev = (idx - 1 + len) % len;
      selectTab(BRIEF_TABS[prev].id, true, prev);
    } else if (event.key === "Home") {
      event.preventDefault();
      selectTab(BRIEF_TABS[0].id, true, 0);
    } else if (event.key === "End") {
      event.preventDefault();
      selectTab(BRIEF_TABS[len - 1].id, true, len - 1);
    }
  };

  return (
    <div className="home-brief">
      <div className="cap-tablist home-brief__tabs" role="tablist" aria-label="Operator dossier">
        {BRIEF_TABS.map((tab, idx) => {
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={`brief-tab-${tab.id}`}
              type="button"
              role="tab"
              className="cap-tab"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => selectTab(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        key={activeTab}
        className="home-brief__panel"
        role="tabpanel"
        aria-labelledby={`brief-tab-${activeTab}`}
      >
        {activeTab === "overview" && (
          <div className="home-brief__overview">
            <p className="prose">{profile.brief.overview}</p>
            <div className="home-brief__traits">
              <div>
                <span className="home-brief__trait-k">MINDSET</span>
                <span className="home-brief__trait-v">{profile.brief.mindset}</span>
              </div>
              <div>
                <span className="home-brief__trait-k">COLLABORATION</span>
                <span className="home-brief__trait-v">{profile.brief.collaboration}</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === "principles" && (
          <ol className="numbered-list home-brief__principles">
            {profile.philosophy.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        )}

        {activeTab === "approach" && (
          <div className="home-brief__approach">
            <p className="prose">{profile.brief.approach}</p>
          </div>
        )}
      </div>
    </div>
  );
}
