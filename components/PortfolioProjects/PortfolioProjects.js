"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { projectItems } from "./projectItems";
import styles from "./PortfolioProjects.module.css";

const MOBILE_VIEW = "(max-width: 700px), (pointer: coarse) and (max-height: 700px)";
const DESKTOP_AUTOPLAY_DELAY = 2000;
const projectFilterOptions = [
  { value: "all", label: "ALL" },
  ...projectItems.map(({ id, title }) => ({
    value: id,
    label: id === "fleetrf-gcs" ? "FleetRF" : title,
    menuLabel: id === "tws" ? "TWS (Third wave service)" : undefined,
  })),
];

function PlayerIcon({ name }) {
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {name === "play" && <path d="m9 5 11 7-11 7V5Z" fill="currentColor" stroke="none" />}
    {name === "pause" && <><path d="M8 5v14M16 5v14" strokeWidth="3" /></>}
    {name === "close" && <path d="m6 6 12 12M18 6 6 18" />}
    {name === "plus" && <path d="M12 5v14M5 12h14" />}
    {name === "minus" && <path d="M5 12h14" />}
    {(name === "sound" || name === "muted") && <path d="M11 5 6 9H3v6h3l5 4V5Z" />}
    {name === "sound" && <path d="M15 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12" />}
    {name === "muted" && <path d="m15 10 4 4m0-4-4 4" />}
  </svg>;
}

function youtubeEmbedUrl(src) {
  try {
    const url = new URL(src);
    const host = url.hostname.toLowerCase();
    let id;
    if (host === "youtu.be" || host === "www.youtu.be") id = url.pathname.split("/")[1];
    else if (["youtube.com", "www.youtube.com", "m.youtube.com", "www.youtube-nocookie.com"].includes(host)) {
      id = url.pathname === "/watch" ? url.searchParams.get("v") : url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1];
    }
    return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : null;
  } catch {
    return null;
  }
}

function ProjectMedia({ image, projectTitle, index }) {
  const [detailsOpen, setDetailsOpen] = useState(true);
  const [mobileFullscreen, setMobileFullscreen] = useState(false);
  const fullscreenScrollRef = useRef(null);
  const detailsId = useId();
  const [playingVideo, setPlayingVideo] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [videoPaused, setVideoPaused] = useState(false);
  const [videoMuted, setVideoMuted] = useState(false);
  const [mobileVideoLoading, setMobileVideoLoading] = useState(false);
  const videoStartedRef = useRef(false);
  const autoplayRef = useRef(false);
  const [countdownDelay, setCountdownDelay] = useState(0);
  const playButtonRef = useRef(null);
  const videoRef = useRef(null);
  const [zoom, setZoom] = useState(1);
  const zoomRef = useRef(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const imageRef = useRef(null);
  const dragRef = useRef(null);
  const hasPrinciples = Array.isArray(image.designPrinciples) && image.designPrinciples.length > 0;
  const hasStructuredText = Boolean(image.designGoal || hasPrinciples);
  const hasText = Boolean(image.heading || image.text || hasStructuredText);
  const isImage = image.type === "image" && !playingVideo;
  const canToggleDetails = hasStructuredText && playingVideo;
  const detailsCollapsed = canToggleDetails && !detailsOpen;
  const startVideo = useCallback((automatic = false) => {
    setCountdownDelay(0);
    videoStartedRef.current = true;
    autoplayRef.current = automatic;
    setMobileVideoLoading(!automatic && window.matchMedia(MOBILE_VIEW).matches);
    setVideoMuted(automatic);
    setVideoProgress(0);
    setVideoError(false);
    setVideoPaused(true);
    setPlayingVideo(true);
  }, []);

  const closeVideo = useCallback(() => {
    autoplayRef.current = false;
    videoRef.current?.pause();
    setPlayingVideo(false);
    setVideoError(false);
    setMobileVideoLoading(false);
    setDetailsOpen(true);
    setMobileFullscreen(false);
  }, []);

  useEffect(() => {
    if (playingVideo && !autoplayRef.current) {
      imageRef.current?.scrollIntoView({ block: "start", inline: "nearest", behavior: "instant" });
    }
  }, [playingVideo]);

  useEffect(() => {
    const frame = imageRef.current;
    const playButton = playButtonRef.current;
    const viewer = frame?.closest(`.${styles.viewerContent}`);
    if (!frame || !playButton || !viewer) return;

    const mobile = window.matchMedia(MOBILE_VIEW);
    let frameRatio = 0;
    let buttonRatio = 0;
    let timer;

    function updateAutoplay() {
      if (videoStartedRef.current) return;
      const inView = frameRatio >= 0.5 && buttonRatio >= 0.99;
      if (mobile.matches || !inView || document.hidden || getComputedStyle(frame).visibility !== "visible") {
        clearTimeout(timer);
        timer = undefined;
        setCountdownDelay(0);
        setMobileVideoLoading(false);
        return;
      }
      if (timer !== undefined) return;

      const delay = DESKTOP_AUTOPLAY_DELAY;
      setCountdownDelay(delay);
      timer = window.setTimeout(() => {
        timer = undefined;
        if (videoStartedRef.current) return;
        if (!mobile.matches && !document.hidden && getComputedStyle(frame).visibility === "visible") startVideo(true);
        else {
          setCountdownDelay(0);
          setMobileVideoLoading(false);
        }
      }, delay);
    }

    function handleViewportChange() {
      if (mobile.matches && autoplayRef.current) closeVideo();
      updateAutoplay();
    }

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === frame) frameRatio = entry.intersectionRatio;
        else buttonRatio = entry.intersectionRatio;
      }
      if (autoplayRef.current && frameRatio < 0.01 && !frame.closest("[data-mobile-fullscreen]")) {
        closeVideo();
      }
      updateAutoplay();
    }, { root: viewer, rootMargin: "-64px 0px 0px", threshold: [0.01, 0.5, 0.99] });
    observer.observe(frame);
    observer.observe(playButton);
    document.addEventListener("visibilitychange", updateAutoplay);
    mobile.addEventListener("change", handleViewportChange);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateAutoplay);
      mobile.removeEventListener("change", handleViewportChange);
    };
  }, [closeVideo, image.videoSrc, startVideo]);

  useLayoutEffect(() => {
    if (mobileFullscreen || !fullscreenScrollRef.current) return;
    const { viewerContent, scrollTop } = fullscreenScrollRef.current;
    fullscreenScrollRef.current = null;
    viewerContent.scrollTo({ top: scrollTop, behavior: "instant" });
  }, [mobileFullscreen]);

  function exitMobileFullscreen() {
    setMobileFullscreen(false);
    setDetailsOpen(true);
  }

  function expandPlayer() {
    if (window.matchMedia(MOBILE_VIEW).matches) {
      const viewerContent = imageRef.current?.closest(`.${styles.viewerContent}`);
      if (viewerContent) fullscreenScrollRef.current = { viewerContent, scrollTop: viewerContent.scrollTop };
      setMobileFullscreen(true);
    }
    setDetailsOpen(false);
  }

  const updateZoom = useCallback((value, focalPoint) => {
    const nextZoom = Math.max(1, Math.min(5, value));
    const bounds = imageRef.current?.getBoundingClientRect();
    const previousZoom = zoomRef.current;
    zoomRef.current = nextZoom;
    setZoom(nextZoom);
    if (!bounds) return;
    setPan((current) => {
      const ratio = nextZoom / previousZoom;
      const x = focalPoint ? current.x + (1 - ratio) * (focalPoint.x - bounds.width / 2 - current.x) : current.x;
      const y = focalPoint ? current.y + (1 - ratio) * (focalPoint.y - bounds.height / 2 - current.y) : current.y;
      const maxX = bounds.width * (nextZoom - 1) / 2;
      const maxY = bounds.height * (nextZoom - 1) / 2;
      return {
        x: Math.max(-maxX, Math.min(maxX, x)),
        y: Math.max(-maxY, Math.min(maxY, y)),
      };
    });
  }, []);

  useEffect(() => {
    const image = imageRef.current;
    if (!image) return;
    function handleWheel(event) {
      // Trackpad pinch gestures arrive as Ctrl+wheel; ordinary wheel scrolling stays native.
      if (!isImage || !event.ctrlKey || !event.deltaY || !window.matchMedia("(min-width: 701px)").matches) return;
      event.preventDefault();
      updateZoom(zoomRef.current * Math.exp(-event.deltaY * 0.01));
    }
    image.addEventListener("wheel", handleWheel, { passive: false });
    return () => image.removeEventListener("wheel", handleWheel);
  }, [updateZoom, isImage]);

  function stopPanning(event, zoomAtPoint = false) {
    const drag = dragRef.current;
    if (drag?.pointerId !== event.pointerId) return;
    dragRef.current = null;
    setIsPanning(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    if (zoomAtPoint && !drag.moved) {
        const bounds = event.currentTarget.getBoundingClientRect();
        updateZoom(zoomRef.current + 0.5, { x: event.clientX - bounds.left, y: event.clientY - bounds.top });
    }
  }

  return (
    <div
      className={`${styles.feature} ${hasText ? styles.withText : ""} ${hasStructuredText ? styles.withStructuredText : ""}`}
      data-details-collapsed={detailsCollapsed ? "" : undefined}
      data-mobile-fullscreen={mobileFullscreen ? "" : undefined}
      role="group"
      aria-label={`${projectTitle} media ${index + 1}`}
      onKeyDownCapture={(event) => {
        if (event.key === "Escape" && mobileFullscreen) {
          event.preventDefault();
          event.stopPropagation();
          exitMobileFullscreen();
        }
      }}
    >
      <div className={`${styles.imageArea} ${playingVideo ? styles.videoActive : ""}`}>
        <div
          ref={imageRef}
          className={`${styles.featureImage} ${isImage && zoom > 1 ? styles.zoomed : ""} ${isPanning ? styles.panning : ""}`}
          style={{ "--image-zoom": zoom, "--image-pan-x": `${pan.x}px`, "--image-pan-y": `${pan.y}px` }}
          onKeyDown={(event) => {
            if (event.key === "Escape" && playingVideo) {
              event.preventDefault();
              closeVideo();
              return;
            }
          }}
          onPointerDown={(event) => {
            if (!isImage || event.button !== 0 || event.target.closest("button") || event.target.closest(`.${styles.zoomControls}`)) return;
            dragRef.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, panX: pan.x, panY: pan.y, moved: false };
            if (zoom > 1) {
              event.preventDefault();
              event.currentTarget.setPointerCapture(event.pointerId);
              setIsPanning(true);
            }
          }}
          onPointerMove={(event) => {
            const drag = dragRef.current;
            if (drag?.pointerId !== event.pointerId) return;
            if (Math.hypot(event.clientX - drag.x, event.clientY - drag.y) > 4) drag.moved = true;
            if (zoom <= 1 || !drag.moved) return;
            const bounds = event.currentTarget.getBoundingClientRect();
            const maxX = bounds.width * (zoom - 1) / 2;
            const maxY = bounds.height * (zoom - 1) / 2;
            setPan({
              x: Math.max(-maxX, Math.min(maxX, drag.panX + event.clientX - drag.x)),
              y: Math.max(-maxY, Math.min(maxY, drag.panY + event.clientY - drag.y)),
            });
          }}
          onPointerUp={(event) => stopPanning(event, true)}
          onPointerCancel={stopPanning}
          onLostPointerCapture={stopPanning}
        >
          {isImage && <Image src={image.src} alt={image.alt || ""} fill sizes="(max-width: 700px) 90vw, 70vw" unoptimized draggable={false} />}
          {mobileVideoLoading && <span className={styles.mobileVideoSpinner} role="status" aria-label="Loading video" />}
          {playingVideo && <video ref={videoRef} className={styles.mediaVideo} src={image.videoSrc} autoPlay muted={videoMuted} playsInline preload="metadata" aria-label={`${projectTitle} video ${index + 1}`} onCanPlay={() => setMobileVideoLoading(false)} onPlay={() => setVideoPaused(false)} onPause={() => setVideoPaused(true)} onTimeUpdate={(event) => { const video = event.currentTarget; setVideoProgress(video.duration ? video.currentTime / video.duration * 100 : 0); }} onError={() => { setVideoError(true); setMobileVideoLoading(false); }} />}
          {playingVideo && videoError && <p className={styles.videoError} role="alert">This video could not be loaded.</p>}
          {image.type === "video" && <video ref={videoRef} className={styles.mediaVideo} src={image.src} controls preload="metadata" playsInline aria-label={image.heading || `${projectTitle} video ${index + 1}`} />}
          {image.type === "youtube" && (youtubeEmbedUrl(image.src) ? (
            <iframe className={styles.mediaVideo} src={youtubeEmbedUrl(image.src)} title={image.heading || `${projectTitle} YouTube video ${index + 1}`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
          ) : <p className={styles.invalidMedia}>Invalid YouTube URL</p>)}
        </div>
        {image.type === "image" && image.videoSrc && (
          <button ref={playButtonRef} className={styles.centerPlay} type="button" hidden={!isImage} aria-label={`Play video for ${projectTitle}`} onClick={() => startVideo()}>
            <span className={styles.playIcon}>
              <PlayerIcon name="play" />
              {countdownDelay > 0 && (
                <svg
                  className={styles.playCountdown}
                  style={{ "--play-countdown-duration": `${countdownDelay}ms` }}
                  viewBox="0 0 44 44"
                  aria-hidden="true"
                >
                  <circle cx="22" cy="22" r="20" />
                  <circle className={styles.playCountdownFill} cx="22" cy="22" r="20" pathLength="1" />
                </svg>
              )}
            </span>
            <span className={styles.playHint}>Play video</span>
          </button>
        )}
        {/* {isImage && <div className={styles.zoomControls} role="group" aria-label={`${projectTitle} image ${index + 1} zoom controls`}>
          {zoom > 1 && <button type="button" onClick={() => updateZoom(zoom - 0.5)} aria-label="Zoom out"><PlayerIcon name="minus" /></button>}
          <button type="button" onClick={() => updateZoom(zoom + 0.5)} disabled={zoom >= 5} aria-label="Zoom in"><PlayerIcon name="plus" /></button>
        </div>} */}
        {playingVideo && <div className={styles.videoToolbar}>
          <button type="button" aria-label={videoPaused ? "Play video" : "Pause video"} onClick={() => { const video = videoRef.current; if (video?.paused) video.play(); else video?.pause(); }}><PlayerIcon name={videoPaused ? "play" : "pause"} /></button>
          <input type="range" min="0" max="100" step="0.1" value={videoProgress} aria-label="Video position" onChange={(event) => { const value = Number(event.target.value); if (Number.isFinite(videoRef.current?.duration)) { videoRef.current.currentTime = videoRef.current.duration * value / 100; setVideoProgress(value); } }} />
          {autoplayRef.current && (
            <button type="button" aria-label={videoMuted ? "Unmute video" : "Mute video"} onClick={() => setVideoMuted((muted) => !muted)}>
              <PlayerIcon name={videoMuted ? "muted" : "sound"} />
            </button>
          )}
          <button
            type="button"
            aria-label={mobileFullscreen ? "Exit fullscreen" : "Close video and return to image"}
            onClick={mobileFullscreen ? exitMobileFullscreen : closeVideo}
          >
            <PlayerIcon name="close" />
          </button>
        </div>}
      </div>
      {canToggleDetails && !mobileFullscreen && (
        <button
          className={styles.detailsToggle}
          type="button"
          aria-expanded={detailsOpen}
          aria-controls={detailsId}
          onClick={detailsOpen ? expandPlayer : exitMobileFullscreen}
        >
          {detailsOpen ? "Fullscreen" : "Show details"}
          {detailsOpen && <span className={styles.desktopFullscreenArrow} aria-hidden="true">→</span>}
          {!detailsOpen && <span aria-hidden="true">←</span>}
        </button>
      )}
      {hasText && (
        <div className={styles.featureText} id={hasStructuredText ? detailsId : undefined} aria-hidden={detailsCollapsed || undefined}>
          {hasStructuredText && image.heading && <h4 className={styles.mediaTitle}>{image.heading}</h4>}
          {image.heading && !hasStructuredText && <h4 className={styles.textHeading}>{image.heading}</h4>}
          {image.text && <p>{image.text}</p>}
          {image.designGoal && <p>{image.designGoal}</p>}
          {hasPrinciples && <div className={styles.designSection}><h5>{image.designPrinciplesHeading || "Design principles"}</h5><ul>{image.designPrinciples.map((principle, principleIndex) => <li key={`${principleIndex}-${principle.title}`}><strong>{principle.title}</strong>{principle.text ? ` ${principle.text}` : ""}</li>)}</ul></div>}
        </div>
      )}
    </div>
  );
}

function ProjectEntry({ project }) {
  return (
    <article id={`project-${project.id}`} className={styles.entry} aria-labelledby={`project-${project.id}-title`}>
      <h3 id={`project-${project.id}-title`} className={styles.entryTitle}>{project.title}</h3>
      <div className={styles.imageStack}>
        {project.media.map((item, index) => <ProjectMedia key={`${index}-${item.src}`} image={item} projectTitle={project.title} index={index} />)}
      </div>
    </article>
  );
}

export default function PortfolioProjects({ thumbnails = [] }) {
  const dialogRef = useRef(null);
  const collageRef = useRef(null);
  const [collageVisible, setCollageVisible] = useState(false);
  const contentRef = useRef(null);
  const projectMenuRef = useRef(null);
  const filterButtonRef = useRef(null);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const closeTimerRef = useRef(null);
  const [projectFilter, setProjectFilter] = useState("all");
  const [projectMenuOpen, setProjectMenuOpen] = useState(false);
  const [filterCollapsed, setFilterCollapsed] = useState(false);
  const filterLabel = projectFilterOptions.find((option) => option.value === projectFilter)?.label ?? "ALL";
  const visibleProjects = projectItems.filter((project) => projectFilter === "all" || project.id === projectFilter);

  useEffect(() => {
    const element = collageRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setCollageVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function closeGallery() {
    if (isClosing || !dialogRef.current?.open) return;
    setIsClosing(true);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dialogRef.current.close();
    } else {
      closeTimerRef.current = setTimeout(() => dialogRef.current?.close(), 300);
    }
  }

  useEffect(() => () => clearTimeout(closeTimerRef.current), []);

  function changeProjectFilter(value) {
    setProjectFilter(value);
    setProjectMenuOpen(false);
    filterButtonRef.current?.focus();
    if (contentRef.current) contentRef.current.scrollTop = 0;
    setFilterCollapsed(false);
  }

  useEffect(() => {
    if (!projectMenuOpen) return;
    function dismissProjectMenu(event) {
      if (event.target !== dialogRef.current && !projectMenuRef.current?.contains(event.target)) {
        setProjectMenuOpen(false);
      }
    }
    document.addEventListener("pointerdown", dismissProjectMenu);
    return () => document.removeEventListener("pointerdown", dismissProjectMenu);
  }, [projectMenuOpen]);

  useEffect(() => {
    if (!isGalleryOpen) return;
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    const frame = requestAnimationFrame(() => {
      if (contentRef.current) contentRef.current.scrollTop = 0;
    });
    return () => cancelAnimationFrame(frame);
  }, [isGalleryOpen]);

  return (
    <section id="gallery" className={styles.section} aria-labelledby="gallery-title" data-scroll-stop>
      <div className={styles.stage}>
        <header>
          <h2 id="gallery-title" className={styles.title}>Design Gallery</h2>
          <p>A few ideas, explorations, and designs along the way.</p>
        </header>
        <button ref={collageRef} className={`${styles.collage} ${collageVisible ? styles.collageVisible : ""}`} type="button" onClick={() => setIsGalleryOpen(true)} aria-label="Open the full Design Gallery">
          <span className={styles.collageGrid} aria-hidden="true">
            {thumbnails.map((thumbnail, index) => (
              <span key={thumbnail.id} className={styles.collageImage} data-preview={thumbnail.id} style={{ "--collage-index": index }}>
                <img src={thumbnail.src} alt="" loading="lazy" draggable={false} />
              </span>
            ))}
          </span>
        </button>
      </div>
      <dialog
        ref={dialogRef}
        className={`${styles.viewer} ${isClosing ? styles.viewerClosing : ""}`}
        aria-label="Design Gallery"
        onClose={() => {
          setIsGalleryOpen(false);
          setIsClosing(false);
          setProjectFilter("all");
          setFilterCollapsed(false);
          setProjectMenuOpen(false);
        }}
        onCancel={(event) => {
          event.preventDefault();
          if (projectMenuOpen) setProjectMenuOpen(false);
          else closeGallery();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape" && projectMenuOpen) {
            event.preventDefault();
            event.stopPropagation();
            setProjectMenuOpen(false);
            filterButtonRef.current?.focus();
          }
        }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          if (projectMenuOpen) setProjectMenuOpen(false);
          else closeGallery();
        }}
      >
        <div ref={projectMenuRef} className={`${styles.projectMenuAnchor} ${filterCollapsed ? styles.filterDocked : ""}`}>
          <button
            ref={filterButtonRef}
            className={`${styles.projectMenuButton} ${filterCollapsed ? styles.filterCollapsed : ""}`}
            type="button"
            aria-label={`Filter projects, selected ${filterLabel}`}
            aria-expanded={projectMenuOpen}
            aria-controls="project-filter-menu"
            onClick={() => setProjectMenuOpen((open) => !open)}
          >
            <span className={styles.filterLabel} aria-hidden={filterCollapsed}>Projects - {filterLabel}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 6h16M7 12h10m-7 6h4" />
            </svg>
          </button>
          {projectMenuOpen && (
            <div id="project-filter-menu" className={styles.projectMenu} role="group" aria-label="Projects">
              <p className={styles.projectMenuTitle}>Projects</p>
              {projectFilterOptions.map((option) => (
                <button
                  key={option.value}
                  className={styles.projectMenuOption}
                  type="button"
                  aria-pressed={projectFilter === option.value}
                  onClick={() => changeProjectFilter(option.value)}
                >
                  <span className={styles.projectMenuCheck} aria-hidden="true">{projectFilter === option.value ? "\u2713" : ""}</span>
                  <span>{option.menuLabel ?? option.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
        <button className={styles.closeButton} type="button" onClick={closeGallery} aria-label="Close Design Gallery"><PlayerIcon name="close" /></button>
        <div ref={contentRef} className={styles.viewerContent} onScroll={(event) => setFilterCollapsed(event.currentTarget.scrollTop > 64)}>
          {isGalleryOpen && visibleProjects.map((project) => <ProjectEntry key={project.id} project={project} />)}
        </div>
      </dialog>
    </section>
  );
}
