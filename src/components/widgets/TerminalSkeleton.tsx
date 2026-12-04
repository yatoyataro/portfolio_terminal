interface TerminalSkeletonProps {
  /** Monospace command/status line typed inside the skeleton, e.g. "LOADING_01_PREVIEW" */
  label: string;
  /** Accessible status text announced by assistive tech while busy */
  ariaLabel?: string;
  /** Visual variant: "frame" fills a media container; "inline" fits a compact pill/badge */
  variant?: "frame" | "inline";
  className?: string;
}

export function TerminalSkeleton({
  label,
  ariaLabel,
  variant = "frame",
  className = "",
}: TerminalSkeletonProps) {
  const stepCount = Math.max(8, Math.min(label.length + 5, 28));

  return (
    <div
      role="status"
      className={["terminal-skeleton", `terminal-skeleton--${variant}`, className]
        .filter(Boolean)
        .join(" ")}
      aria-busy="true"
      aria-label={ariaLabel ?? `${label.replace(/_/g, " ").toLowerCase()} loading`}
    >
      <span className="sr-only">
        {ariaLabel ?? `${label.replace(/_/g, " ").toLowerCase()} loading`}
      </span>
      <div className="terminal-skeleton__inner" aria-hidden="true">
        <div className="terminal-skeleton__cmd">
          <span
            className="terminal-skeleton__typed"
            style={{ "--type-steps": stepCount } as React.CSSProperties}
          >
            &gt; {label}...
          </span>
          <span className="console-cursor terminal-skeleton__cursor" />
        </div>
        {variant === "frame" && (
          <div className="terminal-skeleton__bars">
            <span className="terminal-skeleton__bar terminal-skeleton__bar--wide" />
            <span className="terminal-skeleton__bar terminal-skeleton__bar--mid" />
          </div>
        )}
      </div>
    </div>
  );
}
