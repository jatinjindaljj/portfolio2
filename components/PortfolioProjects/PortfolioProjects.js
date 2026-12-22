"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { projectItems } from "./projectItems";
import styles from "./PortfolioProjects.module.css";

const MOBILE_VIEW = "(max-width: 700px), (pointer: coarse) and (max-height: 700px)";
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
    {name === "image" && <><rect x="3" y="3" width="18" height="18" rx="4" /><circle cx="16" cy="8" r="1.5" /><path d="m3 17 6-7 5 6 3-3 4 5" /></>}
    {name === "pause" && <><path d="M8 5v14M16 5v14" strokeWidth="3" /></>}
    {name === "close" && <path d="m6 6 12 12M18 6 6 18" />}
    {name === "plus" && <path d="M12 5v14M5 12h14" />}
    {name === "minus" && <path d="M5 12h14" />}
    {name === "expand" && <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5" />}
    {name === "minimize" && <path d="M3 8h5V3m8 0v5h5M8 21v-5H3m18 0h-5v5" />}
    {name === "previous" && <path d="m14 6-6 6 6 6" />}
    {name === "next" && <path d="m10 6 6 6-6 6" />}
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

const imageSource = (item) => typeof item === "string" ? item : item.src;

function GalleryArtwork({ src, alt = "", type, active = true, className, sizes }) {
  const [result, setResult] = useState(null);
  const status = result?.src === src ? result.status : "loading";
  const videoRef = useRef(null);
  const isVideo = type === "video";
  const mediaLabel = isVideo ? "video" : "image";

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !active) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [active, src]);

  const onLoad = () => setResult({ src, status: "loaded" });
  const onError = () => setResult({ src, status: "error" });

  return <>
    {isVideo ? (
      <video ref={videoRef} className={`${className} ${styles.mediaVideo}`} src={src} aria-label={alt || undefined}
        muted loop playsInline preload="metadata" onLoadedData={onLoad} onCanPlay={onLoad} onError={onError} />
    ) : (
      <Image className={className} sizes={sizes} src={src} alt={alt} fill unoptimized loading="lazy" draggable={false}
        onLoad={onLoad} onError={onError} />
    )}
    {status === "loading" && <span className={styles.imageLoader} role="status" aria-label={`Loading ${mediaLabel}`}><span className={styles.imageSpinner} aria-hidden="true" /></span>}
    {status === "error" && <span className={styles.imageLoadError} role="status">{isVideo ? "Video" : "Image"} could not be loaded.</span>}
  </>;
}

function SlidingArtwork({ slide, activeIndex, direction, alt }) {
  const lastSlide = useRef({ slide, index: activeIndex });
  const [outgoing, setOutgoing] = useState(null);

  useLayoutEffect(() => {
    if (lastSlide.current.index === activeIndex) return;
    const previous = lastSlide.current;
    lastSlide.current = { slide, index: activeIndex };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOutgoing(null);
      return;
    }
    setOutgoing(previous);
    // Also clean up if an animation is interrupted or the tab is hidden.
    const timer = setTimeout(() => setOutgoing(null), 450);
    return () => clearTimeout(timer);
  }, [slide, activeIndex]);

  return (
    <div className={styles.imageSlides} style={{ "--slide-enter-x": direction < 0 ? "-100%" : "100%", "--slide-exit-x": direction < 0 ? "100%" : "-100%" }}>
      {outgoing && (
        <div key={`out-${outgoing.index}-${activeIndex}`} className={`${styles.imageSlidePanel} ${styles.imageSlideOutgoing}`} aria-hidden="true">
          <GalleryArtwork className={styles.imageSlide} src={imageSource(outgoing.slide)} type={outgoing.slide.type} active={false} sizes="(max-width: 700px) 90vw, 70vw" />
        </div>
      )}
      <div key={activeIndex} className={`${styles.imageSlidePanel} ${outgoing ? styles.imageSlideIncoming : ""}`} onAnimationEnd={(event) => { if (event.target === event.currentTarget) setOutgoing(null); }}>
        <GalleryArtwork className={styles.imageSlide} src={imageSource(slide)} type={slide.type} alt={slide.alt || alt || ""} sizes="(max-width: 700px) 90vw, 70vw" />
      </div>
    </div>
  );
}

function ProjectMedia({ image, projectTitle, index }) {
  const [detailsOpen, setDetailsOpen] = useState(true);
  const [descriptionExpanded, setDescriptionExpanded] = useState(false);
  const featureRef = useRef(null);
  const [descriptionHeight, setDescriptionHeight] = useState(null);
  const [mobileFullscreen, setMobileFullscreen] = useState(false);
  useEffect(() => {
    if (!descriptionExpanded || mobileFullscreen) return;

    const feature = featureRef.current;
    const viewer = feature?.closest(`.${styles.viewerContent}`);
    if (!viewer) return;

    function collapseWhenFarAbove() {
      const viewerTop = viewer.getBoundingClientRect().top;
      const featureBottom = feature.getBoundingClientRect().bottom;
      if (viewerTop - featureBottom >= 2 * viewer.clientHeight) {
        setDescriptionExpanded(false);
      }
    }

    viewer.addEventListener("scroll", collapseWhenFarAbove, { passive: true });
    return () => viewer.removeEventListener("scroll", collapseWhenFarAbove);
  }, [descriptionExpanded, mobileFullscreen]);
  const fullscreenScrollRef = useRef(null);
  const detailsId = useId();
  const [playingVideo, setPlayingVideo] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [videoPaused, setVideoPaused] = useState(false);
  const [videoMuted, setVideoMuted] = useState(false);
  const [mobileVideoLoading, setMobileVideoLoading] = useState(false);
  const videoRef = useRef(null);
  const [zoom, setZoom] = useState(1);
  const zoomRef = useRef(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const panRef = useRef({ x: 0, y: 0 });
  const touchGestureRef = useRef(null);
  const [activeImage, setActiveImage] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);
  const [isPanning, setIsPanning] = useState(false);
  const imageRef = useRef(null);
  const imageFullscreenRef = useRef(null);
  const dragRef = useRef(null);
  const hasPrinciples = Array.isArray(image.designPrinciples) && image.designPrinciples.length > 0;
  const hasContentBlocks = Array.isArray(image.contentBlocks) && image.contentBlocks.length > 0;
  const hasLongDescription = hasContentBlocks && image.contentBlocks.length > 4;
  useLayoutEffect(() => {
    if (!hasLongDescription || !imageRef.current) return;
    const frame = imageRef.current;
    const observer = new ResizeObserver(() => setDescriptionHeight(frame.getBoundingClientRect().height));
    observer.observe(frame);
    return () => observer.disconnect();
  }, [hasLongDescription]);
  const hasStructuredText = Boolean(image.designGoal || hasPrinciples || hasContentBlocks);
  const hasText = Boolean(image.heading || image.text || hasStructuredText);
  const isImage = image.type === "image" && !playingVideo;
  const imageSlides = image.images?.length ? image.images : [image];
  const hasMultipleImages = imageSlides.length > 1;
  const currentImage = imageSlides[activeImage];
  const canToggleDetails = hasStructuredText && playingVideo;
  const detailsCollapsed = mobileFullscreen || (canToggleDetails && !detailsOpen);
  const startVideo = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
    setMobileVideoLoading(window.matchMedia(MOBILE_VIEW).matches);
    setVideoMuted(false);
    setVideoProgress(0);
    setVideoError(false);
    setVideoPaused(!videoRef.current || videoRef.current.paused);
    setPlayingVideo(true);
  }, []);

  const closeVideo = useCallback(() => {
    videoRef.current?.pause();
    setPlayingVideo(false);
    setVideoError(false);
    setMobileVideoLoading(false);
    setDetailsOpen(true);
    setMobileFullscreen(false);
  }, []);

  useEffect(() => {
    if (playingVideo) {
      imageRef.current?.scrollIntoView({ block: "start", inline: "nearest", behavior: "instant" });
    }
  }, [playingVideo]);

  useLayoutEffect(() => {
    if (mobileFullscreen || !fullscreenScrollRef.current) return;
    const { viewerContent, scrollTop } = fullscreenScrollRef.current;
    fullscreenScrollRef.current = null;
    viewerContent.scrollTo({ top: scrollTop, behavior: "instant" });
  }, [mobileFullscreen]);

  useLayoutEffect(() => {
    if (!mobileFullscreen) return;
    const viewer = imageRef.current?.closest("dialog");
    if (!viewer) return;
    const viewport = window.visualViewport;
    const properties = ["--fullscreen-width", "--fullscreen-height", "--fullscreen-left", "--fullscreen-top"];
    const previous = properties.map((property) => viewer.style.getPropertyValue(property));
    function fitVisibleViewport() {
      const width = Math.min(viewport?.width || innerWidth, document.documentElement.clientWidth);
      const height = Math.min(viewport?.height || innerHeight, innerHeight);
      viewer.style.setProperty("--fullscreen-width", `${width}px`);
      viewer.style.setProperty("--fullscreen-height", `${height}px`);
      viewer.style.setProperty("--fullscreen-left", `${viewport?.offsetLeft || 0}px`);
      viewer.style.setProperty("--fullscreen-top", `${viewport?.offsetTop || 0}px`);
    }
    fitVisibleViewport();
    viewport?.addEventListener("resize", fitVisibleViewport);
    viewport?.addEventListener("scroll", fitVisibleViewport);
    window.addEventListener("resize", fitVisibleViewport);
    return () => {
      viewport?.removeEventListener("resize", fitVisibleViewport);
      viewport?.removeEventListener("scroll", fitVisibleViewport);
      window.removeEventListener("resize", fitVisibleViewport);
      properties.forEach((property, index) => previous[index] ? viewer.style.setProperty(property, previous[index]) : viewer.style.removeProperty(property));
    };
  }, [mobileFullscreen]);

  function resetImageTransform() {
    zoomRef.current = 1;
    panRef.current = { x: 0, y: 0 };
    touchGestureRef.current = null;
    dragRef.current = null;
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setIsPanning(false);
  }

  function exitMobileFullscreen() {
    if (isImage) resetImageTransform();
    setMobileFullscreen(false);
    setDetailsOpen(true);
  }

  function expandPlayer() {
    if (isImage) resetImageTransform();
    if (window.matchMedia(MOBILE_VIEW).matches) {
      const viewerContent = imageRef.current?.closest(`.${styles.viewerContent}`);
      if (viewerContent) fullscreenScrollRef.current = { viewerContent, scrollTop: viewerContent.scrollTop };
      setMobileFullscreen(true);
    }
    setDetailsOpen(false);
  }

  useEffect(() => {
    if (mobileFullscreen && isImage) imageFullscreenRef.current?.focus({ preventScroll: true });
  }, [mobileFullscreen, isImage]);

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
      const nextPan = {
        x: Math.max(-maxX, Math.min(maxX, x)),
        y: Math.max(-maxY, Math.min(maxY, y)),
      };
      panRef.current = nextPan;
      return nextPan;
    });
  }, []);

  const navigateImage = useCallback((step) => {
    if (!step || imageSlides.length < 2) return;
    setSlideDirection(step < 0 ? -1 : 1);
    setActiveImage((current) => (current + step + imageSlides.length) % imageSlides.length);
    zoomRef.current = 1;
    panRef.current = { x: 0, y: 0 };
    touchGestureRef.current = null;
    dragRef.current = null;
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setIsPanning(false);
  }, [imageSlides.length]);

  useEffect(() => {
    const frame = imageRef.current;
    if (!frame || !isImage) return;
    let swipeDistance = 0;
    let lastWheelAt = 0;
    let advanced = false;
    let advancedAt = 0;
    let direction = 0;
    let peakDelta = 0;
    let previousDelta = 0;
    let momentumDecayed = false;

    function handleWheel(event) {
      if (!window.matchMedia("(min-width: 701px)").matches) return;
      // Trackpad pinch gestures arrive as Ctrl+wheel.
      if (event.ctrlKey) {
        event.preventDefault();
        updateZoom(zoomRef.current * Math.exp(-event.deltaY * 0.01));
        return;
      }
      // Leave vertical page scrolling native and zoomed-image dragging intact.
      if (imageSlides.length < 2 || zoomRef.current !== 1 || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      const now = performance.now();
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? frame.clientWidth : 1;
      const delta = event.deltaX * unit;
      const magnitude = Math.abs(delta);
      const nextDirection = Math.sign(delta);
      const idle = now - lastWheelAt > 160;
      const reversed = nextDirection !== direction && magnitude >= 8 && now - advancedAt > 100;
      const newImpulse = momentumDecayed && magnitude >= Math.max(8, previousDelta * 2.5) && now - advancedAt > 180;
      if (idle || reversed || newImpulse) {
        swipeDistance = 0;
        advanced = false;
        peakDelta = 0;
        momentumDecayed = false;
        direction = nextDirection;
      }
      lastWheelAt = now;
      peakDelta = Math.max(peakDelta, magnitude);
      if (advanced && magnitude <= Math.max(2, peakDelta * .35)) momentumDecayed = true;
      previousDelta = magnitude;
      // One image per gesture. A fading momentum tail cannot advance again;
      // a fresh impulse or direction change starts the next gesture.
      if (advanced) return;
      if (Math.sign(swipeDistance) !== nextDirection) swipeDistance = 0;
      swipeDistance += delta;
      if (Math.abs(swipeDistance) >= 40) {
        navigateImage(swipeDistance > 0 ? 1 : -1);
        advanced = true;
        advancedAt = now;
        direction = nextDirection;
      }
    }

    frame.addEventListener("wheel", handleWheel, { passive: false });
    return () => frame.removeEventListener("wheel", handleWheel);
  }, [isImage, navigateImage, updateZoom, imageSlides.length]);

  useEffect(() => {
    const frame = imageRef.current;
    if (!frame || !isImage) return;

    function point(touch) {
      const bounds = frame.getBoundingClientRect();
      const rotated = mobileFullscreen && window.matchMedia("(orientation: portrait)").matches;
      return rotated
        ? { x: touch.clientY - bounds.top, y: bounds.right - touch.clientX }
        : { x: touch.clientX - bounds.left, y: touch.clientY - bounds.top };
    }

    function startGesture(event) {
      if (event.target.closest("button")) {
        touchGestureRef.current = null;
        return;
      }
      const touches = [...event.touches];
      if (touches.length >= 2) {
        event.preventDefault();
        const [a, b] = touches.map(point);
        touchGestureRef.current = {
          type: "pinch", distance: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)),
          zoom: zoomRef.current, pan: panRef.current,
          x: (a.x + b.x) / 2 - frame.clientWidth / 2,
          y: (a.y + b.y) / 2 - frame.clientHeight / 2,
        };
      } else if (touches.length === 1 && zoomRef.current > 1) {
        event.preventDefault();
        touchGestureRef.current = { type: "pan", ...point(touches[0]), pan: panRef.current };
      } else if (touches.length === 1) {
        if (mobileFullscreen) event.preventDefault();
        touchGestureRef.current = { type: "swipe", ...point(touches[0]) };
      } else touchGestureRef.current = null;
    }

    function moveGesture(event) {
      const gesture = touchGestureRef.current;
      if (!gesture) return;
      if (gesture.type === "swipe") {
        const touch = event.touches[0] && point(event.touches[0]);
        if (touch && Math.abs(touch.x - gesture.x) > 8 && Math.abs(touch.x - gesture.x) > Math.abs(touch.y - gesture.y)) event.preventDefault();
        return;
      }
      event.preventDefault();
      let nextZoom = zoomRef.current;
      let x;
      let y;
      if (gesture.type === "pinch" && event.touches.length >= 2) {
        const [a, b] = [...event.touches].map(point);
        nextZoom = Math.max(1, Math.min(5, gesture.zoom * Math.hypot(a.x - b.x, a.y - b.y) / gesture.distance));
        const ratio = nextZoom / gesture.zoom;
        x = (a.x + b.x) / 2 - frame.clientWidth / 2 - (gesture.x - gesture.pan.x) * ratio;
        y = (a.y + b.y) / 2 - frame.clientHeight / 2 - (gesture.y - gesture.pan.y) * ratio;
      } else if (gesture.type === "pan" && event.touches.length === 1) {
        const touch = point(event.touches[0]);
        x = gesture.pan.x + touch.x - gesture.x;
        y = gesture.pan.y + touch.y - gesture.y;
      } else return;
      const maxX = frame.clientWidth * (nextZoom - 1) / 2;
      const maxY = frame.clientHeight * (nextZoom - 1) / 2;
      const nextPan = { x: Math.max(-maxX, Math.min(maxX, x)), y: Math.max(-maxY, Math.min(maxY, y)) };
      zoomRef.current = nextZoom;
      panRef.current = nextPan;
      setZoom(nextZoom);
      setPan(nextPan);
    }

    function endGesture(event) {
      const gesture = touchGestureRef.current;
      if (event.type === "touchend" && gesture?.type === "swipe" && event.touches.length === 0) {
        const touch = point(event.changedTouches[0]);
        const dx = touch.x - gesture.x;
        const dy = touch.y - gesture.y;
        if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.2) navigateImage(dx < 0 ? 1 : -1);
      }
      if (event.type === "touchcancel") touchGestureRef.current = null;
      else startGesture(event);
    }

    frame.addEventListener("touchstart", startGesture, { passive: false });
    frame.addEventListener("touchmove", moveGesture, { passive: false });
    frame.addEventListener("touchend", endGesture, { passive: false });
    frame.addEventListener("touchcancel", endGesture, { passive: false });
    return () => {
      touchGestureRef.current = null;
      frame.removeEventListener("touchstart", startGesture);
      frame.removeEventListener("touchmove", moveGesture);
      frame.removeEventListener("touchend", endGesture);
      frame.removeEventListener("touchcancel", endGesture);
    };
  }, [isImage, navigateImage, mobileFullscreen]);

  function selectImage(dotIndex) {
    navigateImage(dotIndex - activeImage);
  }

  function stopPanning(event) {
    const drag = dragRef.current;
    if (drag?.pointerId !== event.pointerId) return;
    dragRef.current = null;
    setIsPanning(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (event.type === "pointerup" && zoomRef.current === 1 && Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.2) navigateImage(dx < 0 ? 1 : -1);
  }

  return (
    <div
      className={`${styles.feature} ${hasText ? styles.withText : ""} ${hasStructuredText ? styles.withStructuredText : ""}`}
      ref={featureRef}
      data-details-collapsed={detailsCollapsed ? "" : undefined}
      data-description-expanded={hasLongDescription && descriptionExpanded && !playingVideo && !mobileFullscreen ? "" : undefined}
      data-mobile-fullscreen={mobileFullscreen ? "" : undefined}
      role="group"
      aria-label={`${projectTitle} media ${index + 1}`}
      onKeyDownCapture={(event) => {
        if (event.key === "Escape" && mobileFullscreen) {
          event.preventDefault();
          event.stopPropagation();
          exitMobileFullscreen();
        }
        if (mobileFullscreen && isImage && ["ArrowLeft", "ArrowRight"].includes(event.key)) {
          event.preventDefault();
          event.stopPropagation();
          navigateImage(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <div className={`${styles.imageArea} ${playingVideo ? styles.videoActive : ""} ${image.type === "image" && (hasMultipleImages || image.videoSrc) ? styles.hasMediaSequence : ""}`}>
        <div
          ref={imageRef}
          className={`${styles.featureImage} ${isImage ? styles.swipeImage : ""} ${isImage && zoom > 1 ? styles.zoomed : ""} ${isPanning ? styles.panning : ""}`}
          style={{ "--image-zoom": zoom, "--image-pan-x": `${pan.x}px`, "--image-pan-y": `${pan.y}px` }}
          onKeyDown={(event) => {
            if (event.key === "Escape" && playingVideo) {
              event.preventDefault();
              closeVideo();
              return;
            }
          }}
          onPointerDown={(event) => {
            if (!isImage || event.pointerType === "touch" || event.button !== 0 || event.target.closest("button") || event.target.closest(`.${styles.zoomControls}`)) return;
            dragRef.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, panX: pan.x, panY: pan.y, moved: false };
            event.currentTarget.setPointerCapture(event.pointerId);
            if (zoom > 1) {
              event.preventDefault();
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
            const nextPan = {
              x: Math.max(-maxX, Math.min(maxX, drag.panX + event.clientX - drag.x)),
              y: Math.max(-maxY, Math.min(maxY, drag.panY + event.clientY - drag.y)),
            };
            panRef.current = nextPan;
            setPan(nextPan);
          }}
          onPointerUp={stopPanning}
          onPointerCancel={stopPanning}
          onLostPointerCapture={stopPanning}
        >
          {isImage && <SlidingArtwork slide={currentImage} activeIndex={activeImage} direction={slideDirection} alt={image.alt} />}
          {isImage && !mobileFullscreen && (
            <button ref={imageFullscreenRef} className={styles.imageFullscreenToggle} type="button" aria-label={mobileFullscreen ? "Close image fullscreen" : "View image fullscreen"} onClick={mobileFullscreen ? exitMobileFullscreen : expandPlayer}>
              <PlayerIcon name={mobileFullscreen ? "close" : "expand"} />
            </button>
          )}
          {isImage && mobileFullscreen && imageRef.current?.closest("dialog") && createPortal(
            <div className={styles.fullscreenControls}>
              <div className={styles.fullscreenControlLayout}>
              <button ref={imageFullscreenRef} className={styles.imageFullscreenToggle} type="button" aria-label="Close image fullscreen" onClick={exitMobileFullscreen}><PlayerIcon name="close" /></button>
              {hasMultipleImages && <>
                <button className={`${styles.fullscreenArrow} ${styles.fullscreenPrevious}`} type="button" aria-label="Previous fullscreen image" onClick={() => navigateImage(-1)}><PlayerIcon name="previous" /></button>
                <button className={`${styles.fullscreenArrow} ${styles.fullscreenNext}`} type="button" aria-label="Next fullscreen image" onClick={() => navigateImage(1)}><PlayerIcon name="next" /></button>
                <span className={styles.fullscreenCount} role="status">{activeImage + 1} / {imageSlides.length}</span>
              </>}
              </div>
            </div>, imageRef.current.closest("dialog")
          )}
          {mobileVideoLoading && <span className={styles.mobileVideoSpinner} role="status" aria-label="Loading video" />}
          {playingVideo && <video ref={videoRef} className={styles.mediaVideo} src={image.videoSrc} autoPlay muted={videoMuted} playsInline preload="metadata" aria-label={`${projectTitle} video ${index + 1}`} onWaiting={() => setVideoPaused(true)} onPlaying={() => { setMobileVideoLoading(false); setVideoPaused(false); }} onCanPlay={() => setMobileVideoLoading(false)} onPlay={() => setVideoPaused(false)} onPause={() => setVideoPaused(true)} onTimeUpdate={(event) => { const video = event.currentTarget; setVideoProgress(video.duration ? video.currentTime / video.duration * 100 : 0); }} onError={() => { setVideoError(true); setMobileVideoLoading(false); }} />}
          {playingVideo && videoError && <p className={styles.videoError} role="alert">This video could not be loaded.</p>}
          {image.type === "video" && <video ref={videoRef} className={styles.mediaVideo} src={image.src} controls preload="metadata" playsInline aria-label={image.heading || `${projectTitle} video ${index + 1}`} />}
          {image.type === "youtube" && (youtubeEmbedUrl(image.src) ? (
            <iframe className={styles.mediaVideo} src={youtubeEmbedUrl(image.src)} title={image.heading || `${projectTitle} YouTube video ${index + 1}`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
          ) : <p className={styles.invalidMedia}>Invalid YouTube URL</p>)}
        </div>
        {isImage && hasMultipleImages && (
          <div className={styles.mediaSequence} role="group" aria-label="Choose an image">
            {imageSlides.map((_, dotIndex) => (
              <button key={dotIndex} type="button" className={styles.mediaSequenceButton} aria-label={`Image ${dotIndex + 1}`} aria-current={dotIndex === activeImage ? "true" : undefined} onClick={() => selectImage(dotIndex)}>
                <span className={styles.mediaSequenceDot} />
              </button>
            ))}
          </div>
        )}
        {image.type === "image" && image.videoSrc && (
          <button className={styles.centerPlay} type="button" hidden={!isImage} aria-label={`Play video for ${projectTitle}`} onClick={() => startVideo()}>
            <span className={styles.playIcon}>
              <PlayerIcon name="play" />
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
          <button type="button" aria-label={videoMuted ? "Unmute video" : "Mute video"} onClick={() => setVideoMuted((muted) => !muted)}>
            <PlayerIcon name={videoMuted ? "muted" : "sound"} />
          </button>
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
        <div className={`${styles.featureText} ${hasLongDescription ? styles.longDescription : ""}`} data-description-collapsed={hasLongDescription && !descriptionExpanded ? "" : undefined} style={descriptionHeight ? { "--description-height": `${descriptionHeight}px` } : undefined} id={hasStructuredText ? detailsId : undefined} aria-hidden={detailsCollapsed || undefined}>
          {hasStructuredText && image.heading && <h4 className={styles.mediaTitle}>{image.heading}</h4>}
          {image.heading && !hasStructuredText && <h4 className={styles.textHeading}>{image.heading}</h4>}
          {image.text && <p>{image.text}</p>}
          {image.designGoal && <p>{image.designGoal}</p>}
          {hasContentBlocks && <div className={styles.descriptionMore} id={`${detailsId}-more`}>{image.contentBlocks.map((block, blockIndex) => (
            block.type === "heading" ? <div className={styles.designSection} key={blockIndex}><h5>{block.text}</h5></div> :
            block.type === "list" ? <div className={styles.designSection} key={blockIndex}><ul>{block.items.map((item, itemIndex) => <li key={itemIndex}>{item}</li>)}</ul></div> :
            <p key={blockIndex}>{block.text}</p>
          ))}</div>}
          {hasLongDescription && <>
            <button className={styles.descriptionToggle} type="button" aria-expanded={descriptionExpanded} aria-controls={`${detailsId}-more`} onClick={() => setDescriptionExpanded((expanded) => !expanded)}>
              {descriptionExpanded ? "Less" : "More"}
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg>
            </button>
          </>}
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

export default function PortfolioProjects({ projects = projectItems, thumbnails = [] }) {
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
  const visibleProjects = projects.filter((project) => projectFilter === "all" || project.id === projectFilter);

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
                <GalleryArtwork src={thumbnail.src} sizes="(max-width: 700px) 50vw, 34vw" />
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
