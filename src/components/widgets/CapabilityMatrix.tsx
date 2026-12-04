import { type Capability, type CapabilityTab, capabilities, capabilityTabs } from "@data/skills";
import { consoleStore } from "@scripts/consoleStore";
import { useEffect, useMemo, useRef, useState } from "react";

type TabId = CapabilityTab["id"];

const countForTab = (tabId: TabId): number =>
  tabId === "core"
    ? capabilities.filter((item) => item.core).length
    : capabilities.filter((item) => item.domain === tabId).length;

export function CapabilityMatrix() {
  const [activeTab, setActiveTab] = useState<TabId>("core");
  const [selectedId, setSelectedId] = useState<string>("ts");
  const [scanCycle, setScanCycle] = useState<number>(0);
  const [hasEnteredView, setHasEnteredView] = useState<boolean>(false);
  const matrixRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const visibleCapabilities = useMemo(
    () =>
      activeTab === "core"
        ? capabilities.filter((item) => item.core)
        : capabilities.filter((item) => item.domain === activeTab),
    [activeTab]
  );

  const activeCapability: Capability = useMemo(
    () =>
      visibleCapabilities.find((item) => item.id === selectedId) ??
      visibleCapabilities[0] ??
      capabilities[0],
    [selectedId, visibleCapabilities]
  );

  // Trigger smooth compositor scan reveal when matrix enters the viewport
  useEffect(() => {
    const el = matrixRef.current;
    if (!el || !("IntersectionObserver" in window)) {
      setHasEnteredView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEnteredView(true);
          setScanCycle((c) => c + 1);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -4% 0px", threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const selectTab = (tabId: TabId, shouldFocus = false, index?: number) => {
    setActiveTab(tabId);
    const nextList =
      tabId === "core"
        ? capabilities.filter((item) => item.core)
        : capabilities.filter((item) => item.domain === tabId);
    if (nextList.length > 0 && !nextList.some((item) => item.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
    setHasEnteredView(true);
    setScanCycle((c) => c + 1);
    if (shouldFocus && typeof index === "number") {
      const btn = tabRefs.current[index];
      btn?.focus();
      btn?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  };

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const len = capabilityTabs.length;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      const nextIdx = (idx + 1) % len;
      selectTab(capabilityTabs[nextIdx].id, true, nextIdx);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      const prevIdx = (idx - 1 + len) % len;
      selectTab(capabilityTabs[prevIdx].id, true, prevIdx);
    } else if (event.key === "Home") {
      event.preventDefault();
      selectTab(capabilityTabs[0].id, true, 0);
    } else if (event.key === "End") {
      event.preventDefault();
      selectTab(capabilityTabs[len - 1].id, true, len - 1);
    }
  };

  const handleInspectCapability = (item: Capability) => {
    setSelectedId(item.id);
    consoleStore.append(`> TRACE_VERIFIED // ${item.name} [${item.proofShort}]`, "ok");
  };

  return (
    <div
      ref={matrixRef}
      className={`cap-matrix${hasEnteredView ? " is-entered" : ""}`}
      data-scan-cycle={scanCycle}
    >
      <div className="cap-matrix__meta">
        <span className="cap-matrix__scale">
          FILTER: <span className="cap-matrix__accent">SUBSYSTEM_TABS</span> · CLICK NODE FOR PROOF
        </span>
        <span className="cap-matrix__count">
          VISIBLE: {String(visibleCapabilities.length).padStart(2, "0")} / {capabilities.length}{" "}
          VERIFIED
        </span>
      </div>

      <div className="cap-tablist" role="tablist" aria-label="Engineering capability subsystems">
        {capabilityTabs.map((tab, idx) => {
          const isSelected = activeTab === tab.id;
          const count = String(countForTab(tab.id)).padStart(2, "0");
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={`cap-tab-${tab.id}`}
              type="button"
              role="tab"
              className="cap-tab"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => selectTab(tab.id)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
            >
              <span>{tab.label}</span>
              <span className="cap-tab__count">[{count}]</span>
            </button>
          );
        })}
      </div>

      <div key={`${activeTab}-${scanCycle}`} className="cap-stage is-scanning">
        <div className="cap-scan-rail" aria-hidden="true">
          <div className="cap-scan-rail__beam" />
        </div>

        <div className="cap-grid" role="tabpanel" aria-labelledby={`cap-tab-${activeTab}`}>
          {visibleCapabilities.map((item, idx) => {
            const isSelected = item.id === activeCapability.id;
            const staggerMs = Math.min(idx, 5) * 14;
            return (
              <button
                key={item.id}
                type="button"
                className="cap-card"
                data-tier={item.tier}
                aria-pressed={isSelected}
                style={{ "--stagger": `${staggerMs}ms` } as React.CSSProperties}
                onClick={() => handleInspectCapability(item)}
              >
                <span className="cap-corner cap-corner--tl" aria-hidden="true" />
                <span className="cap-corner cap-corner--tr" aria-hidden="true" />
                <span className="cap-corner cap-corner--bl" aria-hidden="true" />
                <span className="cap-corner cap-corner--br" aria-hidden="true" />

                <div className="cap-card__head">
                  <span className="cap-card__name">{item.name}</span>
                  <span className={`cap-card__tier cap-card__tier--${item.tier}`}>
                    {item.tierLabel}
                  </span>
                </div>

                <div className="pip-meter" aria-hidden="true">
                  <span
                    className="pip-meter__fill"
                    style={{ "--pips": item.tier } as React.CSSProperties}
                  />
                </div>

                <div className="cap-card__proof">
                  <span className="cap-card__refs">
                    PROOF {"//"} {item.proofShort}
                  </span>
                  <span className="cap-card__arrow" aria-hidden="true">
                    [ TRACE -&gt; ]
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="cap-console" aria-live="polite">
        <div className="cap-console__head">
          <span>PROVENANCE_TRACE {"//"} LINKED_ARCHIVE_EVIDENCE</span>
          <span className="cap-console__tier">
            TIER_0{activeCapability.tier} {"//"} {activeCapability.tierLabel}
          </span>
        </div>
        <p className="cap-console__body">
          &gt; NODE: <strong>{activeCapability.name}</strong>{" "}
          <span className="cap-console__proof">[{activeCapability.proofShort}]</span> —{" "}
          {activeCapability.evidence}{" "}
          {activeCapability.archiveHref && (
            <a className="cap-console__jump" href={activeCapability.archiveHref}>
              [ &gt; VIEW_IN_ARCHIVE ]
            </a>
          )}
        </p>
      </div>
    </div>
  );
}
