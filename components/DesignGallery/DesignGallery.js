"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./DesignGallery.module.css";
import useDragToScroll from "../useDragToScroll";

function PlayIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>;
}

function GalleryArtwork({ item, full = false, loaded = false, onLoad, imageStyle }) {
  const src = item.src;

  return (
    <span className={styles.preview}>
      {src && item.type === "video" ? (
        <video src={src} aria-label={item.title} controls={full} autoPlay={!full} muted={!full} loop={!full} playsInline preload="metadata" />
      ) : src ? (
        <>
          {full && !loaded && <span className={styles.imageSkeleton} aria-hidden="true" />}
          <Image src={src} alt={item.title} fill sizes={full ? "90vw" : "160px"} unoptimized onLoad={full ? onLoad : undefined} onError={full ? onLoad : undefined} className={full && !loaded ? styles.pendingImage : undefined} style={imageStyle} />
        </>
      ) : (
        <span className={styles.mockup} aria-hidden="true">
          <span className={styles.mockupTop} />
          <span className={styles.mockupSide} />
          <span className={styles.mockupHero} />
          <span className={styles.mockupLine} />
          <span className={styles.mockupLineShort} />
          <span className={styles.mockupTile} />
          <span className={styles.mockupTile} />
        </span>
      )}
    </span>
  );
}

export default function DesignGallery({ galleryItems }) {
  const { isDragging, ...dragHandlers } = useDragToScroll(":scope > * > *");
  const [selected, setSelected] = useState(null);
  const [playingVideo, setPlayingVideo] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [loadedImage, setLoadedImage] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const dialogRef = useRef(null);
  const thumbnailRailRef = useRef(null);
  const viewerPreviewRef = useRef(null);
  const dragRef = useRef(null);
  const isViewerOpen = selected !== null;

  function openItem(item, playVideo = false) {
    setPlayingVideo(playVideo && Boolean(item.videoSrc));
    setVideoError(false);
    setLoadedImage(null);
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setIsPanning(false);
    dragRef.current = null;
    setSelected(item);
  }

  function updateZoom(nextZoom) {
    const boundedZoom = Math.max(1, Math.min(5, nextZoom));
    setZoom(boundedZoom);
    if (boundedZoom === 1) setPan({ x: 0, y: 0 });
  }

  function handlePreviewPointerDown(event) {
    if (playingVideo || selected?.type !== "image" || zoom <= 1 || event.button !== 0 || event.target.closest("button, [role='group']")) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, panX: pan.x, panY: pan.y };
    setIsPanning(true);
  }

  function handlePreviewPointerMove(event) {
    if (dragRef.current?.pointerId !== event.pointerId) return;
    const bounds = viewerPreviewRef.current?.getBoundingClientRect();
    const maxX = bounds ? bounds.width * (zoom - 1) / 2 : Infinity;
    const maxY = bounds ? bounds.height * (zoom - 1) / 2 : Infinity;
    const x = dragRef.current.panX + event.clientX - dragRef.current.x;
    const y = dragRef.current.panY + event.clientY - dragRef.current.y;
    setPan({ x: Math.max(-maxX, Math.min(maxX, x)), y: Math.max(-maxY, Math.min(maxY, y)) });
  }

  function stopPanning(event) {
    if (dragRef.current?.pointerId !== event.pointerId) return;
    dragRef.current = null;
    setIsPanning(false);
  }

  function handlePreviewWheel(event) {
    if (selected?.type !== "image" || playingVideo) return;
    event.preventDefault();
    updateZoom(zoom + (event.deltaY < 0 ? 0.25 : -0.25));
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selected && dialog && !dialog.open) dialog.showModal();

    const frame = requestAnimationFrame(() => {
      const rail = thumbnailRailRef.current;
      const active = rail?.querySelector('[aria-current="true"]');
      if (rail && active) {
        if (window.matchMedia("(max-width: 700px)").matches) {
          rail.scrollLeft = active.offsetLeft - rail.clientWidth / 2 + active.clientWidth / 2;
        } else {
          rail.scrollTop = active.offsetTop - rail.clientHeight / 2 + active.clientHeight / 2;
        }
      }
    });

    return () => cancelAnimationFrame(frame);
  }, [selected]);

  useEffect(() => {
    if (!isViewerOpen) return;

    const scrollY = window.scrollY;
    const root = document.documentElement;
    const body = document.body;
    const previous = {
      rootOverflow: root.style.overflow,
      bodyPosition: body.style.position,
      bodyTop: body.style.top,
      bodyWidth: body.style.width,
    };

    root.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.width = "100%";

    return () => {
      root.style.overflow = previous.rootOverflow;
      body.style.position = previous.bodyPosition;
      body.style.top = previous.bodyTop;
      body.style.width = previous.bodyWidth;
      window.scrollTo(0, scrollY);
    };
  }, [isViewerOpen]);

  return (
    <section id="gallery" className={styles.section} aria-labelledby="gallery-title" data-scroll-stop>
      <div className={styles.stage}>
        <header className={styles.header}>
          <h2 id="gallery-title" className={styles.title}>
            <span>Design</span> <span>Gallery</span>
          </h2>
          <p className={styles.subtitle}>Some of the most UIs you will ever see</p>
        </header>

        <div className={`${styles.scroller} ${isDragging ? styles.dragging : ""}`} tabIndex={0} aria-label="Design gallery, scroll horizontally to see more" {...dragHandlers}>
          <div className={styles.track}>
            <span className={styles.startSpace} aria-hidden="true" />
            {galleryItems.map((item) => (
              <div
                className={styles.tile}
                key={item.id}
                style={{ "--accent": item.accent, "--surface": item.surface }}
              >
                <button
                  className={styles.artworkButton}
                  type="button"
                  onClick={() => openItem(item)}
                  aria-label={`Open ${item.title}`}
                >
                  <GalleryArtwork item={item} />
                </button>
                {item.type === "image" && (
                  <button className={styles.playButton} type="button" disabled={!item.videoSrc} onClick={() => openItem(item, true)} aria-label={item.videoSrc ? `Play video for ${item.title}` : `Video for ${item.title} coming soon`} title={item.videoSrc ? "Play video" : "Video coming soon"}>
                    <PlayIcon />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className={styles.viewer}
        aria-label={selected ? `${selected.title} gallery view` : "Gallery view"}
        aria-describedby={selected?.subtext ? "gallery-viewer-description" : undefined}
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        {selected && (
          <div className={styles.viewerContent} style={{ "--accent": selected.accent, "--surface": selected.surface }}>
            {selected.subtext && <p id="gallery-viewer-description" className={styles.visuallyHidden}>{selected.subtext}</p>}
            <button className={styles.closeButton} type="button" onClick={() => dialogRef.current?.close()} aria-label="Close gallery view">&times;</button>
            <div className={styles.viewerBody}>
              <div
                ref={viewerPreviewRef}
                className={`${styles.viewerPreview} ${selected.type === "image" && !playingVideo ? styles.pannable : ""} ${isPanning ? styles.panning : ""}`}
                onPointerDown={handlePreviewPointerDown}
                onPointerMove={handlePreviewPointerMove}
                onPointerUp={stopPanning}
                onPointerCancel={stopPanning}
                onWheel={handlePreviewWheel}
              >
                {playingVideo ? (
                  <video key={selected.videoSrc} className={styles.videoPlayer} src={selected.videoSrc} controls autoPlay playsInline preload="metadata" aria-label={`Video for ${selected.title}`} onError={() => setVideoError(true)} />
                ) : <GalleryArtwork
                  item={selected}
                  full
                  loaded={loadedImage === selected.src}
                  onLoad={() => setLoadedImage(selected.src)}
                  imageStyle={{ transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})` }}
                />}
                {videoError && playingVideo && <p className={styles.videoError} role="alert">This video could not be loaded. Select View image to return to the design.</p>}
                {selected.type === "image" && (
                  <button className={`${styles.playButton} ${styles.viewerPlayButton}`} type="button" disabled={!selected.videoSrc} onClick={() => { setPlayingVideo(!playingVideo); setVideoError(false); }} aria-label={playingVideo ? `View image for ${selected.title}` : selected.videoSrc ? `Play video for ${selected.title}` : `Video for ${selected.title} coming soon`} title={selected.videoSrc ? undefined : "Video coming soon"}>
                    {playingVideo ? "View image" : <><PlayIcon /><span>Play video</span></>}
                  </button>
                )}
                {selected.type === "image" && !playingVideo && selected.src && (
                  <div className={styles.zoomControls} role="group" aria-label="Image zoom controls">
                    <button className={styles.zoomButton} type="button" onClick={() => updateZoom(zoom - 0.5)} disabled={zoom <= 1} aria-label="Zoom out">{"\u2212"}</button>
                    <span className={styles.zoomLevel} aria-live="polite">{Math.round(zoom * 100)}%</span>
                    <button className={styles.zoomButton} type="button" onClick={() => updateZoom(zoom + 0.5)} disabled={zoom >= 5} aria-label="Zoom in">+</button>
                    <button className={styles.resetZoomButton} type="button" onClick={() => { setPan({ x: 0, y: 0 }); updateZoom(1); }}>Reset</button>
                  </div>
                )}
              </div>
              <div className={styles.viewerSidebar}>
                <div className={styles.thumbnailRail} ref={thumbnailRailRef} role="group" aria-label="Choose a gallery image">
                  {galleryItems.map((item) => (
                    <button
                      className={styles.thumbnailButton}
                      key={item.id}
                      type="button"
                      style={{ "--accent": item.accent, "--surface": item.surface }}
                      onClick={() => openItem(item)}
                      aria-label={`View ${item.title}`}
                      aria-current={selected.id === item.id ? "true" : undefined}
                    >
                      <GalleryArtwork item={item} />
                    </button>
                  ))}
                </div>
                {!selected.src && <p className={styles.comingSoon}>Full image coming soon</p>}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
