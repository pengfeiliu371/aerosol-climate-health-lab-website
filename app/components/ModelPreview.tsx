"use client";

import { useEffect, useRef } from "react";
import { sitePath } from "../lib/sitePath";

/** The animation of the LATTE model: loads and plays when it comes into view, unless the visitor prefers less motion. */
export function ModelPreview() {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = video.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) element.play().catch(() => {});
        else element.pause();
      },
      { threshold: 0.35 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={video}
      src={sitePath("/videos/latte-aerosol-preview.mp4")}
      poster={sitePath("/images/home/latte-aerosol-preview.jpg")}
      width={1920}
      height={960}
      preload="none"
      muted
      loop
      playsInline
      controls
      aria-label="Animated world map of simulated aerosol optical depth, hour by hour from 24 May to 30 June 2023: dust in yellow, sea salt in blue, wildfire smoke in orange, sulfate in pink, nitrate in violet, and other organic matter in green"
    />
  );
}
