"use client";

import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const headings = [...document.querySelectorAll(
      "#moments-title, #why-me-title, #case-studies-title, #writings-title, #gallery-title, #case-studies article > h3"
    )];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.dataset.scrollReveal = "visible";
        observer.unobserve(entry.target);
      });
    }, {
      // Start just before the heading enters the viewport, so it is already
      // appearing when the reader reaches it rather than waiting for a stop.
      rootMargin: "0px 0px 48px 0px",
      threshold: 0,
    });

    headings.forEach((heading) => {
      // Leave anything the reader is already looking at fully visible.
      if (heading.getBoundingClientRect().top < window.innerHeight + 48) return;
      heading.dataset.scrollReveal = "pending";
      observer.observe(heading);
    });

    return () => {
      observer.disconnect();
      headings.forEach((heading) => { delete heading.dataset.scrollReveal; });
    };
  }, []);

  return null;
}
