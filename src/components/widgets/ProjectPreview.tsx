import { TerminalSkeleton } from "@components/widgets/TerminalSkeleton";
import type { ProjectPreviewMedia } from "@data/projects";
import { useEffect, useRef, useState } from "react";

interface ProjectPreviewProps {
  previewImage?: string;
  previewVideo?: string;
  previewAlt?: string;
  previewMedia?: ProjectPreviewMedia;
  variant: "card" | "modal";
  isHovered?: boolean;
  projectName: string;
  indexLabel: string;
}

const VIDEO_EXT_RE = /\.(mp4|webm|ogg)(\?.*)?$/i;
const EXTERNAL_URL_RE = /^(https?:|data:|blob:)/i;

const resolveMediaUrl = (url: string): string => {
  if (EXTERNAL_URL_RE.test(url)) return url;
  const base = import.meta.env.BASE_URL;
  const normalizedBase = base.endsWith("/") ? base : `${base}/`;
  return `${normalizedBase}${url.replace(/^\/+/, "")}`;
};

export function ProjectPreview({
  previewImage,
  previewVideo,
  previewAlt,
  previewMedia,
  variant,
  isHovered = false,
  projectName,
  indexLabel,
}: ProjectPreviewProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loadedImageSrc, setLoadedImageSrc] = useState<string | null>(null);
  const [failedImageSrc, setFailedImageSrc] = useState<string | null>(null);
  const [failedVideoSrc, setFailedVideoSrc] = useState<string | null>(null);
  const [readyVideoSrc, setReadyVideoSrc] = useState<string | null>(null);
  const [videoActivated, setVideoActivated] = useState(variant === "modal");

  const mediaSrc = previewMedia?.src ?? "";
  const mediaIsVideo =
    previewMedia?.kind === "video" ||
    (Boolean(mediaSrc) && previewMedia?.kind !== "image" && VIDEO_EXT_RE.test(mediaSrc));

  const rawVideoSrc = previewVideo ?? (mediaIsVideo ? mediaSrc : "");
  const rawImageSrc = previewImage ?? (mediaIsVideo ? previewMedia?.poster : mediaSrc) ?? "";
  const altText = previewMedia?.alt ?? previewAlt ?? `${projectName} preview`;

  const hasImage = Boolean(rawImageSrc) && failedImageSrc !== rawImageSrc;
  const hasVideo = Boolean(rawVideoSrc) && failedVideoSrc !== rawVideoSrc;
  const showVisual = hasImage || hasVideo;

  const resolvedImageSrc = hasImage ? resolveMediaUrl(rawImageSrc) : "";
  const resolvedVideoSrc = hasVideo ? resolveMediaUrl(rawVideoSrc) : "";

  const shouldPlay = variant === "modal" || isHovered;
  const shouldMountVideo = hasVideo && (variant === "modal" || videoActivated || isHovered);
  const isImageLoaded = Boolean(resolvedImageSrc) && loadedImageSrc === resolvedImageSrc;
  const isVideoReady = Boolean(resolvedVideoSrc) && readyVideoSrc === resolvedVideoSrc;
  const showImageSkeleton = hasImage && !isImageLoaded;
  const showVideoSkeleton = shouldMountVideo && shouldPlay && !isVideoReady;

  // Skip skeleton immediately if browser already finished loading from cache prior to hydration
  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0 && resolvedImageSrc) {
      setLoadedImageSrc(resolvedImageSrc);
    }
  }, [resolvedImageSrc]);

  // Latch video element activation once hovered so subsequent hovers replay without re-mounting
  useEffect(() => {
    if (shouldPlay && hasVideo) {
      setVideoActivated(true);
    }
  }, [hasVideo, shouldPlay]);

  // Enforce silent muted state and sync play/pause with hover or modal state
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldMountVideo) return;

    video.muted = true;
    video.defaultMuted = true;
    video.volume = 0;

    if (shouldPlay) {
      void video.play().catch(() => {
        // Initial play can reject before metadata arrives; onCanPlay retries safely.
      });
    } else {
      video.pause();
    }
  }, [shouldMountVideo, shouldPlay]);

  return (
    <div
      className={[
        "project-preview",
        `project-preview--${variant}`,
        showVisual ? "project-preview--has-media" : "",
        hasVideo ? "project-preview--has-video" : "",
        shouldPlay && isVideoReady ? "project-preview--playing" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      aria-hidden={showVisual ? undefined : "true"}
    >
      {hasImage && (
        <img
          ref={imgRef}
          className={`project-preview__media project-preview__img${isImageLoaded ? " is-loaded" : ""}`}
          src={resolvedImageSrc}
          alt={altText}
          width={1280}
          height={800}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoadedImageSrc(resolvedImageSrc)}
          onError={() => setFailedImageSrc(rawImageSrc)}
        />
      )}

      {showImageSkeleton && (
        <TerminalSkeleton
          label={`LOADING_${indexLabel}_PREVIEW`}
          ariaLabel={`Loading preview image for ${projectName}`}
          className="project-preview__skeleton"
        />
      )}

      {showVideoSkeleton && (
        <TerminalSkeleton
          variant="inline"
          label="STREAMING_VIDEO"
          ariaLabel={`Buffering preview video for ${projectName}`}
          className="project-preview__stream-skeleton"
        />
      )}

      {shouldMountVideo && (
        <video
          ref={videoRef}
          className={`project-preview__media project-preview__video${shouldPlay && isVideoReady ? " is-active" : ""}`}
          src={resolvedVideoSrc}
          poster={resolvedImageSrc || undefined}
          aria-label={altText}
          autoPlay={shouldPlay}
          loop
          muted
          playsInline
          preload={variant === "modal" || isHovered ? "auto" : "none"}
          onCanPlay={() => {
            setReadyVideoSrc(resolvedVideoSrc);
            const video = videoRef.current;
            if (video) {
              video.muted = true;
              video.volume = 0;
              if (shouldPlay) {
                void video.play().catch(() => {});
              }
            }
          }}
          onError={() => setFailedVideoSrc(rawVideoSrc)}
        />
      )}

      {!hasImage && !(shouldMountVideo && isVideoReady) && (
        <div className="project-preview__placeholder">
          <span className="project-preview__grid" />
          <span className="project-preview__tag">
            <span className="project-preview__glyph">&lt;PREVIEW&gt;</span>
            {variant === "modal" && (
              <span className="project-preview__sub">
                ARCHIVE_{indexLabel} {"//"} {projectName}
              </span>
            )}
          </span>
        </div>
      )}

      <span className="project-preview__corner project-preview__corner--tl" aria-hidden="true" />
      <span className="project-preview__corner project-preview__corner--tr" aria-hidden="true" />
      <span className="project-preview__corner project-preview__corner--bl" aria-hidden="true" />
      <span className="project-preview__corner project-preview__corner--br" aria-hidden="true" />
    </div>
  );
}
